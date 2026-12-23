/**
 * « Ta première victoire » : le chemin d'un débutant complet.
 *
 * Six pièces, un mat, une partie. Une idée par écran, une ligne de texte par
 * idée, et toujours quelque chose à toucher : on comprend comment va la tour
 * en l'envoyant chercher des étoiles, pas en le lisant.
 *
 * Les leçons de `lib/lessons` disent la même chose en détail. Elles viennent
 * après : ce parcours-ci sert à donner envie de les ouvrir.
 *
 * Rien ici ne touche à React : `debut.test.ts` joue le parcours en entier.
 */

import { Chess } from 'chess.js'
import type { PieceSymbol, Square } from 'chess.js'
import type { TranslationKey } from '@/lib/i18n/index.tsx'

export interface EtapeDebut {
  id: 'tour' | 'fou' | 'dame' | 'cavalier' | 'roi' | 'pion' | 'mat' | 'victoire'
  /**
   * `etoiles`  une pièce ramasse des étoiles, sans adversaire qui réponde ;
   * `mat`      un seul coup, le bon ;
   * `partie`   l'adversaire répond, jusqu'au mat.
   */
  genre: 'etoiles' | 'mat' | 'partie'
  /** La pièce montrée dans la frise. Absente : une couronne. */
  piece?: PieceSymbol
  titre: TranslationKey
  phrase: TranslationKey
  fen: string
  etoiles?: Square[]
  /** Cases teintées : la rangée que la première tour interdit au roi. */
  barrees?: Square[]
}

export const ETAPES: readonly EtapeDebut[] = [
  {
    id: 'tour',
    genre: 'etoiles',
    piece: 'r',
    titre: 'debut.tour.titre',
    phrase: 'debut.tour.phrase',
    fen: '8/8/8/8/8/8/8/R7 w - - 0 1',
    etoiles: ['a6', 'f6', 'f2'],
  },
  {
    id: 'fou',
    genre: 'etoiles',
    piece: 'b',
    titre: 'debut.fou.titre',
    phrase: 'debut.fou.phrase',
    fen: '8/8/8/8/8/8/8/2B5 w - - 0 1',
    etoiles: ['g5', 'd8', 'a5'],
  },
  {
    id: 'dame',
    genre: 'etoiles',
    piece: 'q',
    titre: 'debut.dame.titre',
    phrase: 'debut.dame.phrase',
    fen: '8/8/8/8/8/8/8/3Q4 w - - 0 1',
    etoiles: ['h5', 'b5', 'e8'],
  },
  {
    id: 'cavalier',
    genre: 'etoiles',
    piece: 'n',
    titre: 'debut.cavalier.titre',
    phrase: 'debut.cavalier.phrase',
    fen: '8/8/8/8/8/8/8/1N6 w - - 0 1',
    etoiles: ['c3', 'e4', 'f6'],
  },
  {
    id: 'roi',
    genre: 'etoiles',
    piece: 'k',
    titre: 'debut.roi.titre',
    phrase: 'debut.roi.phrase',
    fen: '8/8/8/8/8/8/8/4K3 w - - 0 1',
    etoiles: ['e2', 'f3', 'f4'],
  },
  {
    id: 'pion',
    genre: 'etoiles',
    piece: 'p',
    titre: 'debut.pion.titre',
    phrase: 'debut.pion.phrase',
    // Le pion noir en e6 barre la route : prendre en biais est le seul coup,
    // et c'est justement la règle à montrer.
    fen: '8/8/3np3/4P3/8/8/8/8 w - - 0 1',
    etoiles: ['d8'],
  },
  {
    id: 'mat',
    genre: 'mat',
    titre: 'debut.mat.titre',
    phrase: 'debut.mat.phrase',
    fen: '4k3/R7/8/8/8/8/8/4K2R w - - 0 1',
    barrees: ['b7', 'c7', 'd7', 'e7', 'f7', 'g7', 'h7'],
  },
  {
    id: 'victoire',
    genre: 'partie',
    titre: 'debut.victoire.titre',
    phrase: 'debut.victoire.phrase',
    // Les deux tours et le roi sont sur leurs cases de départ : la première
    // vraie partie commencera avec elles au même endroit.
    fen: '8/8/4k3/8/8/8/8/R3K2R w - - 0 1',
  },
]

export interface Coup {
  from: Square
  to: Square
  promotion?: PieceSymbol
}

/** Rend le trait aux Blancs : devant les étoiles, personne ne répond. */
export function traitAuxBlancs(fen: string): string {
  const champs = fen.split(' ')
  champs[1] = 'w'
  champs[3] = '-'
  return champs.join(' ')
}

/**
 * Le premier coup du plus court chemin vers une étoile.
 *
 * C'est la flèche qu'on montre à qui hésite. Calculée, et non écrite avec
 * l'étape : on a pu envoyer la pièce n'importe où entre-temps.
 */
export function versUneEtoile(fen: string, etoiles: readonly Square[]): Coup | null {
  const vues = new Set([fen.split(' ')[0]])
  let file: Array<{ fen: string; premier: Coup | null }> = [{ fen, premier: null }]
  while (file.length > 0) {
    const suivante: typeof file = []
    for (const noeud of file) {
      const plateau = new Chess(noeud.fen, { skipValidation: true })
      for (const m of plateau.moves({ verbose: true })) {
        const premier = noeud.premier ?? { from: m.from, to: m.to, promotion: m.promotion }
        if (etoiles.includes(m.to)) return premier
        const cle = m.after.split(' ')[0]
        if (vues.has(cle)) continue
        vues.add(cle)
        suivante.push({ fen: traitAuxBlancs(m.after), premier })
      }
    }
    file = suivante
  }
  return null
}
