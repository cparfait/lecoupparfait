/**
 * Demande son coup à Maia, qui tourne sur le serveur.
 *
 * Rend `null` quand le serveur est injoignable — pas de réseau, ou un silence
 * qui dure. Une réponse d'erreur, elle, est rendue telle quelle : l'appelant ne
 * traite pas de la même façon un serveur qui refuse et un serveur absent.
 */

/** Maia répond en une ou deux secondes ; au-delà, c'est le réseau qui manque. */
const PATIENCE_MS = 12_000

export async function demanderAMaia(
  demande: { fen: string; elo: number; ply: number },
  signal: AbortSignal,
  patienceMs = PATIENCE_MS,
): Promise<Response | null> {
  // À la main plutôt que par `AbortSignal.any`, qu'un iPhone d'avant 2024 ne
  // connaît pas.
  const requete = new AbortController()
  const interrompre = () => requete.abort()
  signal.addEventListener('abort', interrompre)
  const minuteur = setTimeout(interrompre, patienceMs)
  try {
    return await fetch('/api/maia', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(demande),
      signal: requete.signal,
    })
  } catch (erreur) {
    // L'écran a changé : ce n'est pas une panne, et l'appelant le sait déjà.
    if (signal.aborted) throw erreur
    return null
  } finally {
    clearTimeout(minuteur)
    signal.removeEventListener('abort', interrompre)
  }
}
