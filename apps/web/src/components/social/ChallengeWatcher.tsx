'use client'

/**
 * Le défi qui arrive pendant qu'on fait autre chose.
 *
 * Un ami vous propose une partie : il faut le savoir sans avoir à surveiller
 * une page. Ce guetteur vit dans la coque de l'application, interroge le
 * serveur toutes les quelques secondes et affiche la proposition par-dessus
 * tout le reste, avec ses deux réponses.
 *
 * Elle s'affiche **en haut**, juste sous l'en-tête, et sur toutes les pages
 * sans exception. En bas de l'écran, elle passait inaperçue : sur téléphone la
 * barre de navigation occupe déjà ce coin-là, et sur un écran de jeu le regard
 * ne quitte pas l'échiquier. Une invitation dure quelques minutes, il faut la
 * voir tout de suite ou elle expire toute seule.
 *
 * ── Deux corrections, et elles portent sur le même défaut : on la ratait ──
 *
 *  1. **Elle n'existait pas en plein écran.** Le bouton « plein écran » de
 *     l'échiquier appelle `requestFullscreen` sur le conteneur du plateau : le
 *     navigateur ne rend alors plus *que* cet élément et ses descendants. Le
 *     bandeau, qui vit dans la coque, était donc littéralement hors du rendu —
 *     sur les écrans de jeu, ceux où l'on passe le plus de temps. C'est
 *     désormais la pile d'alertes qui suit le plein écran, pour toutes les
 *     alertes et non plus pour celle-ci seule : voir `Alerte`.
 *  2. **Elle ressemblait à un menu.** Fond `popover`, texte ordinaire : la même
 *     surface que la liste des thèmes. Une invitation qui expire en cinq
 *     minutes n'est pas un panneau, c'est une alerte — elle est donc peinte à
 *     l'accent, avec un halo qui bat tant qu'on n'a pas répondu.
 *
 * Il se tait pour les visiteurs non connectés — pas de compte, pas d'amis,
 * donc rien à guetter et aucune requête à faire.
 */

