'use client'

/**
 * La frise du parcours : les six pièces, le mat, la couronne.
 *
 * C'est la seule indication d'avancement. Une pièce apprise s'allume, et à la
 * fin on les a toutes : la frise est aussi la collection.
 */

import { Crown, Target } from 'lucide-react'
import clsx from 'clsx'
import { pieceUrl } from '@/components/board/boardKit.ts'
import { ETAPES } from '@/lib/debut/parcours.ts'
import { usePreferences } from '@/lib/store/preferences.ts'
import { useT } from '@/lib/i18n/index.tsx'

export function Frise({ rang, className }: { rang: number; className?: string }) {
  const t = useT()
  const jeu = usePreferences((state) => state.pieceSet)
  const total = ETAPES.length

  return (
    <div
      role="img"
      aria-label={t('debut.chemin', { n: Math.min(rang + 1, total), total })}
      className={clsx('flex items-center', className)}
    >
      {ETAPES.map((etape, i) => {
        const acquise = i < rang
        const courante = i === rang
        const Icone = etape.id === 'mat' ? Target : Crown
        return (
          <span key={etape.id} className="contents">
            {i > 0 && (
              <span
                className={clsx(
                  'h-[3px] min-w-1 flex-1 transition-colors duration-500',
                  i <= rang ? 'bg-[var(--etoile)]' : 'bg-line',
                )}
              />
            )}
            <span
              className={clsx(
                'grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 transition-all duration-500 sm:h-9 sm:w-9',
                acquise &&
                  'border-[var(--etoile)] bg-[color-mix(in_oklab,var(--etoile)_30%,var(--surface))]',
                courante && 'scale-110 border-accent bg-surface',
                !acquise && !courante && 'border-line bg-surface',
              )}
            >
              {etape.piece ? (
                // eslint-disable-next-line @next/next/no-img-element -- SVG local, comme sur l'échiquier.
                <img
                  src={pieceUrl(jeu, 'w', etape.piece)}
                  alt=""
                  className={clsx(
                    'h-[82%] w-[82%] transition-all duration-500',
                    !acquise && !courante && 'opacity-35 grayscale',
                  )}
                />
              ) : (
                <Icone size={15} className={acquise || courante ? 'text-ink' : 'text-faint'} />
              )}
            </span>
          </span>
        )
      })}
    </div>
  )
}
