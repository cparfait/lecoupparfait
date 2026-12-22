/**
 * Les variantes à rejouer, ouverture par ouverture.
 *
 * Les fiches d'enjeux portent la suite qui *reconnaît* une ouverture : trois à
 * six demi-coups, trop peu pour s'entraîner. Celles-ci la prolongent jusqu'au
 * moment où les pièces sont sorties, et s'arrêtent là : au-delà, on réciterait
 * de la théorie que l'adversaire, en club, ne suivra pas.
 *
 * ── Les règles d'écriture ────────────────────────────────────────────────────
 *
 *  - Une variante **commence après** les coups de sa fiche (`FicheEnjeux.coups`)
 *    et finit sur un coup du camp qui l'apprend (`FicheEnjeux.pour`).
 *  - Dans une même ouverture, une position n'a **qu'une réponse** à retenir :
 *    ce sont les réponses de l'adversaire qui séparent les variantes. Deux
 *    réponses pour la même position rendraient l'exercice impossible à réussir
 *    autrement qu'au hasard.
 *  - L'`id` est ce que retient la progression des joueurs. On peut corriger des
 *    coups sans y toucher ; le renommer efface ce qui a été appris.
 *
 * `scripts/check-variantes.mjs` vérifie tout cela.
 */

import { FICHES_ENJEUX, type FicheEnjeux } from './enjeux.ts'

