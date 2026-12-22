'use client'

/**
 * Fin de partie.
 *
 * On annonce le résultat, on rappelle *comment* la partie s'est terminée — un
 * débutant ne sait pas toujours pourquoi la partie s'est arrêtée — et on
 * propose immédiatement les deux gestes suivants : rejouer, ou analyser.
 *
 * Le bouton d'analyse est mis en avant volontairement : c'est le moment où l'on
 * apprend le plus, juste après avoir joué, quand on se souvient encore de ce
 * qu'on avait en tête.
 */

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useDialogue } from '@/lib/useDialogue.ts'
import Link from 'next/link'
import {
  Check,
  Gauge,
  LayoutGrid,
  RotateCcw,
  Share2,
  Swords,
  Target,
  Trophy,
  X,
} from 'lucide-react'
import clsx from 'clsx'
import type { Color } from 'chess.js'
import type { GameResult, GameStatus } from '@coupparfait/core'
import { formatPgnDate, toPgn } from '@coupparfait/core'
import { Button } from '@/components/ui/index.tsx'
import { Confettis } from '@/components/ui/Confettis.tsx'
import { toast } from '@/components/ui/Toast.tsx'
import { pieceUrl } from '@/components/board/boardKit.ts'
import { usePreferences } from '@/lib/store/preferences.ts'
import type { PlayedMove } from '@/lib/game/useChessGame.ts'
import type { BilanDesCoups as Bilan } from '@/lib/game/useQualitesDesCoups.ts'
import { BilanDesCoups } from '@/components/game/BilanDesCoups.tsx'
import { useT } from '@/lib/i18n/index.tsx'

/*
  Les deux états sans phrase restent hors du dictionnaire.

  « En attente » et « en cours » ne sont pas des fins de partie : la boîte ne
  se monte jamais dessus. Les traduire aurait demandé deux clés vides dans
  trente-neuf langues, que personne n'aurait jamais lues.
*/
const SANS_RAISON = new Set<GameStatus>(['waiting', 'playing'])

