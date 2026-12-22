'use client'

/** Ce qui marche tout de suite quand le réseau manque : trois portes, sans phrase. */

import { GraduationCap, Swords, Users } from 'lucide-react'
import { CarteDestination } from '@/components/ui/CarteDestination.tsx'
import { useT } from '@/lib/i18n/index.tsx'

export function CartesSansReseau() {
  const t = useT()
  return (
    <nav className="grille-cartes grid gap-3" aria-label={t('horsLigne.stillWorks')}>
      <CarteDestination
        compacte
        href="/apprendre"
        icon={GraduationCap}
        teinte="var(--rub-apprendre)"
        titre={t('nav.lessons')}
      />
      <CarteDestination
        compacte
        href="/jouer/ordinateur"
        icon={Swords}
        teinte="var(--rub-jouer)"
        titre={t('nav.vsComputer')}
      />
      <CarteDestination
        compacte
        href="/jouer/local"
        icon={Users}
        teinte="var(--rub-jouer)"
        titre={t('nav.localGame')}
      />
    </nav>
  )
}
