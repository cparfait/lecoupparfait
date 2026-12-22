/**
 * L'état de la sauvegarde affiché dans l'administration : le vert ne doit
 * s'allumer que pour une sauvegarde récente et attestée.
 */

import { strict as assert } from 'node:assert'
import { mkdtemp, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { lireSauvegarde } from '../src/lib/server/sauvegarde.ts'

const dossier = await mkdtemp(join(tmpdir(), 'sauvegarde-'))
const chemin = join(dossier, 'derniere.json')

const DATE = '2026-12-22T03:00:00Z'
const apres = (heures: number) => Date.parse(DATE) + heures * 3600 * 1000
const AUCUNE = { recente: false, date: null, octets: null }

test('une sauvegarde du jour est récente', async () => {
  await writeFile(chemin, `{"date":"${DATE}","octets":52428800}\n`)
  assert.deepEqual(await lireSauvegarde(chemin, apres(25)), {
    recente: true,
    date: '2026-12-22T03:00:00.000Z',
    octets: 52428800,
  })
})

test('passé 26 heures, elle ne l’est plus, mais sa date reste affichée', async () => {
  await writeFile(chemin, `{"date":"${DATE}","octets":52428800}\n`)
  const etat = await lireSauvegarde(chemin, apres(27))
  assert.equal(etat.recente, false)
  assert.equal(etat.date, '2026-12-22T03:00:00.000Z')
})

test('sans fichier, sans réglage ou sans contenu valable, aucune sauvegarde', async () => {
  assert.deepEqual(await lireSauvegarde(join(dossier, 'absent.json')), AUCUNE)
  assert.deepEqual(await lireSauvegarde(''), AUCUNE)
  for (const contenu of [
    '',
    'null',
    '{"date":"hier","octets":12}',
    `{"date":"${DATE}","octets":0}`,
  ]) {
    await writeFile(chemin, contenu)
    assert.deepEqual(await lireSauvegarde(chemin, apres(1)), AUCUNE, contenu)
  }
})
