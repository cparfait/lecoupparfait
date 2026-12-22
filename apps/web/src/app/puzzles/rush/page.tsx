'use client'

/**
 * Manche chronométrée.
 *
 * Les puzzles ordinaires apprennent à *trouver* ; celui-ci apprend à
 * *reconnaître*. C'est une autre compétence, et celle qui manque le plus en
 * partie rapide : voir la fourchette en une seconde, pas en trente.
 *
 * Trois erreurs et la manche s'arrête. Ce n'est pas une punition mais une
 * borne : sans elle on s'acharne sur un puzzle trop dur et la manche perd son
 * sens, qui est d'enchaîner.
 *
 * Le meilleur score reste dans le navigateur. Le mettre en base supposerait
 * une table et un classement, donc une compétition — or on cherche ici à se
 * comparer à soi-même.
 */

import { useCallback, useEffect, useRef, useState } from 'react'
import type { PuzzleDeDuel } from '@coupparfait/core'
import Link from 'next/link'
import { Check, Flame, RotateCcw, Swords, Timer, X } from 'lucide-react'
import clsx from 'clsx'
import { useT, type TranslationKey } from '@/lib/i18n/index.tsx'
import { ChessBoard } from '@/components/board/ChessBoard.tsx'
import { Button, ButtonLink, Card, Spinner, TitreDePage } from '@/components/ui/index.tsx'
import { useLegalMoves } from '@/lib/game/useLegalMoves.ts'
import { useManche } from '@/lib/puzzles/useManche.ts'
import { playSound } from '@/lib/sound.ts'

type Mode = '3min' | '5min' | 'survie'

const MODES: Array<{
  id: Mode
  labelKey: TranslationKey
  seconds: number | null
  hintKey: TranslationKey
}> = [
  {
    id: '3min',
    labelKey: 'rush.threeMinutes',
    seconds: 180,
    hintKey: 'rush.threeMinutesHint',
  },
  {
    id: '5min',
    labelKey: 'rush.fiveMinutes',
    seconds: 300,
    hintKey: 'rush.fiveMinutesHint',
  },
  {
    id: 'survie',
    labelKey: 'rush.survival',
    seconds: null,
    hintKey: 'rush.survivalHint',
  },
]

/** Nombre d'erreurs qui arrête la manche. */
const MAX_ERRORS = 3

/** Longueur de la série demandée : assez pour ne jamais en manquer. */
const SERIES = 40

const BEST_KEY = 'coupparfait.rushBest'

