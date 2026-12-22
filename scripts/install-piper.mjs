#!/usr/bin/env node
/**
 * Installe la voix neuronale du coach, en local.
 *
 * En production tout est déjà dans l'image Docker ; ce script sert au
 * développement, pour entendre les vraies voix sans monter toute la pile.
 *
 * Ce qu'il fait :
 *  1. télécharge l'exécutable Piper correspondant à la machine ;
 *  2. télécharge les voix françaises et anglaises, ou celles qu'on lui demande ;
 *  3. affiche les deux variables d'environnement à poser dans `.env`.
 *
 * Tout est libre : Piper est sous licence MIT, et chaque voix a la sienne, dite
 * dans `ATTRIBUTION.md`. Rien n'est envoyé nulle part — la synthèse se fait sur la
 * machine, hors ligne, comme le reste du projet.
 *
 * Usage :  node scripts/install-piper.mjs            français et anglais
 *          node scripts/install-piper.mjs es de      ces langues-là
 *          node scripts/install-piper.mjs toutes     les onze voix, 700 Mo
 */

import { createWriteStream, existsSync, mkdirSync, chmodSync } from 'node:fs'
import { readdir, rm } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { pipeline } from 'node:stream/promises'
import { spawnSync } from 'node:child_process'
import { Readable } from 'node:stream'

const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(here, '..')
const target = join(root, 'data', 'piper')
const voicesDir = join(target, 'voices')

const PIPER_VERSION = '2023.11.14-2'

/** Archive à récupérer selon la machine. */
const ARCHIVES = {
  'win32-x64': 'piper_windows_amd64.zip',
  'linux-x64': 'piper_linux_x86_64.tar.gz',
  'linux-arm64': 'piper_linux_aarch64.tar.gz',
  'darwin-x64': 'piper_macos_x64.tar.gz',
  'darwin-arm64': 'piper_macos_aarch64.tar.gz',
}

/**
 * Les voix de l'image Docker, qui tient la même liste.
 *
 * Deux françaises — une féminine, une masculine — pour laisser le choix du
 * timbre, et une par langue ensuite. Le niveau « medium » est le bon
 * compromis : « low » sonne encore synthétique, « high » demande beaucoup plus
 * de calcul pour un gain discret.
 *
 * ── Deux langues manquent, et ce n'est pas un oubli ─────────────────────────
 *
 *  - **le turc** : Fahrettin et Fettah ont été retirées du catalogue en
 *    décembre 2025 à la demande des personnes qui leur prêtaient leur voix. On
 *    les trouve encore ailleurs ; ce n'est pas une raison pour s'en servir. La
 *    troisième, Dfki, interdit l'usage commercial.
 *  - **le chinois** : Huayan n'a pas de licence connue, Xiao Ya interdit
 *    l'usage commercial, et Chaowen, libre, demande un Piper plus récent.
 *
 * La voix du navigateur lit ces deux langues.
 */
const VOICES = [
  'fr/fr_FR/siwis/medium/fr_FR-siwis-medium',
  'fr/fr_FR/tom/medium/fr_FR-tom-medium',
  'en/en_GB/alba/medium/en_GB-alba-medium',
  'es/es_ES/davefx/medium/es_ES-davefx-medium',
  'de/de_DE/thorsten/medium/de_DE-thorsten-medium',
  'it/it_IT/paola/medium/it_IT-paola-medium',
  'pt/pt_BR/faber/medium/pt_BR-faber-medium',
  'nl/nl_NL/ronnie/medium/nl_NL-ronnie-medium',
  'pl/pl_PL/gosia/medium/pl_PL-gosia-medium',
  'ru/ru_RU/dmitri/medium/ru_RU-dmitri-medium',
  'hi/hi_IN/rohan/medium/hi_IN-rohan-medium',
]

/** Révision du catalogue. Pas `main` : voir la note du `Dockerfile` du serveur. */
const VOICES_REVISION = 'b4e358ffcb232591bf73a540e70f7de528e4174a'

const demandees = process.argv.slice(2)
const langues = demandees.length > 0 ? demandees : ['fr', 'en']
const aInstaller = langues.includes('toutes')
  ? VOICES
  : VOICES.filter((voice) => langues.includes(voice.split('/')[0]))

