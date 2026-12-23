/**
 * Récupération des parties publiques d'un compte Chess.com ou Lichess.
 *
 * Côté serveur, et pas côté navigateur, pour deux raisons distinctes :
 * aucune des deux API n'autorise l'appel depuis une page web, et Chess.com
 * répond 403 aux requêtes qui ne s'identifient pas par un `User-Agent`
 * descriptif — un refus silencieux, sans message, très déroutant à déboguer.
 *
 * L'appel lui-même est dans `@coupparfait/core/enligne` : le coach, qui suit un
 * compte en arrière-plan, passe par le même.
 *
 * On ne lit que ce qui est déjà public : aucune authentification, aucun jeton,
 * et rien n'est conservé. Les parties repartent au navigateur, qui les analyse
 * avec le même moteur que les nôtres, et elles disparaissent en fermant
 * l'onglet.
 */

import { NextResponse } from 'next/server'
import { chargerDepuis, ErreurImport, PSEUDO_VALIDE } from '@coupparfait/core/enligne'
import { tDeLaRequete } from '@/lib/i18n/serveur.ts'
import { ipClient } from '@/lib/server/ip.ts'
import { creerLimiteur } from '@/lib/server/limiteur.ts'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

/** Plafond dur : au-delà, on ferait travailler les serveurs des autres pour rien. */
const MAX_PARTIES = 50

/**
 * Dix imports par dix minutes et par adresse.
 *
 * La route est anonyme, et chaque appel en déclenche jusqu'à sept vers
 * Chess.com (la liste des archives, puis six mois). Sans limite, n'importe qui
 * pouvait s'en servir pour marteler leurs serveurs sous notre `User-Agent` —
 * celui-là même qui porte notre contact, et qu'ils bloqueraient pour tout le
 * monde. Dix, c'est dix comptes différents à explorer : bien plus qu'une
 * séance d'analyse.
 */
const imports = creerLimiteur(10 * 60 * 1000, 10)

export async function POST(request: Request) {
  const t = tDeLaRequete(request)
  const ip = ipClient(request)
  if (imports.depasse(ip)) {
    return NextResponse.json(
      { error: t('api.tooManyRequests') },
      { status: 429, headers: { 'Retry-After': String(imports.attente(ip)) } },
    )
  }

  let corps: { source?: unknown; pseudo?: unknown; max?: unknown }
  try {
    corps = (await request.json()) as typeof corps
  } catch {
    return NextResponse.json({ error: t('api.unreadable') }, { status: 400 })
  }

  const source = corps.source
  if (source !== 'chesscom' && source !== 'lichess') {
    return NextResponse.json({ error: t('api.unknownSource') }, { status: 400 })
  }

  const pseudo = String(corps.pseudo ?? '').trim()
  if (!PSEUDO_VALIDE.test(pseudo)) {
    return NextResponse.json({ error: t('api.invalidName') }, { status: 400 })
  }

  const max = Math.max(1, Math.min(MAX_PARTIES, Number(corps.max) || 30))

  try {
    const parties = await chargerDepuis(source, pseudo, { max })
    return NextResponse.json({ parties })
  } catch (erreur) {
    const message = erreur instanceof Error ? erreur.message : 'Récupération impossible.'
    // 404 est le seul cas où l'utilisateur peut agir : c'est presque toujours
    // une faute de frappe dans le pseudo.
    const introuvable = erreur instanceof ErreurImport && erreur.code === 'introuvable'
    return NextResponse.json({ error: message }, { status: introuvable ? 404 : 502 })
  }
}
