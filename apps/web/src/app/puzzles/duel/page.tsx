'use client'

/**
 * Choisir l'ami à défier aux puzzles.
 *
 * Une liste et un bouton par ligne : il n'y a rien d'autre à régler. La durée
 * et les erreurs sont celles de tout le monde, ce qui rend deux duels
 * comparables et évite un écran de réglages avant trois minutes de jeu.
 */

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Swords, Users } from 'lucide-react'
import clsx from 'clsx'
import {
  Button,
  ButtonLink,
  Card,
  EmptyState,
  Skeleton,
  TitreDePage,
} from '@/components/ui/index.tsx'
import { toast } from '@/components/ui/Toast.tsx'
import { useIdentite } from '@/lib/auth/useIdentite.ts'
import { useT } from '@/lib/i18n/index.tsx'
import { defierAuxPuzzles } from '@/lib/puzzles/defierAuxPuzzles.ts'

interface Ami {
  id: string
  username: string
  avatar: string | null
  online: boolean
}

export default function ChoisirUnAdversaire() {
  const t = useT()
  const router = useRouter()
  const identite = useIdentite()
  const [amis, setAmis] = useState<Ami[] | null>(null)
  const [envoi, setEnvoi] = useState<string | null>(null)

  const connecte = Boolean(identite)
  useEffect(() => {
    if (!connecte) return
    let vivant = true
    void fetch('/api/amis')
      .then((reponse) => (reponse.ok ? reponse.json() : { friends: [] }))
      .catch(() => ({ friends: [] }))
      .then((carnet: { friends?: Ami[] }) => {
        // Ceux qui sont là d'abord : un duel se joue ensemble.
        const liste = [...(carnet.friends ?? [])].sort(
          (a, b) => Number(b.online) - Number(a.online),
        )
        if (vivant) setAmis(liste)
      })
    return () => {
      vivant = false
    }
  }, [connecte])

  const defier = async (ami: Ami) => {
    setEnvoi(ami.id)
    const resultat = await defierAuxPuzzles(ami.id)
    if ('salle' in resultat) {
      router.push(resultat.salle)
      return
    }
    toast.error(resultat.erreur ?? t('common.error'))
    setEnvoi(null)
  }

  return (
    <div className="page-etroite">
      <TitreDePage intro={t('duel.hint')}>{t('duel.title')}</TitreDePage>

      {identite === null ? (
        <EmptyState
          icon={<Swords size={28} />}
          title={t('duel.needsAccount')}
          action={
            <ButtonLink href="/connexion" variant="primary">
              {t('auth.signUp')}
            </ButtonLink>
          }
        />
      ) : amis === null ? (
        <Skeleton className="h-40" />
      ) : amis.length === 0 ? (
        <EmptyState
          icon={<Users size={28} />}
          title={t('duel.noFriends')}
          description={t('duel.noFriendsHint')}
          action={
            <ButtonLink href="/amis" variant="primary">
              {t('duel.addFriend')}
            </ButtonLink>
          }
        />
      ) : (
        <Card className="divide-y divide-line/60 px-4 py-1">
          {amis.map((ami) => (
            <div key={ami.id} className="flex items-center gap-3 py-2.5">
              <span className="relative shrink-0">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-surface-strong text-base">
                  {ami.avatar ?? '♟️'}
                </span>
                <span
                  role="img"
                  className={clsx(
                    'absolute -bottom-0.5 -end-0.5 h-2.5 w-2.5 rounded-full ring-2 ring-[var(--bg-elev)]',
                    ami.online ? 'bg-[var(--q-best)]' : 'bg-line',
                  )}
                  aria-label={t(ami.online ? 'friends.online' : 'friends.offline')}
                />
              </span>
              <span className="min-w-0 flex-1 truncate font-medium">{ami.username}</span>
              <Button
                size="sm"
                variant={ami.online ? 'primary' : 'secondary'}
                icon={<Swords size={14} />}
                loading={envoi === ami.id}
                disabled={envoi !== null}
                aria-label={t('friends.challengeSomeone', { pseudo: ami.username })}
                onClick={() => void defier(ami)}
              >
                {t('duel.challenge')}
              </Button>
            </div>
          ))}
        </Card>
      )}
    </div>
  )
}
