/**
 * Duels de puzzles entre amis.
 *
 * Même vie qu'un défi — on propose, l'autre a cinq minutes pour répondre —,
 * mais la rencontre se joue ici, en base, et non sur le serveur temps réel :
 * chacun joue sur son propre échiquier, il n'y a que deux compteurs à partager.
 *
 * Les règles sont dans `packages/core/src/duel.ts` ; ce module ne fait que
 * lire et écrire.
 */

import { and, desc, eq, gt, isNotNull, isNull, lt, or, sql } from 'drizzle-orm'
import { alias } from 'drizzle-orm/pg-core'
import {
  COMPTE_A_REBOURS_MS,
  DUREE_DUEL_S,
  ERREURS_MAX_DUEL,
  MARGE_RESEAU_MS,
  PRESENCE_DUEL_MS,
  type PuzzleDeDuel,
} from '@coupparfait/core'
import { getDb } from './index.ts'
import { puzzleDuels, users, type PuzzleDuel } from './schema.ts'

/** Durée de vie d'une invitation, puis de la salle d'attente. */
const VALIDITE_MS = 5 * 60 * 1000

/** Un duel ne se relit pas : on ne garde pas les séries indéfiniment. */
const CONSERVATION_MS = 7 * 24 * 60 * 60 * 1000

export type Cote = 'hote' | 'invite'

export interface JoueurDeDuel {
  id: string
  username: string
  avatar: string | null
  resolus: number
  erreurs: number
  /** Nombre de puzzles déjà joués : le rang du prochain. */
  joues: number
  fini: boolean
}

export interface DuelLu {
  slug: string
  status: string
  startsAt: Date | null
  expiresAt: Date
  puzzles: PuzzleDeDuel[]
  hote: JoueurDeDuel
  invite: JoueurDeDuel
}

/** Les colonnes de chaque côté, pour n'écrire chaque requête qu'une fois. */
const COLONNES = {
  hote: {
    joues: puzzleDuels.hostAnswered,
    fini: puzzleDuels.hostFinishedAt,
  },
  invite: {
    joues: puzzleDuels.guestAnswered,
    fini: puzzleDuels.guestFinishedAt,
  },
} as const

export function coteDe(duel: DuelLu, userId: string): Cote {
  return duel.hote.id === userId ? 'hote' : 'invite'
}

export async function creerDuel(options: {
  hostId: string
  guestId: string
  slug: string
  puzzles: PuzzleDeDuel[]
}): Promise<void> {
  const db = getDb()
  // Une seule invitation à la fois vers la même personne, comme pour un défi.
  // La purge passe au même moment : pas d'ordonnanceur pour quelques lignes.
  await db
    .delete(puzzleDuels)
    .where(
      or(
        lt(puzzleDuels.createdAt, new Date(Date.now() - CONSERVATION_MS)),
        and(
          eq(puzzleDuels.hostId, options.hostId),
          eq(puzzleDuels.guestId, options.guestId),
          isNull(puzzleDuels.startsAt),
        ),
      ),
    )
  await db.insert(puzzleDuels).values({ ...options, expiresAt: new Date(Date.now() + VALIDITE_MS) })
}

/** Le duel, vu par l'un de ses deux joueurs ; `null` pour tout autre compte. */
export async function lireDuel(slug: string, userId: string): Promise<DuelLu | null> {
  const hote = alias(users, 'hote')
  const invite = alias(users, 'invite')
  const [ligne] = await getDb()
    .select({
      duel: puzzleDuels,
      hote: { username: hote.username, avatar: hote.avatar },
      invite: { username: invite.username, avatar: invite.avatar },
    })
    .from(puzzleDuels)
    .innerJoin(hote, eq(hote.id, puzzleDuels.hostId))
    .innerJoin(invite, eq(invite.id, puzzleDuels.guestId))
    .where(
      and(
        eq(puzzleDuels.slug, slug),
        or(eq(puzzleDuels.hostId, userId), eq(puzzleDuels.guestId, userId)),
      ),
    )
    .limit(1)
  if (!ligne) return null

  const { duel } = ligne
  return {
    slug: duel.slug,
    status: duel.status,
    startsAt: duel.startsAt,
    expiresAt: duel.expiresAt,
    puzzles: duel.puzzles as PuzzleDeDuel[],
    hote: {
      id: duel.hostId,
      ...ligne.hote,
      resolus: duel.hostSolved,
      erreurs: duel.hostErrors,
      joues: duel.hostAnswered,
      fini: duel.hostFinishedAt !== null,
    },
    invite: {
      id: duel.guestId,
      ...ligne.invite,
      resolus: duel.guestSolved,
      erreurs: duel.guestErrors,
      joues: duel.guestAnswered,
      fini: duel.guestFinishedAt !== null,
    },
  }
}

