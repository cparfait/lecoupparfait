'use client'

/**
 * Les trente-deux derniers jours, sur une moitié d'échiquier.
 *
 * Un pion sur les jours où l'on a joué, une dame sur ceux où la colonne est
 * finie. Aucune flamme, aucun score : on voit ses pièces se développer.
 *
 * Les jours viennent de l'appareil, et du serveur quand on a un compte ; on
 * réunit les deux, parce qu'aucun n'a de raison d'être en retard sur l'autre.
 */

import { useEffect, useMemo, useState } from 'react'
import clsx from 'clsx'
import { pieceUrl } from '@/components/board/boardKit.ts'
import { useQuotidien } from '@/lib/daily/useQuotidien.ts'
import { joursDuCalendrier, lireJours, reunirJours, type JourPasse } from '@/lib/daily/quotidien.ts'
import { useI18n } from '@/lib/i18n/index.tsx'
import { langue } from '@/lib/i18n/langues.ts'
import { usePreferences } from '@/lib/store/preferences.ts'

const COLONNES = 8

export function Calendrier() {
  const { t, locale } = useI18n()
  const { etat } = useQuotidien()
  const jeu = usePreferences((s) => s.pieceSet)
  const [duServeur, setDuServeur] = useState<JourPasse[]>([])

  useEffect(() => {
    let vivant = true
    void fetch('/api/quotidien', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { jours?: JourPasse[] } | null) => {
        if (vivant && d?.jours) setDuServeur(d.jours)
      })
      .catch(() => undefined)
    return () => {
      vivant = false
    }
  }, [])

  const jours = useMemo(() => {
    if (!etat) return null
    const faits = new Map(reunirJours(lireJours(), duServeur).map((j) => [j.jour, j.dame]))
    return joursDuCalendrier(etat.jour).map((jour) => ({ jour, dame: faits.get(jour) }))
  }, [etat, duServeur])

  const total = jours?.length ?? 0
  const faits = jours?.filter((j) => j.dame !== undefined).length ?? 0
  const date = useMemo(
    () =>
      new Intl.DateTimeFormat(langue(locale).bcp47, {
        day: 'numeric',
        month: 'long',
        timeZone: 'UTC',
      }),
    [locale],
  )

  return (
    <section aria-labelledby="mes-jours">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h2 id="mes-jours" className="text-[17px] font-bold">
          {t('moi.jours', { n: total || 32 })}
        </h2>
      </div>
      <div
        role="img"
        aria-label={t('moi.joursFaits', { faits, n: total })}
        className="grid aspect-[2/1] w-full grid-cols-8"
      >
        {(jours ?? Array.from({ length: 32 }, () => null)).map((entree, i, tous) => {
          const rangee = Math.floor(i / COLONNES)
          const foncee = (rangee + (i % COLONNES)) % 2 === 1
          const aujourdhui = i === tous.length - 1
          return (
            <span
              key={entree?.jour ?? i}
              title={entree ? date.format(new Date(`${entree.jour}T00:00:00Z`)) : undefined}
              className={clsx(
                'grid aspect-square place-items-center',
                aujourdhui && 'outline-3 -outline-offset-3 outline-accent',
              )}
              style={{ background: foncee ? 'var(--case-foncee)' : 'var(--case-claire)' }}
            >
              {entree?.dame !== undefined && entree && (
                /* eslint-disable-next-line @next/next/no-img-element -- Un SVG local, déjà à la bonne taille. */
                <img
                  src={pieceUrl(jeu, 'w', entree.dame ? 'q' : 'p')}
                  alt=""
                  className="h-[84%] w-[84%]"
                />
              )}
            </span>
          )
        })}
      </div>
      <p className="mt-2.5 text-[14px] text-muted">{t('moi.legende')}</p>
    </section>
  )
}
