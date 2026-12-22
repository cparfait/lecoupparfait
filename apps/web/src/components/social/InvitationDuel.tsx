'use client'

/**
 * Le duel de puzzles qui arrive pendant qu'on fait autre chose.
 *
 * Monté par `ChallengeWatcher`, qui interroge déjà le serveur : ce composant ne
 * fait que réagir à ce qu'il rapporte. Il propose le duel reçu, et ramène dans
 * la salle celui qui avait proposé puis était parti voir ailleurs.
 */

import { useEffect, useRef, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { Puzzle } from 'lucide-react'
import { DUREE_DUEL_S } from '@coupparfait/core'
import { BandeauInvitation } from './BandeauInvitation.tsx'
import { toast } from '@/components/ui/Toast.tsx'
import { useT } from '@/lib/i18n/index.tsx'
import { playSound } from '@/lib/sound.ts'

export interface DuelsRecus {
  recu: { slug: string; auteur: string } | null
  pret: string | null
}

export function InvitationDuel({ duels, enPartie }: { duels: DuelsRecus; enPartie: boolean }) {
  const t = useT()
  const router = useRouter()
  const pathname = usePathname()
  const [repondu, setRepondu] = useState<string | null>(null)
  const { recu, pret } = duels

  // Une seule fois par duel : qui ressort de la salle exprès n'y est pas ramené
  // toutes les quatre secondes.
  const ramene = useRef<string | null>(null)
  useEffect(() => {
    if (!pret || ramene.current === pret) return
    ramene.current = pret
    const salle = `/puzzles/duel/${pret}`
    if (pathname !== salle) router.push(salle)
  }, [pret, pathname, router])

  // Dans la salle, l'invitation est déjà à l'écran : on y arrive en touchant la
  // notification.
  const visible =
    recu !== null && recu.slug !== repondu && pathname !== `/puzzles/duel/${recu.slug}`

  const annonce = useRef<string | null>(null)
  useEffect(() => {
    if (!visible || !recu || annonce.current === recu.slug) return
    annonce.current = recu.slug
    playSound('start')
  }, [visible, recu])

  if (!visible || !recu) return null

  const repondre = async (accept: boolean) => {
    setRepondu(recu.slug)
    try {
      const reponse = await fetch('/api/duels', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ action: 'respond', slug: recu.slug, accept }),
      })
      if (reponse.ok) {
        if (accept) router.push(`/puzzles/duel/${recu.slug}`)
        return
      }
      toast.error(t('misc.challengeExpired'))
    } catch {
      // Le réseau a lâché : le bandeau revient, on pourra répondre encore.
      setRepondu(null)
    }
  }

  return (
    <BandeauInvitation
      icon={Puzzle}
      titre={t('duel.from', { pseudo: recu.auteur })}
      detail={t('duel.detail', { n: DUREE_DUEL_S / 60 })}
      enPartie={enPartie}
      occupe={false}
      onReponse={(accepte) => void repondre(accepte)}
    />
  )
}
