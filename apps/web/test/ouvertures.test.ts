/**
 * L'entraînement aux ouvertures : ce qu'une séance propose, ce qu'un passage
 * change, et ce que `/api/ouvertures` range sur le compte.
 */

import { strict as assert } from 'node:assert'
import { beforeEach, test } from 'node:test'
import { installerFausseBase, type FausseBase, type Operation } from './support/base.ts'
import { joueur, session, simulerSession } from './support/session.ts'
import {
  apresPassage,
  avancement,
  echeanceDe,
  estSue,
  fusionner,
  lireEntrees,
  seanceDuJour,
  type Etat,
} from '../src/lib/ouvertures/entrainement.ts'
import { variantesDe } from '../src/lib/ouvertures/variantes.ts'

simulerSession()
const { POST } = await import('../src/app/api/ouvertures/route.ts')

const [premiere, deuxieme] = variantesDe('italienne') as [
  ReturnType<typeof variantesDe>[number],
  ReturnType<typeof variantesDe>[number],
]
/** Midi, heure locale : les jours se comptent dans le fuseau du joueur. */
const midi = (jour: number) => new Date(2026, 8, jour, 12)
const entree = (id: string, boite: number, maj: Date, essais = 1) => ({
  id,
  boite,
  essais,
  maj: maj.toISOString(),
})
const choisie = entree('italienne', 1, midi(1), 0)

let base: FausseBase
let lignes: unknown[]
beforeEach(() => {
  session.utilisateur = joueur('ouvre')
  lignes = []
  base = installerFausseBase((op: Operation) => (op.type === 'select' ? lignes : []))
})

const envoyer = (entrees: unknown) =>
  POST(
    new Request('http://test/api/ouvertures', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ entrees }),
    }),
  )

test('une ouverture non choisie ne propose rien', () => {
  assert.deepEqual(seanceDuJour({}, '2026-09-01'), [])
})

test('les variantes dues passent avant les nouvelles, et rien avant l’heure', () => {
  const etat: Etat = {
    italienne: choisie,
    [deuxieme.id]: entree(deuxieme.id, 2, midi(1)),
  }
  assert.ok(!seanceDuJour(etat, '2026-09-02').some((v) => v.id === deuxieme.id))
  assert.equal(seanceDuJour(etat, '2026-09-03')[0]!.id, deuxieme.id)
})

test('rejouée à chaque échéance, une variante finit sue ; le même soir, non', () => {
  let etat: Etat = { italienne: choisie }
  etat = fusionner(etat, [apresPassage(etat, premiere, true, midi(1))!])
  assert.equal(etat[premiere.id]!.boite, 1)
  assert.equal(apresPassage(etat, premiere, true, midi(1)), null)

  for (const jour of [2, 4, 8, 16]) {
    assert.equal(estSue(etat, premiere), false)
    etat = fusionner(etat, [apresPassage(etat, premiere, true, midi(jour))!])
  }
  assert.equal(estSue(etat, premiere), true)
  assert.equal(echeanceDe(etat, premiere), '2026-10-02')
  assert.ok(avancement(etat, 'italienne') > 0)
})

test('manquée, elle retombe dans la première boîte', () => {
  const etat: Etat = { [premiere.id]: entree(premiere.id, 4, midi(1)) }
  assert.equal(apresPassage(etat, premiere, false, midi(20))!.boite, 1)
})

test('entre deux appareils, le plus récent l’emporte', () => {
  const etat: Etat = { [premiere.id]: entree(premiere.id, 3, midi(5)) }
  assert.equal(fusionner(etat, [entree(premiere.id, 1, midi(2))])[premiere.id]!.boite, 3)
  assert.equal(fusionner(etat, [entree(premiere.id, 1, midi(6))])[premiere.id]!.boite, 1)
})

test('ce qui est inconnu ou hors bornes est écarté', () => {
  const lues = lireEntrees([
    entree('inconnue', 1, midi(1)),
    entree(premiere.id, 6, midi(1)),
    entree(premiere.id, 0, midi(1)),
    { ...entree(deuxieme.id, 2, midi(1)), maj: 'hier' },
    null,
    choisie,
  ])
  assert.deepEqual(
    lues.map((e) => e.id),
    ['italienne'],
  )
  assert.deepEqual(lireEntrees('non'), [])
})

test('sans compte, rien n’est écrit', async () => {
  session.utilisateur = null
  assert.equal((await envoyer([choisie])).status, 401)
  assert.equal(base.operations.length, 0)
})

test('les entrées sont rangées, une date future ramenée à maintenant', async () => {
  lignes = [
    {
      lessonId: `ouverture:${deuxieme.id}`,
      stepsCompleted: 2,
      attempts: 3,
      updatedAt: midi(3),
    },
  ]
  const reponse = await envoyer([entree(premiere.id, 5, new Date(Date.now() + 9e9))])
  assert.equal(reponse.status, 200)

  const rangees = base.sur('insert', 'lesson_progress')[0]!.values as Array<{
    lessonId: string
    completed: boolean
    updatedAt: Date
  }>
  assert.equal(rangees[0]!.lessonId, `ouverture:${premiere.id}`)
  assert.equal(rangees[0]!.completed, true)
  assert.ok(rangees[0]!.updatedAt.getTime() <= Date.now())
  assert.deepEqual((await reponse.json()).entrees, [entree(deuxieme.id, 2, midi(3), 3)])
})

test('une liste vide ne fait que lire', async () => {
  assert.equal((await envoyer([])).status, 200)
  assert.equal(base.sur('insert', 'lesson_progress').length, 0)
})
