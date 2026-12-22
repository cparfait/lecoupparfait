/**
 * Les traductions partielles, une par langue.
 *
 * Le français et l'anglais vivent un cran plus haut, dans `fr.ts` et `en.ts` :
 * ce sont les deux seules langues complètes, et le typage l'exige d'elles (voir
 * l'en-tête de `dictionary.ts`). Toutes les autres sont ici, et toutes sont
 * partielles par construction — ce qui manque remonte à l'anglais, puis au
 * français, clé par clé.
 *
 * **Un fichier par langue, et un seul endroit où les déclarer.** Le registre
 * `LANGUES` dit quelles langues existent ; cette table dit lesquelles ont
 * commencé à être traduites. Une langue du registre sans entrée ici s'affiche
 * intégralement en anglais, ce qui est le bon comportement : elle est proposée,
 * elle fonctionne, et `check:langues` la montre à zéro pour cent.
 *
 * Tout est importé d'un bloc, **pour le serveur et les scripts de contrôle
 * seulement**. Le navigateur passe par `chargeurs.ts`, qui fait de chaque
 * langue un morceau à part : il ne reçoit que celle qu'on lui demande — voir
 * `chargement.ts`.
 */

import type { Traduction } from '../dictionary.ts'

import { es } from './es.ts'
import { de } from './de.ts'
import { it } from './it.ts'
import { pt } from './pt.ts'
import { nl } from './nl.ts'
import { ru } from './ru.ts'
import { pl } from './pl.ts'
import { tr } from './tr.ts'
import { uk } from './uk.ts'
import { cs } from './cs.ts'
import { hu } from './hu.ts'
import { ro } from './ro.ts'
import { sv } from './sv.ts'
import { el } from './el.ts'
import { zh } from './zh.ts'
import { ja } from './ja.ts'
import { hi } from './hi.ts'
import { ar } from './ar.ts'
import { ca } from './ca.ts'
import { da } from './da.ts'
import { nb } from './nb.ts'
import { is } from './is.ts'
import { sk } from './sk.ts'
import { sr } from './sr.ts'
import { hr } from './hr.ts'
import { sl } from './sl.ts'
import { bg } from './bg.ts'
import { fi } from './fi.ts'
import { et } from './et.ts'
import { lv } from './lv.ts'
import { lt } from './lt.ts'
import { hy } from './hy.ts'
import { az } from './az.ts'
import { ka } from './ka.ts'
import { ko } from './ko.ts'
import { vi } from './vi.ts'
import { id } from './id.ts'
import { fa } from './fa.ts'
import { he } from './he.ts'

/**
 * Les langues traduites à ce jour.
 *
 * Choisies pour le nombre de joueurs qu'elles couvrent. Les autres langues du
 * registre sont proposées et fonctionnent : elles s'affichent en anglais, et
 * `check:langues` les compte à zéro pour cent — un état visible vaut mieux
 * qu'une langue absente de la liste.
 */
export const TRADUCTIONS: Record<string, Traduction> = {
  es,
  de,
  it,
  pt,
  nl,
  ru,
  pl,
  tr,
  uk,
  cs,
  hu,
  ro,
  sv,
  el,
  zh,
  ja,
  hi,
  ar,
  ca,
  da,
  nb,
  is,
  sk,
  sr,
  hr,
  sl,
  bg,
  fi,
  et,
  lv,
  lt,
  hy,
  az,
  ka,
  ko,
  vi,
  id,
  fa,
  he,
}
