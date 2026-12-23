'use client'

/**
 * La carte d'un adversaire : sa sculpture sur un aplat de sa matière.
 *
 * Elle s'incline légèrement vers la souris, comme un objet qu'on tourne entre
 * ses doigts. Deux variables CSS mises à jour au survol : aucun rendu React par
 * mouvement. Au doigt, pas de survol, et la carte reste d'aplomb.
 */

import { useCallback, useRef } from 'react'
import type { PointerEvent } from 'react'
import clsx from 'clsx'
import type { BotPersonality } from '@coupparfait/core'
import { PortraitAdversaire } from './PortraitAdversaire.tsx'
import { tCoeur } from '@/lib/i18n/resoudre.ts'
import { useT } from '@/lib/i18n/index.tsx'

/** Inclinaison maximale, en degrés. Au-delà, la carte a l'air de tomber. */
const INCLINAISON = 9

export function CarteAdversaire({
  personnalite,
  teinte,
  actif,
  elo,
  niveau,
  onClick,
}: {
  personnalite: BotPersonality
  /** La teinte de la matière — voir `TEINTES_ADVERSAIRES`. */
  teinte: string
  actif: boolean
  elo: number
  niveau: number
  onClick: () => void
}) {
  const t = useT()
  const carte = useRef<HTMLButtonElement>(null)

  const suivre = useCallback((event: PointerEvent<HTMLButtonElement>) => {
    const element = carte.current
    if (!element || event.pointerType !== 'mouse') return
    const cadre = element.getBoundingClientRect()
    const x = (event.clientX - cadre.left) / cadre.width
    const y = (event.clientY - cadre.top) / cadre.height
    element.style.setProperty('--rx', `${((0.5 - y) * 2 * INCLINAISON).toFixed(2)}deg`)
    element.style.setProperty('--ry', `${((x - 0.5) * 2 * INCLINAISON).toFixed(2)}deg`)
  }, [])

  const relacher = useCallback(() => {
    const element = carte.current
    if (!element) return
    element.style.setProperty('--rx', '0deg')
    element.style.setProperty('--ry', '0deg')
  }, [])

  return (
    <button
      ref={carte}
      type="button"
      role="radio"
      aria-checked={actif}
      onClick={onClick}
      onPointerMove={suivre}
      onPointerLeave={relacher}
      style={
        {
          '--teinte': teinte,
          '--rx': '0deg',
          '--ry': '0deg',
          transform: 'perspective(700px) rotateX(var(--rx)) rotateY(var(--ry))',
          transformStyle: 'preserve-3d',
          background: 'color-mix(in oklab, var(--teinte) 18%, var(--surface))',
          borderColor: actif
            ? 'var(--accent)'
            : 'color-mix(in oklab, var(--teinte) 50%, var(--border))',
          boxShadow: actif ? '0 0 0 2px var(--accent)' : undefined,
        } as React.CSSProperties
      }
      className={clsx(
        'group relative flex w-[7.25rem] shrink-0 flex-col items-center overflow-hidden rounded-[var(--radius)] border px-2 pb-2.5 pt-3 text-center',
        'transition-[transform,box-shadow,filter] duration-150 ease-out will-change-transform',
        'hover:-translate-y-1 hover:brightness-110',
        actif ? 'scale-[1.04]' : 'saturate-[.85] hover:saturate-100',
      )}
    >
      <span
        className="relative transition-transform duration-200 ease-out group-hover:scale-110"
        style={{
          transform: 'translateZ(24px)',
        }}
      >
        <PortraitAdversaire personality={personnalite} size={56} />
      </span>

      <span
        className={clsx(
          'mt-2 font-display text-[15px] font-semibold tracking-tight',
          actif ? 'text-ink' : 'text-ink/85',
        )}
        style={{ transform: 'translateZ(12px)' }}
      >
        {tCoeur(t, personnalite.name)}
      </span>
      <span
        className={clsx(
          'mt-1 rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums',
          actif
            ? 'bg-accent/25 text-ink'
            : 'bg-[color-mix(in_oklab,var(--teinte)_22%,transparent)] text-ink/70',
        )}
      >
        {t('opponent.levelBadge', { elo, niveau })}
      </span>
    </button>
  )
}
