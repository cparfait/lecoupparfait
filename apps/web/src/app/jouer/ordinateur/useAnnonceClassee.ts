'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { Color } from 'chess.js'
import type { TimeControl } from '@coupparfait/core'
import { toast } from '@/components/ui/Toast.tsx'
import { annoncerPartieClassee } from '@/lib/game/partieEnCours.ts'
import { useT } from '@/lib/i18n/index.tsx'

/**
 * Où en est la partie classée avec le serveur.
 *
 *  - `libre` : pas de classement demandé, l'ordinateur joue dans le navigateur ;
 *  - `attente` : annonce en route. L'ordinateur patiente, le joueur peut jouer ;
 *  - `tenue` : le serveur joue l'adversaire, sous cet identifiant ;
 *  - `manquee`, `perdue` : l'annonce n'est pas passée, ou le serveur a cessé de
 *    répondre. La partie continue dans le navigateur et ne comptera pas.
 */
export type SuiviClasse =
  { etat: 'libre' | 'attente' | 'manquee' | 'perdue' } | { etat: 'tenue'; partie: string }

/** Annonce la partie classée au serveur, et suit ce qu'elle devient. */
export function useAnnonceClassee({
  classee,
  level,
  playerColor,
  timeControl,
  human,
}: {
  classee: boolean
  level: number
  playerColor: Color
  timeControl: TimeControl
  human: boolean
}): { suivi: SuiviClasse; perdre: () => void } {
  const t = useT()
  const [suivi, setSuivi] = useState<SuiviClasse>({ etat: classee ? 'attente' : 'libre' })
  const annoncee = useRef(false)

  /*
    L'annonce de la partie classée, faite au moment où l'écran de jeu s'ouvre.

    C'est le seul instant où elle a un sens : le résultat est encore inconnu de
    tout le monde, y compris de celui qui va jouer. Le serveur y fige le niveau,
    la cadence et le camp, et refusera de classer une partie qui reviendrait
    avec d'autres — voir `POST /api/parties/classee`.

    Une seule fois, sans dépendances : ni le niveau ni la cadence ne changent en
    cours de partie, et une partie reprise n'est jamais classée.
  */
  useEffect(() => {
    // Le mode strict rejoue les effets : une seconde annonce remplacerait la
    // première, et l'écran pourrait garder l'identifiant de celle qui n'existe
    // plus.
    if (!classee || annoncee.current) return
    annoncee.current = true
    void annoncerPartieClassee({
      botLevel: level,
      playerColor,
      initialTime: timeControl.initial,
      increment: timeControl.increment,
      human,
    }).then((partie) => {
      if (partie) {
        setSuivi({ etat: 'tenue', partie })
        return
      }
      /*
        L'annonce n'est pas passée : cette partie ne sera pas classée, et il
        faut le dire **maintenant**. Découvrir à la fin qu'une partie de vingt
        minutes ne compte pas, sans avoir rien fait de mal, est le genre de
        silence qui passe pour une panne — et c'en est une.
      */
      setSuivi({ etat: 'manquee' })
      toast.error(t('computer.ratedAnnounceFailed'), t('computer.ratedAnnounceFailedHint'))
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /*
    Le serveur ne répond plus en pleine partie. On ne laisse pas le joueur
    devant un échiquier figé : l'ordinateur reprend dans le navigateur, et on
    dit tout de suite ce que ça coûte.
  */
  const perdre = useCallback(() => {
    setSuivi({ etat: 'perdue' })
    toast.error(t('computer.ratedAnnounceFailed'), t('computer.ratedServerLost'))
  }, [t])

  return { suivi, perdre }
}
