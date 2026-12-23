'use client'

/**
 * Jouer : une partie contre l'ordinateur tout de suite, et à côté toutes les
 * autres façons de jouer.
 *
 * Le portrait de l'adversaire tenait la moitié de l'écran sur un grand aplat
 * violet, et repoussait le reste sous le pli. Il n'est plus qu'une vignette : ce
 * qu'on vient choisir ici, c'est une force, une pendule, ou quelqu'un.
 *
 * La force de départ est la même que sur l'écran de réglages : la dernière
 * qu'on a battue, sinon celle que `suggestedLevel` conseille, sinon la plus
 * douce.
 */

import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Eye, Globe, Mail, Minus, Plus, Smartphone, Trophy, UserPlus } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import clsx from 'clsx'
import { BOT_LEVELS, BOT_PERSONALITIES, botLevel, suggestedLevel } from '@coupparfait/core'
import { PortraitAdversaire } from '@/components/brand/PortraitAdversaire.tsx'
import { ListeDEcrans } from '@/components/layout/ListeDEcrans.tsx'
import { Button, ButtonLink } from '@/components/ui/index.tsx'
import { useNiveauRetenu } from '@/lib/apprendre/useNiveauRetenu.ts'
import { chargerPartieEnCours } from '@/lib/game/partieEnCours.ts'
import { useT } from '@/lib/i18n/index.tsx'
import { tCoeur } from '@/lib/i18n/resoudre.ts'
import { ecransDe } from '@/lib/navigation.ts'
import type { Progression } from './ordinateur/progression.ts'

/** Les cadences proposées ici ; les seize autres sont dans les réglages. */
const PENDULES = [
  { id: '0+0', minutes: 0 },
  { id: '600+5', minutes: 10 },
  { id: '180+2', minutes: 3 },
] as const

/** Deux variantes de la partie contre l'ordinateur, sous son bouton. */
const REGLAGES = [
  { href: '/jouer/ordinateur', labelKey: 'jouerNu.regler' },
  { href: '/jouer/pedagogique', labelKey: 'ecrans.theme' },
] as const

/** Une icône par façon de jouer ; l'adresse et le nom viennent de `ECRANS`. */
const ICONES: Record<string, LucideIcon> = {
  '/jouer/ami': UserPlus,
  '/jouer/lichess': Globe,
  '/correspondance': Mail,
  '/jouer/local': Smartphone,
  '/tournois': Trophy,
  '/jouer/regarder': Eye,
}

/** Les écrans à volets de l'onglet, dépliés : un choix, une ligne. */
const GROUPES = ecransDe('/jouer').flatMap(({ id, icon, labelKey, volets }) =>
  volets
    ? [{ id, labelKey, lignes: volets.map((v) => ({ ...v, icon: ICONES[v.href] ?? icon })) }]
    : [],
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
  const force = t('computer.opponentStrength', {
    elo: bot.elo,
    n: niveau,
    total: BOT_LEVELS.length,
  })

  return (
    <div className="page max-w-[1080px]">
      <h1 className="titre-affiche mb-6 text-[2.3rem] lg:mb-10 lg:text-[3.4rem]">
        {t('jouerNu.jouer')}
      </h1>
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 paysage:grid-cols-2 paysage:gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
        <section aria-labelledby="contre-ordinateur" className="min-w-0">
          <h2 id="contre-ordinateur" className="mb-4 text-[17px] font-bold">
            {t('nav.vsComputer')}
          </h2>

          <div
            aria-live="polite"
            className={clsx(
              'flex min-h-16 items-center gap-4 transition-opacity',
              !pret && 'opacity-0',
            )}
          >
            <PortraitAdversaire personality={adversaire} size={64} />
            <div className="min-w-0">
              <p className="text-[22px] font-bold leading-tight">{tCoeur(t, adversaire.name)}</p>
              <p className="mt-0.5 text-[15px] tabular-nums text-muted">{force}</p>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-3">
            <Button
              variant="secondary"
              className="!h-12 !w-12 shrink-0 !px-0"
              aria-label={t('jouerNu.moinsFort')}
              title={t('jouerNu.moinsFort')}
              disabled={!pret || niveau <= 1}
              onClick={() => setChoisi(niveau - 1)}
            >
              <Minus size={20} aria-hidden />
            </Button>
            <input
              type="range"
              min={1}
              max={BOT_LEVELS.length}
              value={niveau}
              disabled={!pret}
              aria-label={t('computer.ladderLabel', { n: BOT_LEVELS.length })}
              aria-valuetext={`${tCoeur(t, adversaire.name)}, ${force}`}
              onChange={(event) => setChoisi(Number(event.target.value))}
              className="curseur min-w-0 flex-1"
              style={{ '--part': (niveau - 1) / (BOT_LEVELS.length - 1) } as CSSProperties}
            />
            <Button
              variant="secondary"
              className="!h-12 !w-12 shrink-0 !px-0"
              aria-label={t('jouerNu.plusFort')}
              title={t('jouerNu.plusFort')}
              disabled={!pret || niveau >= BOT_LEVELS.length}
              onClick={() => setChoisi(niveau + 1)}
            >
              <Plus size={20} aria-hidden />
            </Button>
          </div>

          <div
            role="radiogroup"
            aria-label={t('jouerNu.pendule')}
            className="mt-4 grid grid-cols-[1.4fr_1fr_1fr] gap-2"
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

          <div className="mt-4 flex flex-col gap-2">
            <Button
              variant="primary"
              size="lg"
              fullWidth
              className="min-h-14 text-[18px]"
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
                className="min-h-14 text-[18px]"
              >
                {t('jouerNu.reprendre')}
              </ButtonLink>
            )}
          </div>
          <div className="mt-2 flex flex-wrap justify-between gap-x-6">
            {REGLAGES.map(({ href, labelKey }) => (
              <Link
                key={href}
                href={href}
                className="inline-flex min-h-11 items-center text-[15px] font-semibold text-muted hover:text-ink hover:underline"
              >
                {t(labelKey)}
              </Link>
            ))}
          </div>
        </section>

        <div className="flex min-w-0 flex-col gap-8">
          {GROUPES.map(({ id, labelKey, lignes }) => (
            <section key={id} aria-labelledby={`groupe-${id}`}>
              <h2 id={`groupe-${id}`} className="mb-3 text-[17px] font-bold">
                {t(labelKey)}
              </h2>
              <ListeDEcrans ecrans={lignes} />
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
