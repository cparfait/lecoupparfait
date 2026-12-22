'use client'

/** L'état de l'entraînement aux ouvertures, ou `null` tant qu'il n'est pas lu. */

import { useEffect, useSyncExternalStore } from 'react'
import { useIdentite } from '@/lib/auth/useIdentite.ts'
import { definirCompte, instantane, souscrire, type Etat } from './entrainement.ts'

const instantaneServeur = () => null

export function useEntrainement(): Etat | null {
  const etat = useSyncExternalStore(souscrire, instantane, instantaneServeur)
  const identite = useIdentite()
  // Le pseudo et non l'objet, qui est reconstruit à chaque navigation.
  const pseudo = identite === undefined ? undefined : (identite?.username ?? null)

  useEffect(() => {
    if (pseudo !== undefined) definirCompte(pseudo)
  }, [pseudo])

  return etat
}
