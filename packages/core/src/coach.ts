/**
 * Le bilan du coach : ce que disent, ensemble, les dernières parties d'un
 * joueur sur Chess.com et Lichess.
 *
 * Une partie seule raconte un accident ; c'est sur la répétition qu'on
 * travaille. Le bilan ne garde donc que ce qui s'additionne d'une partie à
 * l'autre — les résultats, la précision, et la phase où le joueur laisse le
 * plus —, et n'en tire **qu'un** conseil. Sans entrée ni sortie, comme le
 * reste du cœur.
 */

import { ecartALaPhase, gradeOf, type PhaseGrade } from './report.ts'
import type { GamePhase } from './types.ts'

/** Une partie suivie, réduite à ce que le bilan en lit. */
export interface PartieSuivie {
  /** `1-0`, `0-1`, `1/2-1/2` ou `*`. */
  result: string
  /** Camp du joueur. */
  camp: 'w' | 'b'
  /** Sa précision sur la partie, 0–100. */
  accuracy: number | null
  phases: ReadonlyArray<Omit<PhaseGrade, 'grade'>>
}

export interface BilanDuCoach {
  parties: number
  gagnees: number
  nulles: number
  perdues: number
  /** Précision moyenne, ou `null` si aucune partie n'en a. */
  precision: number | null
  /** Les phases assez jouées pour être notées, dans l'ordre de la partie. */
  phases: PhaseGrade[]
  /** La phase à travailler d'abord, ou `null` : rien ne dépasse, ou trop peu de parties. */
  aTravailler: GamePhase | null
}

/**
 * Parties en deçà desquelles on ne conseille rien. Deux finales ratées de
 * suite arrivent à tout le monde ; en faire une faiblesse serait mentir.
 */
export const PARTIES_POUR_CONSEILLER = 3

/** Coups à avoir joués dans une phase, toutes parties confondues, pour la noter. */
const COUPS_POUR_NOTER = 10

/** L'issue d'une partie pour le joueur, ou `null` si elle n'en a pas. */
export function issueDuJoueur(
  result: string,
  camp: 'w' | 'b',
): 'gagnee' | 'perdue' | 'nulle' | null {
  if (result === '1/2-1/2') return 'nulle'
  if (result === '1-0') return camp === 'w' ? 'gagnee' : 'perdue'
  if (result === '0-1') return camp === 'b' ? 'gagnee' : 'perdue'
  return null
}

export function bilanDuCoach(parties: readonly PartieSuivie[]): BilanDuCoach {
  const issues = parties.map((partie) => issueDuJoueur(partie.result, partie.camp))
  const precisions = parties.flatMap((partie) => (partie.accuracy === null ? [] : partie.accuracy))

  const phases: PhaseGrade[] = []
  for (const phase of ['opening', 'middlegame', 'endgame'] as const) {
    const passages = parties.flatMap((partie) => partie.phases.filter((p) => p.phase === phase))
    const coups = passages.reduce((somme, p) => somme + p.moves, 0)
    if (coups < COUPS_POUR_NOTER) continue
    // Pondérée par le nombre de coups : une finale de trois coups ne pèse pas
    // autant qu'une finale de quarante.
    const accuracy = passages.reduce((somme, p) => somme + p.accuracy * p.moves, 0) / coups
    phases.push({
      phase,
      moves: coups,
      accuracy: Math.round(accuracy * 10) / 10,
      mistakes: passages.reduce((somme, p) => somme + p.mistakes, 0),
      grade: gradeOf(phase, accuracy),
    })
  }

  // Comparées à ce qu'on attend de chaque phase, et non entre elles : une
  // finale se joue toujours moins juste qu'une ouverture, et la plus basse des
  // trois précisions désignerait la finale à presque tout le monde. Et
  // seulement celles qui restent en dessous : la moins bonne de trois bonnes
  // phases n'est pas une faiblesse.
  const faibles =
    parties.length < PARTIES_POUR_CONSEILLER
      ? []
      : phases.filter((p) => ecartALaPhase(p.phase, p.accuracy) < 0)
  const pire = faibles.reduce<PhaseGrade | null>(
    (choisie, p) =>
      choisie === null ||
      ecartALaPhase(p.phase, p.accuracy) < ecartALaPhase(choisie.phase, choisie.accuracy)
        ? p
        : choisie,
    null,
  )

  return {
    parties: parties.length,
    gagnees: issues.filter((issue) => issue === 'gagnee').length,
    nulles: issues.filter((issue) => issue === 'nulle').length,
    perdues: issues.filter((issue) => issue === 'perdue').length,
    precision:
      precisions.length === 0
        ? null
        : Math.round(precisions.reduce((somme, p) => somme + p, 0) / precisions.length),
    phases,
    aTravailler: pire?.phase ?? null,
  }
}