if (aInstaller.length === 0) {
  const connues = [...new Set(VOICES.map((voice) => voice.split('/')[0]))].join(', ')
  console.error(`✗ Aucune voix pour : ${langues.join(', ')}. Langues disponibles : ${connues}`)
  process.exit(1)
}

const platformKey = `${process.platform}-${process.arch}`
const archive = ARCHIVES[platformKey]

if (!archive) {
  console.error(`✗ Plateforme non gérée : ${platformKey}`)
  console.error('  Récupère l’exécutable à la main depuis :')
  console.error('  https://github.com/rhasspy/piper/releases')
  process.exit(1)
}

mkdirSync(voicesDir, { recursive: true })

// ── Exécutable ───────────────────────────────────────────────────────────────

const binaryName = process.platform === 'win32' ? 'piper.exe' : 'piper'
const binaryPath = join(target, 'piper', binaryName)

if (existsSync(binaryPath)) {
  console.log(`✓ Piper déjà présent (${binaryPath})`)
} else {
  const url = `https://github.com/rhasspy/piper/releases/download/${PIPER_VERSION}/${archive}`
  const archivePath = join(target, archive)

  console.log(`↓ ${archive}`)
  await download(url, archivePath)

  console.log('  décompression…')
  extract(archivePath, target)
  await rm(archivePath, { force: true })

  if (!existsSync(binaryPath)) {
    console.error(`✗ Exécutable introuvable après décompression : ${binaryPath}`)
    process.exit(1)
  }
  if (process.platform !== 'win32') chmodSync(binaryPath, 0o755)
  console.log(`✓ ${binaryPath}`)
}

// ── Voix ─────────────────────────────────────────────────────────────────────

for (const voice of aInstaller) {
  const name = voice.split('/').pop()
  const base = `https://huggingface.co/rhasspy/piper-voices/resolve/${VOICES_REVISION}/${voice}`

  for (const suffix of ['.onnx', '.onnx.json']) {
    const destination = join(voicesDir, `${name}${suffix}`)
    if (existsSync(destination)) continue
    console.log(`↓ ${name}${suffix}`)
    await download(`${base}${suffix}?download=true`, destination)
  }
}

const installed = (await readdir(voicesDir)).filter((file) => file.endsWith('.onnx'))
console.log(`✓ ${installed.length} voix installées dans ${voicesDir}`)

console.log('')
console.log('Ajoute ces deux lignes à ton fichier .env :')
console.log('')
console.log(`  PIPER_BIN=${binaryPath.replace(/\\/g, '/')}`)
console.log(`  PIPER_VOICES_DIR=${voicesDir.replace(/\\/g, '/')}`)
console.log('')
console.log('Puis redémarre le serveur. La voix neuronale sera choisie')
console.log('automatiquement dans les préférences.')

// ─────────────────────────────────────────────────────────────────────────────

async function download(url, destination) {
  const response = await fetch(url, { redirect: 'follow' })
  if (!response.ok || !response.body) {
    throw new Error(`Téléchargement impossible (${response.status}) : ${url}`)
  }
  await pipeline(Readable.fromWeb(response.body), createWriteStream(destination))
}

/**
 * Décompresse l'archive avec les outils du système.
 *
 * On évite d'ajouter une dépendance de décompression pour un script qu'on lance
 * une fois. Sous Windows on passe par PowerShell plutôt que par `tar` : dans un
 * terminal Git Bash, le `tar` trouvé sur le chemin est celui de GNU, qui prend
 * le `C:` d'un chemin absolu pour un nom de machine distante.
 */
function extract(archivePath, destination) {
  const command =
    process.platform === 'win32'
      ? {
          file: 'powershell',
          args: [
            '-NoProfile',
            '-Command',
            `Expand-Archive -LiteralPath '${archivePath}' -DestinationPath '${destination}' -Force`,
          ],
        }
      : { file: 'tar', args: ['-xf', archivePath, '-C', destination] }

  const result = spawnSync(command.file, command.args, { stdio: 'inherit' })
  if (result.error || result.status !== 0) {
    throw new Error(`Décompression impossible : ${archivePath}`)
  }
}