/**
 * Note qu'un joueur est devant l'écran, et lance le départ si l'autre y est.
 *
 * Partir à l'acceptation aurait mangé les premières secondes de celui qui a
 * proposé : il l'apprend jusqu'à quatre secondes plus tard, le temps que le
 * guetteur interroge le serveur, et parfois depuis une autre page.
 */
export async function signalerPresence(slug: string, cote: Cote): Promise<void> {
  const db = getDb()
  const maintenant = Date.now()
  await db
    .update(puzzleDuels)
    .set(
      cote === 'hote'
        ? { hostSeenAt: new Date(maintenant) }
        : { guestSeenAt: new Date(maintenant) },
    )
    .where(eq(puzzleDuels.slug, slug))

  // Une seule requête conditionnelle : si les deux joueurs arrivent ensemble,
  // `starts_at is null` garantit que le second ne repousse pas le départ.
  const limite = new Date(maintenant - PRESENCE_DUEL_MS)
  await db
    .update(puzzleDuels)
    .set({ startsAt: new Date(maintenant + COMPTE_A_REBOURS_MS) })
    .where(
      and(
        eq(puzzleDuels.slug, slug),
        eq(puzzleDuels.status, 'accepted'),
        isNull(puzzleDuels.startsAt),
        gt(puzzleDuels.expiresAt, new Date(maintenant)),
        gt(puzzleDuels.hostSeenAt, limite),
        gt(puzzleDuels.guestSeenAt, limite),
      ),
    )
}

/** Accepter ou refuser. Faux si l'invitation n'existe plus. */
export async function repondreAuDuel(
  slug: string,
  userId: string,
  accepte: boolean,
): Promise<boolean> {
  const lignes = await getDb()
    .update(puzzleDuels)
    .set({
      status: accepte ? 'accepted' : 'declined',
      expiresAt: new Date(Date.now() + VALIDITE_MS),
    })
    .where(
      and(
        eq(puzzleDuels.slug, slug),
        eq(puzzleDuels.guestId, userId),
        eq(puzzleDuels.status, 'pending'),
        gt(puzzleDuels.expiresAt, new Date()),
      ),
    )
    .returning({ slug: puzzleDuels.slug })
  return lignes.length > 0
}

/** Retirer un duel qui n'a pas commencé. L'un ou l'autre peut le faire. */
export async function annulerDuel(slug: string, userId: string): Promise<void> {
  await getDb()
    .delete(puzzleDuels)
    .where(
      and(
        eq(puzzleDuels.slug, slug),
        or(eq(puzzleDuels.hostId, userId), eq(puzzleDuels.guestId, userId)),
        isNull(puzzleDuels.startsAt),
      ),
    )
}

/**
 * Compte une réponse.
 *
 * `rang` doit être exactement le prochain puzzle du joueur : une réponse
 * renvoyée parce que l'accusé de réception s'est perdu ne compte donc pas deux
 * fois. Le temps est vérifié dans la même requête.
 */
