/**
 * Fournisseur Ollama — un modèle qui tourne sur la machine de l'utilisateur.
 *
 * C'est l'option qui va le mieux à ce projet : aucune clé, aucun compte, aucun
 * octet qui sort de la machine, et donc aucun coût. Le navigateur appelle
 * `http://localhost:11434` **directement**, sans passer par le serveur (voir
 * `transport.ts`).
 *
 * La liste des modèles (`/api/tags`) est celle des modèles réellement
 * téléchargés par l'utilisateur : une liste de repli statique n'aurait aucun
 * sens ici, on renvoie donc un tableau vide.
 *
 * Ollama refuse par défaut les requêtes venant d'une page web. Il faut
 * l'autoriser une fois pour toutes en lançant le service avec la variable
 * d'environnement `OLLAMA_ORIGINS` — l'interface le rappelle quand l'appel
 * échoue.
 */

import type { AIProvider, ModelInfo } from '../types.ts'

const BASE = 'http://localhost:11434'

/** Voir `openai-compat.ts` : marge pour les tokens de raisonnement. */
const THINKING_HEADROOM = 1024

/**
 * Fenêtre de contexte demandée à Ollama, en tokens.
 *
 * Sans elle il garde la sienne, souvent 4 096. Une partie entière la dépasse,
 * et Ollama coupe alors le **début** — donc la consigne qui interdit d'inventer
 * des coups. La même valeur pour tous les appels : en changer l'obligerait à
 * recharger le modèle à chaque question.
 */
const FENETRE = 16384

interface OllamaChatResponse {
  message?: { content?: string }
  done_reason?: string
  error?: string
}
interface OllamaTag {
  name?: string
  model?: string
}
interface OllamaTagsResponse {
  models?: OllamaTag[]
}

export const ollamaProvider: AIProvider = {
  id: 'ollama',
  name: 'Ollama (sur ta machine)',
  needsKey: false,
  local: true,

  chatUrl: () => `${BASE}/api/chat`,
  streamChatUrl: () => `${BASE}/api/chat`,
  modelsUrl: () => `${BASE}/api/tags`,
  buildHeaders: () => [['Content-Type', 'application/json']],

  buildBody: (messages, model, maxTokens, stream = false) => ({
    model,
    messages, // Ollama accepte le rôle `system` tel quel.
    stream,
    // Un modèle local qui réfléchit épuise tout son plafond avant d'écrire un
    // mot, et rend une réponse vide (mesuré sur lmustatsviewer, gemma4:12b).
    think: false,
    options: { num_predict: maxTokens + THINKING_HEADROOM, num_ctx: FENETRE },
  }),

  // Certains modèles refusent qu'on leur coupe la réflexion : on n'insiste pas.
  fallbackBody: (body) => {
    const { think, ...reste } = body as Record<string, unknown>
    return think === false ? reste : null
  },

  parseResponse: (raw) => {
    const response = raw as OllamaChatResponse
    return (response.message?.content ?? '').trim()
  },

  parseStreamChunk: (line) => {
    // NDJSON : chaque ligne est un objet complet, sans préfixe `data:`.
    try {
      const chunk = JSON.parse(line) as OllamaChatResponse
      if (chunk.error) return { genre: 'erreur', message: chunk.error }
      const texte = chunk.message?.content
      if (texte) return { genre: 'texte', texte }
      return chunk.done_reason === 'length' ? { genre: 'coupure' } : null
    } catch {
      return null
    }
  },

  parseModels: (raw) => {
    const response = raw as OllamaTagsResponse
    return (response.models ?? [])
      .map<ModelInfo>((model) => ({
        id: model.name ?? model.model ?? '',
        label: model.name ?? model.model ?? '',
      }))
      .filter((model) => model.id.length > 0)
  },

  // Dépend de ce que l'utilisateur a installé : aucun repli possible.
  fallbackModels: [],
  docsUrl: 'https://ollama.com/library',
}
