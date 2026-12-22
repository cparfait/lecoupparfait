/** Ce que `/api/duels` rend à l'écran d'un duel. Partagé par la route et la page. */

import type { PhaseDeDuel, PuzzleDeDuel } from '@coupparfait/core'

export interface JoueurVu {
  username: string
  avatar: string | null
  resolus: number
  erreurs: number
  joues: number
  fini: boolean
}

export interface EtatDuDuel {
  phase: PhaseDeDuel
  /**
   * L'heure du serveur, en millisecondes.
   *
   * L'horloge d'un téléphone peut avoir une minute d'écart : comparer `debut`
   * à la sienne donnerait plus de temps à l'un des deux.
   */
  maintenant: number
  debut: number | null
  fin: number | null
  /** Vrai pour celui qui a reçu l'invitation. */
  invite: boolean
  moi: JoueurVu
  adversaire: JoueurVu
  adversaireId: string
  puzzles?: PuzzleDeDuel[]
}
