/** Les règles du duel de puzzles : phases, jugement des coups, vainqueur. */

import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import {
  DUREE_DUEL_S,
  issueDuDuel,
  MARGE_RESEAU_MS,
  phaseDeDuel,
  puzzleResolu,
  type PuzzleDeDuel,
} from '../src/duel.ts'

const T = Date.UTC(2026, 11, 22, 20)
const duel = (champs: Partial<Parameters<typeof phaseDeDuel>[0]> = {}) => ({
  status: 'accepted',
  startsAt: new Date(T) as Date | null,
  expiresAt: new Date(T + 60_000),
  tousFinis: false,
  ...champs,
})

test('avant le départ : invitation, attente, refus, expiration', () => {
  assert.equal(phaseDeDuel(duel({ status: 'pending', startsAt: null }), T), 'invitation')
  assert.equal(phaseDeDuel(duel({ startsAt: null }), T), 'attente')
  assert.equal(phaseDeDuel(duel({ status: 'declined', startsAt: null }), T), 'refuse')
  assert.equal(phaseDeDuel(duel({ startsAt: null }), T + 60_000), 'expire')
})

test('après le départ, l’échéance de l’invitation ne compte plus', () => {
  assert.equal(phaseDeDuel(duel(), T - 1), 'compte')
  assert.equal(phaseDeDuel(duel(), T), 'jeu')
  assert.equal(phaseDeDuel(duel(), T + 90_000), 'jeu')
  assert.equal(phaseDeDuel(duel({ tousFinis: true }), T + 90_000), 'fini')
  const fin = T + DUREE_DUEL_S * 1000 + MARGE_RESEAU_MS
  assert.equal(phaseDeDuel(duel(), fin - 1), 'jeu')
  assert.equal(phaseDeDuel(duel(), fin), 'fini')
})

/** Mat du couloir en un, après un coup de roi noir. */
const COULOIR: PuzzleDeDuel = {
  id: 'couloir',
  fen: '7k/5ppp/8/8/8/8/5PPP/R3R1K1 b - - 0 1',
  moves: ['h8g8', 'a1a8'],
  rating: 600,
}

test('la solution est acceptée, un autre coup refusé', () => {
  assert.equal(puzzleResolu(COULOIR, ['a1a8']), true)
  assert.equal(puzzleResolu(COULOIR, ['a1a7']), false)
  assert.equal(puzzleResolu(COULOIR, ['a1h8']), false)
  assert.equal(puzzleResolu(COULOIR, ['zz']), false)
  assert.equal(puzzleResolu(COULOIR, []), false)
})

test('un mat par un autre chemin résout aussi', () => {
  assert.equal(puzzleResolu(COULOIR, ['e1e8']), true)
})

test('une solution à moitié jouée ne compte pas', () => {
  const deuxTemps: PuzzleDeDuel = {
    id: 'deux',
    fen: 'r6k/5ppp/8/8/8/8/4RPPP/4R1K1 b - - 0 1',
    moves: ['h8g8', 'e2e8', 'a8e8', 'e1e8'],
    rating: 900,
  }
  assert.equal(puzzleResolu(deuxTemps, ['e2e8']), false)
  assert.equal(puzzleResolu(deuxTemps, ['e2e8', 'e1e8']), true)
})

test('une sous-promotion exige la bonne pièce', () => {
  const sousPromotion: PuzzleDeDuel = {
    id: 'cavalier',
    fen: '8/2P2k2/8/8/8/8/8/K7 b - - 0 1',
    moves: ['f7e7', 'c7c8n'],
    rating: 1500,
  }
  assert.equal(puzzleResolu(sousPromotion, ['c7c8n']), true)
  assert.equal(puzzleResolu(sousPromotion, ['c7c8q']), false)
  assert.equal(puzzleResolu(sousPromotion, ['c7c8']), false)
})

test('le vainqueur : les puzzles, puis les erreurs', () => {
  assert.equal(issueDuDuel({ resolus: 7, erreurs: 3 }, { resolus: 5, erreurs: 0 }), 'gagne')
  assert.equal(issueDuDuel({ resolus: 5, erreurs: 2 }, { resolus: 5, erreurs: 1 }), 'perdu')
  assert.equal(issueDuDuel({ resolus: 5, erreurs: 1 }, { resolus: 5, erreurs: 1 }), 'nul')
})
