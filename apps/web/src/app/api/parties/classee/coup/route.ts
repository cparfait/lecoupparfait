/**
 * Un coup d'une partie classée contre l'ordinateur.
 *
 *   POST /api/parties/classee/coup  { partie, ply, coup? }  →  { ok, coup, uci }
 *
 * Le joueur envoie son coup, le serveur fait jouer l'ordinateur et range les
 * deux. **C'est ce qui rend le classement sûr** : tant que l'adversaire jouait
 * dans le navigateur, on pouvait écrire ses coups à sa place, et une seule
 * gaffe bien placée ne se distinguait d'aucune gaffe honnête.
 *
 * Le coup du joueur n'est rangé qu'avec la réponse. Si le moteur ne répond
 * pas, rien n'a bougé et la demande se refait telle quelle.
 */

import { NextResponse } from 'next/server'
import { Chess } from 'chess.js'
import { botLevel, isUciMove } from '@coupparfait/core'
import { and, eq, getDb, ratedIntents, type RatedIntent } from '@coupparfait/db'
import { coupDuLivre } from '@/lib/server/livre-maia.ts'
import { etape } from '@/lib/server/partie-classee.ts'
import { entetesDeRelais } from '@/lib/server/passerelle.ts'
import { getCurrentUser, getSessionToken } from '@/lib/server/session.ts'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const SERVER_URL =
  (process.env.NODE_ENV === 'production' ? process.env.INTERNAL_SERVER_URL : undefined) ??
  process.env.NEXT_PUBLIC_SERVER_URL ??
  'http://localhost:3001'

/** Deux secondes de recherche au plus, et la place d'attendre son tour. */
const DELAI_MS = 9000

const refus = (raison: string, status: number) =>
  NextResponse.json({ ok: false, raison }, { status })

export async function POST(request: Request) {
  const user = await getCurrentUser()
  if (!user) return refus('anonyme', 401)

  let corps: { partie?: unknown; ply?: unknown; coup?: unknown }
  try {
    corps = (await request.json()) ?? {}
  } catch {
    return refus('corps illisible', 400)
  }
  const { partie, ply } = corps
  const coup = typeof corps.coup === 'string' ? corps.coup.slice(0, 12) : null
  if (typeof partie !== 'string' || !Number.isInteger(ply) || (ply as number) < 0) {
    return refus('corps illisible', 400)
  }

  try {
    // Deux tours : si une demande jumelle a écrit entre-temps, la seconde
    // lecture trouve sa réponse et la rend.
    for (let essai = 0; essai < 2; essai++) {
      const annonce = await lire(user.userId)
      if (!annonce || annonce.id !== partie) return refus('non-annoncee', 409)

      const tenus = annonce.moves ? annonce.moves.split(' ') : []
      const suite = etape(tenus, annonce.playerColor === 'b' ? 'b' : 'w', ply as number, coup)

      if (suite.genre === 'refusee') return refus(suite.raison, 409)
      if (suite.genre === 'connue') return repondre(tenus, suite.coup)

      const coups = [...suite.coups]
      let reponse: string | null = null
      if (suite.genre === 'a-repondre') {
        const uci = await adversaire(request, annonce, suite.echiquier.fen(), coups.length)
        if (!uci) return refus('moteur-indisponible', 503)
        reponse = suite.echiquier.move({
          from: uci.slice(0, 2),
          to: uci.slice(2, 4),
          promotion: uci[4],
        }).san
        coups.push(reponse)
      }

      // Seulement si la partie n'a pas avancé pendant la recherche : de deux
      // demandes simultanées, une seule réponse est la bonne.
      const ecrite = await getDb()
        .update(ratedIntents)
        .set({ moves: coups.join(' ') })
        .where(
          and(
            eq(ratedIntents.userId, user.userId),
            eq(ratedIntents.id, annonce.id),
            eq(ratedIntents.moves, annonce.moves),
          ),
        )
        .returning({ id: ratedIntents.id })
      if (ecrite.length > 0) return repondre(coups, reponse)
    }
    return refus('desaccord', 409)
  } catch (error) {
    console.error('[parties/classee/coup]', error)
    return refus('indisponible', 503)
  }
}

async function lire(userId: string): Promise<RatedIntent | undefined> {
  const lignes = await getDb()
    .select()
    .from(ratedIntents)
    .where(eq(ratedIntents.userId, userId))
    .limit(1)
  return lignes[0]
}

/** Le coup en notation algébrique, et en UCI pour que l'écran l'anime. */
function repondre(coups: readonly string[], coup: string | null) {
  if (coup === null) return NextResponse.json({ ok: true, coup: null, uci: null })
  const echiquier = new Chess()
  let uci = ''
  for (const san of coups) uci = echiquier.move(san).lan
  return NextResponse.json({ ok: true, coup, uci })
}

/** Fait jouer Maia ou Stockfish, selon ce qui a été annoncé. */
async function adversaire(
  request: Request,
  annonce: RatedIntent,
  fen: string,
  ply: number,
): Promise<string | null> {
  const { elo } = botLevel(annonce.botLevel)
  if (annonce.human) {
    const duLivre = await coupDuLivre(fen, elo, ply)
    if (duLivre) return duLivre
  }
  const token = (await getSessionToken()) ?? undefined
  try {
    const reponse = await fetch(`${SERVER_URL}${annonce.human ? '/maia' : '/bot/coup'}`, {
      method: 'POST',
      headers: entetesDeRelais(request),
      body: JSON.stringify(annonce.human ? { fen, elo } : { fen, level: annonce.botLevel, token }),
      signal: AbortSignal.timeout(DELAI_MS),
      cache: 'no-store',
    })
    const donnees = (await reponse.json()) as { uci?: unknown }
    if (reponse.ok && typeof donnees.uci === 'string' && isUciMove(donnees.uci)) return donnees.uci
    console.warn(`[parties/classee/coup] pas de coup : réponse ${reponse.status}`)
  } catch (error) {
    console.warn('[parties/classee/coup] moteur injoignable :', error)
  }
  return null
}
