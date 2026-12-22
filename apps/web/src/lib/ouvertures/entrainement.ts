/**
 * La progression de l'entraînement aux ouvertures : quelles ouvertures on
 * travaille, et où en est chaque variante.
 *
 * Le calendrier est celui des erreurs à revoir (`revision.ts`, dans le cœur) :
 * une variante rejouée sans faute monte d'une boîte et revient plus tard, une
 * variante manquée revient demain. Elle est **sue** dans la dernière boîte.
 *
 * L'état vit dans le navigateur, parce qu'on s'entraîne aussi sans compte ;
 * avec un compte, il suit d'un appareil à l'autre par `/api/ouvertures`. Chaque
 * entrée porte l'instant où elle a changé, et la plus récente l'emporte : deux
 * appareils ne peuvent donc pas s'effacer l'un l'autre.
 */

import {
  apresRevision,
  ajouterJours,
  BOITE_MAX,
  estDue,
  INTERVALLES_LEITNER,
  type Jour,
} from '@coupparfait/core'
import { jourLocal } from '@/lib/daily/quotidien.ts'
import { ficheEnjeux } from './enjeux.ts'
import { VARIANTES, variantesDe, type Variante } from './variantes.ts'

/**
 * Une ouverture (`italienne`) ou une variante (`italienne:giuoco`).
 *
 * `boite` vaut 0 ou 1 pour une ouverture — retirée ou choisie — et 1 à 5 pour
 * une variante. Une seule forme pour les deux : elles se fusionnent et
 * voyagent de la même façon.
 */
export interface Entree {
  id: string
  boite: number
  essais: number
  /** Instant du dernier changement, ISO 8601. */
  maj: string
}

export type Etat = Readonly<Record<string, Entree>>

/** Variantes jamais vues qu'une séance ajoute : au-delà, on les mélange. */
export const NOUVELLES_PAR_SEANCE = 3

/** Vrai si l'identifiant désigne une ouverture ou une variante du catalogue. */
export function idConnu(id: string): boolean {
  return ficheEnjeux(id) !== null || VARIANTES.some((variante) => variante.id === id)
}

/** Garde, pour chaque identifiant, l'entrée la plus récente. */
export function fusionner(etat: Etat, entrees: readonly Entree[]): Etat {
  const suite: Record<string, Entree> = { ...etat }
  for (const entree of entrees) {
    const connue = suite[entree.id]
    if (!connue || Date.parse(entree.maj) >= Date.parse(connue.maj)) suite[entree.id] = entree
  }
  return suite
}

export function estChoisie(etat: Etat, ficheId: string): boolean {
  return (etat[ficheId]?.boite ?? 0) > 0
}

export function estSue(etat: Etat, variante: Variante): boolean {
  return (etat[variante.id]?.boite ?? 0) >= BOITE_MAX
}

/** Le premier jour où la variante revient, ou `null` si elle n'a jamais été vue. */
export function echeanceDe(etat: Etat, variante: Variante): Jour | null {
  const entree = etat[variante.id]
  if (!entree) return null
  const intervalle = INTERVALLES_LEITNER[entree.boite - 1] ?? 1
  return ajouterJours(jourLocal(new Date(entree.maj)), intervalle)
}

/** L'avancement d'une ouverture, de 0 à 1. */
export function avancement(etat: Etat, ficheId: string): number {
  const variantes = variantesDe(ficheId)
  const total = variantes.reduce((somme, v) => somme + (etat[v.id]?.boite ?? 0), 0)
  return variantes.length ? total / (variantes.length * BOITE_MAX) : 0
}

/** Ce qu'une séance propose aujourd'hui : les dues d'abord, puis des nouvelles. */
export function seanceDuJour(etat: Etat, jour: Jour): Variante[] {
  const choisies = VARIANTES.filter((variante) => estChoisie(etat, variante.ficheId))
  const dues = choisies
    .filter((variante) => {
      const echeance = echeanceDe(etat, variante)
      return echeance !== null && estDue(echeance, jour)
    })
    // Les plus fragiles d'abord : si l'on s'arrête en route, c'est elles
    // qu'il fallait revoir.
    .sort((a, b) => etat[a.id]!.boite - etat[b.id]!.boite)
  const nouvelles = choisies.filter((variante) => !etat[variante.id])
  return [...dues, ...nouvelles.slice(0, NOUVELLES_PAR_SEANCE)]
}

/** Le prochain jour où quelque chose revient, ou `null`. */
export function prochaineEcheance(etat: Etat): Jour | null {
  const jours = VARIANTES.filter((variante) => estChoisie(etat, variante.ficheId))
    .map((variante) => echeanceDe(etat, variante))
    .filter((jour): jour is Jour => jour !== null)
    .sort()
  return jours[0] ?? null
}

/**
 * L'entrée d'une variante après l'avoir rejouée, ou `null` si rien ne change.
 *
 * Rejouer une variante qui n'est pas due ne compte pas : sans cela, la répéter
 * cinq fois de suite un même soir la déclarerait sue, alors que c'est de la
 * retrouver des jours plus tard qui le prouve.
 */
