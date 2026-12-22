import 'server-only'

import { and, getDb, gte, lte, puzzles, sql, type Puzzle } from '@coupparfait/db'

/** De la première à la dernière position d'une série. */
const DEPART = 600
const ARRIVEE = 2200
const FENETRE = 120

/**
 * Une série pour une manche chronométrée, ou pour un duel.
 *
 * Deux choix qui font la différence entre un exercice et un jeu :
 *
 *  - **La difficulté monte.** Commencer facile met en confiance et laisse
 *    prendre le rythme ; finir difficile fait que la manche s'arrête d'elle-
 *    même, sans qu'on ait à décider quand.
 *  - **Rien n'est exclu.** Le mode normal évite les puzzles déjà tentés, ce
 *    qui a du sens pour progresser ; ici on cherche la vitesse de
 *    reconnaissance, et revoir un motif connu est précisément l'intérêt.
 *
 * Une requête par palier plutôt qu'un grand tri aléatoire : chaque fenêtre de
 * difficulté ne compte que quelques milliers de lignes, là où un `random()`
 * sur cinq millions serait catastrophique.
 *
 * Les fenêtres se chevauchent : la même position peut sortir deux fois, on ne
 * garde que la première. Vide si la base de puzzles n'est pas importée.
 */
export async function tirerSerie(nombre: number): Promise<Puzzle[]> {
  const database = getDb()
  const pas = (ARRIVEE - DEPART) / nombre

  const tirage = await Promise.all(
    Array.from({ length: nombre }, async (_, rang) => {
      const cible = Math.round(DEPART + pas * rang)
      const lignes = await database
        .select()
        .from(puzzles)
        .where(and(gte(puzzles.rating, cible - FENETRE), lte(puzzles.rating, cible + FENETRE)))
        .orderBy(sql`random()`)
        .limit(1)
      return lignes[0] ?? null
    }),
  )

  const uniques = new Map<string, Puzzle>()
  for (const puzzle of tirage) {
    if (puzzle && !uniques.has(puzzle.id)) uniques.set(puzzle.id, puzzle)
  }
  return [...uniques.values()]
}
