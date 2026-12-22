/**
 * La première partie : roi et deux tours contre un roi seul.
 *
 * Sans moteur. Stockfish pèse plusieurs mégaoctets à télécharger, et le
 * débutant attendrait devant sa première partie pour un adversaire qui n'a
 * qu'un roi. Trois petites fonctions suffisent, elles répondent tout de suite,
 * et elles marchent sans réseau.
 */

import { Chess } from 'chess.js'
import type { Square } from 'chess.js'
import type { Coup } from './parcours.ts'

const colonne = (c: Square) => c.charCodeAt(0) - 97
const rangee = (c: Square) => Number(c[1]) - 1
const distance = (a: Square, b: Square) =>
  Math.max(Math.abs(colonne(a) - colonne(b)), Math.abs(rangee(a) - rangee(b)))

/**
 * Ce que vaut un coup du débutant.
 *
 * Deux coups lui coûteraient sa victoire sans qu'il puisse comprendre
 * pourquoi : enfermer le roi sans l'attaquer, qui fait partie nulle, et poser
 * une tour à côté de lui. On les reprend en disant ce qui s'est passé.
 */
export type Verdict = 'mat' | 'pat' | 'tourPerdue' | 'bon'

export function juger(fenApres: string): Verdict {
  const plateau = new Chess(fenApres, { skipValidation: true })
  if (plateau.isCheckmate()) return 'mat'
  if (plateau.isStalemate()) return 'pat'
  if (plateau.moves({ verbose: true }).some((m) => m.captured)) return 'tourPerdue'
  return 'bon'
}

/**
 * La réponse du roi noir : il fuit les tours.
 *
 * Un vrai défenseur irait au centre et s'approcherait d'elles. Celui-ci recule
 * vers le bord, ce que ferait un autre débutant, et c'est là qu'on le mate.
 */
export function reponseDuRoi(fen: string): Coup | null {
  const plateau = new Chess(fen, { skipValidation: true })
  const tours = plateau.findPiece({ type: 'r', color: 'w' })
  const cote = (c: Square) => Math.min(colonne(c), 7 - colonne(c), rangee(c), 7 - rangee(c))
  let choix: Coup | null = null
  let meilleur = -Infinity
  for (const m of plateau.moves({ verbose: true })) {
    const note = Math.min(...tours.map((t) => distance(t, m.to))) * 2 - cote(m.to)
    if (note > meilleur) {
      meilleur = note
      choix = { from: m.from, to: m.to }
    }
  }
  return choix
}

// ─────────────────────────────────────────────────────────────────────────────
//  Le conseil
// ─────────────────────────────────────────────────────────────────────────────

/*
  Un petit échiquier à part, en numéros de case (0 = a1, 63 = h8).

  Bien conseiller demande de regarder deux coups blancs d'avance, soit quelques
  milliers de positions. chess.js écrit une FEN pour chacune : une demi-seconde
  de gel sur un téléphone. Avec trois pièces, des tableaux suffisent, et c'est
  l'affaire de quelques millisecondes.
*/

interface Finale {
  roiBlanc: number
  tours: readonly [number, number]
  roiNoir: number
}

const numero = (c: Square) => rangee(c) * 8 + colonne(c)
const nomDeCase = (n: number) => `${String.fromCharCode(97 + (n % 8))}${(n >> 3) + 1}` as Square

const VOISINES: readonly number[][] = Array.from({ length: 64 }, (_, n) => {
  const liste: number[] = []
  for (let dx = -1; dx <= 1; dx++) {
    for (let dy = -1; dy <= 1; dy++) {
      const x = (n % 8) + dx
      const y = (n >> 3) + dy
      if ((dx || dy) && x >= 0 && x < 8 && y >= 0 && y < 8) liste.push(y * 8 + x)
    }
  }
  return liste
})

/** Les cases que voit une tour, jusqu'à la première pièce, comprise. */
function rayons(tour: number, bloqueurs: readonly number[]): number[] {
  const vues: number[] = []
  for (const [dx, dy] of [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ] as const) {
    let x = (tour % 8) + dx
    let y = (tour >> 3) + dy
    while (x >= 0 && x < 8 && y >= 0 && y < 8) {
      const n = y * 8 + x
      vues.push(n)
      if (bloqueurs.includes(n)) break
      x += dx
      y += dy
    }
  }
  return vues
}

/**
 * Les cases interdites au roi noir.
 *
 * Lui-même ne bloque rien : il ferait sinon de l'ombre à la case où il recule.
 */
