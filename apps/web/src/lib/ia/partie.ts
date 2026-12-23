/**
 * Une partie entière, racontée en faits pour le modèle.
 *
 * Même règle que `contexte.ts` : tout ce qui est écrit ici a été calculé par
 * Stockfish ou rédigé par le cœur. Le modèle relie les faits entre eux — ce
 * qu'un texte écrit coup par coup ne fait pas — et n'a rien à calculer.
 *
 * Les noms des joueurs n'y figurent pas : ils ne servent pas à l'analyse, et
 * l'adversaire n'a pas choisi que le sien parte chez un fournisseur d'IA.
 */

import {
  QUALITY_STYLES,
  VERDICT_PHRASE,
  formatScore,
  localiseSan,
  type AnalysedMove,
  type Color,
  type CoachSummary,
  type FullGameReport,
  type MoveQuality,
} from '@coupparfait/core'
import { ligneDeNotation, type ContexteOptions } from './contexte.ts'

/**
 * Fautes détaillées au plus. Au-delà, le modèle les énumère au lieu de dire
 * laquelle compte ; la liste des coups, plus bas, les porte toutes.
 */
const FAUTES_DETAILLEES = 10

/** Ceux dont le signe mérite d'être recopié dans la liste des coups. */
const SIGNES = new Set<MoveQuality>([
  'brilliant',
  'great',
  'inaccuracy',
  'mistake',
  'miss',
  'blunder',
])

export function contexteDeLaPartie(
  report: FullGameReport,
  coach: Record<Color, CoachSummary>,
  options: ContexteOptions & {
    /** Camp de la personne qui demande, `null` si la partie n'est pas la sienne. */
    camp: Color | null
    issue: Color | 'nulle' | null
  },
): string {
  const { locale, notation, camp, issue } = options
  const fr = locale !== 'en'
  const san = (coup: string) => localiseSan(coup, locale, notation)
  const nom = (couleur: Color) =>
    couleur === 'w' ? (fr ? 'Blancs' : 'White') : fr ? 'Noirs' : 'Black'
  const numero = (coup: AnalysedMove) => `${coup.moveNumber}${coup.color === 'w' ? '.' : '…'}`

  const lignes: string[] = []
  const notationDite = ligneDeNotation(locale, notation)
  if (notationDite) lignes.push(notationDite)

  lignes.push(
    camp
      ? fr
        ? `La personne qui te parle jouait les ${nom(camp)}. Adresse-toi à elle, et juge ses coups à elle.`
        : `The person talking to you played ${nom(camp)}. Speak to them, and judge their moves.`
      : fr
        ? 'La personne qui te parle regarde cette partie de l’extérieur : parle des Blancs et des Noirs, jamais de « tes » coups.'
        : 'The person talking to you is looking at this game from the outside: speak of White and Black, never of “your” moves.',
  )
  if (issue) {
    lignes.push(
      issue === 'nulle'
        ? fr
          ? 'Résultat : partie nulle.'
          : 'Result: draw.'
        : fr
          ? `Résultat : les ${nom(issue)} ont gagné.`
          : `Result: ${nom(issue)} won.`,
    )
  }
  if (report.opening) {
    lignes.push(`${fr ? 'Ouverture' : 'Opening'} : ${report.opening.name} (${report.opening.eco}).`)
  }

  for (const couleur of ['w', 'b'] as const) {
    const compte = report.counts[couleur]
    const fautes = (['blunder', 'mistake', 'miss', 'inaccuracy'] as const)
      .filter((qualite) => compte[qualite] > 0)
      .map((qualite) => `${VERDICT_PHRASE[qualite][fr ? 'fr' : 'en']} × ${compte[qualite]}`)
    lignes.push('')
    lignes.push(
      `${nom(couleur)} — ${fr ? 'précision' : 'accuracy'} ${report.accuracy[couleur].toFixed(0)} %${
        fautes.length > 0 ? `, ${fautes.join(', ')}` : ''
      }.`,
    )
    // Le bilan du cœur tutoie son lecteur : celui de l'adversaire, donné au
    // modèle, lui ferait reprocher à la personne les fautes de l'autre.
    if (couleur === camp) lignes.push(...coach[couleur].observations, coach[couleur].focus)
  }

  const detaillees = fautesQuiComptent(report, camp)
  if (detaillees.length > 0) {
    lignes.push('')
    lignes.push(
      fr
        ? 'Fautes principales (évaluation positive = avantage blanc) :'
        : 'Main mistakes (positive evaluation = White is better):',
    )
    for (const coup of detaillees) {
      const explication = report.explanations[report.moves.indexOf(coup)]
      const mieux = coup.bestMove
        ? `${fr ? 'le moteur préférait' : 'the engine preferred'} ${san(coup.bestMove.san)}${
            coup.bestLine && coup.bestLine.length > 1
              ? ` (${fr ? 'suite' : 'line'} : ${coup.bestLine.slice(0, 5).map(san).join(' ')})`
              : ''
          }`
        : null
      lignes.push(
        [
          `- ${numero(coup)} ${san(coup.san)} (${nom(coup.color)}, ${VERDICT_PHRASE[coup.quality][fr ? 'fr' : 'en']})`,
          `${formatScore(coup.scoreBefore)} → ${formatScore(coup.scoreAfter)}`,
          mieux,
          explication ? [explication.headline, ...explication.body.slice(0, 2)].join(' ') : null,
        ]
          .filter(Boolean)
          .join(' ; '),
      )
    }
  }

  lignes.push('')
  lignes.push(
    fr
      ? 'Tous les coups, avec l’évaluation après chaque coup des Noirs :'
      : 'All the moves, with the evaluation after each Black move:',
  )
  lignes.push(
    report.moves
      .map((coup, index) => {
        const signe = SIGNES.has(coup.quality) ? QUALITY_STYLES[coup.quality].glyph : ''
        const tete = coup.color === 'w' || index === 0 ? `${numero(coup)} ` : ''
        const score = coup.color === 'b' ? ` [${formatScore(coup.scoreAfter)}]` : ''
        return `${tete}${san(coup.san)}${signe}${score}`
      })
      .join(' '),
  )

  return lignes.join('\n')
}

/**
 * Les fautes à détailler : les plus coûteuses, puis remises dans l'ordre.
 *
 * Celles de la personne passent d'abord. Dans une partie où l'adversaire a
 * tout raté, les dix pires seraient les siennes, et le bilan ne dirait rien à
 * celui qui le demande.
 */
function fautesQuiComptent(report: FullGameReport, camp: Color | null): AnalysedMove[] {
  const fautes = report.moves
    .filter((coup) => ['blunder', 'mistake', 'miss', 'inaccuracy'].includes(coup.quality))
    .sort((a, b) => b.winLoss - a.winLoss)
  const siennes = camp ? fautes.filter((coup) => coup.color === camp).slice(0, 7) : []
  const autres = fautes.filter((coup) => !siennes.includes(coup))
  return [...siennes, ...autres.slice(0, FAUTES_DETAILLEES - siennes.length)].sort(
    (a, b) => a.ply - b.ply,
  )
}
