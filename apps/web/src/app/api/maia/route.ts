/**
 * Un coup joué comme un humain.
 *
 *   POST /api/maia  { fen, elo, ply }  →  { uci, source }
 *
 * Deux sources, et c'est le nombre de coups joués qui départage.
 *
 * **En ouverture, la bibliothèque.** Maia est déterministe : même position,
 * même coup, toujours. Sans rien faire, toutes les parties contre elle
 * commenceraient identiquement — ce qui est insupportable au bout de trois
 * parties. On pioche donc au hasard, dans les premiers coups, parmi les suites
 * de la table des ouvertures. C'est ce que fait Lichess pour ses bots Maia.
 *
 * **Ensuite, Maia.** Une fois sorti du livre, la position n'a plus aucune
 * chance de se répéter, et le déterminisme cesse d'être un problème.
 */

import { NextResponse } from 'next/server'
import { entetesDeRelais } from '@/lib/server/passerelle.ts'
import { coupDuLivre } from '@/lib/server/livre-maia.ts'
import { tDeLaRequete } from '@/lib/i18n/serveur.ts'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const SERVER_URL =
  (process.env.NODE_ENV === 'production' ? process.env.INTERNAL_SERVER_URL : undefined) ??
  process.env.NEXT_PUBLIC_SERVER_URL ??
  'http://localhost:3001'

export async function POST(request: Request) {
  const t = tDeLaRequete(request)
  let body: { fen?: string; elo?: number; ply?: number }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: t('api.unreadable') }, { status: 400 })
  }

  const fen = String(body.fen ?? '')
  if (!fen) return NextResponse.json({ error: t('api.positionMissing') }, { status: 400 })

  const duLivre = await coupDuLivre(fen, Number(body.elo ?? 1500), Number(body.ply ?? 99))
  if (duLivre) return NextResponse.json({ uci: duLivre, source: 'livre' })

  try {
    const upstream = await fetch(`${SERVER_URL}/maia`, {
      method: 'POST',
      headers: entetesDeRelais(request),
      body: JSON.stringify({ fen, elo: body.elo ?? 1500 }),
      signal: AbortSignal.timeout(6000),
      cache: 'no-store',
    })
    const data = await upstream.json()
    if (!upstream.ok) {
      return NextResponse.json(data, { status: upstream.status })
    }
    return NextResponse.json({ ...data, source: 'maia' })
  } catch {
    return NextResponse.json({ error: t('api.gameServerDown') }, { status: 503 })
  }
}
