/**
 * Le coach qui suit les parties jouées sur Chess.com et Lichess.
 *
 * L'import existait, mais il fallait y penser : ouvrir l'analyse, chercher sa
 * partie, attendre le moteur, et recommencer à la suivante. Personne ne le fait
 * dix fois par semaine. Ici, le compte est noté une fois ; les parties sont
 * lues, analysées et leurs fautes relevées sans que le site soit ouvert.
 *
 * **Une partie à la fois, pour toute la plateforme.** Le moteur est partagé
 * avec les gens qui jouent, et les deux services demandent qu'on les appelle
 * l'un après l'autre. La boucle ne prend donc qu'un compte par tour, ne lance
 * pas de tour tant que le précédent n'est pas fini, et ses positions passent
 * derrière toutes les autres (`batch`).
 *
 * **Rien ne se perd à un redémarrage.** `last_game_at` avance après chaque
 * partie rangée, de la plus ancienne à la plus récente : on reprend à la
 * suivante, et le cache d'évaluations rend presque gratuite celle qu'on avait
 * laissée au milieu.
 */

import { Worker } from 'node:worker_threads'
import { getDb, openings, type CoachFollowRow } from '@coupparfait/db'
import { rangerAnalyse } from '@coupparfait/db/analyses'
import { analyseExistante, noterLeSuivi, prochainSuivi } from '@coupparfait/db/coach'
import { rangerLeReleve } from '@coupparfait/db/revision'
import { parsePgn, type CompactOpeningsFile, type PositionAnalysis } from '@coupparfait/core'
import {
  chargerDepuis,
  ErreurImport,
  type PartieImportee,
  type SourceEnLigne,
} from '@coupparfait/core/enligne'
import { analyseGamePositions } from './engine/analysis.ts'
import type { ARelire, Relecture } from './coach-relecture.ts'

/**
 * Seize demi-coups par défaut : assez pour voir toute faute qui mérite d'être
 * revue, en trois fois moins de temps que la profondeur de l'écran d'analyse.
 * Qui veut creuser une partie la relance de là-bas, plus profond.
 */
const PROFONDEUR = Number(process.env.COACH_PROFONDEUR ?? 16)

/**
 * Parties prises à chaque passage. Quelqu'un qui en joue trente dans la soirée
 * n'en reverra pas trente : les dix dernières disent la même chose, et ne
 * retiennent pas le moteur un quart d'heure de plus.
 */
export const PARTIES_PAR_PASSAGE = 10

/** Trop courte pour apprendre quoi que ce soit, ou trop longue pour le moteur. */
const COUPS_MIN = 10
const COUPS_MAX = 300

const MINUTE = 60_000
/** Entre deux lectures d'un même compte, quand personne n'ouvre le site. */
const REPOS_MS = 3 * 60 * MINUTE
/** Après une panne du service, ou de notre moteur. */
const REPOS_APRES_PANNE_MS = 30 * MINUTE
/** Un pseudo introuvable : le joueur le corrigera, on ne vérifie qu'une fois par jour. */
const REPOS_INTROUVABLE_MS = 24 * 60 * MINUTE

function dans(ms: number): Date {
  return new Date(Date.now() + ms)
}

/** Ce que le coach emprunte au reste du serveur. Remplacé dans les tests. */
export interface OutilsDuCoach {
  charger: typeof chargerDepuis
  evaluer: (moves: string[], startFen: string, signal: AbortSignal) => Promise<PositionAnalysis[]>
  relire: (entree: Omit<ARelire, 'livre'>) => Promise<Relecture>
}

const outilsReels: OutilsDuCoach = {
  charger: chargerDepuis,
  evaluer: (moves, startFen, signal) =>
    analyseGamePositions({ moves, startFen, signal, depth: PROFONDEUR, multiPv: 3 }),
  relire: relireDansUnFil,
}

/**
 * Un tour : le compte qui attend depuis le plus longtemps, jusqu'au bout.
 * Rend le nombre de parties analysées, ou `null` si aucun compte n'était dû.
 */
