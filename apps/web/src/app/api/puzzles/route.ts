/**
 * Service de puzzles.
 *
 *   GET  /api/puzzles?theme=fork&rating=1400   → un puzzle adapté
 *   POST /api/puzzles                          → enregistre une tentative
 *
 * Le choix du puzzle est la partie subtile : il doit être **un peu** au-dessus
 * du niveau du joueur. Trop facile, on n'apprend rien ; trop dur, on abandonne.
 * On vise donc une fenêtre légèrement supérieure au classement courant, et on
 * écarte ceux déjà résolus.
 */

import { NextResponse } from 'next/server'
import {
  and,
  arrayOverlaps,
  eq,
  getDb,
  gte,
  lte,
  notInArray,
  puzzleAttempts,
  puzzles,
  sql,
} from '@coupparfait/db'
import { DEFI_TENTE } from '@coupparfait/db/push'
import { applyPuzzleResult, getRating } from '@coupparfait/db/ratings'
import { getCurrentUser } from '@/lib/server/session.ts'
import { fusionnerJournee } from '@/lib/server/journee.ts'
import { tDeLaRequete } from '@/lib/i18n/serveur.ts'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const JOUR_VALIDE = /^\d{4}-\d{2}-\d{2}$/

/** Fenêtre de difficulté autour du niveau visé. */
const WINDOW = 120

export async function GET(request: Request) {
  const t = tDeLaRequete(request)
  const url = new URL(request.url)
  const theme = url.searchParams.get('theme')
  const requestedRating = url.searchParams.get('rating')
  const rush = Number(url.searchParams.get('rush') ?? 0)

  // Une manche chronométrée ne peut pas attendre le réseau entre deux
  // puzzles : on la sert d'un bloc, par difficulté croissante.
  if (rush > 0) return rushSeries(Math.min(60, Math.max(5, rush)), t)

  try {
    const database = getDb()
    const user = await getCurrentUser()

    /*
      Niveau visé : celui du joueur plus un cran, ou la valeur demandée.

      Planché à 500, et c'est une contrainte du catalogue et non un choix
      pédagogique : la base de Lichess ne contient pratiquement rien sous 450.
      Un classement de puzzles peut valoir 100 — c'est là que commencent les
      nouveaux venus — mais demander une position à 150 reviendrait à n'en
      trouver aucune, donc à passer par la recherche élargie, qui rend
      n'importe quelle difficulté. Mieux vaut demander ce qui existe.
    */
    const PLANCHER_PUZZLE = 500
    let target = 1200
    if (requestedRating) {
      target = Math.max(PLANCHER_PUZZLE, Math.min(3000, Number(requestedRating)))
    } else if (user) {
      const rating = await getRating(user.userId, 'puzzle')
      // +50 : on cherche à faire progresser, pas à conforter.
      target = Math.max(PLANCHER_PUZZLE, rating.rating + 50)
    }

    /*
      Puzzles déjà tentés, à ne pas reproposer.

      Les derniers puzzles vus s'y ajoutent par leurs identifiants, passés dans
      l'adresse. Leurs tentatives sont bien enregistrées, mais par un appel
      distinct : celui qui enchaîne aussitôt peut arriver ici avant que
      l'écriture ne soit visible, et se voir resservir la position qu'il vient
      de résoudre. Le navigateur, lui, sait toujours ce qu'il vient d'afficher.

      Une liste et non un seul identifiant, parce qu'un chapitre de carrière
      fait des allers-retours : on résout, on revient à la carte, on repart sur
      un puzzle. Chaque retour repart d'un composant neuf, qui aurait tout
      oublié de la série en cours.
    */
    let excluded: string[] = []
    const recents = url.searchParams.get('exclure')
    if (recents) {
      excluded.push(
        ...recents
          .split(',')
          .map((id) => id.trim().slice(0, 24))
          .filter(Boolean)
          .slice(0, 40),
      )
    }
    if (user) {
      const done = await database
        .select({ puzzleId: puzzleAttempts.puzzleId })
        .from(puzzleAttempts)
        .where(eq(puzzleAttempts.userId, user.userId))
        .limit(2000)
      // Concaténation, et non affectation : celle-ci écrasait le puzzle
      // qu'on vient de terminer, ajouté juste au-dessus.
      excluded = [...excluded, ...done.map((row) => row.puzzleId)]
    }

    const conditions = [gte(puzzles.rating, target - WINDOW), lte(puzzles.rating, target + WINDOW)]
    if (theme && theme !== 'all') conditions.push(arrayOverlaps(puzzles.themes, [theme]))
    if (excluded.length > 0) conditions.push(notInArray(puzzles.id, excluded))

    // `random()` sur une table de plusieurs millions de lignes serait
    // catastrophique ; la fenêtre de difficulté réduit d'abord l'ensemble à
    // quelques milliers de lignes, ce qui rend le tri aléatoire acceptable.
    const rows = await database
      .select()
      .from(puzzles)
      .where(and(...conditions))
      .orderBy(sql`random()`)
      .limit(1)

    let puzzle = rows[0]

    /*
      Aucun puzzle dans la fenêtre : on élargit plutôt que de renvoyer une
      erreur, ce qui arrive sur une base partiellement importée.

      Le repli laissait tomber la liste des puzzles déjà tentés en même temps
      que la fenêtre de difficulté — et il ne s'agit pas du même genre de
      contrainte. Élargir la difficulté, c'est accepter un puzzle un peu trop
      facile ou un peu trop dur ; oublier l'exclusion, c'est resservir celui
      qu'on vient de résoudre. Dans un chapitre de carrière, dont le thème
      restreint fortement le catalogue, on retombait sur le même à chaque fois
      et le chapitre devenait infranchissable.

      L'exclusion ne saute qu'en tout dernier ressort : quand un joueur a
      épuisé tout ce que la base contient sur ce thème, mieux vaut un puzzle
      déjà vu qu'un écran d'erreur.
    */
    if (!puzzle) {
      const filtreTheme =
        theme && theme !== 'all' ? arrayOverlaps(puzzles.themes, [theme]) : sql`true`

      const fallback = await database
        .select()
        .from(puzzles)
        .where(
          excluded.length > 0 ? and(filtreTheme, notInArray(puzzles.id, excluded)) : filtreTheme,
        )
        .orderBy(sql`random()`)
        .limit(1)
      puzzle = fallback[0]

      if (!puzzle && excluded.length > 0) {
        const dernierRecours = await database
          .select()
          .from(puzzles)
          .where(filtreTheme)
          .orderBy(sql`random()`)
          .limit(1)
        puzzle = dernierRecours[0]
      }
    }

    if (!puzzle) {
      // La marche à suivre va au journal : le joueur, lui, n'y peut rien.
      console.warn('[puzzles] aucun puzzle en base — npm run data:puzzles')
      return NextResponse.json(
        {
          error: t('api.noPuzzle'),
        },
        { status: 404 },
      )
    }

    return NextResponse.json({
      puzzle: {
        id: puzzle.id,
        fen: puzzle.fen,
        moves: puzzle.moves.split(' '),
        rating: puzzle.rating,
        ratingDeviation: puzzle.ratingDeviation,
        themes: puzzle.themes,
        gameUrl: puzzle.gameUrl,
      },
      playerRating: user ? (await getRating(user.userId, 'puzzle')).rating : null,
    })
  } catch (error) {
    console.error('[puzzles]', error)
    return NextResponse.json({ error: t('api.puzzlesDown') }, { status: 503 })
  }
}

