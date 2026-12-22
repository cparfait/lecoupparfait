'use client'

/**
 * Une partie de Lichess, sur notre échiquier.
 *
 * Le même écran que la partie en direct, moins tout ce qui aide. Lichess
 * interdit l'assistance pendant une partie, et la sanction tomberait sur le
 * compte du joueur : ni indice, ni coach, ni coups colorés par le moteur, ni
 * cases sûres, ni nom d'ouverture. Le moteur n'est pas même chargé avant la
 * fin. **Ne rien ajouter ici qui juge ou suggère un coup.**
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Flag, Handshake, Loader2, Swords, Trophy, X } from 'lucide-react'
import { Chess } from 'chess.js'
import type { Color, PieceSymbol, Square } from 'chess.js'
import { SIMPLE_VALUES, START_FEN, capturedPieces } from '@coupparfait/core'
import { ChessBoard, ViewToggle } from '@/components/board/ChessBoard.tsx'
import { GameOverDialog } from '@/components/game/GameOverDialog.tsx'
import { MoveList } from '@/components/game/MoveList.tsx'
import { PlayerBar } from '@/components/game/PlayerBar.tsx'
import { RubanCoups, rubanDepuisLesCoups } from '@/components/game/RubanCoups.tsx'
import { SortieDePartie } from '@/components/game/SortieDePartie.tsx'
import { Button, ButtonLink, Card, EmptyState, Spinner } from '@/components/ui/index.tsx'
import { toast } from '@/components/ui/Toast.tsx'
import { useQuotidien } from '@/lib/daily/useQuotidien.ts'
import { useEcranAllume } from '@/lib/ecranAllume.ts'
import { toPlayedMove } from '@/lib/game/useChessGame.ts'
import { useLegalMoves } from '@/lib/game/useLegalMoves.ts'
import { usePrecoup } from '@/lib/game/usePrecoup.ts'
import { useT } from '@/lib/i18n/index.tsx'
import { chargerLeCompte, useCompteLichess } from '@/lib/lichess/compte.ts'
import {
  pendule as lirePendule,
  rejouerLaPartie,
  resultatDeLaPartie,
  statutDeLaPartie,
  type JoueurLichess,
} from '@/lib/lichess/partie.ts'
import { usePartieLichess, type GesteLichess } from '@/lib/lichess/usePartieLichess.ts'
import { contexteDuSan, playMoveForSan, playResultSound, playSound } from '@/lib/sound.ts'
import { useGrandEcran } from '@/lib/useMediaQuery.ts'
import { vibrerPourLeCoup } from '@/lib/vibration.ts'

function nomDuJoueur(joueur: JoueurLichess): string {
  return joueur.name ?? (joueur.aiLevel ? `Stockfish ${joueur.aiLevel}` : '?')
}

export default function PartieLichessPage() {
  const t = useT()
  const router = useRouter()
  const { id } = useParams<{ id: string }>()
  const { pret, compte } = useCompteLichess()
  const { marquer } = useQuotidien()
  const grandEcran = useGrandEcran()
  const [cotePlateau, setCotePlateau] = useState<number | null>(null)
  const [emplacementBascule, setEmplacementBascule] = useState<HTMLElement | null>(null)

  useEffect(chargerLeCompte, [])
  // Sans compte relié — ou relié à un compte révoqué entre-temps —, c'est la
  // page d'avant qui sait quoi dire.
  useEffect(() => {
    if (pret && !compte) router.replace('/jouer/lichess')
  }, [pret, compte, router])

  const { partie, etat, recuA, connecte, introuvable, partiJusqua, envoyer } = usePartieLichess(
    id,
    compte !== null,
  )

  // ── La position ─────────────────────────────────────────────────────────
  const plateau = useMemo(() => rejouerLaPartie(etat?.moves ?? ''), [etat?.moves])
  const coups = useMemo(() => plateau.history({ verbose: true }).map(toPlayedMove), [plateau])
  const fen = plateau.fen()
  const trait = plateau.turn()

  const moi = compte?.pseudo.toLowerCase()
  const couleur: Color | null = !partie
    ? null
    : partie.white.id === moi
      ? 'w'
      : partie.black.id === moi
        ? 'b'
        : null
  const statut = etat ? statutDeLaPartie(etat, plateau) : 'waiting'
  const enCours = statut === 'playing'
  const resultat = etat ? resultatDeLaPartie(etat, statut) : '*'

  useEcranAllume(enCours)

  /** Le coup joué, montré avant que Lichess ne le confirme. */
  const [enAttente, setEnAttente] = useState<{ de: string; vers: string; coup: string } | null>(
    null,
  )
  const attendu = enAttente?.de === fen ? enAttente : null
  const fenAffichee = attendu?.vers ?? fen

  const jouer = useCallback(
    (from: Square, to: Square, promotion?: PieceSymbol) => {
      const essai = new Chess(fen)
      if (essai.turn() !== couleur) return
      try {
        essai.move({ from, to, promotion })
      } catch {
        return
      }
      const coup = `${from}${to}${promotion ?? ''}`
      setEnAttente({ de: fen, vers: essai.fen(), coup })
      envoyer(`move/${coup}`).catch(() => {
        // Le coup n'est pas passé : la pièce revient, et on le dit.
        setEnAttente((actuel) => (actuel?.de === fen ? null : actuel))
        toast.error(t('lichess.moveFailed'))
      })
    },
    [fen, couleur, envoyer, t],
  )

  // ── Revoir un coup pendant la partie ────────────────────────────────────
  const dernier = coups.length - 1
  const [revu, setRevu] = useState<number | null>(null)
  const revoir = useCallback((ply: number) => setRevu(ply >= dernier ? null : ply), [dernier])
  // Un coup arrive : on revient au direct, la pendule n'attend pas.
  useEffect(() => setRevu(null), [dernier])
  const fenRegardee = revu === null ? fenAffichee : (coups[revu]?.after ?? START_FEN)

  const { echec, materiel } = useMemo(() => {
    const regarde = new Chess(fenRegardee)
    const prises = capturedPieces(regarde)
    const valeur = (pieces: PieceSymbol[]) =>
      pieces.reduce((somme, piece) => somme + SIMPLE_VALUES[piece], 0)
    return {
      echec: regarde.inCheck()
        ? (regarde.findPiece({ type: 'k', color: regarde.turn() })[0] ?? null)
        : null,
      materiel: { ...prises, balance: valeur(prises.w) - valeur(prises.b) },
    }
  }, [fenRegardee])

  const dernierCoup = useMemo(() => {
    if (revu === null && attendu) {
      return { from: attendu.coup.slice(0, 2) as Square, to: attendu.coup.slice(2, 4) as Square }
    }
    const coup = coups[revu ?? dernier]
    return coup ? { from: coup.from, to: coup.to } : null
  }, [revu, attendu, coups, dernier])

  const legalMoves = useLegalMoves(fen, enCours && trait === couleur && !attendu)
  const { precoup, enregistrer, annuler } = usePrecoup({
    fen,
    couleur,
    actif: enCours && revu === null,
    jouer,
  })
  const pendule = useMemo(
    () => (partie && etat ? lirePendule(partie, etat, recuA) : null),
    [partie, etat, recuA],
  )

  // ── Sons, et fin de partie ──────────────────────────────────────────────
  const entendus = useRef<number | null>(null)
  useEffect(() => {
    if (!etat) return
    // Rien au premier état reçu : ce sont des coups déjà joués.
    if (entendus.current !== null && coups.length > entendus.current) {
      const san = coups[coups.length - 1]!.san
      playMoveForSan(san)
      vibrerPourLeCoup(contexteDuSan(san))
    }
    entendus.current = coups.length
  }, [etat, coups])

  /** Vrai si la partie s'est finie sous nos yeux, et non avant d'arriver. */
  const [vecue, setVecue] = useState(false)
  const finTraitee = useRef(false)
  useEffect(() => {
    if (enCours) setVecue(true)
    if (enCours || !etat || !vecue || finTraitee.current) return
    finTraitee.current = true
    if (statut === 'aborted') {
      toast.info(t('lichess.aborted'))
      return
    }
    const gagnee = resultat === (couleur === 'w' ? '1-0' : '0-1')
    playResultSound(resultat === '1/2-1/2' ? 'draw' : gagnee ? 'win' : 'loss')
    marquer('partie')
  }, [enCours, etat, vecue, statut, resultat, couleur, marquer, t])

  // ── Nulle ───────────────────────────────────────────────────────────────
  const nulleDesBlancs = etat?.wdraw === true
  const nulleDesNoirs = etat?.bdraw === true
  const nulleRecue = enCours && (couleur === 'w' ? nulleDesNoirs : nulleDesBlancs)
  const nulleEnvoyee = enCours && (couleur === 'w' ? nulleDesBlancs : nulleDesNoirs)
  useEffect(() => {
    if (nulleRecue) playSound('notify')
  }, [nulleRecue])

  // ── L'adversaire parti ──────────────────────────────────────────────────
  const [reclamable, setReclamable] = useState(false)
  useEffect(() => {
    setReclamable(false)
    if (partiJusqua === null) return
    const minuterie = setTimeout(() => setReclamable(true), partiJusqua - Date.now())
    return () => clearTimeout(minuterie)
  }, [partiJusqua])

  const geste = (nom: GesteLichess) => {
    envoyer(nom).catch(() => toast.error(t('lichess.actionFailed')))
  }

  if (introuvable) {
    return (
      <EmptyState
        title={t('lichess.notFound')}
        action={<ButtonLink href="/jouer/lichess">{t('lichess.newSearch')}</ButtonLink>}
      />
    )
  }
  if (!partie || !etat) {
    return (
      <div className="grid min-h-[60vh] place-items-center text-center">
        <div>
          <Spinner size={26} className="mx-auto text-accent" />
          <p className="mt-4 text-sm font-medium">{t('live.connecting')}</p>
        </div>
      </div>
    )
  }

  const orientation = couleur ?? 'w'
  const adverse: Color = orientation === 'w' ? 'b' : 'w'
  const joueurs = { w: partie.white, b: partie.black }
  const avance = orientation === 'w' ? materiel.balance : -materiel.balance
  // Tant que chacun n'a pas joué, la partie s'annule sans rien coûter.
  const annulable = coups.length < 2

  const bandeau = (camp: Color, zone: string) => (
    <PlayerBar
      className={zone}
      name={nomDuJoueur(joueurs[camp])}
      rating={joueurs[camp].rating ?? null}
      provisional={joueurs[camp].provisional}
      color={camp}
      clock={pendule}
      timeControl={pendule?.control}
      active={enCours && trait === camp}
      captured={materiel[camp]}
      materialLead={Math.max(0, camp === orientation ? avance : -avance)}
      status={
        !enCours
          ? undefined
          : camp === adverse
            ? partiJusqua !== null
              ? t('live.disconnected')
              : undefined
            : trait === camp
              ? // Lichess annule vite une partie où le premier coup tarde.
                t(annulable && pendule ? 'lichess.firstMove' : 'game.yourTurn')
              : undefined
      }
    />
  )

  const actions = !enCours ? (
    <ButtonLink href="/jouer/lichess" size="sm" variant="primary" icon={<Swords size={14} />}>
      {t('lichess.newSearch')}
    </ButtonLink>
  ) : couleur === null ? null : nulleRecue ? (
    <>
      <Button size="sm" variant="primary" onClick={() => geste('draw/yes')}>
        {t('game.acceptDraw')}
      </Button>
      <Button size="sm" variant="ghost" onClick={() => geste('draw/no')}>
        {t('game.declineDraw')}
      </Button>
    </>
  ) : (
    <>
      {reclamable && (
        <Button
          size="sm"
          variant="primary"
          icon={<Trophy size={14} />}
          onClick={() => geste('claim-victory')}
        >
          {t('lichess.claimWin')}
        </Button>
      )}
      {annulable ? (
        <Button size="sm" icon={<X size={14} />} onClick={() => geste('abort')}>
          {t('lichess.abort')}
        </Button>
      ) : (
        <>
          <Button
            size="sm"
            icon={<Handshake size={14} />}
            disabled={nulleEnvoyee}
            onClick={() => geste('draw/yes')}
            title={t(nulleEnvoyee ? 'game.drawOffered' : 'game.offerDraw')}
            aria-label={t(nulleEnvoyee ? 'game.drawOffered' : 'game.offerDraw')}
          >
            <span className={nulleEnvoyee ? undefined : 'max-sm:hidden'}>
              {t(nulleEnvoyee ? 'game.drawOffered' : 'game.offerDraw')}
            </span>
          </Button>
          <Button
            size="sm"
            icon={<Flag size={14} />}
            onClick={() => {
              if (confirm(t('live.resignConfirm'))) geste('resign')
            }}
            title={t('game.resign')}
            aria-label={t('live.resignAria')}
          >
            <span className="max-sm:hidden">{t('game.resign')}</span>
          </Button>
        </>
      )}
    </>
  )

  return (
    <div className="ecran-de-partie mx-auto w-full max-w-[1300px] px-2 py-3 sm:px-4 lg:py-6">
      {enCours && !connecte && (
        <div
          role="status"
          className="mb-3 flex items-center gap-2 rounded-[var(--radius-sm)] bg-surface-strong px-3 py-2 text-sm"
        >
          <Loader2 size={14} className="animate-spin motion-reduce:animate-none" aria-hidden />
          {t('lichess.reconnecting')}
        </div>
      )}
      <div
        className="grille-partie [--aside:320px]"
        style={
          cotePlateau
            ? ({ '--cote-plateau': `${cotePlateau}px` } as React.CSSProperties)
            : undefined
        }
      >
        {bandeau(adverse, '[grid-area:pion]')}

        <div className="[grid-area:plateau] flex min-h-0 min-w-0 flex-col">
          <div className="my-1.5 flex min-h-0 flex-1 items-center justify-center">
            <ChessBoard
              fitParentHeight
              reservedHeight={9}
              onFit={setCotePlateau}
              emplacementBascule={grandEcran ? emplacementBascule : undefined}
              fen={fenRegardee}
              orientation={orientation}
              playable={enCours && revu === null ? couleur : null}
              legalMoves={legalMoves}
              onMove={jouer}
              onPremove={enregistrer}
              onPremoveCancel={annuler}
              premove={precoup}
              lastMove={dernierCoup}
              dernierCoupSan={coups[dernier]?.san ?? null}
              checkSquare={echec}
              checkmate={statut === 'checkmate' && revu === null}
              sansAide
            />
          </div>
          {coups.length > 0 && (
            <RubanCoups
              coups={rubanDepuisLesCoups(coups)}
              cursor={revu ?? dernier}
              onSeek={revoir}
              className="mt-1.5 lg:hidden"
            />
          )}
          {revu !== null && enCours && (
            <Button size="sm" variant="primary" className="mt-1.5" onClick={() => setRevu(null)}>
              {t('live.backToLive')}
            </Button>
          )}
        </div>

        {bandeau(orientation, '[grid-area:moi]')}

        {!grandEcran && (
          <div className="[grid-area:barre] mt-3 flex flex-wrap gap-1.5">
            <ViewToggle className="sm:hidden paysage:flex" />
            {actions}
          </div>
        )}

        {/* La liste complète, à partir de `lg` : le ruban la remplace en dessous. */}
        <div className="[grid-area:aside] flex min-h-0 flex-col gap-3 max-lg:hidden">
          <Card className="flex min-h-[120px] flex-col overflow-hidden">
            <div className="flex items-center gap-2 border-b border-line/60 px-3 py-2">
              <span className="text-[12px] font-semibold text-faint">{t('game.moves')}</span>
              <div ref={setEmplacementBascule} className="ml-auto" />
            </div>
            <MoveList
              moves={coups}
              cursor={revu ?? dernier}
              onSeek={revoir}
              maxRows={12}
              className="min-h-0 flex-1"
            />
            {grandEcran && (
              <div className="flex flex-wrap items-center justify-center gap-1.5 border-t border-line/60 p-2.5">
                {actions}
              </div>
            )}
          </Card>
        </div>
      </div>

      <SortieDePartie />

      {/* Une partie annulée n'a pas de vainqueur : la boîte y lirait une défaite. */}
      {!enCours && vecue && statut !== 'aborted' && (
        <GameOverDialog
          status={statut}
          result={resultat}
          playerColor={couleur}
          opponentName={nomDuJoueur(joueurs[adverse])}
          moves={coups}
          onNewGame={() => router.push('/jouer/lichess')}
        />
      )}
    </div>
  )
}
