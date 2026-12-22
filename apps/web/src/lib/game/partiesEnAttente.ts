'use client'

/**
 * Les parties finies sans réseau, en attendant de rejoindre l'historique.
 *
 * Elles ne comptent **jamais** au classement : une partie classée se joue avec
 * le serveur, qui n'a rien vu de celles-ci. Elles comptent pour le reste —
 * l'historique et l'échelle des adversaires — comme une partie d'entraînement.
 */

import type { PartieTerminee } from '@/lib/game/partieEnCours.ts'

const CLE = 'coupparfait.partiesEnAttente'
/** Un long voyage. Au-delà, on garde les dernières. */
const MAXIMUM = 50

function lire(): PartieTerminee[] {
  try {
    const liste: unknown = JSON.parse(window.localStorage.getItem(CLE) ?? '[]')
    return Array.isArray(liste) ? (liste as PartieTerminee[]) : []
  } catch {
    return []
  }
}

function ecrire(parties: PartieTerminee[]): void {
  try {
    if (parties.length === 0) window.localStorage.removeItem(CLE)
    else window.localStorage.setItem(CLE, JSON.stringify(parties.slice(-MAXIMUM)))
  } catch {
    // Stockage refusé : la partie est perdue pour l'historique, comme avant.
  }
}

export function mettreEnAttente(partie: PartieTerminee): void {
  ecrire([
    ...lire(),
    // L'heure d'aujourd'hui, et non celle de l'envoi. Et plus rien de classé.
    { ...partie, startedAt: partie.startedAt ?? new Date().toISOString(), classee: false },
  ])
}

const poster = (adresse: string, corps: unknown) =>
  fetch(adresse, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(corps),
  })

/** Envoie ce qui attend. À n'appeler que connecté : le serveur ignore les visiteurs. */
export async function envoyerLesPartiesEnAttente(): Promise<void> {
  const parties = lire()
  if (parties.length === 0) return
  // Retirées d'abord : un second appel pendant l'envoi les enverrait deux fois.
  ecrire([])

  const restantes: PartieTerminee[] = []
  for (const partie of parties) {
    try {
      const reponse = await poster('/api/parties/terminee', partie)
      if (reponse.status >= 500) {
        restantes.push(partie)
        continue
      }
      const { ok } = (await reponse.json()) as { ok?: boolean }
      // Le compteur de l'échelle, que la fin de partie n'avait pas pu écrire.
      if (ok && partie.mode === 'computer' && partie.botLevel) {
        const gagnee = partie.result === (partie.playerColor === 'b' ? '0-1' : '1-0')
        await poster('/api/progression', { level: partie.botLevel, won: gagnee }).catch(() => {})
      }
    } catch {
      restantes.push(partie)
    }
  }
  if (restantes.length > 0) ecrire([...restantes, ...lire()])
}
