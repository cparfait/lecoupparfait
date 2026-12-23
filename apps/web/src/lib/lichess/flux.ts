/**
 * Lire les flux de Lichess : du JSON, une ligne à la fois (« ndjson »).
 *
 * Lichess garde la connexion ouverte et y écrit une ligne par événement, plus
 * une ligne vide toutes les six ou sept secondes pour dire qu'il est là. Ce
 * battement est précieux : sur un téléphone qui change de réseau, une connexion
 * morte ne se ferme pas, elle se tait. On la coupe donc soi-même quand plus
 * rien n'arrive, et l'appelant se reconnecte.
 */

/** Silence au-delà duquel la connexion est tenue pour morte. */
export const SILENCE_MAX_MS = 20_000

/**
 * Lit le flux jusqu'à sa fermeture, et rend chaque objet reçu.
 *
 * Rejette si la connexion casse ou se tait trop longtemps ; se résout quand
 * Lichess la ferme lui-même.
 */
export async function lireLeFlux(
  corps: ReadableStream<Uint8Array>,
  surObjet: (objet: unknown) => void,
  options: { silenceMax?: number; surBattement?: () => void } = {},
): Promise<void> {
  const { silenceMax = SILENCE_MAX_MS, surBattement } = options
  const lecteur = corps.getReader()
  const decodeur = new TextDecoder()
  let reste = ''

  const traiter = (ligne: string) => {
    if (!ligne.trim()) return
    let objet: unknown
    try {
      objet = JSON.parse(ligne)
    } catch {
      // Une ligne illisible ne doit pas emporter la partie avec elle.
      return
    }
    surObjet(objet)
  }

  try {
    for (;;) {
      let minuterie: ReturnType<typeof setTimeout> | undefined
      const silence = new Promise<never>((_, rejeter) => {
        minuterie = setTimeout(() => rejeter(new Error('flux muet')), silenceMax)
      })
      const { done, value } = await Promise.race([lecteur.read(), silence]).finally(() =>
        clearTimeout(minuterie),
      )
      if (done) break
      surBattement?.()
      reste += decodeur.decode(value, { stream: true })
      const lignes = reste.split('\n')
      reste = lignes.pop() ?? ''
      lignes.forEach(traiter)
    }
    traiter(reste + decodeur.decode())
  } finally {
    // Sans effet sur un flux déjà fermé ; libère la connexion sur un flux muet.
    void lecteur.cancel().catch(() => {})
  }
}
