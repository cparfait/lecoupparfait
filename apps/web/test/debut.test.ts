/**
 * Le parcours des débutants, joué en entier.
 *
 * Ce qu'on garantit : suivre les flèches mène toujours à la victoire, d'où que
 * l'on parte et quoi que réponde le roi.
 */

import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import { Chess } from 'chess.js'
import type { Square } from 'chess.js'
import { ETAPES, traitAuxBlancs, versUneEtoile } from '../src/lib/debut/parcours.ts'
import { conseil, juger, reponseDuRoi } from '../src/lib/debut/finale.ts'

const etape = (id: string) => ETAPES.find((e) => e.id === id)!

for (const e of ETAPES.filter((e) => e.genre === 'etoiles')) {
  test(`${e.id} : les flèches ramassent toutes les étoiles`, () => {
    let fen = e.fen
    let restantes = [...e.etoiles!]
    let coups = 0
    while (restantes.length > 0) {
      const coup = versUneEtoile(fen, restantes)
      assert.ok(coup, `aucun chemin depuis ${fen}`)
      const plateau = new Chess(fen, { skipValidation: true })
      plateau.move(coup)
      fen = traitAuxBlancs(plateau.fen())
      restantes = restantes.filter((c) => c !== coup.to)
      assert.ok(++coups <= 3, 'trois coups au plus')
    }
  })
}

test('le pion ne peut que prendre : aucune impasse', () => {
  const plateau = new Chess(etape('pion').fen, { skipValidation: true })
  assert.deepEqual(plateau.moves(), ['exd6'])
})

test('le mat à trouver est unique', () => {
  const plateau = new Chess(etape('mat').fen)
  const mats = plateau.moves({ verbose: true }).filter((m) => juger(m.after) === 'mat')
  assert.deepEqual(
    mats.map((m) => m.san),
    ['Rh8#'],
  )
})

test('la partie : les flèches matent en peu de coups', () => {
  const plateau = new Chess(etape('victoire').fen)
  let coups = 0
  for (;;) {
    plateau.move(conseil(plateau.fen())!)
    coups++
    if (plateau.isCheckmate()) break
    assert.ok(coups < 12, `toujours pas mat après ${coups} coups`)
    plateau.move(reponseDuRoi(plateau.fen())!)
  }
  assert.ok(coups >= 3, 'une partie, pas un exercice')
})

test('la partie : les flèches matent depuis n’importe où', () => {
  // Pseudo-hasard à graine : un échec doit pouvoir se rejouer.
  let graine = 7
  const tirer = (n: number) => {
    graine = (graine * 1103515245 + 12345) & 0x7fffffff
    return Math.floor((graine / 0x80000000) * n)
  }
  for (let essai = 0; essai < 25; essai++) {
    const plateau = new Chess(etape('victoire').fen)
    // Le débutant joue au hasard, sans perdre ni pièce ni partie…
    for (let i = 0; i < 8; i++) {
      const sains = plateau.moves({ verbose: true }).filter((m) => juger(m.after) === 'bon')
      plateau.move(sains[tirer(sains.length)]!)
      plateau.move(reponseDuRoi(plateau.fen())!)
    }
    // … puis suit les flèches, le roi fuyant ou jouant n'importe quoi.
    let coups = 0
    for (;;) {
      const coup = conseil(plateau.fen())
      assert.ok(coup, `aucun conseil pour ${plateau.fen()}`)
      plateau.move(coup)
      if (plateau.isCheckmate()) break
      assert.ok(++coups < 25, `on tourne en rond : ${plateau.fen()}`)
      const reponses = plateau.moves({ verbose: true })
      plateau.move(essai % 2 ? reponses[tirer(reponses.length)]! : reponseDuRoi(plateau.fen())!)
    }
  }
})

test('pat et tour en prise sont reconnus', () => {
  assert.equal(juger('7k/R7/8/8/8/8/8/4K1R1 b - - 0 1'), 'pat')
  assert.equal(juger('8/8/4k3/4R3/8/8/8/R3K3 b - - 0 1'), 'tourPerdue')
  assert.equal(juger('8/8/4k3/8/R7/8/8/4K2R b - - 0 1'), 'bon')
})

test('les cases barrées le sont vraiment', () => {
  const { fen, barrees } = etape('mat')
  const plateau = new Chess(fen)
  for (const c of barrees!) assert.ok(plateau.isAttacked(c as Square, 'w'), c)
})
