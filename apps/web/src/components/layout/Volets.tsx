'use client'

/**
 * Les volets d'un écran, sous son titre.
 *
 * Des liens, pas des boutons : chaque volet a son adresse. Sur téléphone la
 * rangée défile, et le volet ouvert est amené sous les yeux.
 */

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'
import { useT } from '@/lib/i18n/index.tsx'
import { ecranDuVolet } from '@/lib/navigation.ts'

export function Volets({
  actif,
  className,
}: {
  /** Quand l'adresse ne suffit pas : `/puzzles?defi=1` et `/puzzles` partagent la leur. */
  actif?: string
  className?: string
}) {
  const t = useT()
  const pathname = usePathname()
  const ouvert = useRef<HTMLAnchorElement>(null)
  const ecran = ecranDuVolet(pathname)
  const choisi = actif ?? pathname

  useEffect(() => {
    const lien = ouvert.current
    const rangee = lien?.parentElement
    if (!lien || !rangee) return
    // La rangée seulement : `scrollIntoView` ferait aussi défiler la page.
    rangee.scrollLeft = lien.offsetLeft - (rangee.clientWidth - lien.offsetWidth) / 2
  }, [choisi])

  if (!ecran?.volets) return null
  return (
    // -mx-3 : la plus petite marge de page. Plus large, la rangée débordait des
    // écrans à plateau, dont la marge n'est que de 12 px.
    <nav
      aria-label={t(ecran.labelKey)}
      className={clsx(
        'relative -mx-3 flex gap-6 overflow-x-auto border-b border-line px-3 [scrollbar-width:none] sm:mx-0 sm:px-0 print:hidden',
        className,
      )}
    >
      {ecran.volets.map((volet) => {
        const ici = volet.href === choisi
        return (
          <Link
            key={volet.href}
            ref={ici ? ouvert : undefined}
            href={volet.href}
            aria-current={ici ? 'page' : undefined}
            className={clsx(
              'flex min-h-12 min-w-11 shrink-0 items-center justify-center whitespace-nowrap border-b-[3px] text-[15px] font-semibold transition-colors',
              ici
                ? 'border-accent text-ink'
                : 'border-transparent text-muted hover:border-line-strong hover:text-ink',
            )}
          >
            {t(volet.labelKey)}
          </Link>
        )
      })}
    </nav>
  )
}
