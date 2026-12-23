#!/usr/bin/env node
/**
 * Dresse la liste de ce qu'un appareil garde pour s'en servir sans réseau.
 *
 * Lancé à la fin de `next build`, il écrit `public/hors-ligne.json` : les
 * pages, et chaque fichier dont elles ont besoin avec son empreinte. Le
 * navigateur la lit (`apps/web/src/lib/horsLigne.ts`), télécharge le tout, et
 * `public/sw.js` le ressert quand le réseau manque.
 *
 * ── Pourquoi à la construction ───────────────────────────────────────────────
 *
 * Les noms des fichiers JavaScript changent à chaque construction, et ceux
 * qu'une page ne charge qu'au besoin — l'échiquier en 3D, une langue —
 * n'apparaissent pas dans son HTML. Seule la sortie de Next les connaît tous.
 * On part donc des fichiers déclarés pour chaque page, puis on suit les noms
 * cités à l'intérieur de ces fichiers.
 *
 * ── Pourquoi un numéro de version ────────────────────────────────────────────
 *
 * `version` est l'identifiant de construction de Next, que chaque page porte
 * dans son HTML. L'appareil range une copie **par version** et ne s'en sert
 * qu'entière : le plateau d'une version ne parle donc jamais au moteur d'une
 * autre.
 */

import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { gzipSync } from 'node:zlib'
import { PAGES_HORS_LIGNE, routeDeLaPage } from '../apps/web/src/lib/pagesHorsLigne.ts'
import { en } from '../apps/web/src/lib/i18n/en.ts'
import { TRADUCTIONS } from '../apps/web/src/lib/i18n/langues/index.ts'
import { LANGUES_A_TABLE } from '../packages/core/src/phrases.ts'

const web = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'apps', 'web')
const next = join(web, '.next')
const publics = join(web, 'public')

/**
 * Tous les fichiers livrés par Next, par leur nom. On cherche ces noms-là, et
 * non un chemin : les manifestes abrègent les chemins, et les feuilles de style
 * citent leurs polices par un chemin relatif.
 */
const LIVRES = new Map(
  ['chunks', 'media'].flatMap((dossier) =>
    readdirSync(join(next, 'static', dossier)).map((nom) => [nom, `static/${dossier}/${nom}`]),
  ),
)
const NOM = /[\w.~-]+\.(?:js|css|woff2)\b/g

const liste = join(publics, 'hors-ligne.json')
const MOTEUR = ['engine/stockfish-lite-single.js', 'engine/stockfish-lite-single.wasm']

/*
  Le moteur n'est pas versionné : `scripts/setup-engine.mjs` le pose, ce que
  l'image Docker fait avant de construire et ce que les contrôles de GitHub ne
  font pas. Sans lui, pas de partie contre l'ordinateur : on ne promet donc rien
  à l'appareil, et la construction continue. La liste d'une construction
  précédente est retirée, elle nommerait des fichiers disparus.
*/
if (!MOTEUR.every((fichier) => existsSync(join(publics, fichier)))) {
  rmSync(liste, { force: true })
  console.warn('! Sans réseau : indisponible, moteur absent. Lancer « npm run data:engine ».')
  process.exit(0)
}

const version = readFileSync(join(next, 'BUILD_ID'), 'utf8').trim()

// ── Le JavaScript, les styles et les polices ─────────────────────────────────

/** Les phrases d'un dictionnaire, à plat. */
function phrases(noeud) {
  if (typeof noeud === 'string') return [noeud]
  if (!noeud || typeof noeud !== 'object') return []
  return Object.values(noeud).flatMap(phrases)
}

/**
 * De quoi reconnaître le fichier d'une langue : sa plus longue phrase sans
 * caractère que la compilation réécrit.
 */
