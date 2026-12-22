import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import { BOT_LEVELS } from '../src/bots.ts'
import { jugerAdversaire, perteMoyenneMaximale } from '../src/plausibilite.ts'

const niveauDe = (elo: number) => BOT_LEVELS.find((bot) => bot.elo === elo)!.level
const coups = (...pertes: number[]) => pertes.map((perte) => ({ avant: 0, perte }))

test('plus le bot est fort, moins on lui passe', () => {
  const seuils = BOT_LEVELS.map((bot) => perteMoyenneMaximale(bot.level))
  for (let i = 1; i < seuils.length; i++) assert.ok(seuils[i]! <= seuils[i - 1]!)
})

test('un bot fort qui jette ses pièces n’est pas lui-même', () => {
  assert.equal(jugerAdversaire(niveauDe(3200), coups(300, 400, 500)), false)
})

test('une seule grosse gaffe dans une partie propre ne condamne pas', () => {
  // Mesuré : cela arrive honnêtement, jusqu'à 2400 Elo.
  const partie = coups(1000, ...Array.from({ length: 14 }, () => 30))
  assert.equal(jugerAdversaire(niveauDe(2400), partie), true)
})

test('le même jeu est normal pour un débutant', () => {
  const partie = coups(200, 350, 150, 300, 250)
  assert.equal(jugerAdversaire(niveauDe(100), partie), true)
  assert.equal(jugerAdversaire(niveauDe(1850), partie), false)
})

test('traîner une position perdue ne blanchit pas la partie', () => {
  const perdus = Array.from({ length: 80 }, () => ({ avant: -900, perte: 0 }))
  assert.equal(jugerAdversaire(niveauDe(2050), [...coups(300, 400), ...perdus]), false)
})

test('sans rien à mesurer, le doute profite au joueur', () => {
  assert.equal(jugerAdversaire(niveauDe(3200), []), true)
})
