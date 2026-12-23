/**
 * La colonne du jour : huit exercices, huit cases, et le pion devient dame.
 *
 * L'application comptait trente-quatre portes, et c'était au joueur de deviner
 * laquelle lui ferait du bien aujourd'hui. Ici, c'est elle qui choisit : des
 * gestes tirés des leçons, des positions à son niveau, et ses propres erreurs
 * quand il en a à revoir.
 *
 * Tout est pur dans ce fichier : ni réseau, ni stockage, ni React. Le
 * chargement des positions vit dans `chargement.ts`.
 *
 * Deux règles tiennent la séance :
 *
 *  - **elle existe toujours.** Chaque case a une position de leçon en réserve :
 *    sans réseau, sans compte ou sans base de puzzles, on joue huit cases ;
 *  - **la dernière est un mat.** C'est le coup qui couronne.
 */

import { Chess } from 'chess.js'
import type { Square } from 'chess.js'
import { CASES } from './cases.ts'
import { findLesson } from '../lessons/index.ts'
import { positionAtStep } from '../lessons/playback.ts'
import type { TranslationKey } from '../i18n/index.tsx'

export { CASES }

export type Question =
  | 'mat'
  | 'matUn'
  | 'matDeux'
  | 'prise'
  | 'dame'
  | 'roque'
  | 'passant'
  | 'double'
  | 'clouage'
  | 'decouverte'
  | 'parade'
  | 'saut'
  | 'centre'
  | 'sortie'
  | 'gagnant'
  | 'erreur'

/** Un coup du joueur, puis la réponse qu'il provoque s'il y en a une. */
export interface Tour {
  /** Les coups acceptés, en UCI. Le premier est celui qu'on montre. */
  joueur: string[]
  reponse?: string
}

export interface Exercice {
  id: string
  source: 'lecon' | 'puzzle' | 'erreur'
  question: Question
  /** La position au trait du joueur. */
  fen: string
  dernier: { from: Square; to: Square } | null
  suite: Tour[]
  /** Le motif tactique du puzzle, pour le nommer une fois trouvé. */
  motif?: string
  /** La leçon d'où vient la position. */
  lecon?: { id: string; titre: TranslationKey }
}

// ─────────────────────────────────────────────────────────────────────────────
//  Les positions en réserve, tirées des leçons
// ─────────────────────────────────────────────────────────────────────────────

/** [leçon, rang de l'étape, question] — l'ordre alterne les gestes. */
type Reference = readonly [lecon: string, etape: number, question: Question]

/**
 * Pour qui débute : un geste, une évidence.
 *
 * La consigne des leçons donne le coup (« Joue la tour en d8 ») ; ici on pose
 * la question à la place, et c'est l'aide qui le donne. On n'a donc retenu que
 * les étapes où un seul coup, ou une seule idée, répond à la question.
 */
export const PREMIERS_GESTES: readonly Reference[] = [
  ['tour', 3, 'prise'],
  ['cavalier', 3, 'saut'],
  ['fou', 3, 'prise'],
  ['pion', 5, 'prise'],
  ['regles-speciales', 4, 'dame'],
  ['principes-ouverture', 1, 'centre'],
  ['piece-en-prise', 1, 'prise'],
  ['roque', 2, 'roque'],
  ['defendre', 1, 'prise'],
  ['principes-ouverture', 4, 'sortie'],
  ['regles-speciales', 1, 'passant'],
  ['fourchette', 3, 'prise'],
]

/** Pour qui connaît déjà les règles. */
export const GESTES_SUIVANTS: readonly Reference[] = [
  ['fourchette', 2, 'double'],
  ['defendre', 2, 'parade'],
  ['echecs-prises-menaces', 4, 'double'],
  ['clouage', 1, 'clouage'],
  ['echecs-prises-menaces', 1, 'double'],
  ['defendre', 1, 'prise'],
  ['decouverte', 2, 'decouverte'],
  ['defendre', 4, 'double'],
  ['echecs-prises-menaces', 5, 'prise'],
  ['roque', 2, 'roque'],
  ['piege-petroff', 3, 'prise'],
  ['piege-elephant', 8, 'prise'],
]

/** Tous en un coup : ils servent d'échauffement, et de couronnement. */
export const MATS: readonly Reference[] = [
  ['mat-couloir', 1, 'matUn'],
  ['mat-escalier', 3, 'matUn'],
  ['echec-mat-pat', 2, 'matUn'],
  ['mat-imbecile', 4, 'matUn'],
  ['mat-tour-roi', 3, 'matUn'],
  ['mat-berger', 4, 'matUn'],
  ['mat-etouffe', 2, 'matUn'],
  ['mat-imbecile', 8, 'matUn'],
  ['mat-deux-fous', 3, 'matUn'],
  ['mat-legal', 6, 'matUn'],
  ['piege-kieninger', 9, 'matUn'],
  ['mat-shilling', 9, 'matUn'],
  ['mat-etouffe', 8, 'matUn'],
  ['piege-englund', 9, 'matUn'],
  ['piege-canne-a-peche', 10, 'matUn'],
  ['piege-siberien', 12, 'matUn'],
]

