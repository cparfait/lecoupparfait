'use client'

/**
 * Le chargement des huit positions, et ce qu'on garde sur l'appareil.
 *
 * Une position à la fois, la suivante pendant qu'on joue celle-ci : les tirer
 * toutes d'un coup lançait huit tris aléatoires sur une table de six millions
 * de lignes, et faisait attendre avant même la première.
 *
 * Les positions déjà tirées sont retenues pour la journée : fermer la séance à
 * la troisième case et revenir rouvre la même, pas une autre.
 */

import {
  CASES,
  composer,
  depuisUneErreur,
  depuisUneLecon,
  depuisUnPuzzle,
  enReserve,
  type ErreurDue,
  type Exercice,
  type PuzzleRecu,
  type Recette,
} from './colonne.ts'

const CLE = 'coupparfait.colonne'

/** Au-delà, le serveur n'en lit pas davantage. */
const VUS_MAX = 40

/** Une base lente ne doit pas tenir la séance : passé ce délai, la réserve. */
const DELAI_MS = 5000

interface Garde {
  /** Le compte et le jour, ou le numéro de la colonne redemandée. */
  cle: string
  exercices: Array<Exercice | null>
  vus: string[]
}

function lire(): Garde | null {
  try {
    const garde = JSON.parse(window.localStorage.getItem(CLE) ?? 'null') as Garde | null
    return garde && Array.isArray(garde.exercices) && Array.isArray(garde.vus) ? garde : null
  } catch {
    return null
  }
}

function ecrire(garde: Garde): void {
  try {
    window.localStorage.setItem(CLE, JSON.stringify(garde))
  } catch {
    // Stockage refusé : la séance se joue, elle ne se reprend simplement pas.
  }
}

async function json<T>(adresse: string): Promise<T | null> {
  try {
    const reponse = await fetch(adresse, {
      cache: 'no-store',
      signal: AbortSignal.timeout(DELAI_MS),
    })
    return reponse.ok ? ((await reponse.json()) as T) : null
  } catch {
    return null
  }
}

export interface Seance {
  /** L'exercice de la case `rang`, à partir de 0. Ne rejette jamais. */
  charger: (rang: number) => Promise<Exercice>
}

export async function ouvrirSeance(options: {
  jour: string
  tour: number
  pseudo: string | null
  elo: number | null
}): Promise<Seance> {
  const { jour, tour, pseudo, elo } = options
  const cle = `${pseudo ?? ''}|${jour}|${tour}`
  const ancienne = lire()
  const garde: Garde =
    ancienne?.cle === cle
      ? ancienne
      : { cle, exercices: Array<Exercice | null>(CASES).fill(null), vus: ancienne?.vus ?? [] }

  // Les erreurs ne reviennent que dans la colonne du jour : la redemander ne
  // doit pas épuiser d'avance les révisions espacées.
  const erreurs =
    pseudo && tour === 0
      ? ((await json<{ dues: ErreurDue[] }>(`/api/revoir?jour=${jour}`))?.dues ?? [])
      : []
  const recettes = composer({ jour, elo, erreurs: erreurs.length, tour })
  const enCours = new Map<number, Promise<Exercice>>()

  async function tirer(recette: Recette): Promise<Exercice> {
    if (recette.genre === 'lecon') return depuisUneLecon(recette.reference) ?? enReserve(recette)
    if (recette.genre === 'erreur') {
      const erreur = erreurs[recette.rang]
      return erreur ? depuisUneErreur(erreur) : enReserve(recette)
    }
    const parametres = new URLSearchParams({
      theme: recette.theme,
      rating: String(recette.cote),
      exclure: garde.vus.join(','),
    })
    const recu = await json<{ puzzle?: PuzzleRecu }>(`/api/puzzles?${parametres}`)
    return (recu?.puzzle && depuisUnPuzzle(recu.puzzle, recette.theme)) || enReserve(recette)
  }

  return {
    charger(rang) {
      const connu = garde.exercices[rang]
      if (connu) return Promise.resolve(connu)
      const deja = enCours.get(rang)
      if (deja) return deja
      const promesse = tirer(recettes[rang]!).then((exercice) => {
        garde.exercices[rang] = exercice
        if (exercice.source === 'puzzle') {
          garde.vus = [...garde.vus, exercice.id].slice(-VUS_MAX)
        }
        ecrire(garde)
        return exercice
      })
      enCours.set(rang, promesse)
      return promesse
    },
  }
}

/**
 * Prévient le serveur du résultat, sans attendre et sans se plaindre.
 *
 * Un puzzle compte dans le classement comme sur sa page, une erreur dans sa
 * boîte de révision. Sans compte, les deux refusent, et c'est très bien.
 */
export function signaler(exercice: Exercice, reussi: boolean, jour: string, tempsMs: number): void {
  const envoi =
    exercice.source === 'puzzle'
      ? {
          adresse: '/api/puzzles',
          corps: {
            puzzleId: exercice.id,
            solved: reussi,
            correctMoves: reussi ? exercice.suite.length : 0,
            timeMs: tempsMs,
          },
        }
      : exercice.source === 'erreur'
        ? { adresse: '/api/revoir', corps: { id: exercice.id, reussie: reussi, jour } }
        : null
  if (!envoi) return
  void fetch(envoi.adresse, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(envoi.corps),
    keepalive: true,
  }).catch(() => undefined)
}
