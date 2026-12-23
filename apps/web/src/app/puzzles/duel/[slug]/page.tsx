'use client'

/**
 * La salle d'un duel de puzzles : l'attente, la manche, le résultat.
 *
 * Le serveur tient les comptes et l'heure de départ ; l'écran compte de son
 * côté pour réagir tout de suite, et affiche à la fin les scores du serveur.
 */

import { useCallback, useEffect, useRef, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Check, Minus, RotateCcw, Swords, Timer, Trophy, X } from 'lucide-react'
import clsx from 'clsx'
import { ERREURS_MAX_DUEL, issueDuDuel } from '@coupparfait/core'
import { ChessBoard } from '@/components/board/ChessBoard.tsx'
import { Button, ButtonLink, Card, EmptyState, Spinner } from '@/components/ui/index.tsx'
import { toast } from '@/components/ui/Toast.tsx'
import { useIdentite } from '@/lib/auth/useIdentite.ts'
import { useLegalMoves } from '@/lib/game/useLegalMoves.ts'
import { useT } from '@/lib/i18n/index.tsx'
import { defierAuxPuzzles } from '@/lib/puzzles/defierAuxPuzzles.ts'
import type { EtatDuDuel, JoueurVu } from '@/lib/puzzles/etatDuDuel.ts'
import { useManche } from '@/lib/puzzles/useManche.ts'
import { playSound } from '@/lib/sound.ts'

/** Rythme des nouvelles : le score de l'autre doit sembler vivant. */
const RYTHME_MS = 1500

/** Essais d'envoi d'une réponse avant d'abandonner, une seconde entre chaque. */
const ESSAIS = 8

const TERMINEES = new Set(['fini', 'refuse', 'expire'])

/** Une autre salle est un autre duel : `key` repart d'un état neuf. */
export default function PageDuDuel() {
  const { slug } = useParams<{ slug: string }>()
  return <Salle key={slug} slug={slug} />
}

