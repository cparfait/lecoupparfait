'use client'

/**
 * Demande au serveur le coup de l'ordinateur, dans une partie classée.
 *
 * Un téléphone perd le réseau dans un tunnel sans que la partie soit perdue
 * pour autant : on redemande pendant une demi-minute. C'est sans risque, le
 * serveur rend toujours la même réponse à la même demande. Un refus net, lui —
 * la partie n'est plus la sienne, un autre onglet l'a remplacée —, ne
 * s'arrangera pas en insistant.
 */

/** Au-delà, l'écran termine la partie sans le serveur, et sans classement. */
const PATIENCE_MS = 30_000
/** Un peu plus que ce que la route accorde au moteur. */
const DELAI_MS = 10_000

export interface DemandeDeCoup {
  /** L'identifiant rendu par l'annonce. */
  partie: string
  /** Tous les coups joués jusqu'ici, celui du joueur compris. */
  moves: readonly string[]
  signal: AbortSignal
}

/** Le coup en UCI. `null` : le serveur a refusé, ou n'a pas répondu à temps. */
export async function demanderCoupClasse(
  { partie, moves, signal }: DemandeDeCoup,
  { patienceMs = PATIENCE_MS, pauseMs = 1000 } = {},
): Promise<string | null> {
  const corps = JSON.stringify({
    partie,
    ply: Math.max(0, moves.length - 1),
    ...(moves.length > 0 ? { coup: moves[moves.length - 1] } : {}),
  })
  const fin = Date.now() + patienceMs

  // À la main, et non par `AbortSignal.any` : un iPhone d'avant 2024 ne la
  // connaît pas, et chaque demande y échouerait comme une panne de réseau.
  for (let pause = pauseMs; ; pause = Math.min(pause * 2, 5000)) {
    const requete = new AbortController()
    const interrompre = () => requete.abort()
    signal.addEventListener('abort', interrompre)
    const delai = setTimeout(interrompre, DELAI_MS)
    try {
      const reponse = await fetch('/api/parties/classee/coup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: corps,
        signal: requete.signal,
      })
      if (reponse.ok) {
        const donnees = (await reponse.json()) as { uci?: string | null }
        if (donnees.uci) return donnees.uci
        return null
      }
      if (reponse.status < 500 && reponse.status !== 429) return null
    } catch (error) {
      if (signal.aborted) throw error
    } finally {
      clearTimeout(delai)
      signal.removeEventListener('abort', interrompre)
    }
    if (Date.now() + pause > fin) return null
    await new Promise((resolve) => setTimeout(resolve, pause))
    if (signal.aborted) throw new DOMException('Demande abandonnée', 'AbortError')
  }
}