function interdites({ roiBlanc, tours: [a, b] }: Finale): Uint8Array {
  const cases = new Uint8Array(64)
  for (const n of rayons(a, [roiBlanc, b])) cases[n] = 1
  for (const n of rayons(b, [roiBlanc, a])) cases[n] = 1
  for (const n of VOISINES[roiBlanc]!) cases[n] = 1
  return cases
}

const fuites = (f: Finale, cases: Uint8Array) => VOISINES[f.roiNoir]!.filter((n) => !cases[n])

/**
 * Le chemin qui reste jusqu'au mat, à la louche. Plus petit, plus près.
 *
 * L'escalier : une tour tient une ligne que le roi ne franchit plus, l'autre
 * prend la suivante, et ainsi jusqu'au bord. On compte donc les lignes qui
 * restent derrière la barrière, dans la meilleure des quatre directions, et
 * l'on ajoute de quoi écarter une tour trop proche du roi, qui l'attaquerait
 * au lieu de reculer.
 */
function chemin({ tours, roiNoir }: Finale): number {
  let mieux = Infinity
  for (const vertical of [true, false]) {
    for (const versLeHaut of [true, false]) {
      const ligne = (n: number) => {
        const l = vertical ? n >> 3 : n % 8
        return versLeHaut ? l : 7 - l
      }
      const travers = (n: number) => (vertical ? n % 8 : n >> 3)
      let barriere = -1
      let genes = 0
      for (const t of tours) {
        if (ligne(t) < ligne(roiNoir)) barriere = Math.max(barriere, ligne(t))
        genes += Math.max(0, 3 - Math.abs(travers(t) - travers(roiNoir)))
      }
      mieux = Math.min(mieux, (7 - barriere) * 4 + genes)
    }
  }
  return mieux
}

/** Les coups de tour qui ne perdent rien : ni tour en prise, ni pat. */
function coupsSains(f: Finale): Array<{ de: number; apres: Finale; cases: Uint8Array }> {
  const coups: Array<{ de: number; apres: Finale; cases: Uint8Array }> = []
  for (const i of [0, 1] as const) {
    const de = f.tours[i]
    const autre = f.tours[1 - i]!
    const pieces = [f.roiBlanc, autre, f.roiNoir]
    for (const vers of rayons(de, pieces)) {
      if (pieces.includes(vers)) continue
      const apres: Finale = { ...f, tours: [vers, autre] }
      const cases = interdites(apres)
      const libres = fuites(apres, cases)
      if (libres.includes(vers) || libres.includes(autre)) continue
      if (libres.length === 0 && !cases[f.roiNoir]) continue
      coups.push({ de, apres, cases })
    }
  }
  return coups
}

/**
 * Le coup à montrer : celui qui, deux coups plus loin, laisse le moins de chemin.
 *
 * C'est l'escalier des deux tours, retrouvé par la mesure et non récité : il
 * faut un bon conseil depuis n'importe quelle position où le débutant s'est
 * mis.
 *
 * Un coup d'avance ne suffisait pas : quand le roi colle une tour, il faut
 * d'abord l'éloigner, ce qui ne rétrécit rien, et la flèche tournait en rond.
 */
export function conseil(fen: string): Coup | null {
  const plateau = new Chess(fen, { skipValidation: true })
  const tours = plateau.findPiece({ type: 'r', color: 'w' })
  const roiBlanc = plateau.findPiece({ type: 'k', color: 'w' })[0]
  const roiNoir = plateau.findPiece({ type: 'k', color: 'b' })[0]
  if (tours.length !== 2 || !roiBlanc || !roiNoir) return null

  const depart: Finale = {
    roiBlanc: numero(roiBlanc),
    tours: [numero(tours[0]!), numero(tours[1]!)],
    roiNoir: numero(roiNoir),
  }

  let choix: Coup | null = null
  let meilleur = Infinity
  for (const { de, apres, cases } of coupsSains(depart)) {
    const coup: Coup = { from: nomDeCase(de), to: nomDeCase(apres.tours[0]) }
    const libres = fuites(apres, cases)
    if (libres.length === 0) return coup

    let pire = 0
    for (const roi of libres) {
      const reponse: Finale = { ...apres, roiNoir: roi }
      let mieux = Infinity
      for (const suite of coupsSains(reponse)) {
        const mat = fuites(suite.apres, suite.cases).length === 0
        mieux = Math.min(mieux, mat ? 0 : chemin(suite.apres))
        if (mat) break
      }
      pire = Math.max(pire, mieux)
    }

    const note = pire * 100 + chemin(apres)
    if (note < meilleur) {
      meilleur = note
      choix = coup
    }
  }
  return choix
}
