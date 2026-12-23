/**
 * Où en est le débutant, retenu sur l'appareil.
 *
 * Pas de compte demandé avant la première victoire : c'est tout l'intérêt.
 */

import { ETAPES } from './parcours.ts'

const CLE = 'coupparfait.debut'

export interface Debut {
  /** Rang de l'étape à jouer, à partir de 0. */
  etape: number
  /** La première victoire est acquise. Ne redevient jamais faux. */
  fini: boolean
}

export function lireDebut(): Debut {
  const vierge: Debut = { etape: 0, fini: false }
  if (typeof window === 'undefined') return vierge
  try {
    const lu = JSON.parse(window.localStorage.getItem(CLE) ?? '{}') as Partial<Debut> | null
    const etape = Number(lu?.etape)
    return {
      etape: Number.isInteger(etape) && etape > 0 && etape < ETAPES.length ? etape : 0,
      fini: lu?.fini === true,
    }
  } catch {
    return vierge
  }
}

export function retenirDebut(debut: Debut): void {
  try {
    const fini = debut.fini || lireDebut().fini
    window.localStorage.setItem(CLE, JSON.stringify({ etape: debut.etape, fini }))
  } catch {
    // Stockage refusé : le parcours se joue quand même, il recommencera au début.
  }
}
