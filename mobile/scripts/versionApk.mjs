/**
 * La version écrite dans un APK, lue dans le fichier lui-même.
 *
 * Le SDK Android sait le faire (`aapt2 dump badging`), mais ni les contrôles
 * de GitHub ni le poste qui déploie le site ne l'ont. Or c'est la seule source
 * sûre : `build.gradle` dit ce que la prochaine construction donnera, pas ce
 * que contient le fichier servi aux joueurs.
 *
 * Un APK est une archive ZIP dont `AndroidManifest.xml` est en XML binaire. On
 * n'en lit que l'élément `<manifest>` et ses deux attributs de version,
 * reconnus par leur identifiant de ressource, qui ne change jamais.
 */

import { readFileSync } from 'node:fs'
import { inflateRawSync } from 'node:zlib'

const VERSION_CODE = 0x0101021b
const VERSION_NAME = 0x0101021c

/** Le contenu d'un fichier de l'archive, retrouvé par son répertoire central. */
function extraire(zip, nom) {
  const fin = zip.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]))
  if (fin < 0) throw new Error('Ce fichier n’est pas un APK')
  let entree = zip.readUInt32LE(fin + 16)
  for (let reste = zip.readUInt16LE(fin + 10); reste > 0; reste--) {
    const longueurNom = zip.readUInt16LE(entree + 28)
    if (zip.toString('utf8', entree + 46, entree + 46 + longueurNom) === nom) {
      const local = zip.readUInt32LE(entree + 42)
      const debut = local + 30 + zip.readUInt16LE(local + 26) + zip.readUInt16LE(local + 28)
      const contenu = zip.subarray(debut, debut + zip.readUInt32LE(entree + 20))
      return zip.readUInt16LE(entree + 10) === 0 ? contenu : inflateRawSync(contenu)
    }
    entree += 46 + longueurNom + zip.readUInt16LE(entree + 30) + zip.readUInt16LE(entree + 32)
  }
  throw new Error(`${nom} est absent de l’APK`)
}

/** Une chaîne de la table du XML binaire, en UTF-8 ou en UTF-16 selon l'outil. */
function chaine(xml, table, indice) {
  const utf8 = (xml.readUInt32LE(table + 16) & 0x100) !== 0
  let position =
    table +
    xml.readUInt32LE(table + 20) +
    xml.readUInt32LE(table + xml.readUInt16LE(table + 2) + indice * 4)
  if (!utf8) {
    const longueur = xml.readUInt16LE(position)
    return xml.toString('utf16le', position + 2, position + 2 + longueur * 2)
  }
  // Deux longueurs se suivent, en caractères puis en octets, sur un octet ou deux.
  position += xml[position] & 0x80 ? 2 : 1
  const long = (xml[position] & 0x80) !== 0
  const longueur = long ? ((xml[position] & 0x7f) << 8) | xml[position + 1] : xml[position]
  position += long ? 2 : 1
  return xml.toString('utf8', position, position + longueur)
}

/**
 * @param {string | URL} chemin
 * @returns {{ versionCode: number, versionName: string }}
 */
export function versionApk(chemin) {
  const xml = extraire(readFileSync(chemin), 'AndroidManifest.xml')
  let chaines = 0
  let ressources = 0
  // Après l'en-tête du document (8 octets), une suite de blocs : type, taille
  // de l'en-tête, taille du bloc.
  for (let bloc = 8; bloc < xml.length; bloc += xml.readUInt32LE(bloc + 4)) {
    const type = xml.readUInt16LE(bloc)
    if (type === 0x0001) chaines = bloc
    if (type === 0x0180) ressources = bloc
    if (type !== 0x0102) continue

    // Le premier élément ouvert est toujours <manifest>.
    const element = bloc + 16
    const attributs = element + xml.readUInt16LE(element + 8)
    const taille = xml.readUInt16LE(element + 10)
    const nombreConnus = (xml.readUInt32LE(ressources + 4) - 8) / 4
    let versionCode = 0
    let versionName = ''
    for (let i = 0; i < xml.readUInt16LE(element + 12); i++) {
      const attribut = attributs + i * taille
      const nom = xml.readUInt32LE(attribut + 4)
      if (nom >= nombreConnus) continue
      const identifiant = xml.readUInt32LE(ressources + 8 + nom * 4)
      const valeur = xml.readUInt32LE(attribut + 16)
      if (identifiant === VERSION_CODE) versionCode = valeur
      if (identifiant === VERSION_NAME) versionName = chaine(xml, chaines, valeur)
    }
    if (versionCode && versionName) return { versionCode, versionName }
    break
  }
  throw new Error('Version introuvable dans l’APK')
}
