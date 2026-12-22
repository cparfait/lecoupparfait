/**
 * Les coups de l'ordinateur ressemblent-ils à ceux de l'adversaire annoncé ?
 *
 * Une partie contre l'ordinateur se joue entièrement dans le navigateur, et le
 * serveur n'en reçoit que le récit. Il vérifiait que les coups étaient légaux
 * et que l'échiquier donnait bien le résultat déclaré ; il ne regardait jamais
 * *qui* avait joué ceux d'en face. Un récit où « Oracle, 3200 » donne sa dame
 * au cinquième coup était donc une victoire classée comme une autre.
 *
 * On ne peut pas rejouer le bot pour comparer coup à coup : il tire au sort, et
 * sa recherche s'arrête au temps, donc à la vitesse du téléphone qui le fait
 * tourner. Ce qu'on peut mesurer, c'est **ce que ses coups lui coûtent**. Le
 * barème et ses seuils sont dans le cœur (`plausibilite.ts`).
 *
 * Maia est le cas à part : elle se trompe comme un humain, donc davantage
 * qu'un Stockfish bridé du même Elo. Mais elle est déterministe et tourne ici.
 * Avant de déclarer une partie invraisemblable, on lui montre donc les coups
 * qui coûtent : ceux qu'elle aurait joués sont les siens, et ne comptent pas.
 */

import { Chess } from 'chess.js'
import {
  botLevel,
  clampCp,
  jugerAdversaire,
  maiaCouvre,
  scoreForColor,
  scoreToCp,
  SEUIL_POSITION_PERDUE,
  type Color,
  type CoupDuBot,
  type Score,
} from '@coupparfait/core'

export interface PartieAVerifier {
  moves: string[]
  botColor: Color
  level: number
}

export interface Outils {
  /** Évalue une position, du point de vue des Blancs comme partout ailleurs. */
  evaluer: (fen: string) => Promise<Score | null>
  /** Le coup que Maia joue ici, ou absent si elle n'est pas installée. */
  maia?: (fen: string, elo: number) => Promise<string | null>
  /** Passé ce délai, on juge sur ce qui a été mesuré. */
  budgetMs?: number
  now?: () => number
}

/**
 * Nœuds par position.
 *
 * Il ne s'agit pas de trouver le meilleur coup mais de voir une pièce donnée :
 * dix mille nœuds suffisent, et une partie ordinaire se vérifie en une ou deux
 * secondes sans prendre la réserve à ceux qui analysent.
 */
export const NOEUDS_PAR_POSITION = 10_000

const BUDGET_MS = 12_000

/** En dessous, un coup ne pèse pas dans le jugement : inutile de déranger Maia. */
const COUT_A_EXCUSER = 40

/** Rend `false` si l'adversaire n'a pas pu jouer ces coups, `true` sinon. */
export async function adversaireVraisemblable(
  partie: PartieAVerifier,
  outils: Outils,
): Promise<boolean> {
  const { evaluer, maia, budgetMs = BUDGET_MS, now = Date.now } = outils
  const echeance = now() + budgetMs
  const { level, elo } = botLevel(partie.level)

  const echiquier = new Chess()
  const coups: Array<CoupDuBot & { fen: string; uci: string }> = []

  for (const san of partie.moves) {
    const aLui = echiquier.turn() === partie.botColor
    const fen = echiquier.fen()
    const coup = echiquier.move(san)
    if (!aLui) continue
    if (now() > echeance) break

    const avant = await evaluer(fen)
    if (!avant) throw new Error('Le moteur n’a pas rendu d’évaluation.')
    const cpAvant = pourLui(avant, partie.botColor)
    // Une position déjà perdue ne dit plus rien : la seconde recherche ne
    // servirait qu'à occuper le moteur.
    if (cpAvant <= SEUIL_POSITION_PERDUE) continue

    let cpApres: number
    if (echiquier.isCheckmate()) cpApres = cpAvant
    else if (echiquier.isStalemate()) cpApres = 0
    // Répétition, cinquante coups, matériel : le bot ne reçoit qu'une FEN, sans
    // l'historique. Il répète une position gagnante sans le savoir, et compter
    // cette nulle comme une gaffe accuserait une partie honnête.
    else if (echiquier.isGameOver()) continue
    else {
      const apres = await evaluer(echiquier.fen())
      if (!apres) throw new Error('Le moteur n’a pas rendu d’évaluation.')
      cpApres = pourLui(apres, partie.botColor)
    }
    coups.push({
      avant: cpAvant,
      perte: Math.max(0, cpAvant - cpApres),
      fen,
      uci: `${coup.from}${coup.to}${coup.promotion ?? ''}`,
    })
  }

  if (jugerAdversaire(level, coups)) return true
  if (!maia || !maiaCouvre(elo)) return false

  const restants: CoupDuBot[] = []
  for (const coup of coups) {
    if (coup.perte >= COUT_A_EXCUSER) {
      const sien = await maia(coup.fen, elo)
      // Maia muette : on ne sait pas, et le doute profite au joueur.
      if (sien === null) throw new Error('Maia n’a pas répondu.')
      if (sien === coup.uci) continue
    }
    restants.push(coup)
  }
  return jugerAdversaire(level, restants)
}

function pourLui(score: Score, couleur: Color): number {
  return clampCp(scoreToCp(scoreForColor(score, couleur)))
}