export async function noterReponse(options: {
  slug: string
  cote: Cote
  rang: number
  resolu: boolean
  /** Nombre de puzzles de la série : la finir arrête le joueur. */
  total: number
}): Promise<void> {
  const { slug, cote, rang, resolu, total } = options
  const maintenant = Date.now()
  const point = resolu ? 1 : 0
  const faute = resolu ? 0 : 1
  const erreurs = cote === 'hote' ? puzzleDuels.hostErrors : puzzleDuels.guestErrors
  const fini =
    rang + 1 >= total
      ? sql`now()`
      : sql`case when ${erreurs} + ${faute} >= ${ERREURS_MAX_DUEL} then now() else null end`

  await getDb()
    .update(puzzleDuels)
    .set(
      cote === 'hote'
        ? {
            hostAnswered: rang + 1,
            hostSolved: sql`${puzzleDuels.hostSolved} + ${point}`,
            hostErrors: sql`${puzzleDuels.hostErrors} + ${faute}`,
            hostFinishedAt: fini,
          }
        : {
            guestAnswered: rang + 1,
            guestSolved: sql`${puzzleDuels.guestSolved} + ${point}`,
            guestErrors: sql`${puzzleDuels.guestErrors} + ${faute}`,
            guestFinishedAt: fini,
          },
    )
    .where(
      and(
        eq(puzzleDuels.slug, slug),
        eq(COLONNES[cote].joues, rang),
        isNull(COLONNES[cote].fini),
        lt(puzzleDuels.startsAt, new Date(maintenant)),
        gt(puzzleDuels.startsAt, new Date(maintenant - DUREE_DUEL_S * 1000 - MARGE_RESEAU_MS)),
      ),
    )
}

/** Le joueur s'arrête avant la fin ; son score reste. */
export async function arreterDuel(slug: string, cote: Cote): Promise<void> {
  await getDb()
    .update(puzzleDuels)
    .set(cote === 'hote' ? { hostFinishedAt: new Date() } : { guestFinishedAt: new Date() })
    .where(
      and(eq(puzzleDuels.slug, slug), isNotNull(puzzleDuels.startsAt), isNull(COLONNES[cote].fini)),
    )
}

/** L'invitation que `de` a déjà envoyée à `vers`, si elle attend encore. */
export async function duelEnAttente(de: string, vers: string): Promise<string | null> {
  const [ligne] = await getDb()
    .select({ slug: puzzleDuels.slug })
    .from(puzzleDuels)
    .where(
      and(
        eq(puzzleDuels.hostId, de),
        eq(puzzleDuels.guestId, vers),
        eq(puzzleDuels.status, 'pending'),
        gt(puzzleDuels.expiresAt, new Date()),
      ),
    )
    .limit(1)
  return ligne?.slug ?? null
}

export interface DuelsAGuetter {
  /** Une invitation reçue, à laquelle répondre. */
  recu: { slug: string; auteur: string } | null
  /** Un duel qu'on a proposé et que l'autre vient d'accepter. */
  pret: string | null
}

/** Ce que le guetteur de la coque doit savoir, en une requête. */
export async function duelsAGuetter(userId: string): Promise<DuelsAGuetter> {
  const lignes: Array<{ duel: Pick<PuzzleDuel, 'slug' | 'hostId' | 'status'>; auteur: string }> =
    await getDb()
      .select({
        duel: {
          slug: puzzleDuels.slug,
          hostId: puzzleDuels.hostId,
          status: puzzleDuels.status,
        },
        auteur: users.username,
      })
      .from(puzzleDuels)
      .innerJoin(users, eq(users.id, puzzleDuels.hostId))
      .where(
        and(
          or(
            and(
              eq(puzzleDuels.guestId, userId),
              eq(puzzleDuels.status, 'pending'),
              gt(puzzleDuels.expiresAt, new Date()),
            ),
            and(
              eq(puzzleDuels.hostId, userId),
              eq(puzzleDuels.status, 'accepted'),
              isNull(puzzleDuels.hostFinishedAt),
              // Déjà parti compte aussi : qui a quitté la salle à l'instant où
              // l'autre acceptait était encore tenu pour présent, et le duel se
              // jouait sans lui.
              or(
                and(isNull(puzzleDuels.startsAt), gt(puzzleDuels.expiresAt, new Date())),
                gt(puzzleDuels.startsAt, new Date(Date.now() - DUREE_DUEL_S * 1000)),
              ),
            ),
          ),
        ),
      )
      .orderBy(desc(puzzleDuels.createdAt))

  const recu = lignes.find((ligne) => ligne.duel.hostId !== userId)
  const pret = lignes.find((ligne) => ligne.duel.hostId === userId)
  return {
    recu: recu ? { slug: recu.duel.slug, auteur: recu.auteur } : null,
    pret: pret?.duel.slug ?? null,
  }
}
