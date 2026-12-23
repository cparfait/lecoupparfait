/**
 * Les phrases du coach dans les langues servies par une table.
 *
 * Personne ici ne relit le hindi : ce que ces contrôles garantissent, c'est
 * qu'aucune phrase ne sort avec un trou, une forme inconnue ou un morceau
 * d'anglais, et qu'elle cite les mêmes cases que la phrase française.
 */

import { strict as assert } from 'node:assert'
import { before, describe, it } from 'node:test'
import { Chess } from 'chess.js'
import type { PieceSymbol, Square } from 'chess.js'
import {
  CLES_DE_PHRASE,
  LANGUES_A_TABLE,
  describeMoveInWords,
  detectMoveMotifs,
  enregistrerPhrases,
  explainMove,
  localiseSan,
  motifCopy,
  phrase,
  pourquoiCeCoup,
  type Locale,
  type MotifId,
  type MoveQuality,
  type TableDePhrases,
} from '../src/index.ts'

const tables = new Map<string, TableDePhrases>()

const QUALITES: MoveQuality[] = ['best', 'good', 'inaccuracy', 'mistake', 'blunder', 'brilliant']

/** Trois parties courtes et variées : ouverture, tactique, finale. */
const PARTIES = [
  'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Ncb4 a3 Nxc2+ Kd1 Nd4 Bxd5+ Kd6',
  'd4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5 Nf3 c5 O-O Nc6 a3 Bxc3 bxc3 dxc4 Bxc4 Qc7 Bd3 e5 Qc2 Re8',
  'e4 e5 Qh5 Nc6 Bc4 Nf6 Qxf7#',
  'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 e6 f4 Be7 Qf3 Qc7 O-O-O Nbd7 g4 b5 Bxf6 Nxf6 g5 Nd7',
]

/** Une position où une finale de pions et une promotion se jouent. */
const FINALE = { fen: '8/P4k2/8/8/3p4/8/4K3/8 w - - 0 1', coups: ['a8=N', 'Ke6', 'Kd3', 'Ke5'] }

function* coups() {
  const suites = [
    ...PARTIES.map((partie) => ({
      fen: undefined as string | undefined,
      coups: partie.split(' '),
    })),
    FINALE,
  ]
  for (const suite of suites) {
    const echiquier = new Chess(suite.fen)
    for (const san of suite.coups) {
      const fenBefore = echiquier.fen()
      const autre = echiquier.moves().find((candidat) => candidat !== san) ?? null
      const coup = echiquier.move(san)
      const motifs = detectMoveMotifs({
        fenBefore,
        fenAfter: echiquier.fen(),
        from: coup.from as Square,
        to: coup.to as Square,
        piece: coup.piece as PieceSymbol,
        captured: coup.captured as PieceSymbol | undefined,
        promotion: coup.promotion as PieceSymbol | undefined,
        isEnPassant: coup.flags.includes('e'),
        color: coup.color,
      })
      yield { fenBefore, fenAfter: echiquier.fen(), coup, autre, motifs }
    }
  }
}

function expliquer(
  locale: Locale,
  i: number,
  cas: ReturnType<typeof coups> extends Generator<infer T> ? T : never,
) {
  const { coup, fenBefore, fenAfter, motifs } = cas
  // Le remède rejoue la recherche de motifs : un coup sur cinq suffit.
  const autre = i % 5 === 1 ? cas.autre : null
  return explainMove({
    locale,
    san: coup.san,
    fenBefore,
    fenAfter,
    quality: QUALITES[i % QUALITES.length]!,
    scoreBefore: { type: 'cp', value: 0 },
    scoreAfter:
      i % 5 === 0 ? { type: 'mate', value: 3 } : { type: 'cp', value: (i % 7) * 90 - 270 },
    winLoss: 12,
    mover: coup.color,
    lecteur: i % 2 === 0 ? 'w' : 'b',
    motifs,
    bestSan: autre,
    bestLine: autre ? [autre, 'Nf6', 'O-O'] : [],
    openingName: i % 4 === 0 ? 'XYZ' : null,
  })
}

const cases = (texte: string) => [...new Set(texte.match(/[a-h][1-8]/g) ?? [])].sort().join(' ')

const VUES = [...coups()]

