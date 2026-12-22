/**
 * Un adversaire artificiel a-t-il pu jouer ces coups-là ?
 *
 * Sert au classement contre l'ordinateur : la partie se joue chez le client,
 * et rien n'empêche d'écrire à la main une victoire où le bot joue les pires
 * coups. Voir `apps/server/src/engine/verification.ts`, qui fait la mesure.
 *
 * ── Ce qu'on mesure ─────────────────────────────────────────────────────────
 *
 * La perte moyenne par coup de l'ordinateur, en centipions, **tant que sa
 * position n'est pas perdue**. Au-delà il n'a plus rien à perdre : ces
 * coups-là ne coûtent rien et dilueraient la moyenne, si bien qu'il suffirait
 * de faire traîner un mat pour blanchir n'importe quelle partie.
 *
 * ── Pourquoi pas « il n'a jamais fait de grosse gaffe » ─────────────────────
 *
 * Parce que c'est faux. Un bot à 1320 cherche à six demi-coups et tombe, une
 * fois de temps en temps, dans un piège plus profond : on a mesuré des pertes
 * de plus de neuf cents centipions en un coup jusqu'à 2400. Un seuil sur le
 * pire coup aurait refusé ces victoires honnêtes, et ce sont les plus belles.
 *
 * ── D'où viennent les seuils ────────────────────────────────────────────────
 *
 * De 873 parties jouées par les vingt niveaux sur le moteur du navigateur
 * (Stockfish 19 lite), presque toutes perdues par eux — c'est le cas qui nous
 * intéresse, et le pire pour la moyenne —, relues à dix mille nœuds par
 * position par le binaire natif. Plus forte moyenne observée par tranche, et
 * seuil retenu :
 *
 *     Elo du bot     parties   pire moyenne honnête   seuil
 *     100 –  770         472                    340     430
 *     980                84                    167     260
 *     1120 – 1850        246                    129     170
 *     2050 – 3200        71                    110     150
 *
 * Une première série découpait plus finement sous 800 et plaçait 770 à 270 :
 * une victoire honnête en cinq coups utiles, dont deux grosses gaffes, y a
 * donné 311. **Les parties courtes ont la moyenne la plus agitée**, et c'est
 * la raison des marges ; ne pas les resserrer sur la foi d'une petite série.
 *
 * Sur 97 parties honnêtes jouées ensuite, avec ces seuils, aucune n'est
 * refusée. En face, un bot qui joue toujours le pire coup donne 266 à 502 : il
 * est pris à tous les coups dès 1120. Un bot qui joue au hasard donne 81 à
 * 518, médiane 183 : il est pris environ deux fois sur trois à ces niveaux.
 * Le bas de l'échelle ressemble au hasard parce qu'il en est proche : on n'y
 * arrête que les parties les plus grossières.
 *
 * Les seuils visent à ne jamais refuser une partie honnête, quitte à laisser
 * passer une fraude discrète. Ils sont liés à `LEVEL_TABLE` : changer la force
 * d'un échelon demande de refaire la mesure.
 */

import { botLevel } from './bots.ts'

/** Un coup de l'ordinateur, évalué de son point de vue, en centipions bornés. */
export interface CoupDuBot {
  /** Son évaluation avant de jouer. */
  avant: number
  /** Ce que le coup lui a coûté, zéro au minimum. */
  perte: number
}

/** À cinq pions de retard, la partie est jouée : la suite ne dit plus rien. */
export const SEUIL_POSITION_PERDUE = -500

/** Par Elo et non par rang : les rangs bougent à chaque échelon ajouté. */
const SEUILS: ReadonlyArray<{ jusqua: number; perteMoyenne: number }> = [
  { jusqua: 800, perteMoyenne: 430 },
  { jusqua: 1000, perteMoyenne: 260 },
  { jusqua: 2000, perteMoyenne: 170 },
  { jusqua: Infinity, perteMoyenne: 150 },
]

/** La perte moyenne au-delà de laquelle un niveau n'est plus reconnaissable. */
export function perteMoyenneMaximale(niveau: number): number {
  const { elo } = botLevel(niveau)
  return SEUILS.find((seuil) => elo <= seuil.jusqua)!.perteMoyenne
}

/** `true` si ces coups sont plausibles pour ce niveau, ou si rien ne se mesure. */
export function jugerAdversaire(niveau: number, coups: readonly CoupDuBot[]): boolean {
  const utiles = coups.filter((coup) => coup.avant > SEUIL_POSITION_PERDUE)
  if (utiles.length === 0) return true
  const moyenne = utiles.reduce((somme, coup) => somme + coup.perte, 0) / utiles.length
  return moyenne <= perteMoyenneMaximale(niveau)
}
