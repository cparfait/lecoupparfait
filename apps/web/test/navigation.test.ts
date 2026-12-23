/**
 * La carte de l'application, `lib/navigation.ts`.
 *
 * Chaque page doit se trouver à un endroit, et un seul. Une entrée en double
 * ramène le « il y en a partout » d'où l'on vient ; une page oubliée n'est plus
 * atteignable, et personne ne s'en aperçoit.
 */

import { strict as assert } from 'node:assert'
import { existsSync } from 'node:fs'
import { test } from 'node:test'
import { ecranDuVolet, ecransDe, ECRANS, ongletDe, ONGLETS } from '../src/lib/navigation.ts'

const chemin = (href: string) => href.split(/[?#]/)[0] ?? href
const ADRESSES = ECRANS.flatMap((ecran) =>
  (ecran.volets ?? [ecran]).map((entree) => ({ ecran, href: entree.href })),
)

test('aucune adresse ne figure deux fois', () => {
  const vues = ADRESSES.map(({ href }) => href)
  assert.deepEqual(
    vues.filter((href, i) => vues.indexOf(href) !== i),
    [],
  )
})

test('un onglet ne montre pas plus de six écrans', () => {
  for (const onglet of ['/progresser', '/jouer', '/moi'] as const) {
    assert.ok(ecransDe(onglet).length <= 6, `${onglet} : ${ecransDe(onglet).length}`)
  }
})

for (const { ecran, href } of ADRESSES) {
  test(`${href} existe, et allume l'onglet de son écran`, () => {
    assert.ok(existsSync(new URL(`../src/app${chemin(href)}/page.tsx`, import.meta.url)))
    assert.equal(ongletDe(chemin(href)), ecran.onglet)
    if (ecran.volets) assert.equal(ecranDuVolet(chemin(href)), ecran)
  })
}

test('le premier volet est la porte de l’écran', () => {
  for (const ecran of ECRANS) {
    if (ecran.volets) assert.equal(ecran.volets[0]?.href, ecran.href)
  }
})

test('chaque onglet s’allume chez lui, et le préfixe le plus long décide', () => {
  for (const onglet of ONGLETS) assert.equal(ongletDe(onglet.href), onglet.href)
  assert.equal(ongletDe('/apprendre/tour'), '/progresser')
  assert.equal(ongletDe('/apprendre/niveau'), '/moi')
  assert.equal(ongletDe('/puzzles/duel/abc'), '/progresser')
  assert.equal(ongletDe('/jouer/partie/abc'), '/jouer')
  assert.equal(ongletDe('/jouer/regarder/marie'), '/jouer')
  assert.equal(ecranDuVolet('/puzzles/duel/abc'), null)
})
