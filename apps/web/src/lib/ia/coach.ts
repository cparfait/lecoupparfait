'use client'

/**
 * Service de conversation avec le fournisseur choisi.
 *
 * Trois entrées seulement : poser une question, poser une question en flux, et
 * vérifier que la configuration tient debout. Tout ce qui touche au format du
 * fournisseur est déjà réglé dans `providers/` ; ici on ne s'occupe que du
 * dialogue et de la traduction des échecs en messages lisibles.
 */

// La langue de l'interface, pas celle du contenu : le modèle parle les
// quarante et une, et c'est dans celle de son interlocuteur qu'il doit répondre.
import type { Locale } from '@/lib/i18n/dictionary.ts'
import type { useT } from '@/lib/i18n/index.tsx'
import type { AIMessage, AIProvider, Reponse } from './types.ts'
import { PANNES_IA, appelChat, appelChatFlux } from './transport.ts'
import type { Traducteur } from '@/lib/i18n/resoudre.ts'
import { systemPrompt } from './prompts.ts'

/**
 * Traduit une erreur d'appel en une phrase qui dit quoi faire.
 *
 * Sans cette couche, l'utilisateur voit le JSON brut du fournisseur et n'a
 * aucun moyen de savoir si le problème vient de sa clé, de son crédit, du
 * modèle qu'il a choisi ou de sa connexion — quatre causes, quatre gestes
 * différents.
 *
 * `t` est passé en argument : le module est une fonction pure appelée depuis
 * un `catch`, et `useT` est un crochet. Sans lui, les neuf phrases de ce
 * traducteur restaient en français dans les quarante autres langues.
 */
export function messageErreur(
  erreur: unknown,
  t: ReturnType<typeof useT>,
  provider?: AIProvider,
): string {
  const message = erreur instanceof Error ? erreur.message : String(erreur)

  // Modèle inconnu, retiré, ou hors du périmètre de la clé. Les fournisseurs
  // répondent 404, parfois 400 avec un libellé explicite. Sans ce cas, rien
  // n'indique qu'il faut simplement changer de modèle.
  if (
    /no longer available|not found for API version|model.*(not found|does not exist)/i.test(message)
  ) {
    return t('parts.iaModelUnavailable')
  }

  const code = /HTTP (\d{3})/.exec(message)?.[1]
  if (code === '401' || code === '403') {
    return t('parts.iaKeyRefused')
  }
  if (code === '402') {
    return t('parts.iaOutOfCredit')
  }
  if (code === '404') {
    return t('parts.iaNoSuchModel')
  }
  if (code === '429') {
    // Sans clé, le quota se compte par adresse, et tous les joueurs de
    // l'instance partagent celle du serveur : « réessaie dans une minute »
    // enverrait dans le mur, changer de service débloque tout de suite.
    if (provider?.gratuit && !provider.gratuit.partielle) return t('ia.freeLimit')
    return t('parts.iaTooMany')
  }
  if (code && code.startsWith('5')) {
    return t('parts.iaServerError', { code })
  }

  if (/failed to fetch|networkerror|load failed/i.test(message)) {
    return t('parts.iaUnreachable')
  }
  if (/abort/i.test(message)) {
    return t('parts.iaTimeout')
  }

  // Les pannes que `transport.ts` sait nommer. Elles passent par un code et
  // non par une phrase : le transport est un module pur, sans dictionnaire.
  if (message === PANNES_IA.illisible) return t('parts.iaUnreadable')
  if (message === PANNES_IA.sansFlux) return t('parts.iaNoStream')
  if (message === PANNES_IA.vide) return t('ia.emptyAnswer')

  return message
}

/** Une question, une réponse. Le tout d'un bloc. */
export async function demander(options: {
  provider: AIProvider
  model: string
  apiKey: string
  locale: Locale
  t: Traducteur
  messages: AIMessage[]
  maxTokens: number
}): Promise<string> {
  const { provider, model, apiKey, locale, t, messages, maxTokens } = options
  const complet: AIMessage[] = [{ role: 'system', content: systemPrompt(locale, t) }, ...messages]
  const brut = await appelChat(
    provider,
    provider.chatUrl(model, apiKey),
    provider.buildHeaders(apiKey),
    provider.buildBody(complet, model, maxTokens),
  )
  return provider.parseResponse(brut)
}

/** Un 400 : le fournisseur a compris l'appel et n'en veut pas sous cette forme. */
const refusDuCorps = (erreur: unknown) =>
  erreur instanceof Error && erreur.message.startsWith('HTTP 400')

/**
 * Même chose, mais la réponse s'écrit au fur et à mesure.
 *
 * On préfère le flux dès qu'il y a quelqu'un devant l'écran : trois secondes
 * de page figée se ressentent comme une panne, alors que les mêmes trois
 * secondes avec du texte qui arrive se ressentent comme une réflexion.
 */
export async function demanderEnFlux(options: {
  provider: AIProvider
  model: string
  apiKey: string
  locale: Locale
  t: Traducteur
  messages: AIMessage[]
  maxTokens: number
  onFragment: (texte: string) => void
}): Promise<Reponse> {
  const { provider, model, apiKey, locale, t, messages, maxTokens, onFragment } = options
  const complet: AIMessage[] = [{ role: 'system', content: systemPrompt(locale, t) }, ...messages]
  const envoyer = (corps: unknown) =>
    appelChatFlux(
      provider,
      provider.streamChatUrl(model, apiKey),
      provider.buildHeaders(apiKey),
      corps,
      onFragment,
    )
  const corps = provider.buildBody(complet, model, maxTokens, true)
  try {
    return await envoyer(corps)
  } catch (erreur) {
    const autre = refusDuCorps(erreur) ? provider.fallbackBody?.(corps) : null
    if (!autre) throw erreur
    return envoyer(autre)
  }
}

/**
 * Vérifie la configuration par un appel réel, très court.
 *
 * Un simple appel à la liste des modèles ne prouverait pas grand-chose : il
 * passe parfois alors que la conversation échoue, parce que le modèle choisi
 * n'est pas accessible à cette clé. On envoie donc une vraie question.
 */
export async function testerConnexion(
  options: {
    provider: AIProvider
    model: string
    apiKey: string
  },
  t: ReturnType<typeof useT>,
): Promise<{ ok: boolean; erreur?: string }> {
  const { provider, model, apiKey } = options
  if (!model) return { ok: false, erreur: t('parts.iaPickModel') }
  if (provider.needsKey && !apiKey) return { ok: false, erreur: t('parts.iaEnterKey') }

  try {
    // Un appel qui aboutit suffit à valider la clé, le modèle et le réseau —
    // même si la sortie est vide, ce qui arrive avec les modèles qui
    // réfléchissent sur un budget aussi court. On ne juge donc pas le contenu.
    const envoyer = (corps: unknown) =>
      appelChat(provider, provider.chatUrl(model, apiKey), provider.buildHeaders(apiKey), corps)
    const corps = provider.buildBody(
      [{ role: 'user', content: 'Réponds par le seul mot : OK' }],
      model,
      16,
    )
    try {
      await envoyer(corps)
    } catch (erreur) {
      // Le même second essai que pour une vraie question, sans quoi le test
      // déclarerait en panne un modèle qui répond très bien.
      const autre = refusDuCorps(erreur) ? provider.fallbackBody?.(corps) : null
      if (!autre) throw erreur
      await envoyer(autre)
    }
    return { ok: true }
  } catch (erreur) {
    return { ok: false, erreur: messageErreur(erreur, t, provider) }
  }
}
