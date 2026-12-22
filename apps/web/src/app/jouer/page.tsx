'use client'

/**
 * Jouer : un adversaire, une pendule, un bouton.
 *
 * L'écran listait sept façons de jouer et sept portraits, puis menait à un
 * formulaire de quarante-six commandes. Neuf fois sur dix, on veut une partie
 * tout de suite : elle est là, à la bonne force, et le reste attend dessous.
 *
 * La force de départ est la même que sur l'écran de réglages : la dernière
 * qu'on a battue, sinon celle que `suggestedLevel` conseille, sinon la plus
 * douce.
 */

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ChevronRight, Minus, Plus } from 'lucide-react'
import clsx from 'clsx'
import { BOT_LEVELS, BOT_PERSONALITIES, botLevel, suggestedLevel } from '@coupparfait/core'
import { PortraitAdversaire } from '@/components/brand/PortraitAdversaire.tsx'
import { Button, ButtonLink } from '@/components/ui/index.tsx'
import { useNiveauRetenu } from '@/lib/apprendre/useNiveauRetenu.ts'
import { chargerPartieEnCours } from '@/lib/game/partieEnCours.ts'
import { useT } from '@/lib/i18n/index.tsx'
import { tCoeur } from '@/lib/i18n/resoudre.ts'
import { SECTIONS } from '@/lib/navigation.ts'
import type { Progression } from './ordinateur/progression.ts'

/** Les cadences proposées ici ; les seize autres sont dans les réglages. */
const PENDULES = [
  { id: '0+0', minutes: 0 },
  { id: '600+5', minutes: 10 },
  { id: '180+2', minutes: 3 },
] as const

/** Tout ce qui se joue, sauf les deux portes déjà en grand au-dessus. */
const AUTRES = (SECTIONS.find((s) => s.id === 'jouer')?.entrees ?? []).filter(
  (entree) => entree.href !== '/jouer/ordinateur' && entree.href !== '/jouer/ami',
)

