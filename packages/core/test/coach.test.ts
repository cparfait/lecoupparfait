/** Le bilan du coach : ce qu'il additionne, et surtout quand il se tait. */

import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import { bilanDuCoach, type PartieSuivie } from '../src/coach.ts'

const phase = (nom: 'opening' | 'middlegame' | 'endgame', accuracy: number, moves = 10) => ({
  phase: nom,
  moves,
  accuracy,
  mistakes: 1,
})

function partie(plus: Partial<PartieSuivie> = {}): PartieSuivie {
  return { result: '1-0', camp: 'w', accuracy: 80, phases: [], ...plus }
}

test('les résultats se comptent du côté du joueur', () => {
  const bilan = bilanDuCoach([
    partie(),
    partie({ camp: 'b' }),
    partie({ result: '1/2-1/2', accuracy: 71 }),
    partie({ result: '*', accuracy: null }),
  ])
  assert.deepEqual(
    [bilan.parties, bilan.gagnees, bilan.perdues, bilan.nulles, bilan.precision],
    [4, 1, 1, 1, 77],
  )
})

test('la phase à travailler se juge à son barème, pas à la plus basse précision', () => {
  // 75 en ouverture est faible, 72 en finale est honorable.
  const phases = [phase('opening', 75), phase('middlegame', 86), phase('endgame', 72)]
  const bilan = bilanDuCoach([partie({ phases }), partie({ phases }), partie({ phases })])
  assert.equal(bilan.aTravailler, 'opening')
})

test('trop peu de parties : des chiffres, pas de conseil', () => {
  const phases = [phase('opening', 40)]
  const bilan = bilanDuCoach([partie({ phases }), partie({ phases })])
  assert.equal(bilan.phases.length, 1)
  assert.equal(bilan.aTravailler, null)
})

test('un joueur précis partout ne se voit inventer aucune faiblesse', () => {
  const phases = [phase('opening', 90), phase('middlegame', 92)]
  assert.equal(
    bilanDuCoach([partie({ phases }), partie({ phases }), partie({ phases })]).aTravailler,
    null,
  )
})

test('une phase à peine jouée n’est pas notée, et les coups pèsent leur nombre', () => {
  const bilan = bilanDuCoach([
    partie({ phases: [phase('middlegame', 90, 30), phase('endgame', 20, 4)] }),
    partie({ phases: [phase('middlegame', 50, 10)] }),
  ])
  assert.deepEqual(
    bilan.phases.map((p) => [p.phase, p.accuracy, p.moves]),
    [['middlegame', 80, 40]],
  )
})

test('aucune partie : un bilan vide, sans erreur', () => {
  const bilan = bilanDuCoach([])
  assert.equal(bilan.precision, null)
  assert.equal(bilan.aTravailler, null)
})
