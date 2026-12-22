'use client'

/**
 * « Ta première victoire » : de la première visite au premier mat.
 *
 * Pour quelqu'un qui n'a jamais touché une pièce. Trois règles :
 *
 *  1. **Une ligne par écran.** Ce qu'une phrase ne dit pas, l'étoile le montre.
 *  2. **Jamais de « suivant ».** L'étape s'enchaîne d'elle-même quand elle est
 *     réussie : le seul geste à apprendre est de déplacer une pièce.
 *  3. **On ne peut pas perdre, ni rester bloqué.** Un coup qui gâcherait la
 *     partie est repris en disant pourquoi, et une flèche paraît d'elle-même
 *     à qui hésite.
 *
 * Le chemin est dans `lib/debut/parcours.ts`, l'adversaire et ses conseils
 * dans `lib/debut/finale.ts`. Tout se joue sur l'appareil, sans compte.
 */

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Lightbulb, RotateCcw, X } from 'lucide-react'
import clsx from 'clsx'
import { Chess } from 'chess.js'
import type { PieceSymbol, Square } from 'chess.js'
import { BOT_PERSONALITIES } from '@coupparfait/core'
import { Board2D } from '@/components/board/Board2D.tsx'
import type { Arrow } from '@/components/board/boardKit.ts'
import { CavalePortrait } from '@/components/brand/CavalePortrait.tsx'
import { PortraitAdversaire } from '@/components/brand/PortraitAdversaire.tsx'
import { CalqueDesEtoiles, Etoile } from '@/components/debut/Etoiles.tsx'
import { Frise } from '@/components/debut/Frise.tsx'
import { VoiceQuickToggle } from '@/components/layout/VoiceQuickToggle.tsx'
import { Confettis } from '@/components/ui/Confettis.tsx'
import { Button, ButtonLink } from '@/components/ui/index.tsx'
import { conseil, juger, reponseDuRoi } from '@/lib/debut/finale.ts'
import {
  ETAPES,
  traitAuxBlancs,
  versUneEtoile,
  type Coup,
  type EtapeDebut,
} from '@/lib/debut/parcours.ts'
import { lireDebut, retenirDebut } from '@/lib/debut/progression.ts'
import { useLegalMoves } from '@/lib/game/useLegalMoves.ts'
import type { TranslationKey } from '@/lib/i18n/index.tsx'
import { useT } from '@/lib/i18n/index.tsx'
import { playMoveFor, playSound } from '@/lib/sound.ts'
import { speak, stopSpeaking } from '@/lib/speech.ts'
import { usePreferences } from '@/lib/store/preferences.ts'
import { vibrer } from '@/lib/vibration.ts'

/** Le temps de voir ce qu'on vient de réussir avant l'étape suivante. */
const ENCHAINER_MS = 1100
/** Le temps de voir le mauvais coup, avant qu'il ne soit repris. */
const REPRENDRE_MS = 800
/** La « réflexion » du roi noir. */
const REPONSE_MS = 650
/** L'hésitation après laquelle la flèche paraît d'elle-même. */
const HESITATION_MS = 6000

export default function DebuterPage() {
  // `null` : l'écran d'accueil. `ETAPES.length` : la victoire.
  const [rang, setRang] = useState<number | null>(null)

  // Avant l'affichage : qui revient au milieu ne doit pas voir passer l'accueil.
  useLayoutEffect(() => {
    const debut = lireDebut()
    if (debut.etape > 0) setRang(debut.etape)
  }, [])

  const reussir = useCallback(() => {
    const suivant = (rang ?? 0) + 1
    const fini = suivant >= ETAPES.length
    retenirDebut({ etape: fini ? 0 : suivant, fini })
    setRang(suivant)
  }, [rang])

  const etape = rang === null ? null : ETAPES[rang]

  return (
    <div className="ecran-de-partie relative isolate flex min-h-[calc(100dvh-var(--entete))] flex-col overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(90% 50% at 50% 0%, var(--aurora-1), transparent 72%), radial-gradient(70% 40% at 50% 100%, var(--aurora-2), transparent 70%)',
        }}
        aria-hidden
      />
      {rang === null ? (
        <Accueil onCommencer={() => setRang(0)} />
      ) : etape ? (
        <Etape key={etape.id} etape={etape} rang={rang} onReussie={reussir} />
      ) : (
        <Victoire onRecommencer={() => setRang(0)} />
      )}
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
//  L'accueil et la victoire : Cavale, un titre, un bouton
// ─────────────────────────────────────────────────────────────────────────────