export async function POST(request: Request) {
  const t = tDeLaRequete(request)
  let body: {
    puzzleId?: string
    solved?: boolean
    correctMoves?: number
    timeMs?: number
    /** Le jour local du défi, quand la position jouée est le défi du jour. */
    defiDuJour?: unknown
  }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: t('api.unreadable') }, { status: 400 })
  }

  if (!body.puzzleId || typeof body.solved !== 'boolean') {
    return NextResponse.json({ error: t('api.fieldsMissing') }, { status: 400 })
  }

  const user = await getCurrentUser()
  // Sans compte, on ne conserve rien — mais on ne bloque pas pour autant : le
  // joueur peut enchaîner les puzzles, ils ne seront simplement pas mémorisés.
  if (!user) return NextResponse.json({ rating: null, anonymous: true })

  /*
    Le défi du jour est noté ici, au moment où il est joué.

    Le navigateur le note aussi dans sa journée, qu'il envoie à
    `/api/quotidien` — mais sans attendre la réponse, et un téléphone qu'on
    verrouille juste après la dernière case annulait l'envoi. Le rappel de fin
    de journée partait alors vers quelqu'un qui avait fini. Cette route-ci est
    attendue par la page, et l'écriture ne dépend pas du classement : on la
    fait avant lui, et une panne ne bloque pas le reste.

    Un défi abandonné compte comme tenté : il n'y en a pas d'autre avant minuit.
  */
  if (typeof body.defiDuJour === 'string' && JOUR_VALIDE.test(body.defiDuJour)) {
    try {
      await fusionnerJournee({
        userId: user.userId,
        jour: body.defiDuJour,
        avancement: body.solved ? { defi: 1, [DEFI_TENTE]: 1 } : { [DEFI_TENTE]: 1 },
      })
    } catch (error) {
      console.error('[puzzles] défi du jour', error)
    }
  }

  try {
    const database = getDb()
    const rows = await database
      .select({ rating: puzzles.rating, deviation: puzzles.ratingDeviation })
      .from(puzzles)
      .where(eq(puzzles.id, body.puzzleId))
      .limit(1)

    const puzzle = rows[0]
    if (!puzzle) return NextResponse.json({ error: t('api.unknownPuzzle') }, { status: 404 })

    /*
      Une position ne compte qu'une fois, et c'est le serveur qui le garantit.

      La table portait déjà la règle — un index unique sur (joueur, puzzle) —
      mais le classement était mis à jour **avant** l'insertion : la seconde
      tentative était bien rejetée par `onConflictDoNothing`, après avoir
      déplacé le classement. Le défi du jour rendait le défaut flagrant, son
      bouton « suivant » rechargeant la même position à l'infini, mais il
      valait partout : rouvrir un puzzle déjà résolu suffisait à regagner ses
      points.

      On lit donc avant d'écrire. La réponse dit la vérité — le classement
      courant, aucune variation — plutôt que d'annoncer un gain qui n'a pas eu
      lieu.
    */
    const dejaTente = await database
      .select({ id: puzzleAttempts.id })
      .from(puzzleAttempts)
      .where(
        and(eq(puzzleAttempts.userId, user.userId), eq(puzzleAttempts.puzzleId, body.puzzleId)),
      )
      .limit(1)

    if (dejaTente.length > 0) {
      const courant = await getRating(user.userId, 'puzzle')
      return NextResponse.json({
        rating: courant.rating,
        delta: null,
        puzzleRating: puzzle.rating,
        deja: true,
      })
    }

    const update = await applyPuzzleResult({
      userId: user.userId,
      puzzleRating: puzzle.rating,
      puzzleDeviation: puzzle.deviation,
      solved: body.solved,
    })

    await database
      .insert(puzzleAttempts)
      .values({
        userId: user.userId,
        puzzleId: body.puzzleId,
        solved: body.solved,
        correctMoves: body.correctMoves ?? 0,
        timeMs: body.timeMs ?? null,
        ratingAfter: update.after,
      })
      .onConflictDoNothing()

    return NextResponse.json({
      rating: update.after,
      delta: update.delta,
      puzzleRating: puzzle.rating,
    })
  } catch (error) {
    console.error('[puzzles:post]', error)
    return NextResponse.json({ error: t('api.saveFailed') }, { status: 503 })
  }
}