export default function RushPage() {
  const t = useT()
  const [mode, setMode] = useState<Mode>('3min')
  const [phase, setPhase] = useState<'choix' | 'chargement' | 'jeu' | 'fin'>('choix')

  const [solved, setSolved] = useState(0)
  const [errors, setErrors] = useState(0)
  const [left, setLeft] = useState(0)
  const [best, setBest] = useState(0)

  const deadline = useRef<number | null>(null)

  useEffect(() => {
    try {
      setBest(Number(localStorage.getItem(BEST_KEY) ?? 0))
    } catch {
      // Stockage refusé : on jouera sans record.
    }
  }, [])

  // ── Chronomètre ─────────────────────────────────────────────────────────
  // Les dix dernières secondes s'entendent : le chiffre est en haut de l'écran,
  // et les yeux sont sur l'échiquier. Une seule fois par manche — d'où la
  // référence plutôt qu'un état, qui rejouerait le son à chaque battement.
  const alerteTemps = useRef(false)
  useEffect(() => {
    if (phase !== 'jeu') {
      alerteTemps.current = false
      return
    }
    if (deadline.current === null) return
    const timer = setInterval(() => {
      const remaining = Math.max(0, Math.round((deadline.current! - Date.now()) / 1000))
      setLeft(remaining)
      if (remaining <= 10 && remaining > 0 && !alerteTemps.current) {
        alerteTemps.current = true
        playSound('lowtime')
      }
      if (remaining === 0) setPhase('fin')
    }, 250)
    return () => clearInterval(timer)
  }, [phase])

  // ── Fin de manche ───────────────────────────────────────────────────────
  useEffect(() => {
    if (phase !== 'fin') return
    playSound(solved > best ? 'victory' : 'defeat')
    if (solved > best) {
      setBest(solved)
      try {
        localStorage.setItem(BEST_KEY, String(solved))
      } catch {
        // Sans stockage, le record ne survivra pas à la page.
      }
    }
  }, [phase, solved, best])

  const { fen, camp, jouable, eclat, lancer, onMove } = useManche({
    actif: phase === 'jeu',
    onReponse: ({ juste }) => {
      if (juste) {
        setSolved(solved + 1)
        return true
      }
      setErrors(errors + 1)
      if (errors + 1 < MAX_ERRORS) return true
      setPhase('fin')
      return false
    },
    onEpuisee: () => setPhase('fin'),
  })
  const legalMoves = useLegalMoves(fen, jouable !== null)

  const start = useCallback(async () => {
    setPhase('chargement')
    try {
      const response = await fetch(`/api/puzzles?rush=${SERIES}`)
      const data: { puzzles?: PuzzleDeDuel[] } = await response.json()
      if (!data.puzzles || data.puzzles.length === 0) {
        setPhase('choix')
        return
      }
      setSolved(0)
      setErrors(0)
      lancer(data.puzzles)

      const seconds = MODES.find((entry) => entry.id === mode)!.seconds
      deadline.current = seconds ? Date.now() + seconds * 1000 : null
      setLeft(seconds ?? 0)
      // Le coup d'envoi. Il dit que le chronomètre part — et c'est le moment
      // où l'on baisse les yeux sur l'échiquier.
      playSound('start')
      setPhase('jeu')
    } catch {
      setPhase('choix')
    }
  }, [mode, lancer])

  // ── Écrans ──────────────────────────────────────────────────────────────
  if (phase === 'choix' || phase === 'chargement') {
    return (
      <div className="page-etroite">
        <TitreDePage intro={t('rush.hint')}>{t('rush.title')}</TitreDePage>

        <div className="mt-4 space-y-2">
          {MODES.map((entry) => (
            <button
              key={entry.id}
              type="button"
              onClick={() => setMode(entry.id)}
              className={clsx(
                'w-full rounded-[var(--radius)] border p-3 text-left transition-colors',
                mode === entry.id
                  ? 'border-accent bg-accent/10'
                  : 'border-line hover:bg-surface-hover',
              )}
            >
              <span className="block text-sm font-semibold">{t(entry.labelKey)}</span>
              <span className="mt-0.5 block text-[14px] text-muted">{t(entry.hintKey)}</span>
            </button>
          ))}
        </div>

        {best > 0 && (
          <p className="mt-3 flex items-center gap-1.5 text-[14px] text-muted">
            <Flame size={14} className="text-[var(--q-inaccuracy)]" aria-hidden />
            {t('rush.recordIs')} <strong className="font-semibold text-ink">{best}</strong>{' '}
            {t('rush.puzzlesWord')}
          </p>
        )}

        <Button
          variant="primary"
          size="lg"
          fullWidth
          className="mt-4"
          onClick={() => void start()}
          disabled={phase === 'chargement'}
          icon={phase === 'chargement' ? <Spinner size={16} /> : <Timer size={16} />}
        >
          {t(phase === 'chargement' ? 'rush.preparing' : 'rush.start')}
        </Button>

        <ButtonLink
          href="/puzzles/duel"
          size="lg"
          fullWidth
          className="mt-2"
          icon={<Swords size={16} />}
        >
          {t('duel.challengeFriend')}
        </ButtonLink>

        <p className="mt-4 text-center text-xs text-faint">
          {t('rush.footer')}{' '}
          <Link href="/puzzles" className="text-accent hover:underline">
            {t('rush.backToPuzzles')}
          </Link>
        </p>
      </div>
    )
  }

  if (phase === 'fin') {
    const record = solved >= best && solved > 0
    return (
      <div className="mx-auto grid min-h-[60dvh] w-full max-w-md place-items-center px-4">
        <Card glow className="w-full p-6 text-center">
          <p className="font-display text-5xl font-bold tabular-nums">{solved}</p>
          <p className="mt-1 text-sm text-muted">
            {t(solved > 1 ? 'rush.solvedCount' : 'rush.solvedOne')}
          </p>
          {record ? (
            <p className="mt-3 flex items-center justify-center gap-1.5 text-sm font-semibold text-[var(--q-best)]">
              <Flame size={15} aria-hidden />
              {t('rush.newRecord')}
            </p>
          ) : (
            <p className="mt-3 text-[14px] text-faint">{t('rush.recordStays', { n: best })}</p>
          )}
          <div className="mt-5 space-y-1.5">
            <Button
              variant="primary"
              fullWidth
              icon={<RotateCcw size={15} />}
              onClick={() => void start()}
            >
              {t('rush.playAgain')}
            </Button>
            <Button variant="ghost" fullWidth onClick={() => setPhase('choix')}>
              {t('rush.changeMode')}
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  const modeCourant = MODES.find((entry) => entry.id === mode)
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-4">
      {/* ── L'en-tête de la manche ───────────────────────────────────
          L'écran de jeu n'avait ni titre ni sortie : la barre du bas s'efface
          ici — c'est un écran immersif —, et l'on se retrouvait devant un
          échiquier, trois croix et un chronomètre, sans savoir sur quelle page
          on était ni comment en partir autrement qu'en épuisant ses trois
          erreurs. Une ligne suffit : ce qu'on fait, dans quel mode, et le
          bouton pour s'arrêter. */}
      <div className="mb-2 flex items-center gap-2">
        <h1 className="font-display text-base font-bold tracking-tight">{t('rush.title')}</h1>
        {modeCourant && (
          <span className="rounded-full bg-surface px-2 py-0.5 text-[12px] font-medium text-muted">
            {t(modeCourant.labelKey)}
          </span>
        )}
        <button
          type="button"
          onClick={() => setPhase('fin')}
          className="ml-auto rounded-[var(--radius-sm)] px-2 py-1 text-[12px] font-medium text-muted transition-colors hover:bg-surface-hover hover:text-ink"
        >
          {t('rush.stopRun')}
        </button>
      </div>

      {/* ── Compteurs ────────────────────────────────────────────── */}
      <div className="mb-2 flex items-center gap-3">
        <span className="font-display text-2xl font-bold tabular-nums">{solved}</span>
        <span className="text-[14px] text-muted">{t('rush.solvedWord')}</span>

        <span
          className="ml-auto flex items-center gap-1"
          aria-label={t(errors > 1 ? 'rush.errorsOf' : 'rush.errorsOfOne', {
            n: errors,
            max: MAX_ERRORS,
          })}
        >
          {Array.from({ length: MAX_ERRORS }, (_, i) => (
            <X
              key={i}
              size={16}
              className={i < errors ? 'text-[var(--q-blunder)]' : 'text-line'}
              aria-hidden
            />
          ))}
        </span>

        {deadline.current !== null && (
          <span
            className={clsx(
              'flex items-center gap-1 tabular-nums',
              left <= 15 ? 'font-bold text-[var(--q-blunder)]' : 'text-muted',
            )}
          >
            <Timer size={15} aria-hidden />
            {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}
          </span>
        )}
      </div>

      <div
        className={clsx(
          'rounded-[var(--radius)] transition-shadow',
          eclat === 'bon' && 'shadow-[0_0_0_3px_var(--q-best)]',
          eclat === 'faux' && 'shadow-[0_0_0_3px_var(--q-blunder)]',
        )}
      >
        <ChessBoard
          fen={fen}
          orientation={camp}
          playable={jouable}
          legalMoves={legalMoves}
          onMove={onMove}
          showViewToggle={false}
          reservedHeight={12}
        />
      </div>

      <p className="mt-2 flex items-center justify-center gap-1.5 text-[14px] text-muted">
        <Check size={14} className="text-accent" aria-hidden />
        {t(camp === 'w' ? 'rush.whiteToPlay' : 'rush.blackToPlay')}
      </p>
    </div>
  )
}
