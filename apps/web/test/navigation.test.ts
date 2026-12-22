/**
 * Les groupes des rubriques de `lib/navigation.ts`.
 *
 * Le menu et la page d'une rubrique groupée n'affichent que les entrées
 * rangées dans un groupe connu : une entrée ajoutée sans groupe, ou avec un
 * groupe mal orthographié, disparaîtrait sans bruit de partout sauf du bas des
 * pages. On vérifie aussi que les entrées d'un groupe se suivent, pour que
 * l'ordre de `entrees` reste l'ordre de lecture.
 */

import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import { entreesParGroupe, estActif, ONGLETS, SECTIONS } from '../src/lib/navigation.ts'

const GROUPEES = SECTIONS.filter((section) => section.groupes?.length)

test('au moins une rubrique est groupée', () => {
  assert.ok(GROUPEES.length > 0)
})

for (const section of GROUPEES) {
  test(`${section.id} : chaque entrée appartient à un groupe déclaré`, () => {
    const ids = new Set(section.groupes?.map((groupe) => groupe.id))
    for (const entree of section.entrees) {
      assert.ok(entree.groupe && ids.has(entree.groupe), `${entree.href} sans groupe connu`)
    }
    const rangees = entreesParGroupe(section).flatMap((g) => g.entrees)
    assert.equal(rangees.length, section.entrees.length)
  })

  test(`${section.id} : les entrées d'un groupe se suivent, dans l'ordre des groupes`, () => {
    const ordre = section.groupes?.map((groupe) => groupe.id) ?? []
    const vus = section.entrees.map((entree) => ordre.indexOf(entree.groupe ?? ''))
    assert.deepEqual(
      vus,
      [...vus].sort((a, b) => a - b),
    )
  })

  test(`${section.id} : un seul groupe mis en avant`, () => {
    assert.ok((section.groupes?.filter((groupe) => groupe.enAvant).length ?? 0) <= 1)
  })
}

/* Trois onglets portent toute l'application : une page qui n'en allumerait
   aucun laisserait le joueur sans savoir où il est, deux le lui diraient mal. */
for (const entree of SECTIONS.flatMap((section) => section.entrees)) {
  test(`${entree.href} allume un onglet, et un seul`, () => {
    const allumes = ONGLETS.filter((onglet) => estActif(onglet, entree.href.split(/[?#]/)[0] ?? ''))
    assert.equal(allumes.length, 1, allumes.map((o) => o.href).join(', ') || 'aucun')
  })
}