function Salle({ slug }: { slug: string }) {
  const t = useT()
  const router = useRouter()
  const identite = useIdentite()

  const [etat, setEtat] = useState<EtatDuDuel | null>(null)
  const [introuvable, setIntrouvable] = useState(false)
  const [horsLigne, setHorsLigne] = useState(false)
  /** L'heure du serveur, estimée. Avance quatre fois par seconde. */
  const [heure, setHeure] = useState(0)

  // Le score affiché pendant la manche : celui du serveur a un aller-retour de
  // retard sur ce qu'on vient de jouer.
  const [resolus, setResolus] = useState(0)
  const [erreurs, setErreurs] = useState(0)
  const [enJeu, setEnJeu] = useState(false)

  const decalage = useRef(0)
  const serieRecue = useRef(false)
  const lance = useRef(false)

  const appeler = useCallback(
    async (corps: Record<string, unknown>): Promise<Response> =>
      fetch('/api/duels', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ slug, ...corps }),
      }),
    [slug],
  )

  // ── Nouvelles du serveur ────────────────────────────────────────────────
  const [puzzles, setPuzzles] = useState<EtatDuDuel['puzzles']>(undefined)
  const phase = etat?.phase
  const termine = phase !== undefined && TERMINEES.has(phase)

  const demander = useCallback(async () => {
    // Écran éteint ou autre onglet : on n'est pas là, et le duel ne doit pas
    // partir sans nous.
    if (document.visibilityState !== 'visible') return
    const envoi = Date.now()
    try {
      const reponse = await appeler({ action: 'present', serie: !serieRecue.current })
      if (reponse.status === 404) {
        setIntrouvable(true)
        return
      }
      if (!reponse.ok) throw new Error(String(reponse.status))
      const recu: EtatDuDuel = await reponse.json()
      // La réponse a voyagé la moitié de l'aller-retour.
      const retour = Date.now()
      decalage.current = recu.maintenant - (envoi + retour) / 2
      if (recu.puzzles) {
        serieRecue.current = true
        setPuzzles(recu.puzzles)
      }
      setHeure(retour + decalage.current)
      setEtat(recu)
      setHorsLigne(false)
    } catch {
      setHorsLigne(true)
    }
  }, [appeler])

  const connecte = Boolean(identite)
  useEffect(() => {
    if (!connecte || introuvable || termine) return
    const relancer = () => void demander()
    relancer()
    const minuterie = setInterval(relancer, RYTHME_MS)
    document.addEventListener('visibilitychange', relancer)
    return () => {
      clearInterval(minuterie)
      document.removeEventListener('visibilitychange', relancer)
    }
  }, [connecte, introuvable, termine, demander])

  // ── Réponses ────────────────────────────────────────────────────────────
  /**
   * Les réponses partent l'une après l'autre : le serveur attend le puzzle
   * suivant, et lui seul. Un envoi raté se répète, sans risque de compter
   * double — il ignore un rang déjà noté.
   */
  const file = useRef<Promise<void>>(Promise.resolve())
  const envoyer = useCallback(
    (corps: Record<string, unknown>) => {
      file.current = file.current.then(async () => {
        for (let essai = 0; essai < ESSAIS; essai++) {
          try {
            const reponse = await appeler(corps)
            if (reponse.status < 500) {
              setHorsLigne(false)
              return
            }
          } catch {
            // Réseau coupé : on retente ci-dessous.
          }
          setHorsLigne(true)
          await new Promise((suite) => setTimeout(suite, 1000))
        }
      })
    },
    [appeler],
  )

  const manche = useManche({
    actif: enJeu,
    onReponse: ({ rang, juste, coups }) => {
      envoyer({ action: 'answer', rang, coups })
      if (juste) {
        setResolus(resolus + 1)
        return true
      }
      setErreurs(erreurs + 1)
      if (erreurs + 1 < ERREURS_MAX_DUEL) return true
      setEnJeu(false)
      return false
    },
    onEpuisee: () => setEnJeu(false),
  })
  const { lancer } = manche
  const legalMoves = useLegalMoves(manche.fen, manche.jouable !== null)

  // ── Départ, chronomètre, fin du temps ───────────────────────────────────
  const debut = etat?.debut ?? null
  const fin = etat?.fin ?? null
  const alerteTemps = useRef(false)
  useEffect(() => {
    if (debut === null || fin === null || termine) return
    const battre = () => {
      const maintenant = Date.now() + decalage.current
      setHeure(maintenant)
      if (maintenant >= fin) {
        setEnJeu(false)
        return
      }
      if (fin - maintenant <= 10_000 && lance.current && !alerteTemps.current) {
        alerteTemps.current = true
        playSound('lowtime')
      }
      if (maintenant < debut || lance.current || !puzzles || !etat) return
      lance.current = true
      // Une page rechargée en plein duel reprend où le serveur en est.
      setResolus(etat.moi.resolus)
      setErreurs(etat.moi.erreurs)
      if (etat.moi.fini) return
      playSound('start')
      lancer(puzzles, etat.moi.joues)
      setEnJeu(true)
    }
    battre()
    const minuterie = setInterval(battre, 250)
    return () => clearInterval(minuterie)
  }, [debut, fin, termine, puzzles, etat, lancer])

  // ── Résultat ────────────────────────────────────────────────────────────
  const issue = etat && phase === 'fini' ? issueDuDuel(etat.moi, etat.adversaire) : null
  useEffect(() => {
    if (issue) playSound(issue === 'gagne' ? 'victory' : issue === 'perdu' ? 'defeat' : 'confirm')
  }, [issue])

  const [revancheEnvoyee, setRevancheEnvoyee] = useState(false)
  const revanche = async () => {
    if (!etat) return
    setRevancheEnvoyee(true)
    const resultat = await defierAuxPuzzles(etat.adversaireId)
    if ('salle' in resultat) {
      router.push(resultat.salle)
      return
    }
    toast.error(resultat.erreur ?? t('common.error'))
    setRevancheEnvoyee(false)
  }

  const repondre = async (accept: boolean) => {
    const reponse = await appeler({ action: 'respond', accept }).catch(() => null)
    if (!reponse?.ok) toast.error(t('misc.challengeExpired'))
    else if (!accept) {
      router.push('/puzzles/duel')
      return
    }
    void demander()
  }

  const quitter = async () => {
    await appeler({ action: 'cancel' }).catch(() => null)
    router.push('/puzzles/duel')
  }

  // ── Écrans ──────────────────────────────────────────────────────────────
  const versLesAmis = (
    <ButtonLink href="/puzzles/duel" fullWidth>
      {t('duel.allDuels')}
    </ButtonLink>
  )

  if (identite === null) {
    return (
      <Centre>
        <EmptyState
          icon={<Swords size={28} />}
          title={t('duel.needsAccount')}
          action={
            <ButtonLink href="/connexion" variant="primary">
              {t('auth.signIn')}
            </ButtonLink>
          }
        />
      </Centre>
    )
  }

  if (introuvable || phase === 'expire') {
    return (
      <Centre>
        <EmptyState icon={<Swords size={28} />} title={t('duel.gone')} action={versLesAmis} />
      </Centre>
    )
  }

  if (!etat || !phase) {
    return (
      <Centre>
        <div className="grid justify-items-center gap-3">
          <Spinner size={24} />
          {horsLigne && <p className="text-sm text-muted">{t('duel.offline')}</p>}
        </div>
      </Centre>
    )
  }

  const { moi, adversaire } = etat
  const pseudo = adversaire.username

  if (phase === 'refuse') {
    return (
      <Centre>
        <EmptyState
          icon={<Swords size={28} />}
          title={t('duel.declined', { pseudo })}
          action={versLesAmis}
        />
      </Centre>
    )
  }

  if (phase === 'invitation' || phase === 'attente') {
    const aRepondre = phase === 'invitation' && etat.invite
    return (
      <Centre>
        <Card className="w-full p-6 text-center">
          <div className="flex items-center justify-center gap-4">
            <Avatar joueur={moi} />
            <Swords size={22} className="text-faint" aria-hidden />
            <Avatar joueur={adversaire} />
          </div>
          <h1 className="mt-4 font-display text-lg font-bold" aria-live="polite">
            {aRepondre
              ? t('duel.from', { pseudo })
              : t(phase === 'attente' ? 'duel.waitingPlayer' : 'duel.waitingAnswer', { pseudo })}
          </h1>
          <p className="mt-1 text-sm text-muted">{t('duel.waitingHint')}</p>
          {horsLigne && <p className="mt-2 text-sm text-muted">{t('duel.offline')}</p>}
          <div className="mt-5 flex gap-2">
            {aRepondre ? (
              <>
                <Button fullWidth icon={<X size={15} />} onClick={() => void repondre(false)}>
                  {t('friends.decline')}
                </Button>
                <Button
                  fullWidth
                  variant="primary"
                  icon={<Check size={15} />}
                  onClick={() => void repondre(true)}
                >
                  {t('friends.accept')}
                </Button>
              </>
            ) : (
              <Button fullWidth onClick={() => void quitter()}>
                {t('common.cancel')}
              </Button>
            )}
          </div>
        </Card>
      </Centre>
    )
  }

  if (phase === 'fini') {
    const auxErreurs = issue !== 'nul' && moi.resolus === adversaire.resolus
    return (
      <Centre>
        <Card className="w-full p-6 text-center">
          <h1
            className={clsx(
              'flex items-center justify-center gap-2 font-display text-2xl font-bold',
              issue === 'gagne' && 'text-[var(--q-best)]',
            )}
          >
            {issue === 'gagne' && <Trophy size={22} aria-hidden />}
            {t(issue === 'gagne' ? 'duel.won' : issue === 'perdu' ? 'duel.lost' : 'duel.draw')}
          </h1>
          <div className="mt-5 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
            <Bilan joueur={moi} nom={t('common.you')} />
            <Minus size={18} className="text-faint" aria-hidden />
            <Bilan joueur={adversaire} nom={pseudo} />
          </div>
          {auxErreurs && <p className="mt-3 text-sm text-muted">{t('duel.fewerErrors')}</p>}
          <div className="mt-6 space-y-2">
            <Button
              variant="primary"
              fullWidth
              icon={<RotateCcw size={15} />}
              loading={revancheEnvoyee}
              onClick={() => void revanche()}
            >
              {t('duel.rematch')}
            </Button>
            {versLesAmis}
          </div>
        </Card>
      </Centre>
    )
  }

  // Compte à rebours, puis la manche.
  if (debut !== null && heure < debut) {
    return (
      <Centre>
        <div className="text-center" role="timer">
          <p className="text-muted">{t('duel.getReady')}</p>
          <p className="font-display text-7xl font-bold tabular-nums">
            {Math.ceil((debut - heure) / 1000)}
          </p>
        </div>
      </Centre>
    )
  }

  const reste = fin === null ? 0 : Math.max(0, Math.round((fin - heure) / 1000))
  const attendLaFin = lance.current && !enJeu
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-4">
      <h1 className="sr-only">{t('duel.title')}</h1>
      <div className="mb-3 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
        <Compteur nom={t('common.you')} resolus={resolus} erreurs={erreurs} />
        <span
          role="timer"
          className={clsx(
            'flex items-center gap-1 text-lg font-semibold tabular-nums',
            reste <= 15 ? 'text-[var(--q-blunder)]' : 'text-muted',
          )}
        >
          <Timer size={16} aria-hidden />
          {Math.floor(reste / 60)}:{String(reste % 60).padStart(2, '0')}
        </span>
        <Compteur nom={pseudo} resolus={adversaire.resolus} erreurs={adversaire.erreurs} aDroite />
      </div>

      {attendLaFin ? (
        <Card className="mt-6 p-6 text-center">
          <h2 className="font-display text-xl font-bold">{t('duel.seriesOver')}</h2>
          <p className="mt-2 flex items-center justify-center gap-2 text-sm text-muted">
            <Spinner size={14} />
            {t('duel.waitingEnd', { pseudo })}
          </p>
        </Card>
      ) : (
        <>
          <div
            className={clsx(
              'rounded-[var(--radius)] transition-shadow',
              manche.eclat === 'bon' && 'shadow-[0_0_0_3px_var(--q-best)]',
              manche.eclat === 'faux' && 'shadow-[0_0_0_3px_var(--q-blunder)]',
            )}
          >
            <ChessBoard
              fen={manche.fen}
              orientation={manche.camp}
              playable={manche.jouable}
              legalMoves={legalMoves}
              onMove={manche.onMove}
              showViewToggle={false}
              reservedHeight={13}
            />
          </div>
          <div className="mt-2 flex items-center justify-between gap-2">
            <p className="text-[14px] text-muted" aria-live="polite">
              {horsLigne
                ? t('duel.offline')
                : t(manche.camp === 'w' ? 'rush.whiteToPlay' : 'rush.blackToPlay')}
            </p>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                setEnJeu(false)
                envoyer({ action: 'stop' })
              }}
            >
              {t('duel.stop')}
            </Button>
          </div>
        </>
      )}
    </div>
  )
}

