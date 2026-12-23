/**
 * Les phrases du coach, chacune dans son propre morceau de JavaScript.
 *
 * Même principe que `langues/chargeurs.ts`, dont elles suivent le chargement :
 * une table n'arrive que chez qui lit sa langue, et avant le premier rendu,
 * pour que le coach ne commence pas sa phrase en anglais.
 */

import { enregistrerPhrases, type LangueATable } from '@coupparfait/core/phrases'
import type { TableDePhrases } from '@coupparfait/core/phrases'

const CHARGEURS_DU_COACH: Record<LangueATable, () => Promise<{ table: TableDePhrases }>> = {
  es: () => import('@coupparfait/core/phrases/es'),
  de: () => import('@coupparfait/core/phrases/de'),
  it: () => import('@coupparfait/core/phrases/it'),
  pt: () => import('@coupparfait/core/phrases/pt'),
  nl: () => import('@coupparfait/core/phrases/nl'),
  pl: () => import('@coupparfait/core/phrases/pl'),
  ru: () => import('@coupparfait/core/phrases/ru'),
  tr: () => import('@coupparfait/core/phrases/tr'),
  hi: () => import('@coupparfait/core/phrases/hi'),
  zh: () => import('@coupparfait/core/phrases/zh'),
  ja: () => import('@coupparfait/core/phrases/ja'),
  ar: () => import('@coupparfait/core/phrases/ar'),
  ko: () => import('@coupparfait/core/phrases/ko'),
  uk: () => import('@coupparfait/core/phrases/uk'),
  vi: () => import('@coupparfait/core/phrases/vi'),
  id: () => import('@coupparfait/core/phrases/id'),
  cs: () => import('@coupparfait/core/phrases/cs'),
  sv: () => import('@coupparfait/core/phrases/sv'),
}

function aUneTable(locale: string): locale is LangueATable {
  return locale in CHARGEURS_DU_COACH
}

/** Dépose dans le cœur la table de cette langue, s'il y en a une. */
export async function chargerLeCoach(locale: string): Promise<void> {
  if (!aUneTable(locale)) return
  const { table } = await CHARGEURS_DU_COACH[locale]()
  enregistrerPhrases(locale, table)
}
