/**
 * L'APK publié, et ce que le site en annonce.
 *
 * La mise à jour de l'appli repose sur une seule comparaison : la version que
 * le site dit avoir publiée (`APPLI_ANDROID`) contre celle que la coque
 * installée déclare. Un écart avec le fichier servi, et les téléphones déjà
 * équipés ne se voient jamais rien proposer — ou se le voient proposer en
 * boucle, la version téléchargée ne valant pas celle annoncée.
 *
 * On lit donc la version dans l'APK lui-même. `build.gradle` peut être en
 * avance : une version s'y prépare avant d'être construite et signée.
 */

import { strict as assert } from 'node:assert'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { versionApk } from '../../../mobile/scripts/versionApk.mjs'
import { APPLI_ANDROID } from '../src/lib/appliAndroid.ts'

const gradle = readFileSync(
  new URL('../../../mobile/android/app/build.gradle', import.meta.url),
  'utf8',
)

test('le site annonce la version de l’APK qu’il sert', () => {
  const { versionCode, versionName } = versionApk(
    new URL(`../public${APPLI_ANDROID.fichier}`, import.meta.url),
  )
  assert.equal(APPLI_ANDROID.versionCode, versionCode)
  assert.equal(APPLI_ANDROID.versionName, versionName)
})

test('la version que construit Gradle n’est jamais en retard sur l’APK servi', () => {
  const enPreparation = Number(/versionCode (\d+)/.exec(gradle)?.[1])
  assert.ok(enPreparation >= APPLI_ANDROID.versionCode)
})
