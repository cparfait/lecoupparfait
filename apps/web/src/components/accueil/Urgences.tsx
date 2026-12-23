'use client'

/**
 * Ce qui a quelqu'un, ou une partie, à l'autre bout.
 *
 * Ton tour dans une partie, une correspondance, une partie laissée ouverte :
 * trois lignes au plus sous la colonne du jour, et rien du tout quand rien
 * n'attend — pas même un squelette, qui ferait sauter la page chez tout le
 * monde pour s'effacer aussitôt.
 */

import { useEffect, useMemo, useState } from 'react'
import { useT } from '@/lib/i18n/index.tsx'
import { chargerPartieEnCours } from '@/lib/game/partieEnCours.ts'
import { lireLeCoach } from '@/lib/coach/coach.ts'
import { DemandesDAmi } from '@/components/social/DemandesDAmi.tsx'
import { Maintenant } from './Maintenant.tsx'
import { prochainesChoses, type EtatAccueil } from './prochainesChoses.ts'

export function Urgences({ connecte }: { connecte: boolean }) {
  const t = useT()
  const [reprise, setReprise] = useState<EtatAccueil['reprise']>(null)
  const [enDirect, setEnDirect] = useState<EtatAccueil['enDirect']>([])
  const [correspondances, setCorrespondances] = useState(0)
  const [erreursDuCoach, setErreursDuCoach] = useState(0)

  useEffect(() => {
    let vivant = true
    void chargerPartieEnCours().then((partie) => {
      if (vivant && partie) setReprise({ moves: partie.moves.length })
    })
    if (!connecte) return () => void (vivant = false)

    void fetch('/api/parties/miennes', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { games?: EtatAccueil['enDirect'] } | null) => {
        if (vivant) setEnDirect(d?.games ?? [])
      })
      .catch(() => undefined)
    void fetch('/api/correspondance', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { games?: Array<{ yourTurn: boolean }> } | null) => {
        if (vivant) setCorrespondances((d?.games ?? []).filter((g) => g.yourTurn).length)
      })
      .catch(() => undefined)
    // Lire l'état du coach le réveille aussi : ouvrir l'accueil suffit pour
    // qu'il aille chercher les parties jouées ailleurs depuis la dernière fois.
    void lireLeCoach().then((coach) => {
      if (vivant) setErreursDuCoach(coach && coach.suivis.length > 0 ? coach.aRevoir : 0)
    })
    return () => {
      vivant = false
    }
  }, [connecte])

  const choses = useMemo(
    () => prochainesChoses({ enDirect, correspondances, reprise, erreursDuCoach }, t),
    [enDirect, correspondances, reprise, erreursDuCoach, t],
  )

  return (
    <>
      {connecte && <DemandesDAmi />}
      <Maintenant choses={choses} />
    </>
  )
}
