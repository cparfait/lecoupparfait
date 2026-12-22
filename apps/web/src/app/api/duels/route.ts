/**
 * Duels de puzzles entre amis.
 *
 *   POST /api/duels  { action, … }
 *
 *   create   { to }                    → propose un duel, ou accepte le sien
 *   respond  { slug, accept }          → répond à une invitation
 *   cancel   { slug }                  → retire un duel qui n'a pas commencé
 *   present  { slug, serie }           → « je suis là » ; rend l'état du duel
 *   answer   { slug, rang, coups }     → une réponse ; rend l'état du duel
 *   stop     { slug }                  → je m'arrête là ; rend l'état du duel
 *
 * L'écran appelle `present` en boucle : c'est ce qui fait partir le duel quand
 * les deux sont là, et ce qui rapporte le score de l'autre. Une seconde de
 * retard sur un compteur ne vaut pas un canal temps réel de plus.
 */

import { NextResponse } from 'next/server'
import { DUREE_DUEL_S, phaseDeDuel, puzzleResolu, type PuzzleDeDuel } from '@coupparfait/core'
import {
  annulerDuel,
  arreterDuel,
  coteDe,
  creerDuel,
  duelEnAttente,
  lireDuel,
  noterReponse,
  repondreAuDuel,
  signalerPresence,
  type DuelLu,
  type JoueurDeDuel,
} from '@coupparfait/db/duels'
import { areFriends } from '@coupparfait/db/friends'
import { creerLimiteur } from '@/lib/server/limiteur.ts'
import { prevenir } from '@/lib/server/push.ts'
import { tirerSerie } from '@/lib/server/serieDePuzzles.ts'
import { getCurrentUser } from '@/lib/server/session.ts'
import { tDeLaRequete } from '@/lib/i18n/serveur.ts'
import type { EtatDuDuel, JoueurVu } from '@/lib/puzzles/etatDuDuel.ts'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

/** Assez pour ne jamais en manquer en trois minutes. */
const LONGUEUR_SERIE = 40

/** Plus longue solution acceptée, pour ne pas rejouer n'importe quoi. */
const COUPS_MAX = 30

/**
 * Créer un duel tire quarante puzzles et fait sonner un téléphone : c'est la
 * seule action qui coûte. Vingt par quart d'heure laissent enchaîner les
 * revanches.
 */
const creations = creerLimiteur(15 * 60 * 1000, 20)

const ALPHABET = 'bcdfghjkmnpqrstvwxyz23456789'

function nouveauSlug(): string {
  const octets = crypto.getRandomValues(new Uint8Array(10))
  return [...octets].map((octet) => ALPHABET[octet % ALPHABET.length]).join('')
}

function vu(joueur: JoueurDeDuel): JoueurVu {
  const { id: _id, ...reste } = joueur
  return reste
}

function etat(duel: DuelLu, userId: string, avecSerie: boolean): EtatDuDuel {
  const maintenant = Date.now()
  const cote = coteDe(duel, userId)
  const phase = phaseDeDuel({ ...duel, tousFinis: duel.hote.fini && duel.invite.fini }, maintenant)
  return {
    phase,
    maintenant,
    debut: duel.startsAt?.getTime() ?? null,
    fin: duel.startsAt ? duel.startsAt.getTime() + DUREE_DUEL_S * 1000 : null,
    invite: cote === 'invite',
    moi: vu(duel[cote]),
    adversaire: vu(cote === 'hote' ? duel.invite : duel.hote),
    adversaireId: cote === 'hote' ? duel.invite.id : duel.hote.id,
    // La série pèse quelques kilo-octets : une fois suffit, et jamais avant le
    // compte à rebours — la donner dans la salle d'attente laisserait le temps
    // de l'étudier.
    puzzles: avecSerie && (phase === 'compte' || phase === 'jeu') ? duel.puzzles : undefined,
  }
}

export async function POST(request: Request) {
  const t = tDeLaRequete(request)
  let body: {
    action?: string
    to?: unknown
    slug?: unknown
    accept?: unknown
    serie?: unknown
    rang?: unknown
    coups?: unknown
  }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: t('api.unreadable') }, { status: 400 })
  }

  const moi = await getCurrentUser()
  if (!moi) return NextResponse.json({ error: t('api.signInRequired') }, { status: 401 })

  if (body.action === 'create') {
    const cible = String(body.to ?? '')
    if (!cible || !(await areFriends(moi.userId, cible))) {
      return NextResponse.json({ error: t('api.notInYourList') }, { status: 403 })
    }

    // Les deux ont appuyé sur « Revanche » en même temps : deux invitations
    // croisées se regarderaient sans jamais commencer. La seconde vaut réponse.
    const croisee = await duelEnAttente(cible, moi.userId)
    if (croisee && (await repondreAuDuel(croisee, moi.userId, true))) {
      return NextResponse.json({ slug: croisee })
    }

    if (creations.depasse(moi.userId)) {
      return NextResponse.json({ error: t('api.tooManyInvites') }, { status: 429 })
    }

    const serie: PuzzleDeDuel[] = (await tirerSerie(LONGUEUR_SERIE)).map((puzzle) => ({
      id: puzzle.id,
      fen: puzzle.fen,
      moves: puzzle.moves.split(' '),
      rating: puzzle.rating,
    }))
    if (serie.length === 0) {
      console.warn('[duels] aucun puzzle en base — npm run data:puzzles')
      return NextResponse.json({ error: t('api.noPuzzle') }, { status: 404 })
    }

    const slug = nouveauSlug()
    await creerDuel({ hostId: moi.userId, guestId: cible, slug, puzzles: serie })
    prevenir(cible, 'invitations', {
      sujet: { sujet: 'duel', auteur: moi.username },
      url: `/puzzles/duel/${slug}`,
      fil: 'invitation',
    })
    return NextResponse.json({ slug })
  }

  const slug = String(body.slug ?? '')
  const disparu = () =>
    NextResponse.json({ error: t('api.challengeGoneOrExpired') }, { status: 404 })

  switch (body.action) {
    case 'respond':
      if (!(await repondreAuDuel(slug, moi.userId, body.accept === true))) return disparu()
      return NextResponse.json({ ok: true })

    case 'cancel':
      await annulerDuel(slug, moi.userId)
      return NextResponse.json({ ok: true })

    case 'present':
    case 'answer':
    case 'stop': {
      const duel = await lireDuel(slug, moi.userId)
      if (!duel) return disparu()
      const cote = coteDe(duel, moi.userId)

      if (body.action === 'present') {
        // La présence ne sert qu'à décider du départ.
        if (duel.startsAt) {
          return NextResponse.json(etat(duel, moi.userId, body.serie === true))
        }
        await signalerPresence(slug, cote)
      } else if (body.action === 'stop') {
        await arreterDuel(slug, cote)
      } else {
        const rang = Number(body.rang)
        const puzzle = Number.isInteger(rang) ? duel.puzzles[rang] : undefined
        if (!puzzle || !Array.isArray(body.coups) || body.coups.length > COUPS_MAX) {
          return NextResponse.json({ error: t('api.unreadable') }, { status: 400 })
        }
        await noterReponse({
          slug,
          cote,
          rang,
          resolu: puzzleResolu(puzzle, body.coups.map(String)),
          total: duel.puzzles.length,
        })
      }

      const apres = await lireDuel(slug, moi.userId)
      if (!apres) return disparu()
      return NextResponse.json(etat(apres, moi.userId, body.serie === true))
    }

    default:
      return NextResponse.json({ error: t('api.unknownAction') }, { status: 400 })
  }
}
