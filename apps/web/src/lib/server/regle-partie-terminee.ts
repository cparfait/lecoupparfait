/**
 * Les règles de `POST /api/parties/terminee` qui décident du classement.
 *
 * Elles vivaient dans la route, et `scripts/check-partie-terminee.mjs` les
 * recopiait « ligne pour ligne » pour les tester : une copie qui pouvait
 * diverger de l'original sans que rien ne rougisse. Elles sont ici, hors de la
 * route, pour que la route et le contrôle importent la même chose.
 */

import type { Chess } from 'chess.js'
import { resultatAuDrapeau } from '@coupparfait/core'

/**
 * Le résultat déclaré peut-il compter au classement ?
 *
 * Oui si la position l'impose (mat, pat, nulle réglementaire) — la route a
 * déjà refusé un déclaré qui la contredit. Sinon la partie s'est terminée
 * hors de l'échiquier (abandon, drapeau), rien ne peut le prouver, et seul ce
 * qui **défavorise** le joueur est accepté : sa défaite.
 *
 * La nulle était acceptée au même titre, et c'était une erreur : une nulle
 * déclarée au dixième coup contre un adversaire à 3200 fait *monter* la cote.
 * Il n'en reste qu'une d'honnête, le drapeau du joueur qui tombe devant un
 * ordinateur incapable de mater (article 6.9) — et celle-là se lit sur
 * l'échiquier.
 */
export function resultatVerifiable(
  impose: string | null,
  declare: string,
  camp: 'w' | 'b',
  echiquier: Chess,
): boolean {
  if (impose !== null) return true
  if (declare === '1/2-1/2') return resultatAuDrapeau(echiquier, camp) === '1/2-1/2'
  return (declare === '1-0') !== (camp === 'w')
}

/**
 * Deux FEN décrivent-elles la même position ?
 *
 * Les quatre premiers champs — pièces, trait, roques, prise en passant — et pas
 * les deux derniers : le compteur des cinquante coups et le numéro du coup
 * varient d'un moteur à l'autre pour une position identique, et les faire
 * entrer dans la comparaison reviendrait à refuser une position initiale
 * légitime parce qu'elle est écrite `0 1` d'un côté et `0 0` de l'autre.
 */
export function memePosition(a: string, b: string): boolean {
  const champs = (fen: string) => fen.trim().split(/\s+/).slice(0, 4).join(' ')
  return champs(a) === champs(b)
}

/**
 * La partie reçue est-elle celle que le serveur a tenue ?
 *
 * À un demi-coup près, et dans deux cas seulement :
 *
 *  - le **dernier coup du joueur** manque au serveur. Un mat ou un pat clôt la
 *    partie, l'écran n'a plus de réponse à demander ; un abandon ou un drapeau
 *    peut aussi tomber pendant que la demande est en route ;
 *  - la **dernière réponse de l'ordinateur** manque au joueur, dont le drapeau
 *    est tombé avant qu'elle n'arrive. Admis pour une défaite seulement :
 *    ailleurs, ce serait une façon d'effacer un coup qui déplaît.
 */
export function memesCoups(
  tenus: string,
  recus: readonly string[],
  camp: 'w' | 'b',
  perdue: boolean,
): boolean {
  const serveur = tenus ? tenus.split(' ') : []
  const auJoueur = (rang: number) => (rang % 2 === 0) === (camp === 'w')
  const ecart = recus.length - serveur.length
  if (ecart === 1 && !auJoueur(recus.length - 1)) return false
  if (ecart === -1 && (!perdue || auJoueur(serveur.length - 1))) return false
  if (Math.abs(ecart) > 1) return false
  const communs = Math.min(recus.length, serveur.length)
  // Sans l'échec ni le mat : les deux signes ne changent pas le coup, et
  // chess.js accepte qu'ils manquent.
  const nu = (san: string) => san.replace(/[+#]+$/, '')
  for (let i = 0; i < communs; i++) if (nu(serveur[i]!) !== nu(recus[i]!)) return false
  return true
}