function enUci(coup: { from: string; to: string; promotion?: string }): string {
  return `${coup.from}${coup.to}${coup.promotion ?? ''}`
}

/** L'étape d'une leçon, posée comme un exercice. `null` si elle a disparu. */
export function depuisUneLecon([idLecon, etape, question]: Reference): Exercice | null {
  const lecon = findLesson(idLecon)
  const pas = lecon?.steps[etape]
  if (!lecon || pas?.kind !== 'play' || !pas.answers) return null

  const { fen, lastMove } = positionAtStep(lecon, etape)
  const joueur: string[] = []
  for (const san of pas.answers) {
    try {
      const uci = enUci(new Chess(fen, { skipValidation: true }).move(san))
      if (!joueur.includes(uci)) joueur.push(uci)
    } catch {
      // Une variante d'écriture (« d8=Q » et « d8=Q+ ») : l'autre suffit.
    }
  }
  if (joueur.length === 0) return null

  return {
    id: `${idLecon}:${etape}`,
    source: 'lecon',
    question,
    fen,
    dernier: lastMove,
    suite: [{ joueur }],
    lecon: { id: lecon.id, titre: lecon.title },
  }
}

// ─────────────────────────────────────────────────────────────────────────────
//  Les positions servies par l'application
// ─────────────────────────────────────────────────────────────────────────────

export interface PuzzleRecu {
  id: string
  fen: string
  /** En UCI. Le premier est celui de l'adversaire : il crée la position. */
  moves: string[]
  themes: string[]
}

export function questionPour(themes: readonly string[]): Question {
  if (themes.includes('mateIn1')) return 'matUn'
  if (themes.includes('mateIn2')) return 'matDeux'
  if (themes.some((theme) => theme.startsWith('mate'))) return 'mat'
  return 'gagnant'
}

export function depuisUnPuzzle(puzzle: PuzzleRecu, motif?: string): Exercice | null {
  const [ouverture, ...coups] = puzzle.moves
  if (!ouverture || coups.length === 0) return null
  const plateau = new Chess(puzzle.fen, { skipValidation: true })
  let fen: string
  let dernier: Exercice['dernier']
  const suite: Tour[] = []
  try {
    const coup = plateau.move(ouverture)
    fen = plateau.fen()
    dernier = { from: coup.from, to: coup.to }
    // On rejoue la ligne entière : une position abîmée se voit ici, pas au
    // milieu de l'exercice, devant quelqu'un.
    for (let i = 0; i < coups.length; i += 2) {
      plateau.move(coups[i]!)
      const reponse = coups[i + 1]
      if (reponse) plateau.move(reponse)
      suite.push({ joueur: [coups[i]!], reponse })
    }
  } catch {
    return null
  }
  return {
    id: puzzle.id,
    source: 'puzzle',
    question: questionPour(puzzle.themes),
    fen,
    dernier,
    suite,
    motif: motif && puzzle.themes.includes(motif) ? motif : undefined,
  }
}

export interface ErreurDue {
  id: string
  fen: string
  bestUci: string
  accepted: string[] | null
}

export function depuisUneErreur(erreur: ErreurDue): Exercice {
  return {
    id: erreur.id,
    source: 'erreur',
    question: 'erreur',
    fen: erreur.fen,
    dernier: null,
    suite: [{ joueur: [erreur.bestUci, ...(erreur.accepted ?? [])] }],
  }
}

// ─────────────────────────────────────────────────────────────────────────────
//  Ce qu'on met sur chaque case
// ─────────────────────────────────────────────────────────────────────────────

export type Recette =
  | { genre: 'lecon'; reference: Reference }
  /** `reserve` : la position de leçon jouée si le puzzle ne vient pas. */
  | { genre: 'puzzle'; theme: string; cote: number; reserve: Reference }
  | { genre: 'erreur'; rang: number; reserve: Reference }

const MOTIFS = [
  'hangingPiece',
  'fork',
  'pin',
  'skewer',
  'discoveredAttack',
  'trappedPiece',
  'endgame',
  'defensiveMove',
  'deflection',
  'backRankMate',
] as const

/** Sous ce niveau, la moitié de la séance reste des gestes. */
const ELO_DEBUTANT = 600

/** La cote la plus basse que le catalogue de puzzles contienne vraiment. */
const COTE_MIN = 500
const COTE_MAX = 2600

