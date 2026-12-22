/**
 * Fournisseurs à offre gratuite permanente, sans carte bancaire.
 *
 * Tous parlent le format d'OpenAI. La sélection vient de
 * `cparfait/lmustatsviewer`, qui la tient à jour d'après la liste publique
 * « awesome-free-llm-apis » (revue le 3 décembre 2026).
 *
 * Trois répondent **sans compte ni clé** : OVHcloud, Kilo et LLM7. C'est la
 * seule façon d'essayer l'analyse par IA en deux clics, d'où leur place en tête.
 * Leur quota se compte par adresse : celle du serveur, donc partagée entre tous
 * les joueurs de l'instance. Kilo passe devant, c'est le plus large des trois.
 *
 * Les modèles listés ici ne servent que de repli : la vraie liste vient du
 * fournisseur dès qu'il répond.
 */

import type { AIProvider } from '../types.ts'
import { makeOpenAICompatProvider } from './openai-compat.ts'

/** Hébergé en France. Deux requêtes par minute et par modèle sans clé. */
const ovhcloudProvider = makeOpenAICompatProvider({
  id: 'ovhcloud',
  name: 'OVHcloud',
  chatEndpoint: 'https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions',
  modelsEndpoint: 'https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/models',
  keyOptional: true,
  gratuit: { sansCle: true, cleFacturee: true },
  fallbackModels: [
    { id: 'Meta-Llama-3_3-70B-Instruct', label: 'Llama 3.3 70B' },
    { id: 'gpt-oss-120b', label: 'gpt-oss-120b' },
    { id: 'Qwen3.5-397B-A17B', label: 'Qwen 3.5 397B' },
  ],
  docsUrl: 'https://www.ovhcloud.com/en/public-cloud/ai-endpoints/catalog/',
})

/** Passerelle dont on ne montre que les modèles gratuits ; le reste se paie. */
const kiloProvider = makeOpenAICompatProvider({
  id: 'kilo',
  name: 'Kilo Gateway',
  chatEndpoint: 'https://api.kilo.ai/api/gateway/chat/completions',
  modelsEndpoint: 'https://api.kilo.ai/api/gateway/models',
  keyOptional: true,
  gratuit: { sansCle: true, journalise: true },
  keyUrl: 'https://app.kilo.ai/profile',
  modelFilter: (id) => id.endsWith(':free') || id.endsWith('/free'),
  fallbackModels: [
    // Le routeur choisit lui-même un modèle disponible.
    { id: 'kilo-auto/free', label: 'kilo-auto/free' },
    { id: 'nvidia/nemotron-3-ultra-550b-a55b:free', label: 'Nemotron 3 Ultra 550B' },
  ],
  docsUrl: 'https://kilo.ai/docs/gateway/models-and-providers',
})

/** Les modèles du palier `pro`, payants, sont masqués. */
const llm7Provider = makeOpenAICompatProvider({
  id: 'llm7',
  name: 'LLM7.io',
  chatEndpoint: 'https://api.llm7.io/v1/chat/completions',
  modelsEndpoint: 'https://api.llm7.io/v1/models',
  keyOptional: true,
  gratuit: { sansCle: true },
  keyUrl: 'https://token.llm7.io',
  modelFilter: (_id, model) =>
    (model.tier === undefined || model.tier === 'turbo') &&
    (model.model_type === undefined || model.model_type === 'chat'),
  fallbackModels: [
    { id: 'gpt-oss:20b', label: 'gpt-oss 20B' },
    { id: 'mistral-Nemo-Instruct-2407', label: 'Mistral Nemo' },
  ],
  docsUrl: 'https://docs.llm7.io/guides/models-api',
})

const groqProvider = makeOpenAICompatProvider({
  id: 'groq',
  name: 'Groq',
  chatEndpoint: 'https://api.groq.com/openai/v1/chat/completions',
  modelsEndpoint: 'https://api.groq.com/openai/v1/models',
  gratuit: {},
  keyUrl: 'https://console.groq.com/keys',
  fallbackModels: [
    { id: 'openai/gpt-oss-120b', label: 'gpt-oss-120b' },
    { id: 'openai/gpt-oss-20b', label: 'gpt-oss-20b' },
  ],
  docsUrl: 'https://console.groq.com/docs/models',
})

const nvidiaProvider = makeOpenAICompatProvider({
  id: 'nvidia',
  name: 'NVIDIA NIM',
  chatEndpoint: 'https://integrate.api.nvidia.com/v1/chat/completions',
  modelsEndpoint: 'https://integrate.api.nvidia.com/v1/models',
  gratuit: { journalise: true },
  keyUrl: 'https://build.nvidia.com/settings/api-keys',
  fallbackModels: [
    { id: 'nvidia/nemotron-3-ultra-550b-a55b', label: 'Nemotron 3 Ultra 550B' },
    { id: 'nvidia/nemotron-3.5-lightning-30b-a3b', label: 'Nemotron 3.5 Lightning 30B' },
  ],
  docsUrl: 'https://build.nvidia.com/models',
})

const cohereProvider = makeOpenAICompatProvider({
  id: 'cohere',
  name: 'Cohere',
  chatEndpoint: 'https://api.cohere.ai/compatibility/v1/chat/completions',
  modelsEndpoint: 'https://api.cohere.ai/compatibility/v1/models',
  gratuit: { nonCommerciale: true },
  keyUrl: 'https://dashboard.cohere.com/api-keys',
  fallbackModels: [
    { id: 'command-a-03-2025', label: 'Command A' },
    { id: 'command-r7b-12-2024', label: 'Command R7B' },
  ],
  docsUrl: 'https://docs.cohere.com/docs/models',
})

/** Seuls ses modèles « Flash » sont gratuits. */
export const zaiProvider = makeOpenAICompatProvider({
  id: 'zai',
  name: 'Z.ai (GLM)',
  chatEndpoint: 'https://api.z.ai/api/paas/v4/chat/completions',
  modelsEndpoint: 'https://api.z.ai/api/paas/v4/models',
  gratuit: { partielle: true },
  keyUrl: 'https://z.ai/manage-apikey/apikey-list',
  fallbackModels: [{ id: 'glm-4.7-flash', label: 'GLM-4.7-Flash' }],
  docsUrl: 'https://docs.z.ai/guides/overview/pricing',
})

/** Un petit crédit offert chaque mois, puis payant. */
export const huggingfaceProvider = makeOpenAICompatProvider({
  id: 'huggingface',
  name: 'Hugging Face',
  chatEndpoint: 'https://router.huggingface.co/v1/chat/completions',
  modelsEndpoint: 'https://router.huggingface.co/v1/models',
  gratuit: { partielle: true },
  keyUrl: 'https://huggingface.co/settings/tokens',
  fallbackModels: [
    { id: 'meta-llama/Llama-3.1-8B-Instruct', label: 'Llama 3.1 8B' },
    { id: 'Qwen/Qwen2.5-7B-Instruct', label: 'Qwen 2.5 7B' },
  ],
  docsUrl: 'https://huggingface.co/inference/models',
})

/** Entièrement gratuits, ceux qui se passent de clé d'abord. */
export const FOURNISSEURS_GRATUITS: AIProvider[] = [
  kiloProvider,
  ovhcloudProvider,
  llm7Provider,
  groqProvider,
  nvidiaProvider,
  cohereProvider,
]
