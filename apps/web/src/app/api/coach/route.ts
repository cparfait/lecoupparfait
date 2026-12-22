/**
 * Le coach qui suit les comptes Chess.com et Lichess.
 *
 *   GET    → les comptes suivis, le bilan des dernières parties, ce qu'il reste
 *            à revoir. Lire, c'est aussi réveiller le coach : il ira voir s'il
 *            y a du neuf.
 *   POST   → suit un compte `{ source, pseudo }`, ou en change le pseudo
 *   DELETE → cesse de le suivre `{ source }`
 *
 * Rien n'est analysé ici. Les parties sont lues et passées au moteur par
 * `apps/server/src/coach.ts`, que le site soit ouvert ou non ; cette route
 * n'écrit que la demande et lit le résultat.
 */

import { NextResponse } from 'next/server'
import { and, count, eq, getDb, lte, mistakeReviews } from '@coupparfait/db'
import {
  neplusSuivre,
  partiesDuCoach,
  reveillerLeCoach,
  suivisDe,
  suivreUnCompte,
} from '@coupparfait/db/coach'
import { jourDuServeur } from '@coupparfait/db/revision'
import { bilanDuCoach, estUnJour, issueDuJoueur } from '@coupparfait/core'
import {
  chargerDepuis,
  ErreurImport,
  PSEUDO_VALIDE,
  type SourceEnLigne,
} from '@coupparfait/core/enligne'
import { tDeLaRequete } from '@/lib/i18n/serveur.ts'
import { creerLimiteur } from '@/lib/server/limiteur.ts'
import { getCurrentUser } from '@/lib/server/session.ts'
import type { EtatDuCoach, EtatDuSuivi } from '@/lib/coach/coach.ts'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

/** Le bilan porte sur les trente dernières parties : la forme du moment, pas une carrière. */
const PARTIES_DU_BILAN = 30

/** Celles qu'on montre une par une. */
const PARTIES_AFFICHEES = 10

/** La page redemande toutes les dix secondes pendant une analyse. */
const lectures = creerLimiteur(60_000, 30)

/** Chaque demande vérifie le pseudo chez le service : dix par dix minutes, comme l'import. */
const demandes = creerLimiteur(10 * 60_000, 10)

function trop(t: ReturnType<typeof tDeLaRequete>, attente: number) {
  return NextResponse.json(
    { error: t('api.tooManyRequests') },
    { status: 429, headers: { 'Retry-After': String(attente) } },
  )
}

export async function GET(request: Request) {
  const t = tDeLaRequete(request)
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: t('api.signInRequired') }, { status: 401 })
  if (lectures.depasse(user.userId)) return trop(t, lectures.attente(user.userId))

  const demande = new URL(request.url).searchParams.get('jour')
  const jour = estUnJour(demande) ? demande : jourDuServeur()

  try {
    const [suivis, lignes, [dues]] = await Promise.all([
      suivisDe(user.userId),
      partiesDuCoach(user.userId, PARTIES_DU_BILAN),
      getDb()
        .select({ n: count() })
        .from(mistakeReviews)
        .where(and(eq(mistakeReviews.userId, user.userId), lte(mistakeReviews.dueOn, jour))),
    ])
    if (suivis.length > 0) await reveillerLeCoach(user.userId)

    const parties = lignes.map((ligne) => {
      const camp = ligne.lecteur === 'b' ? ('b' as const) : ('w' as const)
      return {
        ligne,
        camp,
        result: ligne.result,
        accuracy: camp === 'w' ? ligne.accuracyWhite : ligne.accuracyBlack,
        phases: ligne.phases ?? [],
      }
    })

    return NextResponse.json({
      suivis: suivis.map((suivi) => ({
        source: suivi.source as SourceEnLigne,
        pseudo: suivi.username,
        etat: etatDuSuivi(suivi),
        enAttente: suivi.pending,
      })),
      bilan: bilanDuCoach(parties),
      parties: parties.slice(0, PARTIES_AFFICHEES).map(({ ligne, ...partie }) => ({
        id: ligne.id,
        source: ligne.source as SourceEnLigne,
        adversaire: partie.camp === 'w' ? ligne.blackName : ligne.whiteName,
        issue: issueDuJoueur(partie.result, partie.camp),
        precision: partie.accuracy === null ? null : Math.round(partie.accuracy),
        fautes: partie.phases.reduce((somme, phase) => somme + phase.mistakes, 0),
      })),
      aRevoir: Number(dues?.n ?? 0),
    } satisfies EtatDuCoach)
  } catch (error) {
    console.error('[coach]', error)
    return NextResponse.json({ error: t('api.readFailed') }, { status: 500 })
  }
}

function etatDuSuivi(suivi: {
  problem: string | null
  pending: number
  lastCheckedAt: Date | null
}): EtatDuSuivi {
  if (suivi.problem === 'introuvable') return 'introuvable'
  if (suivi.problem) return 'panne'
  if (suivi.pending > 0) return 'analyse'
  return suivi.lastCheckedAt ? 'ajour' : 'attente'
}

function lireLaSource(valeur: unknown): SourceEnLigne | null {
  return valeur === 'chesscom' || valeur === 'lichess' ? valeur : null
}

export async function POST(request: Request) {
  const t = tDeLaRequete(request)
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: t('api.signInRequired') }, { status: 401 })
  if (demandes.depasse(user.userId)) return trop(t, demandes.attente(user.userId))

  const corps = (await request.json().catch(() => null)) as {
    source?: unknown
    pseudo?: unknown
  } | null
  const source = lireLaSource(corps?.source)
  if (!source) return NextResponse.json({ error: t('api.unknownSource') }, { status: 400 })
  const pseudo = String(corps?.pseudo ?? '').trim()
  if (!PSEUDO_VALIDE.test(pseudo)) {
    return NextResponse.json({ error: t('api.invalidName') }, { status: 400 })
  }

  // Une faute de frappe se dit tout de suite, pas dans vingt secondes. Le
  // service en panne, lui, n'empêche pas de noter la demande.
  try {
    await chargerDepuis(source, pseudo, { max: 1 })
  } catch (erreur) {
    if (erreur instanceof ErreurImport && erreur.code === 'introuvable') {
      return NextResponse.json({ error: t('coach.unknownPlayer') }, { status: 404 })
    }
  }

  try {
    await suivreUnCompte(user.userId, source, pseudo)
    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('[coach]', error)
    return NextResponse.json({ error: t('api.saveFailed') }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  const t = tDeLaRequete(request)
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: t('api.signInRequired') }, { status: 401 })

  const corps = (await request.json().catch(() => null)) as { source?: unknown } | null
  const source = lireLaSource(corps?.source)
  if (!source) return NextResponse.json({ error: t('api.unknownSource') }, { status: 400 })

  try {
    await neplusSuivre(user.userId, source)
    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('[coach]', error)
    return NextResponse.json({ error: t('api.saveFailed') }, { status: 500 })
  }
}
