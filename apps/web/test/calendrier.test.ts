/**
 * Le calendrier de la page « Moi ».
 *
 * Les jours arrivent de deux sources, l'appareil et le compte. La réunion ne
 * doit perdre ni une dame ni une journée, dans un sens comme dans l'autre.
 */

import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import { JOURS_DU_CALENDRIER } from '../src/lib/daily/jours.ts'
import { joursDuCalendrier, reunirJours } from '../src/lib/daily/quotidien.ts'

test('le calendrier finit aujourd’hui et compte ses jours sans trou', () => {
  const jours = joursDuCalendrier('2026-03-02')
  assert.equal(jours.length, JOURS_DU_CALENDRIER)
  assert.equal(jours.at(-1), '2026-03-02')
  assert.equal(jours.at(-2), '2026-03-01')
  assert.equal(jours.at(-3), '2026-02-28')
  assert.equal(new Set(jours).size, jours.length)
})

test('une dame gagnée d’un côté reste une dame', () => {
  const pion = [{ jour: '2026-03-01', dame: false }]
  const dame = [{ jour: '2026-03-01', dame: true }]
  assert.deepEqual(reunirJours(pion, dame), dame)
  assert.deepEqual(reunirJours(dame, pion), dame)
})

test('chaque source apporte ses jours', () => {
  const reunis = reunirJours(
    [{ jour: '2026-03-01', dame: false }],
    [{ jour: '2026-02-28', dame: true }],
  )
  assert.deepEqual(reunis.map((j) => j.jour).sort(), ['2026-02-28', '2026-03-01'])
})