import { useCallback, useEffect, useRef, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { Check, Swords, X } from 'lucide-react'
import { speedCategory } from '@coupparfait/core'
import { playSound } from '@/lib/sound.ts'
import { Alerte } from '@/components/ui/Alerte.tsx'
import { toast } from '@/components/ui/Toast.tsx'
import { useIdentite } from '@/lib/auth/useIdentite.ts'
import { useT } from '@/lib/i18n/index.tsx'

interface Challenge {
  id: string
  slug: string
  from: { username: string }
  initialTime: number
  increment: number
  rated: boolean
}

/** Un défi qu'on a lancé, dont on guette l'acceptation. */
interface Outgoing {
  id: string
  slug: string
  status: string
  initialTime: number
  increment: number
  rated: boolean
}

/**
 * Rythme d'interrogation.
 *
 * Quatre secondes : celui qui défie ne trouve pas le temps long, et une
 * requête toutes les quatre secondes reste négligeable pour un serveur qui
 * fait tourner Stockfish à côté.
 */
const POLL_MS = 4000

export function ChallengeWatcher() {
  const t = useT()
  const router = useRouter()
  const pathname = usePathname()
  const [challenge, setChallenge] = useState<Challenge | null>(null)
  const [answering, setAnswering] = useState(false)

  /**
   * Sait-on déjà qu'il y a un compte ?
   *
   * `null` tant qu'on n'a pas demandé, `false` pour un visiteur — auquel cas
   * on cesse définitivement d'interroger.
   */
  const identite = useIdentite()
  const signedIn = identite === undefined ? null : identite !== null

  /**
   * Est-on en train de jouer contre quelqu'un ?
   *
   * On n'en cache plus la proposition — elle était tue ici, et l'on manquait
   * l'invitation d'un ami pour la seule raison qu'on finissait une partie
   * contre l'ordinateur juste avant. Mais on prévient : accepter emmène sur un
   * autre échiquier, et celui qu'on quitte continue à tourner.
   */
  const enPartie = pathname.startsWith('/jouer/partie/') || pathname.startsWith('/jouer/lichess/')

  /**
   * Emmener celui qui a proposé, dès que l'autre accepte.
   *
   * Cette surveillance-là vivait dans la page du carnet — donc seulement si
   * l'on y restait. Qui lançait un défi puis allait faire un puzzle n'était
   * jamais conduit sur l'échiquier, et l'autre attendait devant une partie
   * vide. Elle vit ici, où elle suit partout.
   */
  const navigated = useRef<string | null>(null)

  useEffect(() => {
    if (!signedIn) return

    let alive = true
    const look = async () => {
      // Rien tant que l'onglet n'est pas devant. Une application installée sur
      // l'écran d'accueil ne se ferme pas : sans cette garde, elle interrogeait
      // le serveur toutes les quatre secondes pendant des journées entières,
      // pour une invitation que personne n'était là pour voir. On reprend au
      // retour au premier plan, immédiatement.
      if (document.visibilityState !== 'visible') return
      try {
        const response = await fetch('/api/defis')
        if (!response.ok || !alive) return
        const data: { incoming?: Challenge[]; outgoing?: Outgoing[] } = await response.json()
        setChallenge(data.incoming?.[0] ?? null)

        const accepted = data.outgoing?.find((entry) => entry.status === 'accepted')
        if (accepted && navigated.current !== accepted.id) {
          navigated.current = accepted.id
          const tc = `${accepted.initialTime}+${accepted.increment}`
          router.push(
            `/jouer/partie/${accepted.slug}?tc=${tc}${accepted.rated ? '&classee=1' : ''}`,
          )
        }
      } catch {
        // Serveur injoignable : on réessaiera au prochain tour.
      }
    }

    const reprendre = () => void look()
    void look()
    const timer = setInterval(reprendre, POLL_MS)
    document.addEventListener('visibilitychange', reprendre)
    return () => {
      alive = false
      clearInterval(timer)
      document.removeEventListener('visibilitychange', reprendre)
    }
  }, [signedIn, router])

  const respond = useCallback(
    async (accept: boolean) => {
      if (!challenge || answering) return
      setAnswering(true)
      try {
        const response = await fetch('/api/defis', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ action: 'respond', id: challenge.id, accept }),
        })
        const data = await response.json().catch(() => ({}))

        if (!response.ok) {
          toast.error(data.error ?? t('misc.challengeExpired'))
          setChallenge(null)
          return
        }

        if (accept && data.slug) {
          const tc = `${data.initialTime}+${data.increment}`
          router.push(`/jouer/partie/${data.slug}?tc=${tc}${data.rated ? '&classee=1' : ''}`)
        }
        setChallenge(null)
      } finally {
        setAnswering(false)
      }
    },
    [challenge, answering, router, t],
  )

  // Une proposition qu'on n'a pas vue passer ne sert à rien : on la signale
  // aussi au son, une seule fois par défi.
  const announced = useRef<string | null>(null)
  useEffect(() => {
    if (!challenge || announced.current === challenge.id) return
    announced.current = challenge.id
    // Le bruitage peut être refusé tant que la page n'a pas été touchée : sans
    // gravité, l'annonce reste visible.
    playSound('start')
  }, [challenge])

  if (!challenge) return null

  const minutes = Math.round(challenge.initialTime / 60)
  const speed = speedCategory({
    initial: challenge.initialTime,
    increment: challenge.increment,
  })

  return (
    /*
      Peint à l'accent, et non en surface neutre.

      Le bandeau empruntait la surface `popover` — celle des menus. Posé sur
      un écran de jeu, il se lisait comme un panneau de plus, et l'on y
      répondait quand on l'avait fini de regarder, c'est-à-dire trop tard :
      une invitation expire en cinq minutes. Le halo qui bat n'est pas une
      coquetterie, c'est la seule chose qui attire l'œil hors de l'échiquier ;
      il s'arrête pour qui demande moins d'animations.

      `insistante` : c'est la seule alerte qui bat sans fin, et c'est l'échéance
      qui le justifie. Les autres attendent sans limite — voir `Alerte`.

      Le portail et le placement viennent maintenant de la pile commune : le
      défi était jusqu'ici la seule alerte posée au bon endroit, les autres se
      rangeaient dans les coins.
    */
    <Alerte role="alert" insistante className="bg-accent p-[2px] shadow-[var(--shadow-lg)]">
      {/* Sur téléphone, les réponses passent sous le texte : à côté, elles ne
          lui laissaient que quatre-vingts points et il tombait mot par mot. */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2.5 rounded-[calc(var(--radius)-2px)] bg-[var(--bg-elev)] p-3 sm:flex-nowrap">
        <span
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent text-[var(--accent-contrast)]"
          aria-hidden
        >
          <Swords size={18} />
        </span>

        <div className="min-w-0 flex-1">
          <p className="hidden text-[12px] font-bold text-accent sm:block">
            {t('bits.invitation')}
          </p>
          <p className="text-sm font-semibold leading-snug">
            {t('bits.challengeFrom', { pseudo: challenge.from.username })}
          </p>
          <p className="mt-0.5 text-[12px] text-muted">
            {challenge.increment > 0
              ? t('common.minutesPlusSeconds', { min: minutes, s: challenge.increment })
              : t('common.minutes', { n: minutes })}{' '}
            · {t(`common.${speed}`)}
            {challenge.rated ? t('last.ratedShort') : ''}
          </p>
          {/* Accepter quitte l'échiquier en cours — la pendule, elle, continue
                de tourner. On le dit avant, pas après. */}
          {enPartie && (
            <p className="mt-0.5 text-[12px] font-medium text-[var(--q-inaccuracy)]">
              {t('misc.busyPlaying')}
            </p>
          )}
        </div>

        <div className="flex w-full shrink-0 items-center gap-2 sm:w-auto">
          <button
            type="button"
            onClick={() => void respond(false)}
            disabled={answering}
            className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-[var(--radius-sm)] border border-line text-sm font-medium text-muted transition-colors hover:bg-surface-hover hover:text-ink disabled:opacity-50 sm:w-11 sm:flex-none sm:border-0"
            aria-label={t('friends.decline')}
            title={t('friends.decline')}
          >
            <X size={17} aria-hidden />
            <span className="sm:hidden">{t('friends.decline')}</span>
          </button>
          <button
            type="button"
            onClick={() => void respond(true)}
            disabled={answering}
            className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-[var(--radius-sm)] bg-accent px-3 text-sm font-semibold text-[var(--accent-contrast)] transition-all hover:brightness-110 disabled:opacity-50"
          >
            <Check size={15} aria-hidden />
            {t('friends.accept')}
          </button>
        </div>
      </div>
    </Alerte>
  )
}