function laPlusLongue(textes) {
  const candidates = textes.filter((phrase) => !/['"`\\\n]/.test(phrase))
  return candidates.sort((a, b) => b.length - a.length)[0] ?? null
}

const signaturesDuCoach = []
const signatures = Object.entries({ en, ...TRADUCTIONS }).map(([code, dictionnaire]) => {
  return [code, laPlusLongue(phrases(dictionnaire))]
})

/**
 * Le coach a sa table, dans un fichier à elle (`i18n/coach.ts`). Sans signature,
 * toutes iraient dans le commun, et chacun garderait le coach dans toutes les langues.
 */
for (const code of LANGUES_A_TABLE) {
  const { table } = await import(`../packages/core/src/phrases/${code}.ts`)
  signaturesDuCoach.push([code, laPlusLongue(Object.values(table.phrases))])
}

const contenus = new Map()
const contenu = (fichier) => {
  if (!contenus.has(fichier)) contenus.set(fichier, readFileSync(join(next, fichier), 'utf8'))
  return contenus.get(fichier)
}

/** La langue que porte un fichier, ou `null` s'il sert à tout le monde. */
function langueDuFichier(fichier) {
  if (!fichier.endsWith('.js')) return null
  const texte = contenu(fichier)
  const trouvees = [...signatures, ...signaturesDuCoach].filter(
    ([, phrase]) => phrase && texte.includes(phrase),
  )
  return trouvees.length === 1 ? trouvees[0][0] : null
}

const commun = new Set()
const langues = {}
const vus = new Set()
const aSuivre = []

function citer(texte) {
  for (const [nom] of texte.matchAll(NOM)) {
    const fichier = LIVRES.get(nom)
    if (fichier && !vus.has(fichier)) {
      vus.add(fichier)
      aSuivre.push(fichier)
    }
  }
}

const routes = new Set(PAGES_HORS_LIGNE.map(routeDeLaPage))
for (const route of routes) {
  const dossier = join(next, 'server', 'app', ...route.split('/').filter(Boolean))
  citer(readFileSync(join(dossier, 'page_client-reference-manifest.js'), 'utf8'))
  citer(readFileSync(join(dossier, 'page', 'build-manifest.json'), 'utf8'))
}

while (aSuivre.length > 0) {
  const fichier = aSuivre.pop()
  const code = langueDuFichier(fichier)
  if (code) (langues[code] ??= new Set()).add(fichier)
  else commun.add(fichier)
  if (/\.(js|css)$/.test(fichier)) citer(contenu(fichier))
}

// Une langue non reconnue est rangée avec le reste : tout le monde la
// téléchargerait, mais rien ne manquerait.
const introuvables = signatures.map(([code]) => code).filter((code) => !langues[code])
if (introuvables.length > 0) {
  console.warn(`  ! langues non reconnues, rangées avec le reste : ${introuvables.join(', ')}`)
}

// Mieux vaut une construction qui s'arrête qu'une copie qui n'ouvre rien : si
// Next change la forme de ses manifestes, c'est ici qu'on l'apprend.
if (commun.size < 20) {
  console.error(`✗ Sans réseau : ${commun.size} fichiers trouvés seulement, la liste est fausse.`)
  process.exit(1)
}

// ── Ce qui vient de `public/` ────────────────────────────────────────────────

function fichiersDe(dossier) {
  return readdirSync(join(publics, dossier), { recursive: true, withFileTypes: true })
    .filter((entree) => entree.isFile() && !entree.name.endsWith('.md'))
    .map((entree) => relative(publics, join(entree.parentPath, entree.name)).split(sep).join('/'))
}

const ressources = [
  ...fichiersDe('pieces'),
  ...fichiersDe('sounds'),
  ...fichiersDe('brand'),
  // Le moteur mono-fil, le seul que `getEngine` charge sans qu'on le demande.
  ...MOTEUR,
  'data/openings.json',
  'favicon.png',
  'icons/icon-192.png',
  'manifest.webmanifest',
]

// ── L'écriture ───────────────────────────────────────────────────────────────

let transfert = 0
/** `[adresse, empreinte]` : l'empreinte est vérifiée par le navigateur. */
function decrire(chemin, adresse) {
  const octets = readFileSync(chemin)
  transfert += gzipSync(octets).length
  return [adresse, `sha256-${createHash('sha256').update(octets).digest('base64')}`]
}
const deNext = (fichier) => decrire(join(next, fichier), `/_next/${fichier}`)

const fichiers = [
  ...[...commun].sort().map(deNext),
  ...ressources.sort().map((fichier) => decrire(join(publics, fichier), `/${fichier}`)),
]
/** Une page compressée, en moyenne. Elles sont rendues à la demande : on ne peut pas les peser ici. */
const OCTETS_PAR_PAGE = 11 * 1024
// Pour un premier téléchargement en français, la langue du paquet commun.
const octets = transfert + PAGES_HORS_LIGNE.length * OCTETS_PAR_PAGE

writeFileSync(
  liste,
  JSON.stringify({
    version,
    octets,
    pages: PAGES_HORS_LIGNE,
    fichiers,
    langues: Object.fromEntries(
      Object.entries(langues).map(([code, liste]) => [code, [...liste].sort().map(deNext)]),
    ),
  }),
)
console.log(
  `✓ Sans réseau : ${PAGES_HORS_LIGNE.length} pages, ${fichiers.length} fichiers, ` +
    `${(octets / 1024 / 1024).toFixed(1)} Mo à télécharger`,
)