function Centre({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto grid min-h-[70dvh] w-full max-w-md place-items-center px-4">
      {children}
    </div>
  )
}

function Avatar({ joueur }: { joueur: JoueurVu }) {
  return (
    <span className="grid h-14 w-14 place-items-center rounded-full bg-surface-strong text-2xl">
      {joueur.avatar ?? '♟️'}
    </span>
  )
}

/** Les trois croix, qui s'allument à chaque erreur. */
function Croix({ erreurs }: { erreurs: number }) {
  const t = useT()
  return (
    <span
      role="img"
      className="flex items-center gap-0.5"
      aria-label={t(erreurs > 1 ? 'rush.errorsOf' : 'rush.errorsOfOne', {
        n: erreurs,
        max: ERREURS_MAX_DUEL,
      })}
    >
      {Array.from({ length: ERREURS_MAX_DUEL }, (_, rang) => (
        <X
          key={rang}
          size={14}
          className={rang < erreurs ? 'text-[var(--q-blunder)]' : 'text-line'}
          aria-hidden
        />
      ))}
    </span>
  )
}

function Compteur({
  nom,
  resolus,
  erreurs,
  aDroite = false,
}: {
  nom: string
  resolus: number
  erreurs: number
  aDroite?: boolean
}) {
  return (
    <div className={clsx('flex min-w-0 items-center gap-2.5', aDroite && 'flex-row-reverse')}>
      <span className="font-display text-3xl font-bold tabular-nums">{resolus}</span>
      <span className={clsx('flex min-w-0 flex-col', aDroite && 'items-end')}>
        <span className="max-w-full truncate text-[13px] font-medium text-muted">{nom}</span>
        <Croix erreurs={erreurs} />
      </span>
    </div>
  )
}

function Bilan({ joueur, nom }: { joueur: JoueurVu; nom: string }) {
  return (
    <div className="grid min-w-0 justify-items-center gap-1">
      <span className="max-w-full truncate text-sm font-medium text-muted">{nom}</span>
      <span className="font-display text-5xl font-bold tabular-nums">{joueur.resolus}</span>
      <Croix erreurs={joueur.erreurs} />
    </div>
  )
}
