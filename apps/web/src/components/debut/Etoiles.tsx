'use client'

/**
 * Les étoiles posées sur l'échiquier, et les cases barrées.
 *
 * Un calque par-dessus `Board2D`, qui ne sait rien des étoiles : il laisse
 * passer le doigt, et tout se joue sur le plateau comme d'habitude.
 */

import { useId } from 'react'
import type { Square } from 'chess.js'
import { squarePosition } from '@/components/board/boardKit.ts'

/** Une étoile à cinq branches, aux pointes arrondies par le contour. */
const TRACE =
  'M12 2.6l2.75 5.9 6.45.8-4.75 4.42 1.24 6.38L12 16.95 6.31 20.1l1.24-6.38L2.8 9.3l6.45-.8z'

export function Etoile({ className }: { className?: string }) {
  const id = useId()
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <defs>
        <radialGradient id={id} cx="42%" cy="36%" r="62%">
          <stop offset="0" stopColor="var(--etoile-coeur)" />
          <stop offset="1" stopColor="var(--etoile)" />
        </radialGradient>
      </defs>
      <path
        d={TRACE}
        fill={`url(#${id})`}
        stroke="var(--etoile-bord)"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function place(square: Square) {
  const { left, top } = squarePosition(square, 'w')
  return { left: `${left}%`, top: `${top}%` }
}

export function CalqueDesEtoiles({
  etoiles,
  prise,
  barrees = [],
}: {
  etoiles: readonly Square[]
  /** L'étoile qu'on vient d'attraper, le temps qu'elle s'efface. */
  prise: Square | null
  barrees?: readonly Square[]
}) {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[var(--radius)]"
      aria-hidden
    >
      {barrees.map((c) => (
        <span
          key={c}
          className="absolute h-[12.5%] w-[12.5%] bg-[color-mix(in_oklab,var(--danger-strong)_38%,transparent)]"
          style={place(c)}
        />
      ))}
      {etoiles.map((c, i) => (
        <span
          key={c}
          className="absolute grid h-[12.5%] w-[12.5%] place-items-center"
          style={place(c)}
        >
          <span
            className="animate-debut-etoile block h-[74%] w-[74%] drop-shadow-[0_2px_5px_rgb(0_0_0/.4)]"
            style={{ ['--retard' as string]: `${i * -0.7}s` }}
          >
            <Etoile className="h-full w-full" />
          </span>
        </span>
      ))}
      {prise && (
        <span
          key={`prise-${prise}`}
          className="absolute grid h-[12.5%] w-[12.5%] place-items-center"
          style={place(prise)}
        >
          <Etoile className="animate-debut-prise h-[74%] w-[74%]" />
        </span>
      )}
    </div>
  )
}
