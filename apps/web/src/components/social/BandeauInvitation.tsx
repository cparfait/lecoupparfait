'use client'

/**
 * Le bandeau d'une invitation d'ami : une partie, ou un duel de puzzles.
 *
 * Tiré de `ChallengeWatcher`, qui le dessinait pour les seules parties. Les
 * deux invitations expirent en cinq minutes et demandent la même réponse :
 * elles doivent se reconnaître au premier coup d'œil.
 */

import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { Check, X } from 'lucide-react'
import { Alerte } from '@/components/ui/Alerte.tsx'
import { useT } from '@/lib/i18n/index.tsx'

export function BandeauInvitation({
  icon: Icone,
  titre,
  detail,
  enPartie,
  occupe,
  onReponse,
}: {
  icon: LucideIcon
  titre: string
  detail: ReactNode
  /** Une partie contre quelqu'un est en cours : accepter la quitte. */
  enPartie: boolean
  /** La réponse est en route : les boutons attendent. */
  occupe: boolean
  onReponse: (accepte: boolean) => void
}) {
  const t = useT()
  return (
    /*
      Peint à l'accent, et non en surface neutre.

      Le bandeau empruntait la surface `popover` — celle des menus. Posé sur
      un écran de jeu, il se lisait comme un panneau de plus, et l'on y
      répondait quand on l'avait fini de regarder, c'est-à-dire trop tard :
      une invitation expire en cinq minutes. Le halo qui bat n'est pas une
      coquetterie, c'est la seule chose qui attire l'œil hors de l'échiquier ;
      il s'arrête pour qui demande moins d'animations.

      `insistante` : c'est la seule alerte qui bat sans fin, et c'est l'échéance
      qui le justifie. Les autres attendent sans limite — voir `Alerte`.

      Le portail et le placement viennent maintenant de la pile commune : le
      défi était jusqu'ici la seule alerte posée au bon endroit, les autres se
      rangeaient dans les coins.
    */
    <Alerte role="alert" insistante className="bg-accent p-[2px] shadow-[var(--shadow-lg)]">
      {/* Sur téléphone, les réponses passent sous le texte : à côté, elles ne
          lui laissaient que quatre-vingts points et il tombait mot par mot. */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2.5 rounded-[calc(var(--radius)-2px)] bg-[var(--bg-elev)] p-3 sm:flex-nowrap">
        <span
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent text-[var(--accent-contrast)]"
          aria-hidden
        >
          <Icone size={18} />
        </span>

        <div className="min-w-0 flex-1">
          <p className="hidden text-[12px] font-bold text-accent sm:block">
            {t('bits.invitation')}
          </p>
          <p className="text-sm font-semibold leading-snug">{titre}</p>
          <p className="mt-0.5 text-[12px] text-muted">{detail}</p>
          {/* Accepter quitte l'échiquier en cours — la pendule, elle, continue
                de tourner. On le dit avant, pas après. */}
          {enPartie && (
            <p className="mt-0.5 text-[12px] font-medium text-[var(--q-inaccuracy)]">
              {t('misc.busyPlaying')}
            </p>
          )}
        </div>

        <div className="flex w-full shrink-0 items-center gap-2 sm:w-auto">
          <button
            type="button"
            onClick={() => onReponse(false)}
            disabled={occupe}
            className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-[var(--radius-sm)] border border-line text-sm font-medium text-muted transition-colors hover:bg-surface-hover hover:text-ink disabled:opacity-50 sm:w-11 sm:flex-none sm:border-0"
            aria-label={t('friends.decline')}
            title={t('friends.decline')}
          >
            <X size={17} aria-hidden />
            <span className="sm:hidden">{t('friends.decline')}</span>
          </button>
          <button
            type="button"
            onClick={() => onReponse(true)}
            disabled={occupe}
            className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-[var(--radius-sm)] bg-accent px-3 text-sm font-semibold text-[var(--accent-contrast)] transition-all hover:brightness-110 disabled:opacity-50"
          >
            <Check size={15} aria-hidden />
            {t('friends.accept')}
          </button>
        </div>
      </div>
    </Alerte>
  )
}
