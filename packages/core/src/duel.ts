/**
 * Les règles du duel de puzzles.
 *
 * Deux amis reçoivent la même série, dans le même ordre, et partent au même
 * instant : le plus de puzzles résolus l'emporte. Tout ce qui décide du
 * résultat vit ici, sans base ni navigateur, parce que les deux côtés s'en
 * servent : le serveur pour compter, l'écran pour réagir sans attendre.
 */

import { Chess } from 'chess.js'

/** Durée d'un duel, en secondes : la plus tendue des manches chronométrées. */
export const DUREE_DUEL_S = 180

/** Nombre d'erreurs qui arrête un joueur. Le même que la manche en solo. */
export const ERREURS_MAX_DUEL = 3

/** Du moment où les deux joueurs sont là jusqu'au départ. */
export const COMPTE_A_REBOURS_MS = 4000

/**
 * Délai laissé aux dernières réponses après la fin du temps.
 *
 * Un puzzle résolu à la dernière seconde part du téléphone à temps et arrive
 * au serveur trop tard. Sans cette marge, le réseau volerait des points.
 */
export const MARGE_RESEAU_MS = 2500

/** Sans nouvelles d'un joueur depuis ce délai, on ne le compte plus présent. */
export const PRESENCE_DUEL_MS = 4000

export interface PuzzleDeDuel {
  id: string
  fen: string
  /** Le premier coup est celui de l'adversaire, joué d'office. */
  moves: string[]
  rating: number
}

export interface ScoreDeDuel {
  resolus: number
  erreurs: number
}

export type PhaseDeDuel =
  /** L'ami n'a pas encore répondu. */
  | 'invitation'
  | 'refuse'
  /** Accepté, mais il manque quelqu'un devant l'écran. */
  | 'attente'
  | 'compte'
  | 'jeu'
  | 'fini'
  /** Personne n'est venu à temps. */
  | 'expire'

/** Où en est le duel : déduit des dates, donc jamais périmé en base. */
export function phaseDeDuel(
  duel: {
    status: string
    startsAt: Date | null
    expiresAt: Date
    tousFinis: boolean
  },
  maintenant: number,
): PhaseDeDuel {
  if (duel.status === 'declined') return 'refuse'
  if (!duel.startsAt) {
    if (duel.expiresAt.getTime() <= maintenant) return 'expire'
    return duel.status === 'accepted' ? 'attente' : 'invitation'
  }
  const depart = duel.startsAt.getTime()
  if (maintenant < depart) return 'compte'
  if (duel.tousFinis) return 'fini'
  return maintenant < depart + DUREE_DUEL_S * 1000 + MARGE_RESEAU_MS ? 'jeu' : 'fini'
}

/**
 * Le coup est-il celui qu'on attend ?
 *
 * La pièce de promotion compte quand la solution en désigne une : sur une
 * sous-promotion, elle est tout l'exercice. Un mat par un autre chemin reste
 * un mat. `null` pour un coup illégal ou faux, sinon la position obtenue.
 */
export function coupDePuzzle(
  fen: string,
  attendu: string | undefined,
  joue: { from: string; to: string; promotion?: string },
): Chess | null {
  const echiquier = new Chess(fen)
  try {
    echiquier.move({ from: joue.from, to: joue.to, promotion: joue.promotion ?? 'q' })
  } catch {
    return null
  }
  const promotion = attendu && attendu.length > 4 ? (joue.promotion ?? 'q') : ''
  if (`${joue.from}${joue.to}${promotion}` === attendu) return echiquier
  return echiquier.isCheckmate() ? echiquier : null
}

/**
 * Les coups envoyés résolvent-ils le puzzle ?
 *
 * Le serveur rejoue la solution au lieu de croire un « j'ai réussi » : le
 * score d'un duel est ce que l'autre voit, il ne se déclare pas.
 *
 * @param coups Les seuls coups du joueur, en UCI, dans l'ordre.
 */
export function puzzleResolu(puzzle: PuzzleDeDuel, coups: readonly string[]): boolean {
  let echiquier = new Chess(puzzle.fen)
  let joues = 0
  try {
    for (const [rang, attendu] of puzzle.moves.entries()) {
      if (rang % 2 === 0) {
        echiquier.move({
          from: attendu.slice(0, 2),
          to: attendu.slice(2, 4),
          promotion: attendu[4],
        })
        continue
      }
      const coup = coups[joues++]
      if (!coup) return false
      const apres = coupDePuzzle(echiquier.fen(), attendu, {
        from: coup.slice(0, 2),
        to: coup.slice(2, 4),
        promotion: coup[4],
      })
      if (!apres) return false
      if (apres.isCheckmate()) return true
      echiquier = apres
    }
  } catch {
    return false
  }
  return true
}

/** Le plus de puzzles l'emporte ; à égalité, le moins d'erreurs. */
export function issueDuDuel(moi: ScoreDeDuel, autre: ScoreDeDuel): 'gagne' | 'perdu' | 'nul' {
  const ecart = moi.resolus - autre.resolus || autre.erreurs - moi.erreurs
  return ecart > 0 ? 'gagne' : ecart < 0 ? 'perdu' : 'nul'
}
