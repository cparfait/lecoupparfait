/**
 * La relecture des coups de l'ordinateur avant de classer une partie.
 *
 * Pas de Stockfish ici : l'évaluation est injectée. Ce qu'on vérifie, c'est
 * qui est jugé, sur quoi, et ce qui se passe quand une réponse manque.
 */

import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import { Chess } from 'chess.js'
import { BOT_LEVELS, type Score } from '@coupparfait/core'
import { adversaireVraisemblable } from '../src/engine/verification.ts'

const niveauDe = (elo: number) => BOT_LEVELS.find((bot) => bot.elo === elo)!.level
const FORT = niveauDe(3200)
/** Un niveau que Maia sait incarner. */
const HUMAIN = niveauDe(1450)

const VALEURS: Record<string, number> = { p: 100, n: 300, b: 300, r: 500, q: 900, k: 0 }

/** Un moteur qui compte les pièces, du point de vue des Blancs. */
async function materiel(fen: string): Promise<Score> {
  let total = 0
  for (const lettre of fen.split(' ')[0]!) {
    const valeur = VALEURS[lettre.toLowerCase()] ?? 0
    total += lettre === lettre.toLowerCase() ? -valeur : valeur
  }
  return { type: 'cp', value: total }
}

/** Chaque coup coûte `cout` au camp qui vient de jouer, à partir de zéro. */
function chaqueCoupCoute(cout: number, bot: 'w' | 'b') {
  return async (fen: string): Promise<Score> => {
    const aLui = fen.split(' ')[1] === bot
    return { type: 'cp', value: aLui ? 0 : bot === 'w' ? -cout : cout }
  }
}

const OUVERTURE = ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6']

test('des coups corrects passent, au plus haut niveau aussi', async () => {
  assert.equal(
    await adversaireVraisemblable(
      { moves: OUVERTURE, botColor: 'b', level: FORT },
      { evaluer: materiel },
    ),
    true,
  )
})

test('un bot fort qui perd trois pions par coup est démasqué, des deux côtés', async () => {
  for (const botColor of ['w', 'b'] as const) {
    assert.equal(
      await adversaireVraisemblable(
        { moves: OUVERTURE, botColor, level: FORT },
        { evaluer: chaqueCoupCoute(300, botColor) },
      ),
      false,
      botColor,
    )
  }
})

test('les gaffes du joueur ne sont pas reprochées à l’ordinateur', async () => {
  // Les Blancs, ici le joueur, perdent trois pions à chacun de leurs coups.
  const joueurGaffeur = async (fen: string): Promise<Score> => {
    const [, trait, , , , numero] = fen.split(' ')
    return { type: 'cp', value: -300 * (Number(numero) - (trait === 'w' ? 1 : 0)) }
  }
  assert.equal(
    await adversaireVraisemblable(
      { moves: OUVERTURE, botColor: 'b', level: FORT },
      { evaluer: joueurGaffeur },
    ),
    true,
  )
})

test('une répétition en position gagnante n’est pas une gaffe', async () => {
  // Le bot ne voit pas l'historique : il répète sans le savoir.
  const moves = ['Nf3', 'Nf6', 'Ng1', 'Ng8', 'Nf3', 'Nf6', 'Ng1', 'Ng8']
  const rejouee = new Chess()
  for (const san of moves) rejouee.move(san)
  assert.equal(rejouee.isThreefoldRepetition(), true)
  assert.equal(
    await adversaireVraisemblable(
      { moves, botColor: 'b', level: FORT },
      { evaluer: async () => ({ type: 'cp', value: -900 }) },
    ),
    true,
  )
})

test('un coup que Maia joue vraiment lui est pardonné', async () => {
  const partie = { moves: OUVERTURE, botColor: 'b' as const, level: HUMAIN }
  const evaluer = chaqueCoupCoute(300, 'b')
  const siens = new Map<string, string>()
  const echiquier = new Chess()
  for (const san of OUVERTURE) {
    const fen = echiquier.fen()
    const coup = echiquier.move(san)
    siens.set(fen, coup.from + coup.to)
  }

  assert.equal(await adversaireVraisemblable(partie, { evaluer }), false, 'sans Maia')
  assert.equal(
    await adversaireVraisemblable(partie, { evaluer, maia: async (fen) => siens.get(fen)! }),
    true,
  )
  assert.equal(
    await adversaireVraisemblable(partie, { evaluer, maia: async () => 'a7a6' }),
    false,
    'Maia aurait joué autre chose',
  )
})

test('Maia n’excuse pas un niveau qu’elle ne joue jamais', async () => {
  const maia = async () => assert.fail('elle n’a pas à être consultée')
  assert.equal(
    await adversaireVraisemblable(
      { moves: OUVERTURE, botColor: 'b', level: FORT },
      { evaluer: chaqueCoupCoute(300, 'b'), maia },
    ),
    false,
  )
})

test('sans réponse du moteur ou de Maia, on ne juge pas', async () => {
  const partie = { moves: OUVERTURE, botColor: 'b' as const, level: HUMAIN }
  await assert.rejects(adversaireVraisemblable(partie, { evaluer: async () => null }))
  await assert.rejects(
    adversaireVraisemblable(partie, {
      evaluer: chaqueCoupCoute(300, 'b'),
      maia: async () => null,
    }),
  )
})

test('le budget écoulé, on s’arrête et on juge ce qu’on a vu', async () => {
  let instant = 0
  let appels = 0
  const verdict = await adversaireVraisemblable(
    { moves: OUVERTURE, botColor: 'b', level: FORT },
    {
      budgetMs: 100,
      now: () => instant,
      evaluer: async () => {
        appels++
        instant += 60
        return { type: 'cp', value: 0 }
      },
    },
  )
  assert.equal(verdict, true)
  assert.equal(appels, 2, 'un seul coup relu')
})