export default function JouerPage() {
  const t = useT()
  const router = useRouter()
  const estime = useNiveauRetenu()
  const [battu, setBattu] = useState<number | null | undefined>(undefined)
  const [choisi, setChoisi] = useState<number | null>(null)
  const [pendule, setPendule] = useState<(typeof PENDULES)[number]['id']>('0+0')
  const [aReprendre, setAReprendre] = useState(false)

  useEffect(() => {
    let vivant = true
    void fetch('/api/progression', { cache: 'no-store' })
      .then((r) => (r.ok ? (r.json() as Promise<Progression>) : null))
      .catch(() => null)
      .then((p) => vivant && setBattu(p?.tracked && p.defeated >= 1 ? p.defeated : null))
    void chargerPartieEnCours().then((partie) => vivant && setAReprendre(partie !== null))
    return () => {
      vivant = false
    }
  }, [])

  const conseille = battu ?? (estime ? suggestedLevel(estime.elo) : 1)
  const niveau = choisi ?? Math.min(BOT_LEVELS.length, conseille)
  // Tant qu'on ne sait pas, le nom et la force restent masqués : sans cela, un
  // habitué voyait passer Pion avant le sien.
  const pret = choisi !== null || (battu !== undefined && estime !== undefined)
  const bot = botLevel(niveau)
  const adversaire = BOT_PERSONALITIES[bot.personality]

  return (
    <div className="page max-w-[1080px]">
      <h1 className="sr-only">{t('jouerNu.jouer')}</h1>
      <div className="mx-auto grid w-full max-w-[460px] gap-5 paysage:max-w-none paysage:grid-cols-[auto_minmax(0,1fr)] paysage:items-center paysage:gap-8 lg:max-w-none lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:items-center lg:gap-16">
        {/* L'adversaire, sur sa case. */}
        <div className="mx-auto relative aspect-square w-[min(100%,calc(100dvh-36rem))] min-w-[150px] bg-[var(--case-foncee)] lg:w-[min(100%,68dvh)] paysage:w-[calc(100dvh-8rem)]">
          <PortraitAdversaire
            personality={adversaire}
            size={520}
            className={clsx(
              'absolute inset-[6%] !h-[88%] !w-[88%] transition-opacity duration-200',
              !pret && 'opacity-0',
            )}
          />
        </div>

        <div className="flex flex-col gap-4 lg:gap-6">
          <div className="grid grid-cols-[60px_minmax(0,1fr)_60px] items-center gap-3">
            <Button
              variant="secondary"
              className="!h-[60px] !px-0"
              aria-label={t('jouerNu.moinsFort')}
              title={t('jouerNu.moinsFort')}
              disabled={!pret || niveau <= 1}
              onClick={() => setChoisi(niveau - 1)}
            >
              <Minus size={22} aria-hidden />
            </Button>
            <div
              aria-live="polite"
              className={clsx('text-center transition-opacity', !pret && 'opacity-0')}
            >
              <p className="titre-affiche text-[2.2rem] lg:text-[3rem]">
                {tCoeur(t, adversaire.name)}
              </p>
              <p className="mt-1 text-[14px] font-medium tabular-nums text-muted">
                {t('jouerNu.niveauSur', { n: niveau, total: BOT_LEVELS.length })}
              </p>
            </div>
            <Button
              variant="secondary"
              className="!h-[60px] !px-0"
              aria-label={t('jouerNu.plusFort')}
              title={t('jouerNu.plusFort')}
              disabled={!pret || niveau >= BOT_LEVELS.length}
              onClick={() => setChoisi(niveau + 1)}
            >
              <Plus size={22} aria-hidden />
            </Button>
          </div>

          <p className="min-h-[1.45em] text-balance text-center text-[17px] leading-[1.45] text-muted">
            {pret && tCoeur(t, adversaire.devise)}
          </p>

          <div
            role="radiogroup"
            aria-label={t('jouerNu.pendule')}
            className="grid grid-cols-[1.4fr_1fr_1fr] gap-2"
          >
            {PENDULES.map(({ id, minutes }) => (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={pendule === id}
                onClick={() => setPendule(id)}
                className={clsx(
                  'min-h-12 rounded-[var(--radius-sm)] border-2 px-2 text-[15px] font-semibold transition-colors',
                  pendule === id
                    ? 'border-ink text-ink'
                    : 'border-line text-muted hover:border-line-strong',
                )}
              >
                {minutes === 0 ? t('jouerNu.sansPendule') : t('jouerNu.minutes', { n: minutes })}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-2">
            <Button
              variant="primary"
              size="lg"
              fullWidth
              className="min-h-[60px] text-[18px]"
              disabled={!pret}
              onClick={() =>
                router.push(
                  `/jouer/ordinateur?direct=1&niveau=${niveau}&tc=${encodeURIComponent(pendule)}`,
                )
              }
            >
              {t('jouerNu.jouer')}
            </Button>
            {aReprendre && (
              <ButtonLink
                href="/jouer/ordinateur?reprendre=1"
                variant="outline"
                size="lg"
                fullWidth
                className="min-h-[60px] text-[18px]"
              >
                {t('jouerNu.reprendre')}
              </ButtonLink>
            )}
            <ButtonLink
              href="/jouer/ami"
              variant="secondary"
              size="lg"
              fullWidth
              className="min-h-[60px] text-[18px]"
            >
              {t('jouerNu.quelquun')}
            </ButtonLink>
            <ButtonLink href="/jouer/ordinateur" variant="ghost" size="md" fullWidth>
              {t('jouerNu.regler')}
            </ButtonLink>
          </div>
        </div>
      </div>

      <section className="mx-auto mt-10 max-w-[460px] lg:mt-16 lg:max-w-none">
        <h2 className="mb-2 text-[17px] font-bold">{t('jouerNu.autres')}</h2>
        <ul className="border-t border-line lg:grid lg:grid-cols-2 lg:gap-x-16 lg:border-0">
          {AUTRES.map(({ href, icon: Icone, labelKey }) => (
            <li key={href} className="border-b border-line">
              <Link
                href={href}
                className="flex min-h-14 items-center gap-3.5 text-[16px] font-semibold transition-colors hover:bg-surface-hover"
              >
                <Icone size={19} className="shrink-0 text-muted" aria-hidden />
                <span className="min-w-0 flex-1 truncate">{t(labelKey)}</span>
                <ChevronRight
                  size={18}
                  className="shrink-0 text-faint rtl:-scale-x-100"
                  aria-hidden
                />
              </Link>
            </li>
          ))}
          <li className="border-b border-line">
            <Link
              href="/jouer/adversaires"
              className="flex min-h-14 items-center text-[16px] font-semibold text-[var(--accent-text)] hover:underline"
            >
              {t('play.allPortraits')}
            </Link>
          </li>
        </ul>
      </section>
    </div>
  )
}
