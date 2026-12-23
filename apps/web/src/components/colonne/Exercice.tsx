'use client'

/**
 * Un exercice : une question, un plateau, un bouton.
 *
 * Rien d'autre à l'écran, et rien à lire avant de jouer. On peut se tromper
 * autant qu'on veut : le coup se reprend, et l'aide montre d'abord la pièce,
 * puis le coup. Seul le premier essai compte dans le classement des puzzles et
 * dans les erreurs à revoir — c'est ce que `onFini` rapporte.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, Lightbulb } from 'lucide-react'
import clsx from 'clsx'
import { Chess } from 'chess.js'
import type { PieceSymbol, Square } from 'chess.js'
import { Board2D } from '@/components/board/Board2D.tsx'
import type { Arrow, CircleMark } from '@/components/board/boardKit.ts'
import { Button } from '@/components/ui/index.tsx'
import { juger, type Exercice as Donnee } from '@/lib/colonne/colonne.ts'
import { useLegalMoves } from '@/lib/game/useLegalMoves.ts'
import { useT } from '@/lib/i18n/index.tsx'
import type { TranslationKey } from '@/lib/i18n/index.tsx'
import { playMoveFor, playSound } from '@/lib/sound.ts'
import { langueDuTexte, speak, stopSpeaking } from '@/lib/speech.ts'
import { usePreferences } from '@/lib/store/preferences.ts'
import { vibrer } from '@/lib/vibration.ts'

/** Le temps de voir le mauvais coup, avant qu'il ne soit repris. */
const REPRENDRE_MS = 700
/** La réponse de l'adversaire, assez lente pour qu'on la suive. */
const REPONSE_MS = 450

/** Les motifs qu'on sait nommer : ceux que `composer` demande. */
const NOMS_DES_MOTIFS: Record<string, TranslationKey> = {
  hangingPiece: 'puzzles.themeNames.hangingPiece',
  fork: 'puzzles.themeNames.fork',
  pin: 'puzzles.themeNames.pin',
  skewer: 'puzzles.themeNames.skewer',
  discoveredAttack: 'puzzles.themeNames.discoveredAttack',
  trappedPiece: 'puzzles.themeNames.trappedPiece',
  backRankMate: 'puzzles.themeNames.backRankMate',
}

type Etat = 'cherche' | 'attente' | 'juste'

function cases(uci: string): { from: Square; to: Square } {
  return { from: uci.slice(0, 2) as Square, to: uci.slice(2, 4) as Square }
}

