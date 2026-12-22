/**
 * Traduire une partie de Lichess dans le vocabulaire d'ici.
 *
 * Rien que des fonctions sans réseau ni React : c'est la part qui se teste.
 * Les formes viennent de la documentation de l'API Board
 * (https://lichess.org/api#tag/Board).
 */

import { Chess } from 'chess.js'
import type { Color, Square } from 'chess.js'
import type { ClockState, GameResult, GameStatus, TimeControl } from '@coupparfait/core'

export type CampLichess = 'white' | 'black'

export interface EtatLichess {
  type: 'gameState'
  /** Tous les coups depuis le début, en UCI, séparés par des espaces. */
  moves: string
  wtime: number
  btime: number
  status: string
  winner?: CampLichess
  wdraw?: boolean
  bdraw?: boolean
}

export interface JoueurLichess {
  id?: string | null
  name?: string
  rating?: number
  provisional?: boolean
  aiLevel?: number
}

export interface PartieLichess {
  type: 'gameFull'
  id: string
  variant: { key: string }
  clock?: { initial: number; increment: number } | null
  rated: boolean
  white: JoueurLichess
  black: JoueurLichess
  initialFen: string
  state: EtatLichess
}

export interface AdversaireParti {
  type: 'opponentGone'
  gone: boolean
  claimWinInSeconds?: number
}

/** Une partie de la liste `api/account/playing`. */
export interface PartieEnCours {
  gameId: string
  color: CampLichess
  isMyTurn: boolean
  rated: boolean
  speed: string
  variant: { key: string }
  opponent: { username: string; rating?: number }
}

/**
 * Les vitesses que l'API Board accepte de jouer.
 *
 * Le bullet et le blitz lui sont fermés pour les parties entre inconnus : une
 * partie commencée là-bas ne pourrait pas être reprise ici.
 */
const VITESSES_JOUABLES = new Set(['rapid', 'classical', 'correspondence'])

export function estJouableIci(partie: PartieEnCours): boolean {
  return partie.variant.key === 'standard' && VITESSES_JOUABLES.has(partie.speed)
}

export const couleur = (camp: CampLichess): Color => (camp === 'white' ? 'w' : 'b')

/**
 * Le roque « roi sur tour » ramené à l'écriture ordinaire.
 *
 * Lichess écrit le roque `e1h1`, comme aux échecs 960 ; chess.js attend `e1g1`
 * et refuserait le premier. On ne corrige que si c'est bien un roi qui part sur
 * sa propre tour : `e1h1` est un coup ordinaire pour une tour ou une dame.
 */
const ROQUES: Record<string, Square> = { e1h1: 'g1', e1a1: 'c1', e8h8: 'g8', e8a8: 'c8' }

export function lireUci(plateau: Chess, uci: string) {
  const from = uci.slice(0, 2) as Square
  let to = uci.slice(2, 4) as Square
  const roque = ROQUES[uci]
  if (roque && plateau.get(from)?.type === 'k') to = roque
  return { from, to, promotion: uci.slice(4, 5) || undefined }
}

/** Rejoue la partie. S'arrête au premier coup illisible plutôt que d'inventer. */
export function rejouerLaPartie(moves: string): Chess {
  const plateau = new Chess()
  for (const uci of moves.split(' ')) {
    if (!uci) continue
    try {
      plateau.move(lireUci(plateau, uci))
    } catch {
      break
    }
  }
  return plateau
}

export function estFinie(etat: EtatLichess): boolean {
  return etat.status !== 'created' && etat.status !== 'started'
}

/** Comment la partie s'est finie, dans les mots de la boîte de fin. */
export function statutDeLaPartie(etat: EtatLichess, plateau: Chess): GameStatus {
  switch (etat.status) {
    case 'created':
    case 'started':
      return 'playing'
    case 'mate':
      return 'checkmate'
    case 'resign':
      return 'resign'
    case 'stalemate':
      return 'stalemate'
    case 'outoftime':
      return 'timeout'
    case 'insufficientMaterialClaim':
      return 'insufficientMaterial'
    case 'draw':
      // Lichess dit « nulle » sans dire laquelle ; la position le sait.
      if (plateau.isInsufficientMaterial()) return 'insufficientMaterial'
      if (plateau.isThreefoldRepetition()) return 'threefold'
      if (plateau.isDrawByFiftyMoves()) return 'fiftyMoves'
      return 'draw'
    case 'aborted':
      return 'aborted'
    default:
      // `timeout` chez Lichess, c'est l'adversaire parti — et non la pendule.
      return etat.winner ? 'abandoned' : 'aborted'
  }
}

export function resultatDeLaPartie(etat: EtatLichess, statut: GameStatus): GameResult {
  if (etat.winner) return etat.winner === 'white' ? '1-0' : '0-1'
  return statut === 'playing' || statut === 'aborted' ? '*' : '1/2-1/2'
}

/**
 * La pendule, d'après le dernier état reçu.
 *
 * `null` par correspondance. Elle ne tourne qu'une fois que chacun a joué son
 * premier coup : c'est la règle de Lichess.
 */
export function pendule(
  partie: PartieLichess,
  etat: EtatLichess,
  recuA: number,
): ClockState | null {
  if (!partie.clock) return null
  const coups = etat.moves ? etat.moves.split(' ').length : 0
  const control: TimeControl = {
    initial: partie.clock.initial / 1000,
    increment: partie.clock.increment / 1000,
  }
  return {
    remaining: { w: etat.wtime, b: etat.btime },
    running: estFinie(etat) || coups < 2 ? null : coups % 2 === 0 ? 'w' : 'b',
    updatedAt: recuA,
    control,
  }
}
