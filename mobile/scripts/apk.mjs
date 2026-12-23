#!/usr/bin/env node
/**
 * Construit l'appli signée, dans l'une ou l'autre de ses distributions.
 *
 *   cd mobile && npm run apk   → l'APK du site, déposé là où /appli le sert
 *   cd mobile && npm run aab   → l'AAB du Play Store, à téléverser à la main
 *
 * Trois étapes, toujours dans cet ordre : `cap sync` recopie la configuration
 * (une configuration de test laissée dans `android/` partirait sinon dans
 * l'appli publiée), Gradle construit et signe, puis le fichier rejoint sa
 * destination. Pour l'APK, le site annonce alors la version du fichier déposé :
 * l'annoncer plus tôt ferait proposer en boucle une mise à jour qui n'existe
 * pas encore. Les deux distributions sont décrites dans
 * `android/app/build.gradle`.
 */

import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { versionApk } from './versionApk.mjs'

const mobile = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const android = join(mobile, 'android')
const windows = process.platform === 'win32'
const playStore = process.argv.includes('--play')

/**
 * Sous Windows, `npx` et `gradlew` sont des scripts `.cmd`/`.bat` qu'on ne lance
 * qu'à travers le shell — et Node refuse désormais qu'on lui passe alors les
 * arguments en tableau, qu'il ne protège pas. On écrit donc la ligne entière,
 * en ne mettant entre guillemets que ce qui contient une espace : un `npx`
 * entre guillemets ne retrouve plus son propre dossier.
 */
function lancer(commande, args, cwd) {
  const ligne = [commande, ...args].map((m) => (/\s/.test(m) ? `"${m}"` : m)).join(' ')
  const resultat = windows
    ? spawnSync(ligne, { cwd, stdio: 'inherit', shell: true })
    : spawnSync(commande, args, { cwd, stdio: 'inherit' })
  if (resultat.status !== 0) process.exit(resultat.status ?? 1)
}

/** Écrit dans le site la version de l'APK qu'il sert désormais. */
function annoncer(versionCode, versionName) {
  const annonce = join(mobile, '..', 'apps', 'web', 'src', 'lib', 'appliAndroid.ts')
  const avant = readFileSync(annonce, 'utf8')
  const motif = /versionCode: \d+,(\s+)versionName: '[^']+'/
  if (!motif.test(avant)) {
    console.error('✗ APPLI_ANDROID introuvable dans apps/web/src/lib/appliAndroid.ts.')
    process.exit(1)
  }
  writeFileSync(
    annonce,
    avant.replace(
      motif,
      (_, blanc) => `versionCode: ${versionCode},${blanc}versionName: '${versionName}'`,
    ),
  )
}

for (const [fichier, raison] of [
  ['signature/keystore.properties', 'l’appli sortirait non signée — « La clé de signature »'],
  ['android/app/google-services.json', 'elle ne recevrait aucune notification — « Prérequis »'],
]) {
  if (!existsSync(join(mobile, fichier))) {
    console.error(`✗ mobile/${fichier} manquant : ${raison} dans mobile/README.md.`)
    process.exit(1)
  }
}

lancer('npx', ['cap', 'sync', 'android'], mobile)
const gradlew = join(android, windows ? 'gradlew.bat' : 'gradlew')
const sorties = join(android, 'app', 'build', 'outputs')

if (playStore) {
  lancer(gradlew, ['bundlePlayRelease'], android)
  const aab = join(sorties, 'bundle', 'playRelease', 'app-play-release.aab')
  console.log(`✓ AAB du Play Store : ${aab}`)
  console.log('  À téléverser dans Play Console, Tester et publier → Créer une version.')
} else {
  lancer(gradlew, ['assembleSiteRelease'], android)
  const cible = join(mobile, '..', 'apps', 'web', 'public', 'telechargements')
  mkdirSync(cible, { recursive: true })
  const apk = join(cible, 'le-coup-parfait.apk')
  copyFileSync(join(sorties, 'apk', 'site', 'release', 'app-site-release.apk'), apk)
  const { versionCode, versionName } = versionApk(apk)
  annoncer(versionCode, versionName)
  console.log(
    `✓ APK ${versionName} (${versionCode}) déposé dans apps/web/public/telechargements/le-coup-parfait.apk`,
  )
  console.log('  Rien n’est publié : l’essayer sur un téléphone, puis commiter et déployer.')
}
