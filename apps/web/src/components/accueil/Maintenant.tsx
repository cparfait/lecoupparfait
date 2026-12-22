'use client'

/** Les lignes de `prochainesChoses`, une par chose qui attend. */

import Link from 'next/link'
import { ArrowRight, Play, Radar, Swords } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import clsx from 'clsx'
import type { ProchaineChose, ProchaineChoseId } from './prochainesChoses.ts'

/** Au-delà, ce n'est plus un rappel, c'est une liste — et une liste appelle un écran. */
const LIGNES_MAX = 3

const ICONES: Record<ProchaineChoseId, LucideIcon> = {
  tonTour: Swords,
  correspondance: Swords,
  partieOuverte: Swords,
  repriseOrdinateur: Play,
  coach: Radar,
}

export function Maintenant({ choses }: { choses: ProchaineChose[] }) {
  if (choses.length === 0) return null

  return (
    <ul className="glass flex flex-col overflow-hidden">
      {choses.slice(0, LIGNES_MAX).map((chose) => {
        const Icone = ICONES[chose.id]
        return (
          <li key={`${chose.id}-${chose.lien}`} className="border-b border-line/60 last:border-0">
            <Link
              href={chose.lien}
              className="flex min-h-14 items-center gap-3 px-4 py-2.5 transition-colors hover:bg-surface-hover"
            >
              <span
                className={clsx(
                  'grid h-8 w-8 shrink-0 place-items-center rounded-[10px] bg-surface-strong',
                  chose.urgent ? 'text-[var(--accent-text)]' : 'text-muted',
                )}
                aria-hidden
              >
                <Icone size={16} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[14px] font-semibold">{chose.titre}</span>
                {chose.detail && (
                  <span className="block truncate text-[12px] text-faint">{chose.detail}</span>
                )}
              </span>
              <span className="shrink-0 text-[13px] font-semibold text-[var(--accent-text)]">
                {chose.action}
              </span>
              <ArrowRight size={14} className="shrink-0 text-faint rtl:-scale-x-100" aria-hidden />
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