export async function tourDuCoach(
  signal: AbortSignal,
  outils: OutilsDuCoach = outilsReels,
): Promise<number | null> {
  const suivi = await prochainSuivi()
  if (!suivi) return null

  let parties: PartieImportee[]
  try {
    parties = await outils.charger(suivi.source as SourceEnLigne, suivi.username, {
      max: PARTIES_PAR_PASSAGE,
      depuis: suivi.lastGameAt?.getTime(),
    })
  } catch (erreur) {
    const introuvable = erreur instanceof ErreurImport && erreur.code === 'introuvable'
    await noterLeSuivi(suivi, {
      problem: introuvable ? 'introuvable' : 'panne',
      nextCheckAt: dans(introuvable ? REPOS_INTROUVABLE_MS : REPOS_APRES_PANNE_MS),
    })
    return 0
  }

  parties.sort((a, b) => a.date - b.date)
  const lu = new Date()
  if (!(await noterLeSuivi(suivi, { pending: parties.length, problem: null }))) return 0

  let faites = 0
  for (const [rang, partie] of parties.entries()) {
    if (signal.aborted) return faites
    try {
      if (await analyserLaPartie(suivi, partie, signal, outils)) faites++
    } catch (erreur) {
      // À l'arrêt du serveur, on ne note rien : la partie sera reprise.
      if (signal.aborted) return faites
      // Le moteur est absent ou saturé. Le curseur n'a pas bougé : on
      // reprendra à cette partie-là.
      await noterLeSuivi(suivi, { problem: 'panne', nextCheckAt: dans(REPOS_APRES_PANNE_MS) })
      throw erreur
    }
    const suiviEncore = await noterLeSuivi(suivi, {
      lastGameAt: new Date(partie.date),
      pending: parties.length - rang - 1,
    })
    if (!suiviEncore) return faites
  }

  await noterLeSuivi(suivi, { lastCheckedAt: lu, nextCheckAt: dans(REPOS_MS) })
  return faites
}

/** Analyse une partie et range ce qu'elle apprend. Rend `false` si elle est passée. */
async function analyserLaPartie(
  suivi: CoachFollowRow,
  partie: PartieImportee,
  signal: AbortSignal,
  outils: OutilsDuCoach,
): Promise<boolean> {
  const lue = parsePgn(partie.pgn)
  if (!lue || lue.moves.length < COUPS_MIN || lue.moves.length > COUPS_MAX) return false

  // `startFen` se note toujours, même ordinaire : c'est ce que fait l'écran
  // d'analyse, et la même partie aurait sinon deux empreintes.
  const { moves, startFen } = lue
  const texte = moves.join(' ')

  const deja = await analyseExistante(suivi.userId, startFen, texte)
  if (deja?.phases) return false

  // Déjà analysée à la main, et plus profond : on garde ces évaluations-là.
  const reprise =
    deja && deja.depth >= PROFONDEUR && deja.positions.length === moves.length + 1
      ? (deja.positions as PositionAnalysis[])
      : null
  const positions = reprise ?? (await outils.evaluer(moves, startFen, signal))
  if (positions.length !== moves.length + 1) throw new Error('analyse interrompue')

  const relecture = await outils.relire({
    moves,
    startFen,
    positions,
    lecteur: partie.monCamp,
  })

  const id = await rangerAnalyse(getDb(), suivi.userId, {
    source: partie.source,
    headers: {
      ...lue.headers,
      White: partie.blanc,
      Black: partie.noir,
      Result: partie.resultat,
    },
    eco: relecture.eco,
    opening: relecture.ouverture,
    lecteur: partie.monCamp,
    depth: reprise ? deja!.depth : PROFONDEUR,
    startFen,
    moves: texte,
    positions,
    accuracyWhite: relecture.precision.w,
    accuracyBlack: relecture.precision.b,
    phases: relecture.phases,
  })
  if (!id) return false
  await rangerLeReleve(getDb(), suivi.userId, id, relecture.fautes)
  return true
}

// ─────────────────────────────────────────────────────────────────────────────
//  La relecture, à côté
// ─────────────────────────────────────────────────────────────────────────────

/** Le livre d'ouvertures, lu une fois en base. Vide, les ouvertures restent sans nom. */
let livre: Promise<CompactOpeningsFile['rows']> | null = null

function lireLeLivre(): Promise<CompactOpeningsFile['rows']> {
  livre ??= getDb()
    .select()
    .from(openings)
    .then((lignes) =>
      lignes.map((o): CompactOpeningsFile['rows'][number] => [
        o.epd,
        o.eco,
        o.name,
        o.nameFr,
        o.ply,
        o.uci,
      ]),
    )
    .catch((erreur: unknown) => {
      livre = null
      throw erreur
    })
  return livre
}

/**
 * Classe les coups dans un fil à part.
 *
 * Deux à trois secondes de calcul d'un bloc pour une partie de cinquante
 * coups. Dans le fil principal, c'est deux à trois secondes pendant lesquelles
 * aucun coup d'aucune partie en direct ne passe, et les pendules tournent.
 */
async function relireDansUnFil(entree: Omit<ARelire, 'livre'>): Promise<Relecture> {
  const donnees: ARelire = { ...entree, livre: await lireLeLivre() }
  return new Promise((resolve, reject) => {
    const fil = new Worker(new URL('./coach-relecture.ts', import.meta.url), {
      workerData: donnees,
    })
    fil.once('message', resolve)
    fil.once('error', reject)
    // Sans effet si le message est déjà arrivé.
    fil.once('exit', (code) => reject(new Error(`relecture interrompue (${code})`)))
  })
}