export function Exercice({
  donnee,
  onFini,
  onContinuer,
}: {
  donnee: Donnee
  /** Appelé une fois, au dernier bon coup. */
  onFini: (duPremierCoup: boolean) => void
  onContinuer: () => void
}) {
  const t = useT()
  const voix = usePreferences((state) => state.voiceEnabled)

  const [fen, setFen] = useState(donnee.fen)
  const [dernier, setDernier] = useState(donnee.dernier)
  const [rang, setRang] = useState(0)
  const [etat, setEtat] = useState<Etat>('cherche')
  const [mat, setMat] = useState(false)
  const [message, setMessage] = useState<TranslationKey | null>(null)
  /** 0 : rien ; 1 : la pièce ; 2 : le coup. */
  const [aide, setAide] = useState(0)
  const propre = useRef(true)
  const bouton = useRef<HTMLButtonElement>(null)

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

  const tour = donnee.suite[rang]
  const camp = donnee.fen.split(' ')[1] === 'b' ? 'b' : 'w'
  const jouable = etat === 'cherche'
  const coups = useLegalMoves(fen, jouable)

  const cleDeLaQuestion: TranslationKey = `colonne.q.${donnee.question}`
  const question = t(cleDeLaQuestion)
  useEffect(() => {
    if (!voix) return
    // Une question restée en anglais se lit avec une voix anglaise.
    speak(question, { langue: langueDuTexte(cleDeLaQuestion) })
    return () => stopSpeaking()
  }, [question, cleDeLaQuestion, voix])

  // Au clavier, la suite est sous la touche Entrée dès que c'est trouvé.
  useEffect(() => {
    if (etat === 'juste') bouton.current?.focus({ preventScroll: true })
  }, [etat])

  const jouer = useCallback(
    (from: Square, to: Square, promotion?: PieceSymbol) => {
      if (!jouable || !tour) return
      const verdict = juger(fen, tour, `${from}${to}${promotion ?? ''}`)
      if (!verdict) return

      const avant = new Chess(fen, { skipValidation: true })
      playMoveFor(avant.move({ from, to, promotion }))
      setFen(verdict.fen)
      setDernier({ from, to })
      setAide(0)

      if (!verdict.juste) {
        propre.current = false
        setMessage('colonne.rate')
        setEtat('attente')
        const precedent = dernier
        plusTard(REPRENDRE_MS, () => {
          playSound('error', 0.6)
          setFen(fen)
          setDernier(precedent)
          setEtat('cherche')
        })
        return
      }

      const reponse = tour.reponse
      if (verdict.mat || !reponse || rang + 1 >= donnee.suite.length) {
        setMat(verdict.mat)
        setMessage(verdict.mat ? 'colonne.justeMat' : 'colonne.juste')
        setEtat('juste')
        playSound('confirm', 0.7)
        vibrer(18)
        onFini(propre.current)
        return
      }

      setMessage('colonne.suite')
      setEtat('attente')
      plusTard(REPONSE_MS, () => {
        const plateau = new Chess(verdict.fen, { skipValidation: true })
        playMoveFor(plateau.move(reponse))
        setFen(plateau.fen())
        setDernier(cases(reponse))
        setRang(rang + 1)
        setEtat('cherche')
      })
    },
    [jouable, tour, fen, dernier, rang, donnee.suite.length, onFini, plusTard],
  )

  const roiAttaque = useMemo(() => {
    const plateau = new Chess(fen, { skipValidation: true })
    return plateau.inCheck()
      ? (plateau.findPiece({ type: 'k', color: plateau.turn() })[0] ?? null)
      : null
  }, [fen])

  const reference = tour?.joueur[0]
  const marques = useMemo<CircleMark[]>(
    () =>
      aide === 1 && reference && jouable ? [{ square: cases(reference).from, color: 'blue' }] : [],
    [aide, reference, jouable],
  )
  const fleches = useMemo<Arrow[]>(
    () =>
      aide === 2 && reference && jouable
        ? [{ ...cases(reference), color: 'blue', weight: 'bold' }]
        : [],
    [aide, reference, jouable],
  )

  const motif = donnee.motif ? NOMS_DES_MOTIFS[donnee.motif] : undefined
  const precision =
    etat !== 'juste' ? null : motif ? t(motif) : donnee.lecon ? t(donnee.lecon.titre) : null

  return (
    <div className="mx-auto grid w-full max-w-[1080px] flex-1 content-start justify-items-center gap-y-4 pt-3 sm:content-center lg:grid-cols-[auto_minmax(0,380px)] lg:justify-center lg:justify-items-start lg:gap-x-14 paysage:grid-cols-[auto_minmax(0,1fr)] paysage:content-center paysage:justify-items-start paysage:gap-x-6 paysage:ps-4 paysage:pt-0">
      <h1 className="titre-affiche flex min-h-[2.1em] w-full max-w-[600px] items-end px-4 text-[clamp(1.6rem,7.4vw,2.3rem)] lg:col-start-2 lg:min-h-0 lg:self-end lg:px-0 lg:text-[2.9rem] paysage:col-start-2 paysage:min-h-0 paysage:self-end paysage:px-0 paysage:text-[1.6rem]">
        {question}
      </h1>

      {/* Bord à bord sur téléphone : le plateau est la seule chose à toucher. */}
      <div className="aspect-square w-[min(100%,600px,calc(100dvh-18rem))] lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:w-[min(620px,calc(100dvh-7.5rem))] paysage:col-start-1 paysage:row-span-2 paysage:row-start-1 paysage:w-[calc(100dvh-4.25rem)]">
        <Board2D
          fen={fen}
          orientation={camp}
          playable={jouable ? camp : null}
          legalMoves={coups}
          onMove={jouer}
          lastMove={dernier}
          checkSquare={roiAttaque}
          checkmate={mat}
          arrows={fleches}
          circles={marques}
          allowAnnotations={false}
          sansAide
          promotionEnDame={donnee.source === 'lecon'}
        />
      </div>

      <div className="flex w-full max-w-[600px] flex-col gap-3 px-4 pb-4 lg:col-start-2 lg:gap-5 lg:px-0 paysage:col-start-2 paysage:px-0 paysage:pe-4 paysage:pb-0">
        {/* Une ligne réservée : le bouton ne doit pas sauter sous le doigt. */}
        <p aria-live="polite" className="min-h-[1.5em] text-[17px] font-semibold lg:text-[19px]">
          {message && (
            <span
              className={clsx(
                message === 'colonne.rate' && 'text-[var(--q-blunder)]',
                etat === 'juste' && 'text-[var(--q-best)]',
              )}
            >
              {t(message)}
            </span>
          )}
          {precision && <span className="text-muted"> {precision}.</span>}
        </p>
        {etat === 'juste' ? (
          <Button
            ref={bouton}
            variant="primary"
            size="lg"
            fullWidth
            className="min-h-[60px] text-[18px]"
            onClick={onContinuer}
          >
            {t('colonne.continuer')}
            <ArrowRight size={20} className="rtl:-scale-x-100" aria-hidden />
          </Button>
        ) : (
          <Button
            variant="secondary"
            size="lg"
            fullWidth
            className="min-h-[60px] text-[18px]"
            icon={<Lightbulb size={19} aria-hidden />}
            disabled={!jouable || aide === 2}
            onClick={() => {
              propre.current = false
              setAide(aide + 1)
            }}
          >
            {t(aide === 0 ? 'colonne.aide' : 'colonne.aideCoup')}
          </Button>
        )}
      </div>
    </div>
  )
}