/** L'inverse de `puzzleVersPartie` (`lib/apprendre/palier.ts`). */
export function coteDePuzzle(elo: number | null): number {
  if (elo === null) return COTE_MIN
  return Math.max(COTE_MIN, Math.min(COTE_MAX, Math.round((elo - 300) / 0.6)))
}

/** Le numéro du jour, pour que deux jours de suite ne se ressemblent pas. */
export function numeroDuJour(jour: string): number {
  const [annee, mois, date] = jour.split('-').map(Number)
  return Math.floor(Date.UTC(annee ?? 1970, (mois ?? 1) - 1, date ?? 1) / 86_400_000)
}

/**
 * Le programme des huit cases.
 *
 * `erreurs` : combien de ses fautes sont dues aujourd'hui. Deux au plus : la
 * séance doit rester une promenade, pas un examen de rattrapage.
 *
 * `tour` : 0 pour la colonne du jour, puis 1, 2… pour celles qu'on redemande.
 */
export function composer(options: {
  jour: string
  elo: number | null
  erreurs?: number
  tour?: number
}): Recette[] {
  const { elo } = options
  const debutant = elo === null || elo < ELO_DEBUTANT
  const n = numeroDuJour(options.jour) + (options.tour ?? 0)
  const gestes = debutant ? PREMIERS_GESTES : GESTES_SUIVANTS
  const cote = coteDePuzzle(elo)

  // Six gestes de suite au plus dans une journée, donc jamais deux fois le
  // même. On avance de cinq par jour : premier avec la longueur des listes, il
  // faut douze jours pour retomber sur la même suite.
  const geste = (i: number) => gestes[(n * 5 + i) % gestes.length]!
  const mat = (i: number) => MATS[(n * 2 + i) % MATS.length]!
  const motif = (i: number) => MOTIFS[(n * 3 + i) % MOTIFS.length]!
  const puzzle = (theme: string, ecart: number, reserve: Reference): Recette => ({
    genre: 'puzzle',
    theme,
    cote: Math.max(COTE_MIN, cote + ecart),
    reserve,
  })

  const cases: Recette[] = debutant
    ? [
        { genre: 'lecon', reference: geste(0) },
        { genre: 'lecon', reference: geste(1) },
        puzzle('hangingPiece', 0, geste(2)),
        { genre: 'lecon', reference: mat(0) },
        { genre: 'lecon', reference: geste(3) },
        puzzle('fork', 0, geste(4)),
        { genre: 'lecon', reference: geste(5) },
        puzzle('mateIn1', 0, mat(1)),
      ]
    : [
        puzzle('mateIn1', -200, mat(0)),
        { genre: 'lecon', reference: geste(0) },
        puzzle(motif(0), -100, geste(1)),
        puzzle(motif(1), 0, geste(2)),
        puzzle('endgame', 0, geste(3)),
        puzzle(motif(2), 0, geste(4)),
        puzzle('all', 50, geste(5)),
        puzzle('mateIn2', -50, mat(1)),
      ]

  // Ses propres fautes prennent la place des gestes de leçon et des motifs, au
  // cœur de la séance : ni en ouverture, ni sur la case du mat.
  const dues = Math.min(2, options.erreurs ?? 0)
  const places = [4, 6]
  for (let rang = 0; rang < dues; rang++) {
    cases[places[rang]!] = { genre: 'erreur', rang, reserve: geste(3 + rang * 2) }
  }
  return cases
}

/** La position de leçon garantie pour cette case. */
export function enReserve(recette: Recette): Exercice {
  const reference = recette.genre === 'lecon' ? recette.reference : recette.reserve
  const exercice = depuisUneLecon(reference)
  // Le test de `colonne.test.ts` parcourt toutes les références : arriver ici
  // veut dire qu'une leçon a été renommée sans lui.
  if (!exercice) throw new Error(`leçon introuvable : ${reference[0]} ${reference[1]}`)
  return exercice
}

// ─────────────────────────────────────────────────────────────────────────────
//  Le coup joué
// ─────────────────────────────────────────────────────────────────────────────

export interface Verdict {
  juste: boolean
  /** La position après le coup, juste ou non : on montre toujours ce qu'on joue. */
  fen: string
  mat: boolean
}

/**
 * Juge un coup.
 *
 * Un mat est toujours juste, même quand ce n'est pas celui qu'on attendait :
 * refuser un mat serait refuser d'avoir gagné.
 */
export function juger(fen: string, tour: Tour, uci: string): Verdict | null {
  const plateau = new Chess(fen, { skipValidation: true })
  let joue: string
  try {
    joue = enUci(plateau.move(uci))
  } catch {
    return null
  }
  const mat = plateau.isCheckmate()
  return { juste: mat || tour.joueur.includes(joue), fen: plateau.fen(), mat }
}
