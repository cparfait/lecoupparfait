'use client'

/**
 * La séance du jour : huit exercices, l'un après l'autre.
 *
 * L'avancement est celui de la quête `colonne` : il suit donc le compte d'un
 * appareil à l'autre, et fait vivre la série sans rien de plus. `?encore=1`
 * rejoue une colonne pour le plaisir, sans rien compter.
 */

import { Suspense, useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { X } from 'lucide-react'
import clsx from 'clsx'
import { pieceUrl } from '@/components/board/boardKit.ts'
import { Exercice } from '@/components/colonne/Exercice.tsx'
import { VoiceQuickToggle } from '@/components/layout/VoiceQuickToggle.tsx'
import { Button, ButtonLink, Skeleton } from '@/components/ui/index.tsx'
import { Confettis } from '@/components/ui/Confettis.tsx'
import { useIdentite } from '@/lib/auth/useIdentite.ts'
import { useNiveauRetenu } from '@/lib/apprendre/useNiveauRetenu.ts'
import { CASES } from '@/lib/colonne/cases.ts'
import type { Exercice as Donnee } from '@/lib/colonne/colonne.ts'
import { ouvrirSeance, signaler, type Seance } from '@/lib/colonne/chargement.ts'
import { avancerQuete, etatDuJour, reprendreDepuisLeServeur } from '@/lib/daily/quotidien.ts'
import { useQuotidien } from '@/lib/daily/useQuotidien.ts'
import { useT } from '@/lib/i18n/index.tsx'
import { playSound } from '@/lib/sound.ts'
import { usePreferences } from '@/lib/store/preferences.ts'

export default function ColonnePage() {
  return (
    <div className="ecran-de-partie relative flex min-h-[calc(100dvh-var(--entete))] flex-col overflow-hidden">
      <Suspense fallback={<Attente />}>
        <SeanceDuJour />
      </Suspense>
    </div>
  )
}

function SeanceDuJour() {
  const encore = useSearchParams().get('encore') === '1'
  const identite = useIdentite()
  const niveau = useNiveauRetenu()
  // Monté ici aussi : c'est lui qui range la journée sous le bon compte.
  useQuotidien()

  const [seance, setSeance] = useState<Seance | null>(null)
  const [jour, setJour] = useState('')
  const [tour, setTour] = useState(encore ? 1 : 0)
  /** Les cases gravies, 0 à `CASES`. */
  const [faites, setFaites] = useState(0)
  const [donnee, setDonnee] = useState<Donnee | null>(null)
  const debut = useRef(0)

  const pseudo = identite === undefined ? undefined : (identite?.username ?? null)
  const elo = niveau === undefined ? undefined : (niveau?.elo ?? null)

  // ── Ouvrir ────────────────────────────────────────────────────────────────
  useEffect(() => {
    if (pseudo === undefined || elo === undefined) return
    let vivant = true
    void (async () => {
      const etat = await reprendreDepuisLeServeur()
      const ouverte = await ouvrirSeance({ jour: etat.jour, tour, pseudo, elo })
      if (!vivant) return
      setJour(etat.jour)
      setFaites(tour > 0 ? 0 : (etat.avancement.colonne ?? 0))
      setSeance(ouverte)
    })()
    return () => {
      vivant = false
    }
  }, [pseudo, elo, tour])

  // ── La case en cours, et la suivante pendant qu'on la joue ────────────────
  useEffect(() => {
    if (!seance || faites >= CASES) return
    let vivant = true
    void seance.charger(faites).then((exercice) => {
      if (!vivant) return
      debut.current = Date.now()
      setDonnee(exercice)
      if (faites + 1 < CASES) void seance.charger(faites + 1)
    })
    return () => {
      vivant = false
    }
  }, [seance, faites])

  const fini = useCallback(
    (duPremierCoup: boolean) => {
      if (!donnee) return
      signaler(donnee, duPremierCoup, jour, Date.now() - debut.current)
      // Sans bandeau : l'écran de fin dit déjà tout, et un bandeau au milieu
      // de la séance couperait ce qu'il félicite.
      if (tour === 0) avancerQuete('colonne')
      if (donnee.source === 'puzzle' && duPremierCoup) avancerQuete('puzzles')
    },
    [donnee, jour, tour],
  )

  const continuer = useCallback(() => {
    setDonnee(null)
    setFaites((n) => n + 1)
  }, [])

  if (seance && faites >= CASES) {
    return (
      <Couronnement
        onEncore={() => {
          setSeance(null)
          setDonnee(null)
          setTour((n) => n + 1)
        }}
      />
    )
  }

  return (
    <>
      <Barre faites={faites} />
      {donnee ? (
        <Exercice key={donnee.id} donnee={donnee} onFini={fini} onContinuer={continuer} />
      ) : (
        <Attente />
      )}
    </>
  )
}

function Fermer() {
  const t = useT()
  return (
    <Link
      href="/"
      aria-label={t('common.close')}
      title={t('common.close')}
      className="grid h-11 w-11 shrink-0 place-items-center rounded-[var(--radius-sm)] transition-colors hover:bg-surface-hover"
    >
      <X size={22} aria-hidden />
    </Link>
  )
}

/** Les huit cases, en petit : une par exercice, dans les couleurs du damier. */
function Barre({ faites }: { faites: number }) {
  const t = useT()
  return (
    <div className="flex items-center gap-2 px-2 pt-2 sm:px-4">
      <Fermer />
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={CASES}
        aria-valuenow={faites}
        aria-label={t('colonne.avance', { n: faites, total: CASES })}
        className="mx-auto grid h-4 w-full max-w-[460px] flex-1 grid-cols-8 gap-1"
      >
        {Array.from({ length: CASES }, (_, i) => (
          <span
            key={i}
            className={clsx(
              'rounded-[4px] transition-colors duration-300',
              i < faites
                ? 'bg-accent'
                : i === faites
                  ? 'bg-surface-strong ring-2 ring-inset ring-accent'
                  : 'bg-surface-strong ring-1 ring-inset ring-line',
            )}
          />
        ))}
      </div>
      <VoiceQuickToggle className="shrink-0" />
    </div>
  )
}

function Attente() {
  return (
    <div className="mx-auto flex w-full max-w-[600px] flex-1 flex-col gap-4 pt-16" aria-hidden>
      <Skeleton className="mx-4 h-9 w-2/3" />
      <Skeleton className="aspect-square w-full" />
    </div>
  )
}

/** La dernière case : le pion est devenu dame. */
function Couronnement({ onEncore }: { onEncore: () => void }) {
  const t = useT()
  const titre = useRef<HTMLHeadingElement>(null)
  const [serie, setSerie] = useState(0)

  useEffect(() => {
    setSerie(etatDuJour().serie)
    playSound('victory')
    titre.current?.focus({ preventScroll: true })
  }, [])

  const jeu = usePreferences((s) => s.pieceSet)

  return (
    <>
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden" aria-hidden>
        <Confettis />
      </div>
      <div className="p-2">
        <Fermer />
      </div>
      <div className="mx-auto flex w-full max-w-[420px] flex-1 flex-col items-center justify-center gap-7 px-5 pb-8 text-center paysage:max-w-[820px] paysage:flex-row paysage:gap-10 paysage:pb-4">
        <span className="grid aspect-square w-[min(64vw,38dvh)] shrink-0 place-items-center bg-[var(--case-foncee)] paysage:w-[62dvh]">
          {/* eslint-disable-next-line @next/next/no-img-element -- Un SVG local, déjà à la bonne taille. */}
          <img
            src={pieceUrl(jeu, 'w', 'q')}
            alt=""
            className="animate-colonne-monter h-[88%] w-[88%]"
          />
        </span>
        <div className="flex w-full flex-col items-center gap-7 paysage:gap-4">
          <div>
            <h1
              ref={titre}
              tabIndex={-1}
              className="titre-affiche text-[clamp(3.2rem,16vw,4.6rem)] outline-none paysage:text-[3rem]"
            >
              {t('colonne.finiTitre')}
            </h1>
            <p className="mt-3 text-[18px] text-muted">
              {serie > 0 && (
                <span className="font-semibold text-ink">
                  {serie > 1 ? t('colonne.serie', { n: serie }) : t('colonne.serieUne')}{' '}
                </span>
              )}
              {t('colonne.finiPhrase')}
            </p>
          </div>
          <div className="flex w-full flex-col gap-2">
            <ButtonLink
              href="/jouer"
              variant="primary"
              size="lg"
              fullWidth
              className="min-h-[60px] text-[18px]"
            >
              {t('colonne.jouerPartie')}
            </ButtonLink>
            <Button variant="ghost" size="lg" fullWidth onClick={onEncore}>
              {t('colonne.encore')}
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}