/** Les étoiles autour de Cavale : placées à la main, jamais sur son visage. */
const ETOILES_DU_DECOR = [
  { place: 'start-[4%] top-[20%] w-9', retard: '0s' },
  { place: 'end-[5%] top-[10%] w-12', retard: '-.8s' },
  { place: 'end-[0%] top-[56%] w-7', retard: '-1.5s' },
] as const

function Scene({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex w-full max-w-[460px] flex-1 flex-col items-center justify-center gap-6 px-5 pb-6 pt-12 text-center paysage:max-w-[820px] paysage:flex-row paysage:gap-10 paysage:pt-4 paysage:pb-4">
      <div className="relative h-[min(38dvh,360px)] w-full max-w-[320px] animate-slide-up paysage:h-[80dvh]">
        <CavalePortrait className="absolute inset-0" />
        {ETOILES_DU_DECOR.map(({ place, retard }) => (
          <span
            key={place}
            className={clsx('animate-debut-etoile absolute block', place)}
            style={{ ['--retard' as string]: retard }}
            aria-hidden
          >
            <Etoile className="w-full" />
          </span>
        ))}
      </div>
      <div className="flex w-full flex-col items-center gap-6 paysage:gap-4">{children}</div>
    </div>
  )
}

function Accueil({ onCommencer }: { onCommencer: () => void }) {
  const t = useT()
  return (
    <>
      <Fermer className="absolute start-2 top-2" />
      <Scene>
        <div>
          <h1 className="titre-affiche text-[2.5rem] sm:text-[3rem]">{t('debut.accueilTitre')}</h1>
          <p className="mt-3 text-[16px] text-muted">{t('debut.accueilPhrase')}</p>
        </div>
        <div className="flex w-full max-w-[340px] flex-col gap-2">
          <Button
            variant="primary"
            size="lg"
            fullWidth
            onClick={onCommencer}
            className="min-h-14 text-[17px]"
          >
            {t('debut.commencer')}
            <ArrowRight size={20} className="rtl:-scale-x-100" aria-hidden />
          </Button>
          <ButtonLink href="/jouer" variant="ghost" size="lg" className="w-full">
            {t('debut.saitDeja')}
          </ButtonLink>
        </div>
      </Scene>
    </>
  )
}

function Victoire({ onRecommencer }: { onRecommencer: () => void }) {
  const t = useT()
  const titre = useRef<HTMLHeadingElement>(null)

  // Le plateau vient de disparaître avec le curseur du clavier dessus.
  useEffect(() => titre.current?.focus(), [])

  return (
    <>
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden" aria-hidden>
        <Confettis />
      </div>
      <Fermer className="absolute start-2 top-2" />
      <Scene>
        <div className="animate-carriere-tampon">
          <h1
            ref={titre}
            tabIndex={-1}
            className="titre-affiche text-[2.7rem] outline-none sm:text-[3.4rem]"
          >
            {t('debut.finTitre')}
          </h1>
          <p className="mt-3 text-[18px] text-muted">{t('debut.finPhrase')}</p>
        </div>
        <Frise rang={ETAPES.length} className="w-full max-w-[340px]" />
        <div className="flex w-full max-w-[340px] flex-col gap-2">
          <ButtonLink
            href="/jouer/ordinateur?niveau=1"
            variant="primary"
            size="lg"
            className="min-h-14 w-full text-[17px]"
          >
            {t('debut.vraiePartie')}
            <ArrowRight size={20} className="rtl:-scale-x-100" aria-hidden />
          </ButtonLink>
          <div className="flex justify-center gap-1">
            <ButtonLink href="/apprendre" variant="ghost" size="lg">
              {t('debut.lecons')}
            </ButtonLink>
            <Button
              variant="ghost"
              size="lg"
              icon={<RotateCcw size={15} aria-hidden />}
              onClick={onRecommencer}
            >
              {t('debut.recommencer')}
            </Button>
          </div>
        </div>
      </Scene>
    </>
  )
}

