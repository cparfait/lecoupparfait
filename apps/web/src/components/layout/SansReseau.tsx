'use client'

/**
 * Ce que l'application fait d'elle-même pour marcher sans réseau, et le seul
 * signe qu'elle en donne : une pastille dans l'en-tête quand le réseau manque.
 *
 * Avec du réseau, elle garde la copie de l'appareil à jour (`horsLigne.ts`) et
 * envoie les parties jouées entre-temps.
 */

import { useEffect } from 'react'
import { WifiOff } from 'lucide-react'
import { useIdentite } from '@/lib/auth/useIdentite.ts'
import { envoyerLesPartiesEnAttente } from '@/lib/game/partiesEnAttente.ts'
import { preparerHorsLigne } from '@/lib/horsLigne.ts'
import { useI18n, useT } from '@/lib/i18n/index.tsx'
import { useSansReseau } from '@/lib/reseau.ts'

/** La page d'abord. Qui ne fait que passer ne télécharge rien. */
const DELAI_MS = 10_000
/** L'appli reste ouverte des jours : on regarde de temps en temps, au retour. */
const INTERVALLE_MS = 60 * 60 * 1000

export function SansReseau() {
  const t = useT()
  const { locale } = useI18n()
  const identite = useIdentite()
  const coupe = useSansReseau()

  useEffect(() => {
    if (coupe) return
    let dernier = 0
    const verifier = () => {
      dernier = Date.now()
      void preparerHorsLigne(locale)
    }
    const minuteur = setTimeout(verifier, DELAI_MS)
    const auRetour = () => {
      if (document.visibilityState !== 'visible' || dernier === 0) return
      if (Date.now() - dernier > INTERVALLE_MS) verifier()
    }
    document.addEventListener('visibilitychange', auRetour)
    return () => {
      clearTimeout(minuteur)
      document.removeEventListener('visibilitychange', auRetour)
    }
  }, [coupe, locale])

  const connecte = Boolean(identite)
  useEffect(() => {
    if (connecte && !coupe) void envoyerLesPartiesEnAttente()
  }, [connecte, coupe])

  if (!coupe) return null
  return (
    <span
      role="status"
      title={t('horsLigne.title')}
      className="grid h-9 w-9 shrink-0 place-items-center text-muted"
    >
      <WifiOff size={17} aria-hidden />
      <span className="sr-only">{t('horsLigne.title')}</span>
    </span>
  )
}
