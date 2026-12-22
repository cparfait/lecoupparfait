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
import { Swords } from 'lucide-react'
import { speedCategory } from '@coupparfait/core'
import { playSound } from '@/lib/sound.ts'
import { BandeauInvitation } from './BandeauInvitation.tsx'
import { InvitationDuel, type DuelsRecus } from './InvitationDuel.tsx'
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
  const [duels, setDuels] = useState<DuelsRecus | null>(null)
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
        const data: { incoming?: Challenge[]; outgoing?: Outgoing[]; duels?: DuelsRecus } =
          await response.json()
        setChallenge(data.incoming?.[0] ?? null)
        setDuels(data.duels ?? null)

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

  const invitationDuel = duels && <InvitationDuel duels={duels} enPartie={enPartie} />
  if (!challenge) return invitationDuel

  const minutes = Math.round(challenge.initialTime / 60)
  const speed = speedCategory({
    initial: challenge.initialTime,
    increment: challenge.increment,
  })

  return (
    <>
      <BandeauInvitation
        icon={Swords}
        titre={t('bits.challengeFrom', { pseudo: challenge.from.username })}
        detail={
          <>
            {challenge.increment > 0
              ? t('common.minutesPlusSeconds', { min: minutes, s: challenge.increment })
              : t('common.minutes', { n: minutes })}{' '}
            · {t(`common.${speed}`)}
            {challenge.rated ? t('last.ratedShort') : ''}
          </>
        }
        enPartie={enPartie}
        occupe={answering}
        onReponse={(accepte) => void respond(accepte)}
      />
      {invitationDuel}
    </>
  )
}