/**
 * Une série pour une manche chronométrée.
 *
 * Deux choix qui font la différence entre un exercice et un jeu :
 *
 *  - **La difficulté monte.** Commencer facile met en confiance et laisse
 *    prendre le rythme ; finir difficile fait que la manche s'arrête d'elle-
 *    même, sans qu'on ait à décider quand.
 *  - **Rien n'est exclu.** Le mode normal évite les puzzles déjà tentés, ce
 *    qui a du sens pour progresser ; ici on cherche la vitesse de
 *    reconnaissance, et revoir un motif connu est précisément l'intérêt.
 *
 * Une requête par palier plutôt qu'un grand tri aléatoire : chaque fenêtre de
 * difficulté ne compte que quelques milliers de lignes, là où un `random()`
 * sur cinq millions serait catastrophique.
 */
async function rushSeries(count: number, t: ReturnType<typeof tDeLaRequete>): Promise<Response> {
  const database = getDb()
  const START = 600
  const END = 2200
  const step = (END - START) / count

  const series = await Promise.all(
    Array.from({ length: count }, async (_, index) => {
      const target = Math.round(START + step * index)
      const rows = await database
        .select()
        .from(puzzles)
        .where(and(gte(puzzles.rating, target - 120), lte(puzzles.rating, target + 120)))
        .orderBy(sql`random()`)
        .limit(1)
      return rows[0] ?? null
    }),
  )

  const found = series.filter((puzzle) => puzzle !== null)
  if (found.length === 0) {
    console.warn('[puzzles] aucun puzzle en base — npm run data:puzzles')
    return NextResponse.json({ error: t('api.noPuzzle') }, { status: 404 })
  }

  return NextResponse.json({
    puzzles: found.map((puzzle) => ({
      id: puzzle.id,
      fen: puzzle.fen,
      moves: puzzle.moves.split(' '),
      rating: puzzle.rating,
      themes: puzzle.themes,
    })),
  })
}
