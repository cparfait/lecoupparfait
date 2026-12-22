/**
 * Ce que le serveur fait d'un coup reçu dans une partie classée.
 *
 * Séparé de la route pour se tester sans base ni moteur : c'est ici que se
 * décide si un coup est nouveau, répété, ou s'il réécrit l'histoire.
 */

import { Chess } from 'chess.js'
import { resultatImpose } from '@coupparfait/core'

/** Comme à l'archivage : `terminee` refuse une partie plus longue. */
export const MAX_COUPS = 400

export type Etape =
  /** Rien à calculer : la réponse est déjà connue (`null` : partie finie). */
  | { genre: 'connue'; coup: string | null }
  /** À l'ordinateur de jouer dans `echiquier`, après `coups`. */
  | { genre: 'a-repondre'; echiquier: Chess; coups: string[] }
  /** Le coup du joueur a clos la partie : il reste à l'écrire. */
  | { genre: 'finie'; coups: string[] }
  | { genre: 'refusee'; raison: 'desaccord' | 'coup-illegal' | 'trop-longue' }

/**
 * `ply` est le nombre de demi-coups joués **avant** `coup`. Sans `coup`, le
 * joueur a les Noirs et demande le premier coup.
 *
 * Un téléphone qui perd le réseau ne sait pas si sa demande est arrivée : il
 * la répète, et doit recevoir **la même** réponse. En tirer une nouvelle
 * permettrait de redemander jusqu'à ce que l'ordinateur se trompe. Pour la
 * même raison, un autre coup au même rang est refusé : ce serait reprendre le
 * sien après avoir vu la réponse.
 */
export function etape(
  tenus: readonly string[],
  camp: 'w' | 'b',
  ply: number,
  coup: string | null,
): Etape {
  const echiquier = new Chess()
  for (const san of tenus.slice(0, ply)) echiquier.move(san)

  const auJoueur = echiquier.turn() === camp
  if (ply > tenus.length || auJoueur !== (coup !== null) || (coup === null && ply !== 0)) {
    return { genre: 'refusee', raison: 'desaccord' }
  }

  const coups = [...tenus.slice(0, ply)]
  if (coup !== null) {
    try {
      coups.push(echiquier.move(coup).san)
    } catch {
      return { genre: 'refusee', raison: 'coup-illegal' }
    }
  }

  if (tenus.length > ply) {
    if (coup !== null && tenus[ply] !== coups[ply]) {
      return { genre: 'refusee', raison: 'desaccord' }
    }
    // Seule la dernière réponse se redemande : plus loin en arrière, la partie
    // a continué et c'est un autre onglet, ou une reprise.
    if (tenus.length > coups.length + 1) return { genre: 'refusee', raison: 'desaccord' }
    return { genre: 'connue', coup: tenus[coups.length] ?? null }
  }

  if (resultatImpose(echiquier)) return { genre: 'finie', coups }
  if (coups.length >= MAX_COUPS) return { genre: 'refusee', raison: 'trop-longue' }
  return { genre: 'a-repondre', echiquier, coups }
}
