/**
 * Retrait du brouillon que certains modèles écrivent dans leur réponse.
 *
 * DeepSeek R1, Qwen et bien des services locaux réfléchissent à voix haute,
 * entre `<think>` et `</think>`, dans le texte même de la réponse. Sans ce
 * filtre, le joueur lit deux pages d'hésitations en anglais avant la première
 * phrase utile. Repris de `cparfait/lmustatsviewer`.
 *
 * Les fournisseurs qui rangent la réflexion dans un champ à part n'ont pas
 * besoin d'être filtrés : leur parseur ne lit que le texte.
 */

const OUVRANTE = /<(think|thinking|reasoning)>/i
const FERMANTE = /<\/(think|thinking|reasoning)>/i
/** `</reasoning>`, la plus longue balise qu'un fragment peut couper en deux. */
const BALISE_MAX = 12

/**
 * Le texte sans ses blocs de réflexion.
 *
 * Un bloc jamais fermé cache tout ce qui suit : la réponse s'est arrêtée en
 * pleine réflexion. Une balise fermante seule cache tout ce qui précède :
 * certains services n'émettent pas l'ouvrante.
 */
export function sansReflexion(texte: string): string {
  let reste = texte
  const ferme = FERMANTE.exec(reste)
  const ouvre = OUVRANTE.exec(reste)
  if (ferme && (!ouvre || ferme.index < ouvre.index)) {
    reste = reste.slice(ferme.index + ferme[0].length)
  }
  for (;;) {
    const debut = OUVRANTE.exec(reste)
    if (!debut) break
    const suite = reste.slice(debut.index + debut[0].length)
    const fin = FERMANTE.exec(suite)
    reste = reste.slice(0, debut.index) + (fin ? suite.slice(fin.index + fin[0].length) : '')
    if (!fin) break
  }
  return reste.trimStart()
}

/** Le même filtre, fragment par fragment : rend ce qui devient visible. */
export class FiltreDeReflexion {
  private brut = ''
  private montre = ''

  ajouter(fragment: string): string {
    this.brut += fragment
    // `<thi` peut être le début d'une balise : on le retient jusqu'à la suite.
    const chevron = this.brut.lastIndexOf('<')
    const retenu =
      chevron >= 0 &&
      this.brut.length - chevron < BALISE_MAX &&
      !this.brut.slice(chevron).includes('>')
    const visible = sansReflexion(retenu ? this.brut.slice(0, chevron) : this.brut)
    // Fermante orpheline arrivée tard : on ne reprend pas ce qui est affiché,
    // le texte final, filtré d'un bloc, le remplacera.
    if (!visible.startsWith(this.montre)) return ''
    const nouveau = visible.slice(this.montre.length)
    this.montre = visible
    return nouveau
  }
}