export function apresPassage(
  etat: Etat,
  variante: Variante,
  reussie: boolean,
  maintenant: Date,
): Entree | null {
  const jour = jourLocal(maintenant)
  const entree = etat[variante.id]
  const maj = maintenant.toISOString()
  if (!entree) return { id: variante.id, boite: 1, essais: 1, maj }
  if (!estDue(echeanceDe(etat, variante)!, jour)) return null
  const { boite } = apresRevision(entree.boite, reussie, jour)
  return { id: variante.id, boite, essais: entree.essais + 1, maj }
}

/** Ne garde que les entrées lisibles et connues d'un tableau venu d'ailleurs. */
export function lireEntrees(brut: unknown): Entree[] {
  if (!Array.isArray(brut)) return []
  const lues = new Map<string, Entree>()
  for (const element of brut) {
    if (!element || typeof element !== 'object') continue
    const { id, boite, essais, maj } = element as Record<string, unknown>
    if (typeof id !== 'string' || !idConnu(id)) continue
    if (typeof maj !== 'string' || Number.isNaN(Date.parse(maj))) continue
    const variante = id.includes(':')
    const niveau = Math.trunc(Number(boite))
    if (!(niveau >= (variante ? 1 : 0) && niveau <= (variante ? BOITE_MAX : 1))) continue
    const nombre = Math.trunc(Number(essais))
    lues.set(id, {
      id,
      boite: niveau,
      essais: nombre > 0 ? Math.min(nombre, 9999) : 0,
      maj: new Date(maj).toISOString(),
    })
  }
  return [...lues.values()]
}

// ─────────────────────────────────────────────────────────────────────────────
//  Le magasin partagé
// ─────────────────────────────────────────────────────────────────────────────

const CLE = 'coupparfait.ouvertures'

/** Le compte dont on tient l'état ; `undefined` tant qu'on ne sait pas. */
let compte: string | null | undefined
let courant: Etat | null = null
const abonnes = new Set<() => void>()

function cle(pseudo: string | null | undefined): string {
  return pseudo ? `${CLE}.${pseudo.toLowerCase()}` : CLE
}

function lire(adresse: string): Etat {
  try {
    const brut = window.localStorage.getItem(adresse)
    return brut ? fusionner({}, lireEntrees(JSON.parse(brut))) : {}
  } catch {
    return {}
  }
}

function ecrire(etat: Etat): void {
  courant = etat
  try {
    window.localStorage.setItem(cle(compte), JSON.stringify(Object.values(etat)))
  } catch {
    // Sans stockage, la séance se joue quand même ; elle ne sera pas retenue.
  }
  for (const ecouteur of abonnes) ecouteur()
}

export function souscrire(ecouteur: () => void): () => void {
  abonnes.add(ecouteur)
  return () => abonnes.delete(ecouteur)
}

export function instantane(): Etat | null {
  return courant
}

/**
 * Dit à qui appartient la progression, et la recharge.
 *
 * Ce qu'un visiteur a appris avant de se connecter rejoint son compte ; la
 * copie anonyme est alors effacée, sinon elle rejoindrait aussi le compte de
 * la personne suivante sur le même appareil.
 */
export function definirCompte(pseudo: string | null): void {
  if (compte === pseudo && courant) return
  compte = pseudo
  if (!pseudo) {
    ecrire(lire(cle(null)))
    return
  }
  const anonyme = lire(cle(null))
  ecrire(fusionner(lire(cle(pseudo)), Object.values(anonyme)))
  try {
    window.localStorage.removeItem(cle(null))
  } catch {
    // Stockage refusé : il n'y avait rien à effacer.
  }
  void synchroniser(Object.values(courant!))
}

/** Range des entrées ici, et sur le compte s'il y en a un. */
export function enregistrer(...entrees: Entree[]): void {
  ecrire(fusionner(courant ?? {}, entrees))
  if (compte) void synchroniser(entrees)
}

export function choisir(ficheId: string, oui: boolean): void {
  enregistrer({ id: ficheId, boite: oui ? 1 : 0, essais: 0, maj: new Date().toISOString() })
}

/** Envoie des entrées au compte, et reprend ce qu'il sait de plus récent. */
async function synchroniser(entrees: Entree[]): Promise<void> {
  const pour = compte
  try {
    const reponse = await fetch('/api/ouvertures', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ entrees }),
      keepalive: true,
    })
    if (!reponse.ok) return
    const { entrees: distantes } = (await reponse.json()) as { entrees?: unknown }
    // Un changement de compte a pu passer entre-temps : cette réponse ne
    // concerne plus la personne qui est là.
    if (compte === pour) ecrire(fusionner(courant ?? {}, lireEntrees(distantes)))
  } catch {
    // Hors ligne : tout repartira à la prochaine visite.
  }
}
