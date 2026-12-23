/**
 * Ce qui attend le joueur, dans l'ordre où il faut s'en occuper.
 *
 * Une personne d'abord, puis une partie laissée ouverte. Le reste — la séance
 * du jour, la carrière — n'attend pas : il a sa place à lui.
 */

import type { useT } from '@/lib/i18n/index.tsx'

export type ProchaineChoseId =
  'tonTour' | 'correspondance' | 'partieOuverte' | 'repriseOrdinateur' | 'coach'

export interface ProchaineChose {
  id: ProchaineChoseId
  /** La phrase qu'on lit. Elle nomme la chose, pas la fonctionnalité. */
  titre: string
  /** Une ligne de contexte : pourquoi c'est là, ou ce qui s'est passé. */
  detail: string
  /** Ce qu'on écrit sur le bouton. Un verbe, toujours. */
  action: string
  lien: string
  /**
   * Quelqu'un attend-il vraiment à l'autre bout ?
   *
   * Sert à teinter la proposition : une personne qui patiente n'a pas le même
   * poids qu'un exercice qui, lui, sera encore là demain.
   */
  urgent?: boolean
}

export interface EtatAccueil {
  /** Parties contre quelqu'un, restées ouvertes. */
  enDirect: Array<{
    slug: string
    opponent: string | null
    opponentConnected: boolean
    yourTurn: boolean
    moves: number
    timeControl: { initial: number; increment: number }
    rated: boolean
  }>
  /** Nombre de correspondances où c'est à toi de jouer. */
  correspondances: number
  /** Partie contre l'ordinateur laissée en plan. */
  reprise: { moves: number } | null
  /** Erreurs que le coach a préparées dans les parties jouées ailleurs. */
  erreursDuCoach: number
}

/** L'adresse d'une partie en direct, cadence comprise — sans elle, les pendules mentent. */
function lienPartie(partie: EtatAccueil['enDirect'][number]): string {
  const tc = `${partie.timeControl.initial}+${partie.timeControl.increment}`
  return `/jouer/partie/${partie.slug}?tc=${tc}${partie.rated ? '&classee=1' : ''}`
}

export function prochainesChoses(etat: EtatAccueil, t: ReturnType<typeof useT>): ProchaineChose[] {
  const liste: ProchaineChose[] = []

  // ── 1. Quelqu'un attend ────────────────────────────────────────────────
  for (const partie of etat.enDirect) {
    if (!partie.yourTurn || !partie.opponent) continue
    liste.push({
      id: 'tonTour',
      titre: t('next.yourTurnAgainst', { adversaire: partie.opponent }),
      detail: t(partie.opponentConnected ? 'next.opponentOnline' : 'next.opponentOffline'),
      action: t('next.playMyMove'),
      lien: lienPartie(partie),
      urgent: true,
    })
  }

  if (etat.correspondances > 0) {
    liste.push({
      id: 'correspondance',
      titre:
        etat.correspondances > 1
          ? t('next.gamesWaiting', { n: etat.correspondances })
          : t('next.oneGameWaiting'),
      detail: t('next.correspondenceDetail'),
      action: t('next.goThere'),
      lien: '/correspondance',
      urgent: true,
    })
  }

  // ── 2. Une partie ouverte, où l'on n'est pas attendu dans l'instant ────
  for (const partie of etat.enDirect) {
    if (partie.yourTurn && partie.opponent) continue
    liste.push({
      id: 'partieOuverte',
      titre: partie.opponent
        ? t('next.gameContinues', { adversaire: partie.opponent })
        : t('next.gameWaitsOpponent'),
      detail: t(partie.opponent ? 'next.thinking' : 'next.nobodyOpened'),
      action: t('next.backToBoard'),
      lien: lienPartie(partie),
    })
  }

  if (etat.reprise) {
    const n = etat.reprise.moves
    liste.push({
      id: 'repriseOrdinateur',
      titre: t('next.computerLeftOpen'),
      detail: t(n > 1 ? 'next.halfMovesPlayed' : 'next.oneHalfMovePlayed', { n }),
      action: t('next.resume'),
      lien: '/jouer/ordinateur?reprendre=1',
    })
  }

  // ── 3. Ce que le coach a préparé, qui n'attend personne ────────────────
  if (etat.erreursDuCoach > 0) {
    const n = etat.erreursDuCoach
    liste.push({
      id: 'coach',
      titre: t(n > 1 ? 'coach.homeLink' : 'coach.homeLinkOne', { n }),
      detail: '',
      action: t('next.goThere'),
      lien: '/progresser/coach',
    })
  }

  return liste
}
