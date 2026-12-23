/**
 * L'entraînement aux ouvertures, pour le retrouver d'un appareil à l'autre.
 *
 *   POST { entrees } → range celles qui sont plus récentes que ce qu'on a, et
 *                      rend toutes celles du compte
 *
 * Un seul verbe : lire, c'est envoyer une liste vide.
 *
 * Les entrées vont dans `lesson_progress`, qui attendait exactement cela — un
 * identifiant de contenu écrit dans le code, un avancement, un nombre
 * d'essais — et que rien n'utilisait encore. Le préfixe `ouverture:` les y
 * sépare d'éventuelles leçons. La suppression d'un compte vide déjà la table.
 */

import { NextResponse } from 'next/server'
import { and, eq, getDb, lessonProgress, sql } from '@coupparfait/db'
import { BOITE_MAX } from '@coupparfait/core'
import { tDeLaRequete } from '@/lib/i18n/serveur.ts'
import { lireEntrees } from '@/lib/ouvertures/entrainement.ts'
import { creerLimiteur } from '@/lib/server/limiteur.ts'
import { getCurrentUser } from '@/lib/server/session.ts'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const PREFIXE = 'ouverture:'

/** Une séance envoie une entrée par variante : soixante par minute suffisent. */
const envois = creerLimiteur(60_000, 60)

export async function POST(request: Request) {
  const t = tDeLaRequete(request)
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: t('api.signInRequired') }, { status: 401 })
  if (envois.depasse(user.userId)) {
    return NextResponse.json(
      { error: t('api.tooManyRequests') },
      { status: 429, headers: { 'Retry-After': String(envois.attente(user.userId)) } },
    )
  }

  let corps: { entrees?: unknown }
  try {
    corps = await request.json()
  } catch {
    return NextResponse.json({ error: t('api.unreadable') }, { status: 400 })
  }
  const entrees = lireEntrees(corps?.entrees)

  try {
    const database = getDb()
    if (entrees.length > 0) {
      const maintenant = Date.now()
      await database
        .insert(lessonProgress)
        .values(
          entrees.map((entree) => ({
            userId: user.userId,
            lessonId: `${PREFIXE}${entree.id}`,
            stepsCompleted: entree.boite,
            completed: entree.id.includes(':') && entree.boite >= BOITE_MAX,
            attempts: entree.essais,
            // Une horloge en avance figerait l'entrée jusqu'à cette date : plus
            // aucun appareil à l'heure ne pourrait la mettre à jour.
            updatedAt: new Date(Math.min(Date.parse(entree.maj), maintenant)),
          })),
        )
        .onConflictDoUpdate({
          target: [lessonProgress.userId, lessonProgress.lessonId],
          set: {
            stepsCompleted: sql`excluded.steps_completed`,
            completed: sql`excluded.completed`,
            attempts: sql`excluded.attempts`,
            updatedAt: sql`excluded.updated_at`,
          },
          setWhere: sql`excluded.updated_at > ${lessonProgress.updatedAt}`,
        })
    }

    const lignes = await database
      .select()
      .from(lessonProgress)
      .where(
        and(
          eq(lessonProgress.userId, user.userId),
          sql`starts_with(${lessonProgress.lessonId}, ${PREFIXE})`,
        ),
      )

    return NextResponse.json({
      entrees: lignes.map((ligne) => ({
        id: ligne.lessonId.slice(PREFIXE.length),
        boite: ligne.stepsCompleted,
        essais: ligne.attempts,
        maj: ligne.updatedAt.toISOString(),
      })),
    })
  } catch (error) {
    console.error('[ouvertures]', error)
    return NextResponse.json({ error: t('api.saveFailed') }, { status: 500 })
  }
}