describe('les tables de phrases', () => {
  before(async () => {
    for (const langue of LANGUES_A_TABLE) {
      const { table } = (await import(`../src/phrases/${langue}.ts`)) as { table: TableDePhrases }
      tables.set(langue, table)
      enregistrerPhrases(langue, table)
    }
  })

  it('ont toutes les phrases, avec les mêmes trous et des formes connues', () => {
    const trous = (modele: string) =>
      [...new Set([...modele.matchAll(/\{(\w+)/g)].map((trouve) => trouve[1]))].sort().join()
    const reference = tables.get('es')!
    for (const [langue, table] of tables) {
      for (const cle of CLES_DE_PHRASE) {
        const modele = table.phrases[cle]
        assert.ok(modele?.trim(), `${langue} ${cle} manque`)
        for (const [, forme] of modele.matchAll(/\|(\w+)\}/g)) {
          const minuscule = forme!.charAt(0).toLowerCase() + forme!.slice(1)
          assert.ok(table.formes[minuscule], `${langue} ${cle} réclame la forme ${forme}`)
        }
        // « {n} pièces » se passe de nombre là où le pluriel en dépendrait.
        if (cle.startsWith('fork')) continue
        assert.equal(trous(modele), trous(reference.phrases[cle]), `${langue} ${cle}`)
      }
    }
  })

  it('composent chaque explication sans trou, sans oublier une case', () => {
    for (const [i, cas] of VUES.entries()) {
      const fr = expliquer('fr', i, cas)
      const espagnol = expliquer('es', i, cas)
      for (const langue of LANGUES_A_TABLE) {
        const dite = expliquer(langue, i, cas)
        const texte = [dite.headline, ...dite.body, dite.speech].join('\n')
        assert.doesNotMatch(texte, /[{}|]|undefined|\bnull\b| {2}/, `${langue} ${cas.coup.san}`)
        assert.doesNotMatch(texte, /\b(the|your|with|pawn|knight|cavalier)\b/i, texte)
        assert.equal(dite.body.length, fr.body.length)
        // Au moins celles du français, et les mêmes d'une table à l'autre.
        const citees = cases(dite.body.join(' '))
        for (const une of cases(fr.body.join(' ')).split(' ')) {
          assert.ok(citees.includes(une), `${langue} oublie ${une} : ${texte}`)
        }
        assert.equal(citees, cases(espagnol.body.join(' ')), `${langue} ${texte}`)
      }
    }
  })

  it('couvrent l’anglais, qui lisait trente motifs en français', () => {
    for (const [i, cas] of VUES.entries()) {
      const texte = expliquer('en', i, cas).body.join('\n')
      assert.doesNotMatch(texte, /[{}|]| {2}|[àâéèêô]|\b(le|la|une|ton|pion|roi|en)\b/i, texte)
    }
  })

  it('écrivent les coups avec les lettres du pays', () => {
    assert.equal(localiseSan('Nf3', 'es'), 'Cf3')
    assert.equal(localiseSan('Kxd5+', 'ru'), 'Крxd5+')
    assert.equal(localiseSan('e8=Q', 'de'), 'e8=D')
    assert.equal(localiseSan('O-O-O', 'pl'), 'O-O-O')
    assert.equal(localiseSan('Nf3', 'zh'), 'Nf3')
    assert.equal(localiseSan('Bc4', 'cs'), 'Sc4')
    assert.equal(localiseSan('Kxd5+', 'uk'), 'Крxd5+')
    assert.equal(localiseSan('Nf3', 'es', 'figurine'), '♘f3')
  })

  it('disent un coup et sa raison', () => {
    assert.equal(describeMoveInWords('Rg2+', 'es'), 'la torre va a g2, con jaque')
    assert.equal(
      describeMoveInWords('exd8=N#', 'de'),
      'der Bauer schlägt auf d8 und wird zum Springer, und das ist Schachmatt',
    )
    const fen = 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3'
    for (const langue of LANGUES_A_TABLE) {
      const dite = pourquoiCeCoup(fen, 'f1b5', langue)
      assert.equal(cases(dite ?? ''), 'b5 c6', langue)
    }
    assert.equal(
      phrase('ru', 'hangingPiece.gain', { p: 'r', c: 'a1', points: 5 }),
      'Ладья соперника на a1 под боем: можно выиграть 5 очков материала.',
    )
  })

  it('ne se trompent pas de camp', () => {
    // Tour noire en e8, roi blanc à découvert : le lecteur est tour à tour
    // celui à qui le motif profite et celui à qui il nuit.
    const board = new Chess('4r1k1/5ppp/8/8/8/2N5/5PPP/4K3 w - - 0 1')
    const dire = (locale: Locale, id: MotifId, lecteur: 'w' | 'b', detail = {}) =>
      motifCopy(id, locale)!.sentence(
        { id, side: 'b', squares: ['c3', 'e1', 'g1'], weight: 1, detail },
        { board, locale, mover: 'b', lecteur, san: 'Rxc3', quality: 'good' },
      )
    const prise = { piece: 'n', gain: 300 }
    assert.match(dire('fr', 'hangingPiece', 'b', prise), /^Le cavalier adverse/)
    assert.match(dire('fr', 'hangingPiece', 'w', prise), /^Ton cavalier en c3 est en danger/)
    assert.match(dire('en', 'hangingPiece', 'w', prise), /^Your knight on c3/)
    assert.match(dire('fr', 'fork', 'b'), /tout sauver/)
    assert.doesNotMatch(dire('fr', 'fork', 'w'), /tout sauver/)
    assert.match(dire('fr', 'exposedKing', 'w'), /^Ton roi/)
    assert.match(dire('en', 'exposedKing', 'w'), /^Your king/)
    // Le mauvais fou est celui du camp d'en face.
    assert.match(dire('fr', 'badBishop', 'w'), /tes pions/)
    assert.match(dire('fr', 'badBishop', 'b'), /ses pions/)
    assert.match(dire('en', 'badBishop', 'w'), /your pawns/)
    assert.match(dire('es', 'badBishop', 'w'), /tus peones/)
    assert.match(dire('fr', 'wrongBishop', 'w'), /ton fou/)
    assert.match(dire('fr', 'development', 'w'), /^Il te reste/)
    assert.match(dire('fr', 'development', 'b'), /^L'adversaire/)
    for (const langue of LANGUES_A_TABLE) {
      for (const id of [
        'hangingPiece',
        'fork',
        'exposedKing',
        'badBishop',
        'development',
      ] as const) {
        assert.notEqual(dire(langue, id, 'w', prise), dire(langue, id, 'b', prise), langue + id)
      }
    }
  })
})
