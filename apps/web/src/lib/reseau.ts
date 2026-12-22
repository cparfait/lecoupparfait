'use client'

/**
 * Le serveur est-il joignable ?
 *
 * `navigator.onLine` ne suffit pas : il dit seulement qu'une carte réseau est
 * branchée, et reste vrai dans un tunnel. On le croit quand il dit non ; le
 * reste vient des requêtes elles-mêmes, qui signalent ici si elles ont abouti.
 * Celle de l'identité part à chaque navigation (`useIdentite.ts`) : l'état se
 * corrige donc de lui-même.
 */

import { useSyncExternalStore } from 'react'

let injoignable = false
const abonnes = new Set<() => void>()

function prevenir(): void {
  for (const abonne of abonnes) abonne()
}

/** À appeler quand une requête a reçu une réponse (`true`) ou n'est pas partie. */
export function signalerReseau(joignable: boolean): void {
  if (injoignable === !joignable) return
  injoignable = !joignable
  prevenir()
}

if (typeof window !== 'undefined') {
  // Le réseau revient : on y croit tout de suite, la prochaine requête
  // démentira s'il le faut.
  window.addEventListener('online', () => {
    injoignable = false
    prevenir()
  })
  window.addEventListener('offline', prevenir)
}

export function sansReseau(): boolean {
  if (typeof window === 'undefined') return false
  return injoignable || navigator.onLine === false
}

function souscrire(rappel: () => void): () => void {
  abonnes.add(rappel)
  return () => abonnes.delete(rappel)
}

/** Vrai quand le serveur ne répond pas. Faux au rendu serveur. */
export function useSansReseau(): boolean {
  return useSyncExternalStore(souscrire, sansReseau, () => false)
}
