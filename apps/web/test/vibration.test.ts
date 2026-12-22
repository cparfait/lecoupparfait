/** Les vibrations des coups et les langues proposées. */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { languesProposees } from '../src/lib/i18n/langues.ts'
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

test('une langue sans traduction ne se propose pas, sauf à qui l’a déjà choisie', () => {
  const codes = (courante?: string) => languesProposees(courante).map((langue) => langue.code)
  assert.ok(codes().includes('fr') && codes().includes('en') && codes().includes('ar'))
  assert.ok(!codes().includes('ko'))
  assert.ok(codes('ko').includes('ko'))
})
