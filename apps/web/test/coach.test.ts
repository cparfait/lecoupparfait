/**
 * `/api/coach` : suivre un compte, le corriger, l'arrêter, lire le bilan.
 *
 * Chess.com et Lichess sont simulés ; l'analyse elle-même n'a pas lieu ici.
 */

import { strict as assert } from 'node:assert'
import { after, beforeEach, test } from 'node:test'
import { installerFausseBase, type FausseBase, type Operation } from './support/base.ts'
import { joueur, session, simulerSession } from './support/session.ts'

simulerSession()

const { GET, POST, DELETE } = await import('../src/app/api/coach/route.ts')

const vraiFetch = globalThis.fetch
let statut = 200
globalThis.fetch = (async () => new Response('', { status: statut })) as typeof fetch
after(() => {
  globalThis.fetch = vraiFetch
})

let base: FausseBase
let reponses: Record<string, unknown[]>
let rang = 0

beforeEach(() => {
  // Un compte neuf à chaque test : le rythme se compte par compte.
  session.utilisateur = joueur(`suivi-${rang++}`)
  statut = 200
  reponses = {}
  base = installerFausseBase((op: Operation) =>
    op.type === 'select' && op.table ? (reponses[op.table] ?? []) : [],
  )
})

function envoyer(corps: unknown, methode: 'POST' | 'DELETE' = 'POST') {
  const requete = new Request('http://test/api/coach', {
    method: methode,
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(corps),
  })
  return methode === 'POST' ? POST(requete) : DELETE(requete)
}
const lire = () => GET(new Request('http://test/api/coach?jour=2026-12-22'))

test('sans compte, rien n’est lu ni écrit', async () => {
  session.utilisateur = null
  assert.equal((await lire()).status, 401)
  assert.equal((await envoyer({ source: 'lichess', pseudo: 'Moi' })).status, 401)
  assert.equal((await envoyer({ source: 'lichess' }, 'DELETE')).status, 401)
  assert.equal(base.operations.length, 0)
})

test('suivre un compte repart de zéro et le met en tête de file', async () => {
  assert.equal((await envoyer({ source: 'lichess', pseudo: ' Moi_64 ' })).status, 200)
  const [ecriture] = base.sur('insert', 'coach_follows')
  const valeurs = ecriture?.values as Record<string, unknown>
  assert.equal(valeurs.username, 'Moi_64')
  assert.equal(valeurs.source, 'lichess')
  assert.equal(valeurs.lastGameAt, null)
  assert.ok((valeurs.nextCheckAt as Date).getTime() <= Date.now())
})

test('un pseudo inconnu du service est refusé, une panne ne l’est pas', async () => {
  statut = 404
  assert.equal((await envoyer({ source: 'chesscom', pseudo: 'Persone' })).status, 404)
  assert.equal(base.sur('insert', 'coach_follows').length, 0)
  statut = 503
  assert.equal((await envoyer({ source: 'chesscom', pseudo: 'Personne' })).status, 200)
  assert.equal(base.sur('insert', 'coach_follows').length, 1)
})

test('une adresse glissée dans le pseudo ne part nulle part', async () => {
  assert.equal((await envoyer({ source: 'chesscom', pseudo: '../../admin' })).status, 400)
  assert.equal((await envoyer({ source: 'ailleurs', pseudo: 'Moi' })).status, 400)
  assert.equal(base.operations.length, 0)
})

test('arrêter n’efface que le suivi, pas les analyses', async () => {
  assert.equal((await envoyer({ source: 'lichess' }, 'DELETE')).status, 200)
  assert.deepEqual(
    base.operations.map((op) => op.type),
    ['delete'],
  )
})

test('la lecture rend l’état, le bilan du bon camp, et réveille le coach', async () => {
  reponses = {
    coach_follows: [
      { source: 'chesscom', username: 'Moi', pending: 2, problem: null, lastCheckedAt: null },
      {
        source: 'lichess',
        username: 'Mo',
        pending: 0,
        problem: 'introuvable',
        lastCheckedAt: null,
      },
    ],
    saved_analyses: [
      {
        id: 'a1',
        source: 'chesscom',
        whiteName: 'Lui',
        blackName: 'Moi',
        result: '0-1',
        lecteur: 'b',
        accuracyWhite: 40,
        accuracyBlack: 81.4,
        phases: [{ phase: 'opening', moves: 12, accuracy: 90, mistakes: 2 }],
      },
    ],
    mistake_reviews: [{ n: 5 }],
  }
  const reponse = await lire()
  assert.equal(reponse.status, 200)
  const etat = await reponse.json()
  assert.deepEqual(
    etat.suivis.map((s: { etat: string }) => s.etat),
    ['analyse', 'introuvable'],
  )
  assert.equal(etat.bilan.gagnees, 1)
  assert.equal(etat.bilan.precision, 81)
  assert.deepEqual(etat.parties, [
    {
      id: 'a1',
      source: 'chesscom',
      adversaire: 'Lui',
      issue: 'gagnee',
      precision: 81,
      fautes: 2,
    },
  ])
  assert.equal(etat.aRevoir, 5)
  assert.equal(base.sur('update', 'coach_follows').length, 1)
})
