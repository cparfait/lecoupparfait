/** Propose un duel de puzzles à un ami, et rend l'adresse de la salle. */
export async function defierAuxPuzzles(
  ami: string,
): Promise<{ salle: string } | { erreur: string | null }> {
  try {
    const reponse = await fetch('/api/duels', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ action: 'create', to: ami }),
    })
    const donnees: { slug?: string; error?: string } = await reponse.json()
    if (reponse.ok && donnees.slug) return { salle: `/puzzles/duel/${donnees.slug}` }
    return { erreur: donnees.error ?? null }
  } catch {
    return { erreur: null }
  }
}
