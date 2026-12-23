/**
 * Registre des fournisseurs d'IA.
 *
 * L'ordre de cette liste est celui des préférences. On ouvre sur ce qui ne
 * coûte rien : Ollama, sur sa machine, puis les offres gratuites (`gratuits.ts`),
 * celles qui ne demandent pas de clé en tête. Les comptes payants suivent.
 */

import type { AIProvider } from '../types.ts'
import { anthropicProvider } from './anthropic.ts'
import { googleProvider } from './google.ts'
import { ollamaProvider } from './ollama.ts'
import { getCustomProviders } from './custom.ts'
import { FOURNISSEURS_GRATUITS, huggingfaceProvider, zaiProvider } from './gratuits.ts'
import {
  deepseekProvider,
  mistralProvider,
  openaiProvider,
  openrouterProvider,
} from './openai-compat.ts'

/** Fournisseurs intégrés. Les personnalisés viennent s'y ajouter. */
export const PROVIDERS: AIProvider[] = [
  ollamaProvider,
  ...FOURNISSEURS_GRATUITS,
  openrouterProvider,
  anthropicProvider,
  openaiProvider,
  googleProvider,
  mistralProvider,
  deepseekProvider,
  zaiProvider,
  huggingfaceProvider,
]

/**
 * Vrai si l'on peut s'en servir sans rien payer, quel que soit le modèle.
 * Une offre partielle n'en est pas : on y choisit vite un modèle facturé.
 */
export function estGratuit(provider: AIProvider): boolean {
  return (
    provider.id === ollamaProvider.id || (provider.gratuit != null && !provider.gratuit.partielle)
  )
}

/** Intégrés et personnalisés réunis, pour les menus de sélection. */
export function allProviders(): AIProvider[] {
  return [...PROVIDERS, ...getCustomProviders()]
}

export function getProvider(id: string): AIProvider | undefined {
  return allProviders().find((provider) => provider.id === id)
}