export function GameOverDialog({
  status,
  result,
  playerColor,
  opponentName,
  portrait,
  moves,
  bilan,
  ratingDelta,
  nonClassee,
  onRematch,
  onNewGame,
  reprise,
  prolongee,
  retour,
  quete,
  seance,
}: {
  status: GameStatus
  result: GameResult
  /** Couleur du joueur humain, ou `null` en partie locale. */
  playerColor: Color | null
  opponentName: string
  /** Son portrait, quand il en a un. Sinon, le roi de son camp. */
  portrait?: string
  moves: PlayedMove[]
  /**
   * La pertinence des coups de chaque camp, si l'écran l'a calculée.
   *
   * Elle vient de `useQualitesDesCoups`, qui tourne déjà pendant la partie pour
   * colorer la liste des coups : à l'arrivée ici, le gros du travail est fait
   * et il ne reste au plus que les derniers coups à juger.
   */
  bilan?: Bilan
  /** Variation de classement, si la partie était classée. */
  ratingDelta?: number | null
  /**
   * Pourquoi la partie ne compte pas, quand elle devait compter.
   *
   * Une phrase, sans majuscule ni point : elle s'insère après « Partie non
   * classée : ». Laissé vide quand la partie n'était pas classée au départ —
   * il n'y a alors rien à expliquer, personne n'attendait de points.
   */
  nonClassee?: string | null
  onRematch?: () => void
  onNewGame?: () => void
  /**
   * Reprendre la partie hors statistiques, le résultat restant acquis.
   *
   * Deux cas, une même idée. Au temps : perdre une position qu'on était en
   * train de jouer ne dit rien de ce qu'on aurait su en faire — on continue
   * sans pendule. Sur un mat : on revient avant le coup qui l'a permis, pour
   * chercher ce qu'on aurait pu jouer à la place. Dans les deux cas le résultat
   * a déjà été compté, et la suite ne compte nulle part.
   */
  reprise?: { libelle: string; precision: string; icone: ReactNode; action: () => void }
  /** La partie a été reprise après sa fin : cette fin-ci ne compte pas. */
  prolongee?: boolean
  /**
   * Retour vers l'écran qui a envoyé jouer, quand il y en a un.
   *
   * Le duel de carrière arrive ici sans que le joueur ait choisi son
   * adversaire : il a cliqué « Affronter l'adversaire » sur la carte, et c'est
   * là qu'il veut revenir — pour voir ce que sa victoire a débloqué, ou ce
   * qu'il reste à faire. Sans ce bouton, la seule issue était « Nouvelle
   * partie », qui le renvoyait aux réglages qu'on lui avait justement épargnés.
   */
  retour?: { href: string; libelle: string }
  /**
   * Le relevé du thème, quand la partie était une séance pédagogique.
   *
   * C'est la promesse faite avant de commencer : « le bilan comptera les
   * positions où ce thème est apparu ». Une promesse tenue dans la boîte de fin
   * plutôt que sur une page séparée, parce que c'est le seul moment où on la
   * lira — trois clics plus loin, la partie est déjà oubliée.
   *
   * Les chiffres viennent de `releverLeTheme`, qui rejoue la partie et
   * interroge chaque position. Aucun appel au moteur : c'est une lecture de
   * plateau, et elle dit donc la vérité même hors ligne.
   */
  seance?: {
    theme: string
    pour: number
    contre: number
    coups: number[]
  }
  /**
   * La quête du jour qui a envoyé jouer, s'il y en a une.
   *
   * On arrivait ici par « Gagner une partie » depuis l'accueil, on gagnait, et
   * la boîte proposait « Revanche » et « Analyser » — sans un mot sur la quête,
   * ni sur ce qu'il restait à faire. Il fallait retourner à l'accueil pour
   * savoir si ça avait compté.
   *
   * Deux issues, selon l'état : rentrer voir sa journée quand c'est fait,
   * enchaîner une partie quand il s'en faut encore d'une victoire.
   */
  quete?: { libelle: string; faite: boolean; restantes: number }
}) {
  const t = useT()
  const pieceSet = usePreferences((state) => state.pieceSet)
  const [dismissed, setDismissed] = useState(false)

  /**
   * Délai avant d'annoncer le résultat.
   *
   * Le coup qui met fin à la partie est le plus instructif de tous — c'est le
   * mat qu'on voulait voir, ou celui qu'on n'a pas vu venir. Une boîte de
   * dialogue qui recouvre l'échiquier à l'instant même où il tombe supprime
   * précisément ce qu'on avait à regarder.
   */
  const [revealed, setRevealed] = useState(false)
  useEffect(() => {
    const timer = setTimeout(() => setRevealed(true), 1800)
    return () => clearTimeout(timer)
  }, [])

  /*
    Échap refermait déjà ; le reste manquait.

    Ici le focus initial compte plus qu'ailleurs : l'annonce de fin de partie
    apparaît toute seule, sans qu'on ait cliqué quoi que ce soit, et le focus
    restait sur le dernier bouton touché — souvent une case du plateau. « Rejouer »
    demandait donc de retrouver le bouton à la souris.

    `actif` : le dialogue ne se monte pas toujours, et un piège à focus armé
    sur un conteneur absent piégerait le clavier dans le vide.
  */
  const boite = useRef<HTMLDivElement>(null)
  useDialogue(boite, {
    onFermer: () => setDismissed(true),
    actif: !dismissed && revealed,
  })

  if (dismissed || !revealed) return null

  const won = playerColor !== null && result === (playerColor === 'w' ? '1-0' : '0-1')
  const drawn = result === '1/2-1/2'
  const title =
    playerColor === null
      ? drawn
        ? t('game.over.draw')
        : result === '1-0'
          ? t('game.over.whiteWins')
          : t('game.over.blackWins')
      : drawn
        ? t('game.over.draw')
        : won
          ? t('game.over.win')
          : t('game.over.loss')

  /*
    L'ambiance. Le rouge de la gaffe ne sert plus : perdre n'est pas une
    erreur d'affichage, et à deux sur un écran il accueillait même le vainqueur.
    Une victoire s'allume, une défaite s'éteint.
  */
  const fete = won || (playerColor === null && !drawn)
  const teinte = fete ? 'var(--q-best)' : drawn ? 'var(--accent)' : 'var(--text-faint)'

  // Face à face, on montre l'adversaire. À deux sur le même écran, celui qui
  // vient de gagner.
  const campMontre: Color =
    playerColor === null ? (result === '0-1' ? 'b' : 'w') : playerColor === 'w' ? 'b' : 'w'

  const raison =
    status === 'timeout' && drawn
      ? // Article 6.9 : le drapeau est tombé, mais l'adversaire n'avait plus de
        // quoi mater. « Au temps » seul se lirait comme une défaite.
        t('game.over.timeoutNoMate')
      : SANS_RAISON.has(status)
        ? result
        : t(`game.reasons.${status}` as never)

  // En coups, comme sur une feuille de partie, et non en demi-coups.
  const nombreDeCoups = Math.ceil(moves.length / 2)
  const enCoups = t(nombreDeCoups > 1 ? 'game.over.moveCount' : 'game.over.moveCountOne', {
    n: nombreDeCoups,
  })

  const partager = async () => {
    const texte = t(
      playerColor === null
        ? 'game.over.shareLocal'
        : drawn
          ? 'game.over.shareDraw'
          : won
            ? 'game.over.shareWin'
            : 'game.over.shareLoss',
      { adversaire: opponentName, coups: enCoups },
    )
    const url = window.location.origin
    if (navigator.share) {
      try {
        await navigator.share({ text: texte, url })
        return
      } catch (erreur) {
        // Feuille de partage refermée : c'est un choix, pas une panne.
        if (erreur instanceof DOMException && erreur.name === 'AbortError') return
      }
    }
    // L'appli Android passe par ici : sa WebView n'a pas de feuille de partage.
    try {
      await navigator.clipboard.writeText(`${texte} ${url}`)
      toast.success(t('game.over.shareCopied'), t('game.over.shareCopiedHint'))
    } catch {
      toast.warning(t('game.over.shareFailed'))
    }
  }

  /** Prépare le PGN pour l'analyse : on le passe par le stockage de session. */
  const handOffForAnalysis = () => {
    const pgn = toPgn(
      moves.map((move, index) => ({
        ply: index,
        moveNumber: Math.floor(index / 2) + 1,
        color: move.color,
        san: move.san,
        uci: move.uci,
        fenBefore: move.before,
        fenAfter: move.after,
        scoreBefore: { type: 'cp', value: 0 },
        scoreAfter: { type: 'cp', value: 0 },
        winBefore: 50,
        winAfter: 50,
        winLoss: 0,
        centipawnLoss: 0,
        accuracy: 100,
        quality: 'good',
        motifs: [],
      })),
      {
        headers: {
          Event: t('game.over.pgnEvent'),
          Date: formatPgnDate(new Date()),
          White: playerColor === 'w' ? t('common.you') : opponentName,
          Black: playerColor === 'b' ? t('common.you') : opponentName,
          Result: result,
        },
      },
    )
    try {
      sessionStorage.setItem('coupparfait.pendingAnalysis', pgn)
      // Analyser sa partie vue d'en face demande un effort de retournement
      // permanent : on ouvre du côté où l'on jouait. En partie locale il n'y a
      // pas de « son » camp, et l'analyse garde alors la vue des Blancs.
      if (playerColor) sessionStorage.setItem('coupparfait.pendingAnalysisSide', playerColor)
      // Le résultat voyage à part, en plus de l'en-tête `Result` du PGN.
      // L'application vient de l'afficher en grand — « tu as gagné », « échec
      // et mat » — et le faire ensuite redécouvrir par la relecture en relisant
      // du texte qu'on a soi-même écrit ajoute une occasion de le perdre.
      sessionStorage.setItem('coupparfait.pendingAnalysisResult', result)
    } catch {
      // Mode navigation privée très restrictif : l'analyse partira à vide, on
      // pourra toujours coller le PGN à la main.
    }
  }

  return (
    <div
      // En feuille au bas de l'écran sur téléphone : la position finale reste
      // visible au-dessus. Centrée ailleurs.
      className="fixed inset-0 z-[90] grid items-end justify-items-center p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:place-items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="game-over-title"
    >
      {/* Voile léger et **sans flou** : la position finale doit rester lisible
          derrière l'annonce. Un clic à côté referme, pour revenir à
          l'échiquier sans avoir à choisir une action. */}
      <div
        className="absolute inset-0 bg-black/35"
        onClick={() => setDismissed(true)}
        aria-hidden
      />

      {fete && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
          <Confettis />
        </div>
      )}

      {/* Opaque, comme toute surface qui se superpose au contenu : à travers
          le verre, l'échiquier passait au milieu du texte et « Victoire ! » se
          lisait par-dessus un damier. */}
      <div
        ref={boite}
        // Le bilan ajoute une boîte, et le détail déplié une dizaine de
        // lignes : sur un téléphone en paysage, « Retour au menu » sortait par
        // le bas sans qu'aucun défilement ne le rattrape.
        className="popover animate-slide-up relative max-h-[calc(100dvh-2rem)] w-full max-w-sm overflow-y-auto p-5 pt-0 text-center shadow-[var(--shadow-lg)]"
      >
        {/* Quarante-quatre points : une croix de vingt-quatre se rate au
            pouce, et c'est le geste qu'on fait pour revoir la position. Le
            bouton est absolu, sa taille ne pousse rien. */}
        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="absolute right-1.5 top-1.5 z-10 grid h-11 w-11 place-items-center rounded text-faint transition-colors hover:text-ink"
          aria-label={t('game.over.close')}
        >
          <X size={16} aria-hidden />
        </button>

        {/* ── Qui, et comment ────────────────────────────────────────────
            Le bandeau va d'un bord à l'autre et porte la teinte du résultat :
            on sait comment ça s'est fini avant d'avoir lu un mot. */}
        <div
          className="-mx-5 flex items-end gap-4 border-b border-line/60 px-5 pt-5 text-left"
          style={{
            background: `linear-gradient(to bottom, color-mix(in oklab, ${teinte} 30%, transparent), color-mix(in oklab, ${teinte} 8%, transparent))`,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- Pièces et portraits sont des fichiers locaux déjà à la bonne taille. */}
          <img
            src={portrait ?? pieceUrl(pieceSet, campMontre, 'k')}
            alt=""
            className={clsx(
              'h-28 w-20 shrink-0 object-contain object-bottom',
              // Battu, il perd ses couleurs.
              won && 'opacity-80 grayscale',
            )}
          />
          <div className="min-w-0 flex-1 self-center pb-4 pr-8">
            <h2
              id="game-over-title"
              className="font-display text-3xl font-bold leading-tight tracking-tight"
            >
              {title}
            </h2>
            {playerColor !== null && (
              <p className="mt-1 truncate text-[15px] font-semibold">
                {t('game.over.against', { adversaire: opponentName })}
              </p>
            )}
            <p className="mt-0.5 text-sm text-muted">
              {raison}
              {nombreDeCoups > 0 && ` · ${enCoups}`}
            </p>
          </div>
        </div>

        {ratingDelta != null && (
          <p
            className="mt-3 text-lg font-bold tabular-nums"
            style={{ color: ratingDelta >= 0 ? 'var(--q-best)' : 'var(--q-blunder)' }}
          >
            {ratingDelta >= 0 ? '+' : ''}
            {ratingDelta} Elo
          </p>
        )}

        {/* ── Pourquoi cette partie ne compte pas ────────────────────────
            On avait coché « classée », on a gagné, et il ne se passe rien :
            sans un mot, cela ressemble à une panne et on recommence. La raison
            est dite là où on la cherche — à la place du gain qu'on attendait. */}
        {nonClassee && (
          <p className="mt-3 text-[13px] leading-relaxed text-muted">
            {t('game.over.notRated')}&nbsp;{nonClassee}
          </p>
        )}
        {prolongee && (
          <p className="mt-3 text-[13px] leading-relaxed text-muted">
            {t('game.over.continuedUntimed')}
          </p>
        )}

        {/* ── La pertinence des coups ───────────────────────────────────
            Avant les boutons : c'est le bilan qui décide si l'on veut
            « Analyser la partie » ou « Revanche », et le lire après avoir vu
            les boutons revient à ne pas le lire. */}
        {bilan && (
          <BilanDesCoups
            bilan={bilan}
            noms={{
              w:
                playerColor === null
                  ? t('settings.white')
                  : playerColor === 'w'
                    ? t('common.you')
                    : opponentName,
              b:
                playerColor === null
                  ? t('settings.black')
                  : playerColor === 'b'
                    ? t('common.you')
                    : opponentName,
            }}
            className="mt-4"
          />
        )}

        {/* ── Le thème de la séance ─────────────────────────────────────
            Les deux nombres côte à côte, et non un seul : « tu as créé quatre
            avant-postes » flatte sans rien apprendre, « quatre pour toi, six
            contre toi » dit où regarder à la séance suivante. */}
        {seance && (
          <div className="mt-4 rounded-[var(--radius-sm)] bg-surface px-3 py-2.5 text-left">
            <p className="text-[12px] font-semibold text-faint">{t('game.over.seanceTheme')}</p>
            <p className="mt-0.5 text-[14px] font-semibold">{seance.theme}</p>

            {seance.pour + seance.contre === 0 ? (
              <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
                {t('game.over.seanceNever')}
              </p>
            ) : (
              <>
                <div className="mt-2 flex gap-6">
                  <span>
                    <span className="block font-display text-2xl font-bold tabular-nums leading-none text-[var(--q-best)]">
                      {seance.pour}
                    </span>
                    <span className="mt-0.5 block text-[12px] text-muted">
                      {t('game.over.seanceFor')}
                    </span>
                  </span>
                  <span>
                    <span className="block font-display text-2xl font-bold tabular-nums leading-none text-[var(--q-inaccuracy-text)]">
                      {seance.contre}
                    </span>
                    <span className="mt-0.5 block text-[12px] text-muted">
                      {t('game.over.seanceAgainst')}
                    </span>
                  </span>
                </div>
                {seance.coups.length > 0 && (
                  <p className="mt-2 text-[13px] leading-relaxed text-muted">
                    {t('game.over.seanceMovesBefore')}{' '}
                    <span className="tabular-nums text-ink">{seance.coups.join(', ')}</span>{' '}
                    {t('game.over.seanceMovesAfter')}
                  </p>
                )}
              </>
            )}
          </div>
        )}

        {/* ── La quête du jour ──────────────────────────────────────────
            Elle est annoncée avant les boutons parce qu'elle décide lequel
            d'entre eux est le bon. */}
        {quete && (
          <div
            className={clsx(
              'mt-4 rounded-[var(--radius-sm)] px-3 py-2.5 text-left',
              quete.faite ? 'bg-[color-mix(in_oklab,var(--q-best)_14%,transparent)]' : 'bg-surface',
            )}
          >
            <p className="text-[12px] font-semibold text-faint">{t('game.over.questTitle')}</p>
            <p className="mt-0.5 flex items-center gap-1.5 text-[14px] font-semibold">
              {quete.faite ? (
                <Check size={14} className="shrink-0 text-[var(--q-best)]" aria-hidden />
              ) : (
                <Target size={14} className="shrink-0 text-faint" aria-hidden />
              )}
              {quete.libelle}
              {quete.faite && (
                <span className="text-[var(--q-best)]">{t('game.over.questDone')}</span>
              )}
            </p>
            <p className="mt-1 text-[12px] leading-relaxed text-muted">
              {quete.faite
                ? quete.restantes === 0
                  ? t('game.over.questAllDone')
                  : t(
                      quete.restantes > 1
                        ? 'game.over.questRemainingPlural'
                        : 'game.over.questRemaining',
                      { n: quete.restantes },
                    )
                : t('game.over.questTodo')}
            </p>
          </div>
        )}

        <div className="mt-5 space-y-2">
          {/* Quête remplie : la sortie passe devant tout le reste. */}
          {quete?.faite && !retour && (
            <Link href="/" className="block">
              <Button variant="primary" size="lg" fullWidth icon={<Trophy size={16} />}>
                {t('game.over.backToQuests')}
              </Button>
            </Link>
          )}
          {/* Quête à finir : le bouton qui la finit, en premier. */}
          {quete && !quete.faite && onRematch && (
            <Button
              variant="primary"
              size="lg"
              fullWidth
              icon={<RotateCcw size={16} />}
              onClick={() => {
                setDismissed(true)
                onRematch()
              }}
            >
              {t('game.over.playAgain')}
            </Button>
          )}
          {retour && (
            <Link href={retour.href} className="block">
              <Button variant="primary" size="lg" fullWidth icon={<Trophy size={16} />}>
                {retour.libelle}
              </Button>
            </Link>
          )}

          {/* Sans coup joué, l'analyse n'a rien à dire : proposer le bouton
              n'aboutirait qu'à un « format non reconnu » sur l'autre écran. */}
          {moves.length > 0 && (
            <Link href="/analyse" onClick={handOffForAnalysis} className="block">
              <Button
                variant={retour || quete ? 'secondary' : 'primary'}
                size="lg"
                fullWidth
                icon={<Gauge size={16} />}
              >
                {t('game.analyse')}
              </Button>
            </Link>
          )}

          {reprise && (
            <div>
              <Button
                variant="secondary"
                size="lg"
                fullWidth
                icon={reprise.icone}
                onClick={() => {
                  setDismissed(true)
                  reprise.action()
                }}
              >
                {reprise.libelle}
              </Button>
              <p className="mt-1.5 text-[12px] leading-relaxed text-faint">{reprise.precision}</p>
            </div>
          )}

          <div className="flex gap-2">
            {onRematch && (
              <Button
                variant="secondary"
                fullWidth
                icon={<RotateCcw size={15} />}
                onClick={() => {
                  setDismissed(true)
                  onRematch()
                }}
              >
                {t('game.rematch')}
              </Button>
            )}
            {onNewGame && (
              <Button
                variant="ghost"
                fullWidth
                icon={<Swords size={15} />}
                onClick={() => {
                  setDismissed(true)
                  onNewGame()
                }}
              >
                {t('game.newGame')}
              </Button>
            )}
          </div>

          {/* La sortie, et il n'y en avait aucune.

              Les trois actions proposées mènent toutes à un échiquier :
              analyser, rejouer, recommencer. Qui ne veut aucune des trois
              referme la boîte — et se retrouve devant une partie terminée, sur
              un écran dont les boutons se sont désactivés en même temps
              qu'elle. Il ne restait plus qu'à revenir en arrière dans le
              navigateur, ce qui n'existe pas franchement sur un téléphone.

              En lien plutôt qu'en bouton : c'est la porte de service, pas
              l'issue qu'on recommande. */}
          <div className="flex items-center justify-center gap-2 pt-1">
            {moves.length > 0 && (
              <button
                type="button"
                onClick={() => void partager()}
                className="inline-flex min-h-11 items-center gap-1.5 px-3 text-[14px] font-medium text-muted transition-colors hover:text-ink"
              >
                <Share2 size={14} aria-hidden />
                {t('game.over.share')}
              </button>
            )}
            <Link
              href="/jouer"
              className="inline-flex min-h-11 items-center gap-1.5 px-3 text-[14px] font-medium text-muted transition-colors hover:text-ink"
            >
              <LayoutGrid size={13} aria-hidden />
              {t('game.over.backToMenu')}
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
