'use client'

/**
 * La copie du site gardée sur l'appareil, pour s'en servir sans réseau.
 *
 * La liste vient de `/hors-ligne.json`, écrite à la construction
 * (`scripts/build-hors-ligne.mjs`). Ce module la télécharge dans le cache du
 * navigateur ; `public/sw.js` la ressert, et seulement quand le réseau manque.
 *
 * ── Ce qui empêche une vieille copie de rester ──────────────────────────────
 *
 *  - Avec du réseau, les pages viennent toujours du serveur. La copie n'est
 *    jamais un raccourci.
 *  - Une copie par version et par langue, dont la liste est rangée **en
 *    dernier** : c'est la marque d'une copie entière, et le travailleur de
 *    service ignore les autres. L'ancienne n'est effacée qu'une fois la
 *    nouvelle complète — on n'est donc jamais sans rien.
 *  - Chaque fichier est vérifié par son empreinte et chaque page par le numéro
 *    de version qu'elle porte : un déploiement au milieu du téléchargement
 *    l'interrompt, et il reprend plus tard.
 *
 * D'une version à l'autre, ce qui n'a pas changé est recopié sans passer par
 * le réseau : une mise à jour du site ne retélécharge pas le moteur.
 */

import { useSyncExternalStore } from 'react'
import type { Locale } from '@/lib/i18n/index.tsx'

/** Connus aussi de `public/sw.js`, qui ne peut rien importer. */
const PREFIXE = 'hors-ligne:'
const LISTE = '/hors-ligne.json'

type Fichier = readonly [adresse: string, empreinte: string]

export interface ListeHorsLigne {
  version: string
  octets: number
  pages: readonly string[]
  fichiers: readonly Fichier[]
  langues: Readonly<Record<string, readonly Fichier[]>>
}

export type EtatHorsLigne =
  /** On n'a pas encore regardé. */
  | { etape: 'inconnu' }
  /** Ce navigateur, ou ce serveur, ne le permet pas. */
  | { etape: 'impossible' }
  | { etape: 'absente'; octets: number | null; echec: boolean }
  | { etape: 'telechargement'; pourcentage: number }
  | { etape: 'prete' }

let etat: EtatHorsLigne = { etape: 'inconnu' }
const abonnes = new Set<() => void>()

function poser(suivant: EtatHorsLigne): void {
  etat = suivant
  for (const abonne of abonnes) abonne()
}

const INCONNU: EtatHorsLigne = { etape: 'inconnu' }

export function useHorsLigne(): EtatHorsLigne {
  return useSyncExternalStore(
    (rappel) => {
      abonnes.add(rappel)
      return () => abonnes.delete(rappel)
    },
    () => etat,
    () => INCONNU,
  )
}

/** Les fichiers d'une langue : le français est dans le commun, l'anglais sert de repli. */
export function fichiersPour(liste: ListeHorsLigne, locale: Locale): Fichier[] {
  if (locale === 'fr') return [...liste.fichiers]
  return [
    ...liste.fichiers,
    ...(liste.langues.en ?? []),
    ...(locale === 'en' ? [] : (liste.langues[locale] ?? [])),
  ]
}

export function nomDeLaCopie(version: string, locale: Locale): string {
  return `${PREFIXE}${version}:${locale}`
}

async function lireListe(): Promise<ListeHorsLigne | null> {
  const reponse = await fetch(LISTE, { cache: 'no-cache' })
  // Absente : en développement, où rien n'est construit.
  if (!reponse.ok) return null
  return (await reponse.json()) as ListeHorsLigne
}

async function copies(): Promise<string[]> {
  return (await caches.keys()).filter((nom) => nom.startsWith(PREFIXE))
}

/** Les empreintes de la copie d'avant, pour recopier ce qui n'a pas changé. */
async function empreintes(copie: Cache): Promise<Map<string, string>> {
  const liste = await copie.match(LISTE)
  if (!liste) return new Map()
  const donnees = (await liste.json()) as ListeHorsLigne
  return new Map([...donnees.fichiers, ...Object.values(donnees.langues).flat()])
}

/** Peu à la fois : c'est un travail de fond, la page passe devant. */
const EN_MEME_TEMPS = 4

async function parPetitsGroupes<T>(
  elements: readonly T[],
  faire: (element: T) => Promise<void>,
): Promise<void> {
  const file = [...elements]
  let arrete = false
  await Promise.all(
    Array.from({ length: EN_MEME_TEMPS }, async () => {
      for (let element = file.shift(); element !== undefined; element = file.shift()) {
        if (arrete) return
        try {
          await faire(element)
        } catch (erreur) {
          arrete = true
          throw erreur
        }
      }
    }),
  )
}

