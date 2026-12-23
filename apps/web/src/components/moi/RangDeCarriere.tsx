'use client'

/**
 * Le rang de carrière et ses points, sous le pseudo.
 *
 * Les points récompensent ce qu'on a fait, le rang suivant dit ce qui reste à
 * faire. La barre compte l'avancement dans le rang courant, pas depuis zéro.
 */

import Link from 'next/link'
import { rangPour } from '@coupparfait/core'
import { IconeCarriere } from '@/components/ui/IconeCarriere.tsx'
import { useCarriere } from '@/lib/carriere/useCarriere.ts'
import { useT } from '@/lib/i18n/index.tsx'
import { tCoeur } from '@/lib/i18n/resoudre.ts'

export function RangDeCarriere() {
  const t = useT()
  const progression = useCarriere()
  if (!progression) return null
  const etat = rangPour(progression.xp)
  const nom = tCoeur(t, etat.rang.nom)

  return (
    <Link
      href="/carriere"
      aria-label={t('chemin.rankAria', { rang: nom, xp: progression.xp })}
      className="flex min-h-11 flex-wrap items-center gap-x-2.5 gap-y-1 text-[15px] font-semibold"
    >
      <IconeCarriere
        nom={etat.rang.icone}
        size={16}
        className="shrink-0 text-[var(--accent-text)]"
      />
      {t('chemin.rankPoints', { rang: nom, xp: progression.xp })}
      <span className="block h-1.5 w-20 overflow-hidden rounded-full bg-surface-strong" aria-hidden>
        <span
          className="block h-full rounded-full bg-accent"
          style={{ width: `${etat.fraction * 100}%` }}
        />
      </span>
      <span className="text-[14px] font-medium text-muted">
        {etat.suivant
          ? t('chemin.nextRankAt', {
              rang: tCoeur(t, etat.suivant.nom),
              seuil: etat.suivant.seuil,
            })
          : t('chemin.topRank')}
      </span>
    </Link>
  )
}