function Fermer({ className }: { className?: string }) {
  const t = useT()
  return (
    <Link
      href="/"
      aria-label={t('common.close')}
      title={t('common.close')}
      className={clsx(
        'z-20 grid h-11 w-11 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-surface-hover hover:text-ink',
        className,
      )}
    >
      <X size={20} aria-hidden />
    </Link>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
//  Une étape
// ─────────────────────────────────────────────────────────────────────────────

const REPROCHES = {
  pat: 'debut.pat',
  tourPerdue: 'debut.tourPerdue',
} as const satisfies Record<string, TranslationKey>

function Etape({
  etape,
  rang,
  onReussie,
}: {
  etape: EtapeDebut
  rang: number
  onReussie: () => void
}) {
  const t = useT()
  const voix = usePreferences((state) => state.voiceEnabled)

  const [fen, setFen] = useState(etape.fen)
  const [etoiles, setEtoiles] = useState<readonly Square[]>(etape.etoiles ?? [])
  const [prise, setPrise] = useState<Square | null>(null)
  const [dernier, setDernier] = useState<{ from: Square; to: Square } | null>(null)
  const [reproche, setReproche] = useState<TranslationKey | null>(null)
  const [fleche, setFleche] = useState<Coup | null>(null)
  const [reussie, setReussie] = useState(false)
  /** Le plateau ne répond plus : un coup se reprend, ou le roi réfléchit. */
  const [attente, setAttente] = useState(false)

  // Un seul minuteur à la fois, coupé si l'on quitte l'étape.
  const minuteur = useRef<ReturnType<typeof setTimeout> | null>(null)
  const plusTard = useCallback((ms: number, suite: () => void) => {
    if (minuteur.current) clearTimeout(minuteur.current)
    minuteur.current = setTimeout(suite, ms)
  }, [])
  useEffect(
    () => () => {
      if (minuteur.current) clearTimeout(minuteur.current)
    },
    [],
  )

  const jouable = !attente && !reussie
  const coups = useLegalMoves(fen, jouable)

  // ── Ce que dit le coach, à l'écran et à voix haute ────────────────────────
  const phrase = t(reussie ? 'debut.bravo' : (reproche ?? etape.phrase))
  useEffect(() => {
    if (!voix) return
    speak(phrase)
    return () => stopSpeaking()
  }, [phrase, voix])

  // ── La flèche ─────────────────────────────────────────────────────────────
  const montrer = useCallback(() => {
    setFleche(etape.genre === 'etoiles' ? versUneEtoile(fen, etoiles) : conseil(fen))
  }, [etape.genre, fen, etoiles])

  useEffect(() => {
    if (!jouable) return
    const hesitation = setTimeout(montrer, HESITATION_MS)
    return () => clearTimeout(hesitation)
  }, [jouable, montrer])

  // ── Le coup ───────────────────────────────────────────────────────────────
  const gagner = useCallback(() => {
    setReussie(true)
    if (etape.genre === 'partie') playSound('victory')
    plusTard(ENCHAINER_MS, onReussie)
  }, [etape.genre, onReussie, plusTard])

  const jouer = useCallback(
    (from: Square, to: Square, promotion?: PieceSymbol) => {
      if (!jouable) return
      const plateau = new Chess(fen, { skipValidation: true })
      let coup
      try {
        coup = plateau.move({ from, to, promotion })
      } catch {
        return
      }
      playMoveFor(coup)
      setFleche(null)
      setReproche(null)
      setDernier({ from, to })

      if (etape.genre === 'etoiles') {
        setFen(traitAuxBlancs(coup.after))
        if (!etoiles.includes(to)) return
        const restantes = etoiles.filter((c) => c !== to)
        setEtoiles(restantes)
        setPrise(to)
        playSound('confirm', 0.7)
        vibrer(18)
        if (restantes.length === 0) gagner()
        return
      }

      setFen(coup.after)
      const verdict = juger(coup.after)
      if (verdict === 'mat') {
        vibrer([30, 40, 60])
        gagner()
        return
      }

      setAttente(true)
      const faute =
        verdict !== 'bon' ? REPROCHES[verdict] : etape.genre === 'mat' ? 'debut.pasMat' : null
      if (faute) {
        setReproche(faute)
        plusTard(REPRENDRE_MS, () => {
          playSound('error', 0.6)
          setFen(fen)
          setDernier(null)
          setAttente(false)
        })
        return
      }

      plusTard(REPONSE_MS, () => {
        const reponse = reponseDuRoi(coup.after)
        if (reponse) {
          const suite = new Chess(coup.after)
          playMoveFor(suite.move(reponse))
          setFen(suite.fen())
          setDernier(reponse)
        }
        setAttente(false)
      })
    },
    [jouable, fen, etape.genre, etoiles, gagner, plusTard],
  )

  const { roiAttaque, mat } = useMemo(() => {
    const plateau = new Chess(fen, { skipValidation: true })
    if (!plateau.inCheck()) return { roiAttaque: null, mat: false }
    return {
      roiAttaque: plateau.findPiece({ type: 'k', color: plateau.turn() })[0] ?? null,
      mat: plateau.isCheckmate(),
    }
  }, [fen])

  // Jamais sous une pièce : le calque passe au-dessus d'elles et les teinterait.
  const barrees = useMemo(() => {
    const plateau = new Chess(fen, { skipValidation: true })
    return (etape.barrees ?? []).filter((c) => !plateau.get(c))
  }, [fen, etape.barrees])

  const fleches = useMemo<Arrow[]>(
    () => (fleche ? [{ from: fleche.from, to: fleche.to, color: 'blue', weight: 'bold' }] : []),
    [fleche],
  )

  return (
    <div className="mx-auto flex w-full max-w-[1080px] flex-1 flex-col">
      <div className="flex items-center gap-2 px-2 pt-2 sm:px-4">
        <Fermer />
        <Frise rang={reussie ? rang + 1 : rang} className="mx-auto w-full max-w-[460px] flex-1" />
        <VoiceQuickToggle className="shrink-0" />
      </div>

      {/* Une colonne debout ; couché ou sur ordinateur, le plateau à gauche et
          le reste à droite, bouton compris : dessous, il sortait de l'écran. */}
      <div className="grid flex-1 content-center justify-items-center gap-y-3.5 px-3 pb-3 pt-2 lg:grid-cols-[auto_340px] lg:justify-center lg:justify-items-start lg:gap-x-14 paysage:grid-cols-[auto_minmax(0,340px)] paysage:justify-center paysage:justify-items-start paysage:gap-x-6 paysage:pb-2">
        {/* ── Le coach ───────────────────────────────────────────────── */}
        <div className="flex w-full max-w-[560px] items-center gap-3 lg:col-start-2 lg:flex-col lg:items-start lg:gap-5 lg:self-end paysage:col-start-2 paysage:flex-col paysage:items-start paysage:gap-2 paysage:self-end">
          {etape.genre === 'partie' ? (
            <PortraitAdversaire
              personality={BOT_PERSONALITIES.novice}
              size={112}
              className="drop-shadow-[0_10px_14px_rgb(0_0_0/.3)]"
            />
          ) : (
            <CavalePortrait className="relative aspect-[.78] h-[clamp(100px,17dvh,150px)] shrink-0 lg:h-[190px] paysage:h-[90px]" />
          )}
          <div className="min-w-0 flex-1 animate-slide-up">
            <h1 className="titre-affiche text-[1.9rem] sm:text-[2.4rem] lg:text-[3rem]">
              {t(etape.titre)}
            </h1>
            {/* Trois lignes réservées : une phrase plus longue ne doit pas
                faire sauter le plateau sous le doigt. */}
            <p
              aria-live="polite"
              className={clsx(
                'mt-1.5 min-h-[4.2em] text-[16px] leading-[1.4] lg:text-[18px]',
                reussie ? 'font-semibold text-ink' : 'text-muted',
              )}
            >
              {phrase}
            </p>
          </div>
        </div>

        {/* ── Le plateau ─────────────────────────────────────────────── */}
        <div className="relative aspect-square w-[min(100%,560px,calc(100dvh-17.5rem))] lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:w-[min(600px,calc(100dvh-var(--entete)-7rem))] paysage:col-start-1 paysage:row-span-2 paysage:row-start-1 paysage:w-[calc(100dvh-4.5rem)]">
          <Board2D
            fen={fen}
            playable={jouable ? 'w' : null}
            legalMoves={coups}
            onMove={jouer}
            lastMove={dernier}
            checkSquare={roiAttaque}
            checkmate={mat}
            arrows={fleches}
            allowAnnotations={false}
            sansAide
            promotionEnDame
            animationMs={attente ? 380 : undefined}
          />
          <CalqueDesEtoiles etoiles={etoiles} prise={prise} barrees={barrees} />
        </div>
        {etoiles.length > 0 && (
          <p className="sr-only">{t('debut.etoiles', { cases: etoiles.join(', ') })}</p>
        )}
        <Button
          variant="secondary"
          size="lg"
          className="lg:col-start-2 lg:self-start paysage:col-start-2 paysage:self-start"
          icon={<Lightbulb size={17} aria-hidden />}
          onClick={montrer}
          disabled={!jouable}
        >
          {t('debut.montre')}
        </Button>
      </div>
    </div>
  )
}
