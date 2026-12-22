/** Les vibrations des coups et les langues proposées. */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { CODES_LANGUES, languesProposees } from '../src/lib/i18n/langues.ts'
import { CHARGEURS } from '../src/lib/i18n/langues/chargeurs.ts'
import { contexteDuSan } from '../src/lib/sound.ts'
import { motifDuCoup } from '../src/lib/vibration.ts'

const duree = (san: string) => motifDuCoup(contexteDuSan(san)).reduce((a, b) => a + b, 0)

test('plus le coup compte, plus il se sent', () => {
  assert.ok(duree('e4') < duree('exd5'))
  assert.ok(duree('exd5') < duree('Qh5+'))
  assert.ok(duree('Qh5+') < duree('Qxf7#'))
})

test('une prise qui donne échec se sent comme un échec', () => {
  assert.deepEqual(motifDuCoup(contexteDuSan('Bxf7+')), motifDuCoup(contexteDuSan('Bb5+')))
})

test('chaque langue proposée est traduite, et aucune du registre ne manque', () => {
  const proposees = languesProposees().map((langue) => langue.code)
  // Le français et l'anglais vivent hors de `langues/` : ils n'ont pas de chargeur.
  for (const code of proposees) assert.ok(code === 'fr' || code === 'en' || code in CHARGEURS)
  assert.deepEqual(proposees, CODES_LANGUES)
})
