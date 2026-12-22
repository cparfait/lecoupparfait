/**
 * Garder un coup ou une cadence dans son sens, quelle que soit la page.
 *
 * L'arabe, le persan et l'hébreu se lisent de droite à gauche. Une suite de
 * chiffres et de signes n'a pas de sens propre : le navigateur la range donc
 * dans celui de la page, et « 10 | 5 » s'y lit « 5 | 10 » — une autre cadence.
 * De même, « Nxf7+ » y devient « +Nxf7 ».
 *
 * Deux caractères invisibles l'isolent. Des caractères plutôt qu'un
 * `<bdi>`, parce que ces textes finissent aussi au milieu d'une phrase
 * traduite ou dans un `title`, où une balise ne passe pas.
 */
export function deGaucheADroite(texte: string): string {
  return `\u2066${texte}\u2069`
}
