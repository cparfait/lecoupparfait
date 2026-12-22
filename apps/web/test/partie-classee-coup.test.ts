/**
 * `POST /api/parties/classee/coup` — l'ordinateur joué par le serveur.
 *
 * Ce qui compte n'est pas la force du coup mais qu'on ne puisse ni le choisir,
 * ni le redemander, ni revenir sur le sien.
 */

import { strict as assert } from 'node:assert'
import { beforeEach, test } from 'node:test'
import { botLevel } from '@coupparfait/core'
import { installerFausseBase, type Operation } from './support/base.ts'
import { joueur, session, simulerSession } from './support/session.ts'

simulerSession()
const { POST } = await import('../src/app/api/parties/classee/coup/route.ts')
const { demanderCoupClasse } = await import('../src/lib/game/coupClasse.ts')

const PARTIE = '7c9e6679-7425-40de-944b-e07fc1f90ae7'
let ligne: Record<string, unknown> | null
/** Simule une demande jumelle qui écrit avant la nôtre. */
let doublee: string | null
let appels: Array<{ url: string; corps: Record<string, unknown> }>
let moteur: () => Response | Promise<Response>

beforeEach(() => {
  session.utilisateur = joueur('moi')
  doublee = null
  appels = []
  moteur = () => Response.json({ uci: 'e7e5' })
  ligne = { id: PARTIE, userId: 'moi', botLevel: 10, playerColor: 'w', human: false, moves: '' }
  installerFausseBase((op: Operation) => {
    if (op.type === 'select') return ligne ? [{ ...ligne }] : []
    if (op.type === 'update') {
      if (doublee !== null) {
        ligne!.moves = doublee
        doublee = null
        return []
      }
      Object.assign(ligne!, op.set as object)
      return [{ id: PARTIE }]
    }
    return []
  })
  globalThis.fetch = (async (url: string | URL | Request, init?: RequestInit) => {
    appels.push({ url: String(url), corps: JSON.parse(String(init?.body)) })
    return moteur()
  }) as typeof fetch
})

async function jouer(ply: number, coup?: string, partie = PARTIE) {
  const reponse = await POST(
    new Request('http://test/', { method: 'POST', body: JSON.stringify({ partie, ply, coup }) }),
  )
  return { status: reponse.status, ...(await reponse.json()) }
}

test('le coup du joueur et la réponse sont rangés ensemble', async () => {
  const r = await jouer(0, 'e4')
  assert.deepEqual(r, { status: 200, ok: true, coup: 'e5', uci: 'e7e5' })
  assert.equal(ligne!.moves, 'e4 e5')
  assert.match(appels[0]!.url, /\/bot\/coup$/)
  // Le niveau vient de l'annonce, pas de la demande.
  assert.equal(appels[0]!.corps.level, 10)
})

test('la même demande rend la même réponse, sans rejouer', async () => {
  await jouer(0, 'e4')
  moteur = () => Response.json({ uci: 'f7f6' })
  const r = await jouer(0, 'e4')
  assert.equal(r.coup, 'e5')
  assert.equal(appels.length, 1)
})

test('on ne reprend pas son coup après avoir vu la réponse', async () => {
  await jouer(0, 'e4')
  const r = await jouer(0, 'd4')
  assert.equal(r.status, 409)
  assert.equal(ligne!.moves, 'e4 e5')
})

test('on ne revient pas en arrière, et on ne saute pas de coup', async () => {
  ligne!.moves = 'e4 e5 Nf3 Nc6'
  assert.equal((await jouer(0, 'e4')).status, 409)
  assert.equal((await jouer(6, 'Bc4')).status, 409)
  // Jouer à la place de l'ordinateur.
  assert.equal((await jouer(3, 'Nc6')).status, 409)
  assert.equal(appels.length, 0)
})

test('un coup illégal est refusé', async () => {
  assert.equal((await jouer(0, 'Qh5')).raison, 'coup-illegal')
})

test('avec les Noirs, l’ordinateur ouvre, une seule fois', async () => {
  ligne!.playerColor = 'b'
  moteur = () => Response.json({ uci: 'd2d4' })
  assert.equal((await jouer(0)).coup, 'd4')
  moteur = () => Response.json({ uci: 'e2e4' })
  assert.equal((await jouer(0)).coup, 'd4')
})

test('deux demandes simultanées reçoivent la réponse rangée la première', async () => {
  doublee = 'e4 c5'
  const r = await jouer(0, 'e4')
  assert.equal(r.coup, 'c5')
  assert.equal(ligne!.moves, 'e4 c5')
})

test('le moteur muet ne fait pas avancer la partie', async () => {
  moteur = () => Response.json({ error: 'file pleine' }, { status: 429 })
  assert.equal((await jouer(0, 'e4')).status, 503)
  assert.equal(ligne!.moves, '')
})

test('un mat du joueur clôt la partie sans déranger le moteur', async () => {
  ligne!.moves = 'e4 e5 Bc4 Nc6 Qh5 Nf6'
  const r = await jouer(6, 'Qxf7#')
  assert.deepEqual(r, { status: 200, ok: true, coup: null, uci: null })
  assert.equal(appels.length, 0)
})

test('une partie remplacée, ou sans compte, ne répond plus', async () => {
  assert.equal((await jouer(0, 'e4', '00000000-0000-4000-8000-000000000000')).status, 409)
  session.utilisateur = null
  assert.equal((await jouer(0, 'e4')).status, 401)
})

test('contre Maia, la réponse vient de Maia, à son Elo', async () => {
  ligne!.human = true
  ligne!.moves = 'a3 a6 b3 b6 c3 c6 d3 d6'
  moteur = () => Response.json({ uci: 'e7e6' })
  assert.equal((await jouer(8, 'e3')).coup, 'e6')
  assert.match(appels[0]!.url, /\/maia$/)
  assert.equal(appels[0]!.corps.elo, botLevel(10).elo)
})

// ── Côté téléphone ──────────────────────────────────────────────────────────

test('une coupure de réseau se rattrape, un refus net non', async () => {
  const signal = new AbortController().signal
  const demande = { partie: PARTIE, moves: ['e4'], signal }
  let essais = 0
  moteur = () => {
    if (++essais < 3) throw new TypeError('fetch failed')
    return Response.json({ uci: 'e7e5' })
  }
  assert.equal(await demanderCoupClasse(demande, { pauseMs: 1 }), 'e7e5')
  assert.equal(essais, 3)
  assert.deepEqual(appels[0]!.corps, { partie: PARTIE, ply: 0, coup: 'e4' })

  appels = []
  moteur = () => Response.json({}, { status: 409 })
  assert.equal(await demanderCoupClasse(demande, { pauseMs: 1 }), null)
  assert.equal(appels.length, 1)
})

test('un serveur qui ne revient pas finit par rendre la main', async () => {
  moteur = () => new Response('', { status: 502 })
  const signal = new AbortController().signal
  const debut = Date.now()
  assert.equal(
    await demanderCoupClasse({ partie: PARTIE, moves: [], signal }, { pauseMs: 5, patienceMs: 40 }),
    null,
  )
  assert.ok(Date.now() - debut < 1000)
})
