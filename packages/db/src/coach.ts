/**
 * Les comptes suivis par le coach, côté base.
 *
 * L'application web écrit qui suivre et lit où l'on en est ; le serveur, seul
 * processus toujours vivant, va chercher les parties et les analyse. Ils ne se
 * parlent pas directement : `next_check_at` suffit. Ouvrir la page du coach
 * l'avance à maintenant, et la boucle du serveur le voit à son tour suivant.
 */

import { and, asc, desc, eq, gte, isNotNull, isNull, lt, lte, or } from 'drizzle-orm'
import type { SourceEnLigne } from '@coupparfait/core/enligne'
import { empreinte } from './analyses.ts'
import { getDb } from './index.ts'
import { coachFollows, savedAnalyses, users, type CoachFollowRow } from './schema.ts'

/**
 * Au-delà, on ne suit plus quelqu'un qui n'est pas revenu.
 *
 * Analyser une partie occupe le moteur une demi-minute, et ce moteur est
 * partagé : on ne le dépense pas pour un compte oublié. Rien n'est perdu — à
 * la visite suivante, le suivi reprend.
 */
const JOURS_D_ABSENCE = 30

/** Une visite ne redemande pas aux services ce qu'on leur a demandé il y a peu. */
const REPOS_ENTRE_VISITES_MS = 10 * 60_000

export type Probleme = 'introuvable' | 'panne'

function lui(userId: string, source: string) {
  return and(eq(coachFollows.userId, userId), eq(coachFollows.source, source))
}

/** Les comptes suivis d'un joueur. */
export function suivisDe(userId: string): Promise<CoachFollowRow[]> {
  return getDb()
    .select()
    .from(coachFollows)
    .where(eq(coachFollows.userId, userId))
    .orderBy(asc(coachFollows.source))
}

/** Commence à suivre un compte, ou remplace le pseudo suivi. Tout repart alors du début. */
export async function suivreUnCompte(
  userId: string,
  source: SourceEnLigne,
  username: string,
): Promise<void> {
  const neuf = {
    username,
    lastGameAt: null,
    lastCheckedAt: null,
    nextCheckAt: new Date(),
    pending: 0,
    problem: null,
  }
  await getDb()
    .insert(coachFollows)
    .values({ userId, source, ...neuf })
    .onConflictDoUpdate({ target: [coachFollows.userId, coachFollows.source], set: neuf })
}

/** Cesse de suivre un compte. Les analyses déjà faites restent au joueur. */
export async function neplusSuivre(userId: string, source: SourceEnLigne): Promise<void> {
  await getDb().delete(coachFollows).where(lui(userId, source))
}

/**
 * Le joueur est là : qu'on aille voir ses comptes au prochain tour.
 *
 * Un pseudo introuvable n'est pas redemandé : il le restera jusqu'à ce que le
 * joueur le corrige.
 */
export async function reveillerLeCoach(userId: string): Promise<void> {
  const maintenant = new Date()
  await getDb()
    .update(coachFollows)
    .set({ nextCheckAt: maintenant })
    .where(
      and(
        eq(coachFollows.userId, userId),
        isNull(coachFollows.problem),
        gte(coachFollows.nextCheckAt, maintenant),
        lt(coachFollows.lastCheckedAt, new Date(maintenant.getTime() - REPOS_ENTRE_VISITES_MS)),
      ),
    )
}

/** Le compte qui attend depuis le plus longtemps, ou `null` si aucun n'est dû. */
export async function prochainSuivi(maintenant = new Date()): Promise<CoachFollowRow | null> {
  const absence = new Date(maintenant.getTime() - JOURS_D_ABSENCE * 24 * 3600_000)
  const [ligne] = await getDb()
    .select({ suivi: coachFollows })
    .from(coachFollows)
    .innerJoin(users, eq(users.id, coachFollows.userId))
    .where(
      and(
        lte(coachFollows.nextCheckAt, maintenant),
        eq(users.disabled, false),
        gte(users.lastSeenAt, absence),
      ),
    )
    .orderBy(asc(coachFollows.nextCheckAt))
    .limit(1)
  return ligne?.suivi ?? null
}

/**
 * Note où en est un suivi. Rend `false` s'il n'existe plus sous ce pseudo : le
 * joueur l'a arrêté ou corrigé pendant qu'on analysait, et il faut s'arrêter là.
 */
export async function noterLeSuivi(
  suivi: Pick<CoachFollowRow, 'userId' | 'source' | 'username'>,
  etat: Partial<
    Pick<CoachFollowRow, 'lastGameAt' | 'lastCheckedAt' | 'nextCheckAt' | 'pending' | 'problem'>
  >,
): Promise<boolean> {
  const lignes = await getDb()
    .update(coachFollows)
    .set(etat)
    .where(and(lui(suivi.userId, suivi.source), eq(coachFollows.username, suivi.username)))
    .returning({ source: coachFollows.source })
  return lignes.length > 0
}

/** L'analyse que le joueur a peut-être déjà de cette partie. */
export async function analyseExistante(userId: string, startFen: string | null, moves: string) {
  const [ligne] = await getDb()
    .select({
      depth: savedAnalyses.depth,
      positions: savedAnalyses.positions,
      phases: savedAnalyses.phases,
    })
    .from(savedAnalyses)
    .where(
      and(
        eq(savedAnalyses.userId, userId),
        eq(savedAnalyses.fingerprint, empreinte(startFen, moves)),
      ),
    )
    .limit(1)
  return ligne ?? null
}

/** Les dernières parties que le coach a analysées, la plus récente d'abord. */
export function partiesDuCoach(userId: string, limite: number) {
  return (
    getDb()
      .select({
        id: savedAnalyses.id,
        source: savedAnalyses.source,
        whiteName: savedAnalyses.whiteName,
        blackName: savedAnalyses.blackName,
        result: savedAnalyses.result,
        playedAt: savedAnalyses.playedAt,
        lecteur: savedAnalyses.lecteur,
        accuracyWhite: savedAnalyses.accuracyWhite,
        accuracyBlack: savedAnalyses.accuracyBlack,
        phases: savedAnalyses.phases,
      })
      .from(savedAnalyses)
      .where(
        and(
          eq(savedAnalyses.userId, userId),
          isNotNull(savedAnalyses.phases),
          or(eq(savedAnalyses.source, 'chesscom'), eq(savedAnalyses.source, 'lichess')),
        ),
      )
      // `playedAt` est au jour près ; dans la journée, l'ordre d'analyse est
      // celui des parties.
      .orderBy(desc(savedAnalyses.playedAt), desc(savedAnalyses.createdAt))
      .limit(limite)
  )
}
