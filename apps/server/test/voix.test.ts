/**
 * Le choix de la voix, et la liste des voix installées.
 *
 * Piper n'est pas lancé : ce qui se trompe sans bruit, c'est quelle voix lit
 * quel texte. Un accent allemand sur une phrase turque ne lève aucune erreur.
 */

import { strict as assert } from 'node:assert'
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'

const dossier = mkdtempSync(join(tmpdir(), 'voix-'))
for (const [id, family] of [
  ['fr_FR-siwis-medium', 'fr'],
  ['fr_FR-tom-medium', 'fr'],
  ['en_GB-alba-medium', 'en'],
  ['es_ES-davefx-medium', 'es'],
] as const) {
  writeFileSync(join(dossier, `${id}.onnx`), '')
  writeFileSync(join(dossier, `${id}.onnx.json`), JSON.stringify({ language: { family } }))
}
// Lu au chargement du module : à poser avant l'import.
process.env.PIPER_VOICES_DIR = dossier
const { listPiperVoices, voixPour } = await import('../src/tts/piper.ts')

test('chaque langue est lue par une voix de cette langue', async () => {
  assert.equal((await voixPour({ language: 'es' }))?.id, 'es_ES-davefx-medium')
  assert.equal((await voixPour({ language: 'en' }))?.id, 'en_GB-alba-medium')
  assert.equal((await voixPour({}))?.language, 'fr')
})

test('sans voix dans la langue, le serveur passe la main', async () => {
  assert.equal(await voixPour({ language: 'tr' }), null)
  assert.equal(await voixPour({ language: 'tr', voice: 'es_ES-davefx-medium' }), null)
})

test('la voix choisie ne vaut que pour sa langue', async () => {
  assert.equal(
    (await voixPour({ language: 'fr', voice: 'fr_FR-tom-medium' }))?.id,
    'fr_FR-tom-medium',
  )
  assert.equal(
    (await voixPour({ language: 'en', voice: 'es_ES-davefx-medium' }))?.id,
    'en_GB-alba-medium',
  )
})

test('le nom d’une voix se lit dans sa langue', async () => {
  const noms = (await listPiperVoices()).map((voix) => voix.label)
  assert.ok(noms.includes('Siwis (français, medium)'), noms.join())
  assert.ok(noms.includes('Davefx (español, medium)'), noms.join())
})

test('l’image et le script installent les mêmes voix, à la même révision', () => {
  const lire = (chemin: string) => readFileSync(new URL(chemin, import.meta.url), 'utf8')
  const voix = (texte: string) =>
    [...texte.matchAll(/\b[a-z]{2}\/[a-z]{2}_[A-Z]{2}\/\w+\/medium\/[\w-]+-medium\b/g)].map(
      ([chemin]) => chemin,
    )
  const image = lire('../Dockerfile')
  const script = lire('../../../scripts/install-piper.mjs')

  assert.ok(voix(image).length >= 11)
  assert.deepEqual(voix(image), voix(script))

  const revision = image.match(/PIPER_VOICES_REVISION=([0-9a-f]{40})/)?.[1]
  assert.ok(revision, 'la révision doit être un commit, jamais une branche')
  assert.ok(script.includes(revision))
})