/** Par fiche, l'identifiant de chaque variante et ses coups après la fiche. */
const SUITES: Record<string, Record<string, string>> = {
  // ── Après 1.e4 e5 ───────────────────────────────────────────────────────
  italienne: {
    giuoco: 'Bc5 c3 Nf6 d3 d6 O-O O-O Re1',
    cavalier: 'Nf6 d3 Be7 O-O O-O Re1 d6 c3',
    blackburne: 'Nd4 Nxd4 exd4 O-O d6 d3',
  },
  espagnole: {
    fermee: 'a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3',
    berlinoise: 'Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8 Nc3',
    ouverte: 'a6 Ba4 Nf6 O-O Nxe4 d4 b5 Bb3 d5 dxe5 Be6 c3',
    steinitz: 'd6 d4 Bd7 Nc3 Nf6 O-O',
  },
  'deux-cavaliers': {
    attaque: 'Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Be2 h6 Nf3 e4',
    calme: 'd3 Bc5 c3 d6 O-O O-O',
    centre: 'd4 exd4 O-O Nxe4 Re1 d5 Bxd5 Qxd5 Nc3 Qa5',
  },
  ecossaise: {
    mieses: 'exd4 Nxd4 Nf6 Nxc6 bxc6 e5 Qe7 Qe2 Nd5 c4',
    classique: 'exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7 Bc4',
    steinitz: 'exd4 Nxd4 Qh4 Nc3 Bb4 Be2 Qxe4 Nb5',
  },
  'gambit-roi': {
    kieseritzky: 'exf4 Nf3 g5 h4 g4 Ne5 Nf6 d4 d6 Nd3',
    moderne: 'exf4 Nf3 d5 exd5 Nf6 Bb5+ c6 dxc6',
    refuse: 'Bc5 Nf3 d6 c3 Nf6 d4 exd4 cxd4',
    falkbeer: 'd5 exd5 e4 d3 Nf6 dxe4 Nxe4 Nf3',
  },
  petroff: {
    classique: 'Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Nc6 O-O Be7',
    steinitz: 'd4 Nxe4 Bd3 d5 Nxe5 Nd7',
    moderne: 'Nxe5 d6 Nf3 Nxe4 Nc3 Nxc3 dxc3 Be7',
    'quatre-cavaliers': 'Nc3 Nc6 Bb5 Nd4',
  },
  philidor: {
    echange: 'd4 exd4 Nxd4 Nf6 Nc3 Be7 Bc4 O-O',
    dame: 'd4 exd4 Qxd4 Nc6 Bb5 Bd7 Bxc6 Bxc6 Nc3 Nf6',
    fou: 'Bc4 Be7 O-O Nf6 Re1 O-O',
  },

  // ── Après 1.e4, réponses asymétriques ───────────────────────────────────
  sicilienne: {
    ouverte: 'Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5',
    alapin: 'c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6',
    fermee: 'Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6',
    rossolimo: 'Nf3 Nc6 Bb5 g6 O-O Bg7',
  },
  najdorf: {
    principale: 'cxd4 Nxd4 Nf6 Nc3 a6 Bg5 e6 f4 Be7 Qf3 Qc7',
    anglaise: 'cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3 Be6 f3 Be7',
    classique: 'cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 Nb3 Be7 O-O O-O',
    fischer: 'cxd4 Nxd4 Nf6 Nc3 a6 Bc4 e6 Bb3 b5',
  },
  francaise: {
    avance: 'd4 d5 e5 c5 c3 Nc6 Nf3 Qb6',
    echange: 'd4 d5 exd5 exd5 Nf3 Nf6 Bd3 Bd6',
    winawer: 'd4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7',
    tarrasch: 'd4 d5 Nd2 Nf6 e5 Nfd7 Bd3 c5 c3 Nc6',
  },
  'caro-kann': {
    classique: 'd4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6',
    avance: 'd4 d5 e5 Bf5 Nf3 e6 Be2 c5',
    panov: 'd4 d5 exd5 cxd5 c4 Nf6 Nc3 e6',
    echange: 'd4 d5 exd5 cxd5 Bd3 Nc6 c3 Nf6',
  },
  scandinave: {
    principale: 'exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5',
    simple: 'exd5 Qxd5 d4 Nf6 Nf3 Bg4',
    avance: 'e5 Bf5 d4 e6',
  },
  pirc: {
    classique: 'Nc3 g6 Nf3 Bg7 Be2 O-O O-O c6',
    autrichienne: 'Nc3 g6 f4 Bg7 Nf3 O-O Bd3 Na6',
    a150: 'Nc3 g6 Be3 Bg7 Qd2 c6 f3 b5',
  },
  alekhine: {
    moderne: 'e5 Nd5 d4 d6 Nf3 Bg4 Be2 e6',
    echange: 'e5 Nd5 c4 Nb6 d4 d6 exd6 exd6',
    calme: 'Nc3 d5 exd5 Nxd5 Bc4 Nb6',
  },

  // ── Après 1.d4 ──────────────────────────────────────────────────────────
  'gambit-dame': {
    refuse: 'e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3',
    accepte: 'dxc4 Nf3 Nf6 e3 e6 Bxc4',
    slave: 'c6 Nf3 Nf6 Nc3 dxc4 a4',
    albin: 'e5 dxe5 d4 Nf3 Nc6 g3',
  },
  'gambit-dame-accepte': {
    classique: 'Nf3 Nf6 e3 e6 Bxc4 c5 O-O a6',
    centre: 'e4 e5 Nf3 exd4 Bxc4 Nc6',
    simple: 'e3 e5 Bxc4 exd4 exd4 Nf6 Nf3 Bd6',
  },
  slave: {
    principale: 'Nf3 Nf6 Nc3 dxc4 a4 Bf5 e3 e6',
    echange: 'cxd5 cxd5 Nc3 Nf6 Bf4 Nc6',
    calme: 'Nf3 Nf6 e3 Bf5 Nc3 e6',
  },
  londres: {
    classique: 'e6 e3 Bd6 Bg3 O-O Bd3',
    attaque: 'c5 e3 Nc6 Nbd2 Qb6 dxc5',
    miroir: 'Bf5 e3 e6 c4 c6 Nc3',
  },
  'nimzo-indienne': {
    rubinstein: 'e3 O-O Bd3 d5 Nf3 c5',
    classique: 'Qc2 O-O a3 Bxc3+ Qxc3 b6',
    samisch: 'a3 Bxc3+ bxc3 c5 e3 Nc6',
  },
  'est-indienne': {
    classique: 'Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6',
    samisch: 'Nc3 Bg7 e4 d6 f3 O-O Be3 c5',
    fianchetto: 'Nf3 Bg7 g3 O-O Bg2 d6',
  },
  grunfeld: {
    echange: 'cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Nf3 c5',
    russe: 'Nf3 Bg7 Qb3 dxc4 Qxc4 O-O',
    fou: 'Bf4 Bg7 e3 c5 dxc5 Qa5',
  },
  catalane: {
    fermee: 'd5 Bg2 Be7 Nf3 O-O O-O dxc4 Qc2',
    ouverte: 'd5 Bg2 dxc4 Nf3 c5 O-O',
    echec: 'Bb4+ Bd2 Be7 Bg2 d5 Nf3',
  },
  hollandaise: {
    leningrad: 'g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O',
    pions: 'c4 Nf6 Nc3 g6 Nf3 Bg7',
    staunton: 'e4 fxe4 Nc3 Nf6 Bg5 Nc6',
  },

  // ── Sans pion au centre ─────────────────────────────────────────────────
  anglaise: {
    'quatre-cavaliers': 'e5 Nc3 Nf6 Nf3 Nc6 g3 d5 cxd5 Nxd5 Bg2',
    symetrique: 'c5 Nc3 Nc6 g3 g6 Bg2 Bg7 Nf3',
    mikenas: 'Nf6 Nc3 e6 e4 d5 e5',
  },
  reti: {
    solide: 'e6 g3 Nf6 Bg2 Be7 O-O',
    slave: 'c6 g3 Nf6 Bg2 Bf5 O-O',
    accepte: 'dxc4 e3 Nf6 Bxc4 e6 O-O',
    avance: 'd4 g3 Nc6 Bg2 e5 d3',
  },
}

export interface Variante {
  /** `italienne:giuoco` : la fiche, puis la variante. Clé de la progression. */
  id: string
  ficheId: string
  /** Le camp qu'on joue. */
  camp: 'w' | 'b'
  /** Tous les coups depuis la position de départ, en SAN anglais. */
  coups: string[]
}

export function campDeLaFiche(fiche: FicheEnjeux): 'w' | 'b' {
  return fiche.pour === 'Blancs' ? 'w' : 'b'
}

export const VARIANTES: Variante[] = FICHES_ENJEUX.flatMap((fiche) =>
  Object.entries(SUITES[fiche.id] ?? {}).map(([id, suite]) => ({
    id: `${fiche.id}:${id}`,
    ficheId: fiche.id,
    camp: campDeLaFiche(fiche),
    coups: [...fiche.coups, ...suite.split(' ')],
  })),
)

export function variantesDe(ficheId: string): Variante[] {
  return VARIANTES.filter((variante) => variante.ficheId === ficheId)
}
