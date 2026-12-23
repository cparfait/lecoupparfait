import { langue } from './langues.ts'

/**
 * Un titre repris au milieu d'une phrase : sans sa majuscule.
 *
 * L'allemand garde la sienne : ses noms communs en prennent une partout, et
 * « figuren nicht mehr verschenken » est une faute. Le turc a deux « i » :
 * `toLowerCase` seul y change « I » en la mauvaise des deux lettres.
 */
export function enIncise(titre: string, locale: string): string {
  return locale === 'de' ? titre : titre.toLocaleLowerCase(langue(locale).bcp47)
}
