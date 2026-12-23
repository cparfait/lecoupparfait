/**
 * La colonne du jour.
 *
 * Ce qu'on garantit : huit cases quoi qu'il arrive, des positions de réserve
 * qui existent toutes et dont la question a une réponse, et jamais deux fois la
 * même dans une journée.
 */

import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import { Chess } from 'chess.js'
import {
  CASES,
  GESTES_SUIVANTS,
  MATS,
  PREMIERS_GESTES,
  composer,
  coteDePuzzle,
  depuisUneErreur,
  depuisUneLecon,
  depuisUnPuzzle,
  enReserve,
  juger,
} from '../src/lib/colonne/colonne.ts'
import { puzzleVersPartie } from '../src/lib/apprendre/palier.ts'

for (const reference of [...PREMIERS_GESTES, ...GESTES_SUIVANTS, ...MATS]) {
  test(`${reference[0]} ${reference[1]} : la réserve existe et se résout`, () => {
    const exercice = depuisUneLecon(reference)
    assert.ok(exercice)
    const [tour] = exercice.suite
    for (const uci of tour!.joueur) assert.equal(juger(exercice.fen, tour!, uci)?.juste, true)
  })
}

test('« mat en un coup » : la position en contient un, et tous sont acceptés', () => {
  for (const reference of MATS) {
    const { fen, suite } = depuisUneLecon(reference)!
    const mats = new Chess(fen, { skipValidation: true })
      .moves({ verbose: true })
      .filter((coup) => coup.san.endsWith('#'))
    assert.ok(mats.length > 0, reference[0])
    for (const coup of mats) {
      assert.deepEqual(juger(fen, suite[0]!, `${coup.from}${coup.to}`), {
        juste: true,
        fen: coup.after,
        mat: true,
      })
    }
  }
})

test('huit cases sans réseau, jamais deux fois la même, un mat pour finir', () => {
  for (const elo of [null, 400, 900, 1800]) {
    for (let j = 1; j <= 31; j++) {
      const jour = `2027-01-${String(j).padStart(2, '0')}`
      for (const erreurs of [0, 1, 5]) {
        const cases = composer({ jour, elo, erreurs }).map(enReserve)
        assert.equal(cases.length, CASES)
        assert.equal(new Set(cases.map((c) => c.fen)).size, CASES, `${jour} ${elo} ${erreurs}`)
        assert.equal(cases.at(-1)!.question, 'matUn')
      }
    }
  }
})

test('deux jours de suite ne commencent pas pareil', () => {
  for (const elo of [null, 1200]) {
    const [lundi, mardi] = ['2027-01-04', '2027-01-05'].map((jour) =>
      composer({ jour, elo }).map((r) => enReserve(r).id),
    )
    assert.notDeepEqual(lundi, mardi)
  }
})

test('deux erreurs au plus, et jamais sur la case du mat', () => {
  const cases = composer({ jour: '2027-01-04', elo: 1200, erreurs: 50 })
  assert.equal(cases.filter((c) => c.genre === 'erreur').length, 2)
  assert.notEqual(cases.at(-1)!.genre, 'erreur')
})

test('la cote demandée correspond au niveau retenu', () => {
  assert.equal(coteDePuzzle(null), 500)
  assert.ok(Math.abs(puzzleVersPartie(coteDePuzzle(1200)) - 1200) <= 1)
})

test('un puzzle commence après le coup de l’adversaire', () => {
  const exercice = depuisUnPuzzle(
    {
      id: 'x',
      // 1.e4 e5 2.Fc4 Cc6 3.Dh5, et les Noirs jouent Cf6 : mat du berger.
      fen: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3',
      moves: ['g8f6', 'h5f7'],
      themes: ['mateIn1', 'short'],
    },
    'mateIn1',
  )!
  assert.equal(exercice.question, 'matUn')
  assert.deepEqual(exercice.dernier, { from: 'g8', to: 'f6' })
  assert.deepEqual(exercice.suite, [{ joueur: ['h5f7'], reponse: undefined }])
  assert.equal(juger(exercice.fen, exercice.suite[0]!, 'h5f7')?.mat, true)
  assert.equal(juger(exercice.fen, exercice.suite[0]!, 'h5e5')?.juste, false)
  assert.equal(juger(exercice.fen, exercice.suite[0]!, 'h5a1'), null)
})

test('une ligne abîmée est refusée d’avance', () => {
  const fen = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'
  assert.equal(depuisUnPuzzle({ id: 'x', fen, moves: ['e2e4', 'e2e4'], themes: [] }), null)
  assert.equal(depuisUnPuzzle({ id: 'x', fen, moves: ['e2e4'], themes: [] }), null)
})

test('une erreur accepte ses autres bons coups', () => {
  const erreur = depuisUneErreur({
    id: 'x',
    fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    bestUci: 'e2e4',
    accepted: ['d2d4'],
  })
  assert.equal(juger(erreur.fen, erreur.suite[0]!, 'd2d4')?.juste, true)
  assert.equal(juger(erreur.fen, erreur.suite[0]!, 'a2a3')?.juste, false)
})
