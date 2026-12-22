/**
 * Fait relire les coups de l'ordinateur par le serveur d'analyse.
 *
 * Le moteur n'est pas ici : cette application relaie la partie et rend un oui
 * ou un non. La mesure vit dans `apps/server/src/engine/verification.ts`, ses
 * seuils dans `packages/core/src/plausibilite.ts`.
 *
 * **Le doute profite au joueur.** Un moteur absent — une installation sans
 * Stockfish natif est prévue et supportée —, une file pleine ou un délai
 * dépassé rendent `true`. Refuser alors priverait de classement tous les
 * joueurs honnêtes de ces installations, pour gêner quelques tricheurs. Le
 * journal garde la trace de ce qui n'a pas été relu.
 *
 * Une exception : le `429`. Le quota est tenu par compte et une partie classée
 * passe au plus une fois par minute ; seul quelqu'un qui appelle la route à la
 * main l'épuise, et ce serait sinon le moyen de désarmer la vérification.
 */

import { entetesDeRelais } from './passerelle.ts'
import { getSessionToken } from './session.ts'

const SERVER_URL =
  (process.env.NODE_ENV === 'production' ? process.env.INTERNAL_SERVER_URL : undefined) ??
  process.env.NEXT_PUBLIC_SERVER_URL ??
  'http://localhost:3001'

/** Un peu plus que le budget que se donne le serveur (`BUDGET_MS`). */
const DELAI_MS = 20_000

export async function adversaireVerifie(
  request: Request,
  partie: { moves: string[]; botColor: 'w' | 'b'; level: number },
): Promise<boolean> {
  try {
    const token = (await getSessionToken()) ?? undefined
    const reponse = await fetch(`${SERVER_URL}/partie/verifier`, {
      method: 'POST',
      headers: entetesDeRelais(request),
      body: JSON.stringify({ ...partie, token }),
      signal: AbortSignal.timeout(DELAI_MS),
      cache: 'no-store',
    })
    // La file du moteur pleine rend aussi un 429, mais c'est notre affaire et
    // non celle du joueur : le serveur la distingue par `saturee`.
    const corps = (await reponse.json()) as { vraisemblable?: boolean; saturee?: boolean }
    if (reponse.status === 429 && !corps.saturee) return false
    if (reponse.ok && typeof corps.vraisemblable === 'boolean') return corps.vraisemblable
    console.warn(`[parties/terminee] adversaire non vérifié : réponse ${reponse.status}`)
  } catch (error) {
    console.warn('[parties/terminee] adversaire non vérifié :', error)
  }
  return true
}
