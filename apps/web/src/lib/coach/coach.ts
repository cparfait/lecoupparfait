/**
 * Ce que le navigateur sait du coach qui suit les parties jouées ailleurs.
 *
 * Les formes de `/api/coach`, et de quoi l'appeler. Le bilan est calculé par le
 * serveur : ici, on ne fait que le montrer.
 */

import type { BilanDuCoach } from '@coupparfait/core'
import type { SourceEnLigne } from '@coupparfait/core/enligne'
import { jourLocal } from '@/lib/daily/quotidien.ts'

/**
 * Où en est un compte suivi : pas encore lu, en cours d'analyse, à jour, pseudo
 * inconnu du service, ou empêché pour l'instant.
 */
export type EtatDuSuivi = 'attente' | 'analyse' | 'ajour' | 'introuvable' | 'panne'

export interface CompteSuivi {
  source: SourceEnLigne
  pseudo: string
  etat: EtatDuSuivi
  /** Parties trouvées et pas encore analysées. */
  enAttente: number
}

export interface PartieDuCoach {
  id: string
  source: SourceEnLigne
  adversaire: string | null
  issue: 'gagnee' | 'perdue' | 'nulle' | null
  precision: number | null
  fautes: number
}

export interface EtatDuCoach {
  suivis: CompteSuivi[]
  bilan: BilanDuCoach
  parties: PartieDuCoach[]
  /** Positions à revoir aujourd'hui, toutes analyses confondues. */
  aRevoir: number
}

/** L'état du coach, ou `null` s'il ne se lit pas (visiteur, panne). */
export async function lireLeCoach(): Promise<EtatDuCoach | null> {
  try {
    const reponse = await fetch(`/api/coach?jour=${jourLocal()}`, { cache: 'no-store' })
    return reponse.ok ? ((await reponse.json()) as EtatDuCoach) : null
  } catch {
    return null
  }
}

/** Suit un compte, ou cesse de le suivre sans pseudo. Rend le message d'erreur, ou `null`. */
export async function reglerLeSuivi(
  source: SourceEnLigne,
  pseudo: string | null,
): Promise<{ ok: boolean; erreur: string | null }> {
  try {
    const reponse = await fetch('/api/coach', {
      method: pseudo === null ? 'DELETE' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(pseudo === null ? { source } : { source, pseudo }),
    })
    if (reponse.ok) return { ok: true, erreur: null }
    const corps = (await reponse.json().catch(() => null)) as { error?: string } | null
    return { ok: false, erreur: corps?.error ?? null }
  } catch {
    return { ok: false, erreur: null }
  }
}