async function telecharger(liste: ListeHorsLigne, locale: Locale): Promise<void> {
  const nom = nomDeLaCopie(liste.version, locale)
  const copie = await caches.open(nom)
  const anciennes = await Promise.all(
    (await copies())
      .filter((autre) => autre !== nom)
      .map(async (autre) => {
        const cache = await caches.open(autre)
        return { cache, empreintes: await empreintes(cache) }
      }),
  )

  const fichiers = fichiersPour(liste, locale)
  const total = fichiers.length + liste.pages.length
  let faits = 0
  const avancer = () => {
    faits += 1
    poser({ etape: 'telechargement', pourcentage: Math.floor((faits / total) * 100) })
  }
  poser({ etape: 'telechargement', pourcentage: 0 })

  await parPetitsGroupes(fichiers, async ([adresse, empreinte]) => {
    // Déjà là : un téléchargement interrompu reprend où il en était.
    if (await copie.match(adresse)) return avancer()
    for (const ancienne of anciennes) {
      if (ancienne.empreintes.get(adresse) !== empreinte) continue
      const gardee = await ancienne.cache.match(adresse, { ignoreVary: true })
      if (!gardee) continue
      await copie.put(adresse, gardee)
      return avancer()
    }
    const reponse = await fetch(adresse, {
      integrity: empreinte,
      // Le nom d'un fichier de Next change avec son contenu ; celui du moteur,
      // non, et il est servi « valable un an » : on redemande donc au serveur.
      cache: adresse.startsWith('/_next/static/') ? 'default' : 'no-cache',
      priority: 'low',
    })
    if (!reponse.ok) throw new Error(`${adresse} : ${reponse.status}`)
    await copie.put(adresse, reponse)
    avancer()
  })

  await parPetitsGroupes(liste.pages, async (page) => {
    if (await copie.match(page, { ignoreVary: true })) return avancer()
    const reponse = await fetch(page, {
      // L'appli Android glisse son pont dans les pages demandées comme telles.
      headers: { Accept: 'text/html' },
      cache: 'no-store',
      priority: 'low',
    })
    const html = await reponse.clone().text()
    if (
      !reponse.ok ||
      reponse.redirected ||
      !html.includes(liste.version) ||
      !html.includes(`data-langue="${locale}"`)
    ) {
      throw new Error(`${page} : autre version`)
    }
    await copie.put(page, reponse)
    avancer()
  })

  // En dernier : c'est ce qui rend la copie utilisable. Voir l'en-tête.
  await copie.put(LISTE, new Response(JSON.stringify(liste)))
  for (const autre of await copies()) {
    if (autre !== nom) await caches.delete(autre)
  }
}

export function navigateurCapable(): boolean {
  return typeof window !== 'undefined' && 'serviceWorker' in navigator && 'caches' in window
}

/** Vrai si l'on peut télécharger sans que personne l'ait demandé. */
function telechargementDiscret(): boolean {
  const connexion = (
    navigator as Navigator & { connection?: { saveData?: boolean; type?: string } }
  ).connection
  // Plusieurs mégaoctets : pas sur un forfait mobile sans qu'on l'ait voulu.
  // Un navigateur qui ne dit rien de sa connexion est traité comme du Wi-Fi.
  return connexion?.saveData !== true && connexion?.type !== 'cellular'
}

let enCours: Promise<void> | null = null

/**
 * Met la copie de l'appareil à jour, si elle ne l'est pas.
 *
 * Sans effet quand tout est là : on peut l'appeler aussi souvent qu'on veut.
 * `demande` : quelqu'un a touché le bouton, on télécharge quelle que soit la
 * connexion.
 */
export function preparerHorsLigne(
  locale: Locale,
  { demande = false }: { demande?: boolean } = {},
): Promise<void> {
  if (!navigateurCapable()) {
    poser({ etape: 'impossible' })
    return Promise.resolve()
  }
  if (enCours) return enCours

  const travail = async () => {
    let liste: ListeHorsLigne | null = null
    // Une copie entière d'une version précédente sert encore sans réseau : un
    // échec de mise à jour ne doit pas faire dire « rien n'est prêt ».
    let utilisable = false
    try {
      for (const nom of await copies()) {
        if (!nom.endsWith(`:${locale}`)) continue
        if (await (await caches.open(nom)).match(LISTE)) utilisable = true
      }
      if (utilisable) poser({ etape: 'prete' })

      liste = await lireListe()
      if (!liste) return poser({ etape: 'impossible' })

      const copie = await caches.open(nomDeLaCopie(liste.version, locale))
      if (await copie.match(LISTE)) return poser({ etape: 'prete' })

      if (!demande && !telechargementDiscret()) {
        if (!utilisable) poser({ etape: 'absente', octets: liste.octets, echec: false })
        return
      }
      await telecharger(liste, locale)
      poser({ etape: 'prete' })
    } catch (erreur) {
      // Plus de réseau, plus de place, ou un déploiement en cours : ce qui est
      // déjà téléchargé reste, et la prochaine tentative reprendra là.
      console.warn('[hors-ligne] copie incomplète :', erreur)
      poser(
        utilisable
          ? { etape: 'prete' }
          : { etape: 'absente', octets: liste?.octets ?? null, echec: demande },
      )
    }
  }

  // Un seul onglet à la fois. Sans verrou disponible, on s'en passe : deux
  // onglets rangeraient deux fois la même chose, sans dommage.
  const promesse = (async () => {
    if (!navigator.locks) return travail()
    await navigator.locks.request('hors-ligne', { ifAvailable: true }, async (verrou) => {
      if (verrou) await travail()
    })
  })().finally(() => {
    enCours = null
  })
  enCours = promesse
  return promesse
}
