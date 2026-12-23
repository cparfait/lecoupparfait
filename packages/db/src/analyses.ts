/**
 * Ranger une analyse dans un compte.
 *
 * L'écriture de `saved_analyses`, à un seul endroit : la page d'analyse y
 * range celles qu'on lance soi-même (`POST /api/analyses`), le coach celles
 * qu'il fait seul. Deux insertions séparées auraient fini par ne plus calculer
 * la même empreinte, et la même partie serait apparue deux fois dans la liste.
 */

import { createHash } from 'node:crypto'
import { sql } from 'drizzle-orm'
import type { Database } from './index.ts'
import { savedAnalyses, type PhaseDuCoach } from './schema.ts'

/**
 * Identifie la partie, pas l'analyse.
 *
 * La profondeur n'entre volontairement pas dans l'empreinte : réanalyser la
 * même partie plus profond doit **remplacer** l'entrée, pas en créer une
 * seconde qui ne serait qu'une version périmée de la première.
 */
export function empreinte(startFen: string | null, moves: string): string {
  return createHash('sha256')
    .update(`${startFen ?? ''}|${moves}`)
    .digest('hex')
    .slice(0, 64)
}

export interface AnalyseARanger {
  gameId?: string | null
  source: string
  /** En-têtes du PGN : noms, résultat, date, ouverture. */
  headers: Record<string, string | undefined>
  eco?: string | null
  opening?: string | null
  lecteur: 'w' | 'b' | null
  depth: number
  startFen: string | null
  /** Coups en SAN, séparés par des espaces. */
  moves: string
  positions: unknown[]
  accuracyWhite: number | null
  accuracyBlack: number | null
  /** Le détail par phase, que seul le coach calcule. */
  phases?: PhaseDuCoach[]
}

function tronque(valeur: unknown, taille: number): string | null {
  const texte = typeof valeur === 'string' ? valeur.trim() : ''
  return texte ? texte.slice(0, taille) : null
}

/**
 * Range l'analyse. Rend son identifiant, ou `null` si celle déjà en réserve
 * était plus profonde et n'a pas été remplacée.
 */
export async function rangerAnalyse(
  database: Database,
  userId: string,
  analyse: AnalyseARanger,
): Promise<string | null> {
  const { headers: entetes, depth, lecteur, positions, source, startFen, moves } = analyse
  const maintenant = new Date()
  const commun = {
    depth,
    lecteur,
    positions,
    source,
    accuracyWhite: analyse.accuracyWhite,
    accuracyBlack: analyse.accuracyBlack,
    eco: tronque(analyse.eco ?? entetes.ECO, 3),
    opening: tronque(analyse.opening ?? entetes.Opening, 120),
    updatedAt: maintenant,
    // Absent plutôt que `null` : relancer l'analyse à la main ne doit pas
    // effacer ce que le coach avait mesuré.
    ...(analyse.phases ? { phases: analyse.phases } : {}),
  }

  const [ligne] = await database
    .insert(savedAnalyses)
    .values({
      ...commun,
      userId,
      fingerprint: empreinte(startFen, moves),
      gameId: analyse.gameId ?? null,
      whiteName: tronque(entetes.White, 60),
      blackName: tronque(entetes.Black, 60),
      result: tronque(entetes.Result, 8) ?? '*',
      playedAt: tronque(entetes.Date ?? entetes.UTCDate, 24),
      startFen,
      moves,
    })
    .onConflictDoUpdate({
      target: [savedAnalyses.userId, savedAnalyses.fingerprint],
      // Une analyse moins profonde que celle déjà en réserve n'apporte rien :
      // on garde la meilleure. Sans cette condition, rouvrir une vieille
      // partie et la relancer à 14 écraserait une analyse à 24.
      setWhere: sql`${savedAnalyses.depth} <= ${depth}`,
      set: commun,
    })
    .returning({ id: savedAnalyses.id })

  return ligne?.id ?? null
}
