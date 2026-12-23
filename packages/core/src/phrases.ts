/**
 * Les phrases du coach dans les langues qui n'ont pas leur propre code.
 *
 * `explain.ts` rédige le français et l'anglais dans le code : accords, articles
 * contractés, possessifs. Recopier ce code pour dix-huit langues de plus, avec leurs
 * déclinaisons et leurs suffixes, l'aurait rendu illisible. Une langue ajoutée
 * est donc une **table** : des phrases entières, et pour chaque pièce les formes
 * que ces phrases réclament.
 *
 * ── Comment s'écrit une phrase ──────────────────────────────────────────────
 *
 *  - `{c}` reçoit une valeur telle quelle : une case, un coup, un nombre ;
 *  - `{p|acc}` reçoit la pièce `p` dans sa forme `acc`, prise dans `formes` ;
 *  - `{p|Acc}` est la même, en capitale, pour ouvrir une phrase.
 *
 * Une « forme » est ce que la langue veut qu'elle soit : un cas du russe, un
 * suffixe du turc, un participe accordé de l'espagnol. Le code n'en connaît
 * aucune, il ne fait que chercher.
 *
 * Quand une phrase change selon le lecteur, elle existe deux fois : `.toi` si
 * elle parle de ses pièces, `.lui` si elle parle de celles d'en face.
 *
 * ── Pourquoi une table à part et pas le dictionnaire ────────────────────────
 *
 * Ces phrases se composent dans le cœur, qui ne dépend d'aucun dictionnaire. Le
 * site charge la table avec la langue et la dépose ici (`enregistrerPhrases`) ;
 * une langue sans table, ou pas encore chargée, lit le coach en anglais.
 *
 * Ce module n'importe rien : il entre dans le paquet commun de chaque page,
 * qui n'a pas à porter les règles du jeu pour autant.
 */

/** Les langues du coach qui passent par une table, dans l'ordre du registre. */
export const LANGUES_A_TABLE = [
  'es',
  'de',
  'it',
  'pt',
  'nl',
  'pl',
  'ru',
  'tr',
  'hi',
  'zh',
  'ja',
  'ar',
  'ko',
  'uk',
  'vi',
  'id',
  'cs',
  'sv',
] as const

export type LangueATable = (typeof LANGUES_A_TABLE)[number]

/** Une langue dans laquelle le cœur sait écrire. */
export type Locale = 'fr' | 'en' | LangueATable

type Piece = 'p' | 'n' | 'b' | 'r' | 'q' | 'k'

/** Une forme par pièce, et `x` pour « la pièce » quand on ignore laquelle. */
export type FormesDePiece = Record<Piece | 'x', string>

/** Raccourci d'écriture des tables : pion, cavalier, fou, tour, dame, roi, pièce. */
export function formes(
  p: string,
  n: string,
  b: string,
  r: string,
  q: string,
  k: string,
  x: string,
): FormesDePiece {
  return { p, n, b, r, q, k, x }
}

export const CLES_DE_PHRASE = [
  // Briques : une pièce sur sa case, et les conjonctions des listes.
  'cible',
  'avec',
  'defenseur',
  'et',
  'ou',
  // Pourquoi un coup proposé marche.
  'pourquoi.deux',
  'pourquoi.un',
  'pourquoi.defendu',
  // Un coup en toutes lettres.
  'mots.petitRoque',
  'mots.grandRoque',
  'mots.va',
  'mots.prend',
  'mots.promotion',
  'mots.echec',
  'mots.mat',
  // Motifs.
  'hangingPiece.toi',
  'hangingPiece.lui',
  'hangingPiece.gain',
  'hangingPiece.perte',
  'fork',
  'fork.subie',
  'pin.absolu',
  'pin',
  'skewer',
  'discoveredAttack.echec',
  'discoveredAttack',
  'doubleCheck',
  'removingTheDefender',
  'overloadedPiece',
  'trappedPiece',
  'backRankMate',
  'smotheredMate',
  'mateIn1.toi',
  'mateIn1.lui',
  'mateIn.toi',
  'mateIn.lui',
  'mateThreat.toi',
  'mateThreat.lui',
  'sacrifice.perdant',
  'sacrifice.gagnant',
  'sacrifice',
  'promotion',
  'underPromotion',
  'enPassant',
  'passedPawn',
  'protectedPassedPawn',
  'isolatedPawn',
  'doubledPawns',
  'backwardPawn',
  'outpost',
  'bishopPair.toi',
  'bishopPair.lui',
  'badBishop.toi',
  'badBishop.lui',
  'openFile.toi',
  'openFile.lui',
  'semiOpenFile',
  'seventhRank',
  'exposedKing',
  'exposedKing.subi',
  'kingSafety.toi',
  'kingSafety.lui',
  'development',
  'development.adverse',
  'centreControl.toi',
  'centreControl.lui',
  'oppositeCastling',
  'fianchetto',
  'opposition.toi',
  'opposition.lui',
  'rookBehindPasser.toi',
  'rookBehindPasser.lui',
  'wrongBishop.toi',
  'wrongBishop.lui',
  'kingActivity',
  'zugzwang',
  'blockade',
  'spaceAdvantage.toi',
  'spaceAdvantage.lui',
  'xRayAttack',
  // L'explication d'un coup.
  'connu',
  'mieux',
  'exemple',
  'suite.tuJoues',
  'suite.ilJoue',
  'suite.tuReponds',
  'suite.ilRepond',
  'cetaitMat',
  'ceCoupPrend',
  'titre.brilliant',
  'titre.great',
  'titre.best',
  'titre.excellent',
  'titre.good',
  'titre.book',
  'titre.forced',
  'titre.inaccuracy',
  'titre.mistake',
  'titre.miss',
  'titre.blunder',
  'verdict.brilliant',
  'verdict.great',
  'verdict.best',
  'verdict.excellent',
  'verdict.good',
  'verdict.book',
  'verdict.forced',
  'verdict.inaccuracy',
  'verdict.mistake',
  'verdict.miss',
  'verdict.blunder',
  'apres.blancGagne',
  'apres.blancMieux',
  'apres.blancLeger',
  'apres.egal',
  'apres.noirLeger',
  'apres.noirMieux',
  'apres.noirGagne',
  'apres.matBlanc',
  'apres.matNoir',
  // Un coup calme.
  'roque.petit.toi',
  'roque.petit.lui',
  'roque.grand.toi',
  'roque.grand.lui',
  'attaque.toi',
  'attaque.lui',
  'centre.toi',
  'centre.lui',
  'protege.toi',
  'protege.lui',
  'reste.un.toi',
  'reste.un.lui',
  'reste.toi',
  'reste.lui',
  'ouvreLeFou.toi',
  'ouvreLeFou.lui',
  'attente',
  'soutien.toi',
  'soutien.lui',
  'avance',
  'prepare',
  'colonneLibre.toi',
  'colonneLibre.lui',
  // Une prise.
  'prise.toi',
  'prise.lui',
  'sansReprise.toi',
  'sansReprise.lui',
  'echange.toi',
  'echange.lui',
  'change.toi',
  'change.lui',
  // Le bilan de la partie.
  'bilan.ouverture',
  'bilan.remarquables',
  'bilan.phase.opening',
  'bilan.phase.middlegame',
  'bilan.phase.endgame',
  'bilan.titre.tresHaut',
  'bilan.titre.belle',
  'bilan.titre.inegale',
  'bilan.titre.sansGaffe',
  'bilan.titre.progres',
  'bilan.conseil.enPrise',
  'bilan.conseil.fourchette',
  'bilan.conseil.clouage',
  'bilan.conseil.couloir',
  'bilan.conseil.ralentir',
  'bilan.conseil.calcul',
  'bilan.conseil.continuer',
] as const

export type CleDePhrase = (typeof CLES_DE_PHRASE)[number]

export interface TableDePhrases {
  /** Lettres des pièces dans la notation du pays ; `null` : celles de l'anglais. */
  lettres: Record<'N' | 'B' | 'R' | 'Q' | 'K', string> | null
  formes: Record<string, FormesDePiece>
  /**
   * « 3 points », selon le pluriel de la langue (`Intl.PluralRules`). Seule
   * `other` est obligatoire ; `{n}` y est le nombre.
   */
  points: { one?: string; two?: string; few?: string; many?: string; other: string }
  phrases: Record<CleDePhrase, string>
}

/**
 * Les motifs que l'anglais n'avait jamais reçus.
 *
 * Trente phrases de motif n'existaient qu'en français, et le repli les rendait
 * telles quelles : une analyse en anglais — et donc dans trente-neuf autres
 * langues — glissait « Mat étouffé : le roi est prisonnier… » entre deux
 * phrases anglaises.
 */
const ANGLAIS: Partial<Record<CleDePhrase, string>> = {
  // Les versions « d'en face » : l'anglais disait « your rook » de la tour adverse.
  cible: '{p|the} on {c}',
  et: ' and ',
  ou: ' or ',
  'hangingPiece.lui': 'Their {p|nu} on {c} is left undefended: {points} to be won.',
  'hangingPiece.perte': 'Your {p|nu} on {c} is under attack: {points} at stake.',
  'exposedKing.subi': 'Your king on {c} is exposed. Get it to safety before you attack.',
  'development.adverse':
    'Your opponent still has {n} pieces on their starting squares ({cases}). Open the game before they come out.',
  'roque.petit.lui':
    'Their king tucks away on the kingside behind its pawns, and the rook joins the game through the centre.',
  'roque.grand.lui':
    'Their king tucks away on the queenside behind its pawns, and the rook joins the game through the centre.',
  'centre.lui':
    'This takes control of {cases} in the centre: space decides how freely their pieces move.',
  'protege.lui': 'Their {p|nu} on {c} now defends {x}.',
  'reste.un.lui': 'Another piece in play for them. One is still at home.',
  'reste.lui':
    'Another piece in play for them. {n} are still at home: an attack with two pieces almost never works.',
  'ouvreLeFou.lui':
    'This opens the diagonal: their bishop can come to {c} and rake the long diagonal from safety.',
  'soutien.lui': 'Their pawn on {c} supports another on {d}: connected pawns hold each other up.',
  'colonneLibre.lui':
    'The {c}-file is clear in front of their rook: that is where it is worth most.',
  // Les motifs, en entier.
  removingTheDefender:
    'Removing the defender: the capture on {c} takes away the guard of {cases}, which can now be taken.',
  overloadedPiece:
    '{p|The} on {c} is overloaded: it defends {cases} at the same time. Attack one, and the other falls.',
  trappedPiece: '{p|The} on {c} is trapped: every escape square is covered. It is doomed.',
  smotheredMate:
    'Smothered mate: the king is boxed in by its own pieces, and the knight jumps over every defence.',
  'mateIn1.toi': 'There is a mate in one, and it is yours.',
  'mateIn1.lui': 'Careful: your opponent has a mate in one.',
  'mateIn.toi': 'You have a forced mate in {n}{ligne}.',
  'mateIn.lui': 'Your opponent has a forced mate in {n}{ligne}.',
  'mateThreat.toi': 'You are threatening mate: if your opponent does not parry it, it is over.',
  'mateThreat.lui': 'You are facing a mate threat: it has to be parried right away.',
  'sacrifice.perdant':
    'Sacrifice on {c}: {points} given up, and nothing in return. The engine sees no attack and no open line worth that loss.',
  'sacrifice.gagnant':
    'Sacrifice on {c}: {points} given up, and well worth it. What the position gives back outweighs the piece.',
  sacrifice:
    'Sacrifice on {c}: {points} given up to gain something elsewhere: time, open lines, an exposed king.',
  promotion: 'The pawn reaches {c} and becomes a queen.',
  underPromotion: 'Underpromotion to a {p|nu}: a queen would not do here.',
  enPassant: 'En passant: {c} captures the pawn that had just advanced two squares.',
  protectedPassedPawn:
    '**Protected** passed pawn on {c}: backed by another pawn, it is one of the best assets there is.',
  isolatedPawn:
    'Isolated pawn on {c}: no friendly pawn can ever defend it. It is a long-term target.',
  doubledPawns: 'Doubled pawns on {c}: they block each other.',
  backwardPawn:
    'Backward pawn on {c}: no pawn can support it any more, and the square in front of it is covered.',
  'bishopPair.toi':
    'You have the bishop pair: open the position, they will be worth more and more.',
  'bishopPair.lui':
    'Your opponent has the bishop pair: keep the position closed, or they will be worth more and more.',
  'badBishop.toi': 'Bad bishop on {c}: your pawns sit on the squares of its colour and smother it.',
  'badBishop.lui':
    'Bad bishop on {c}: their pawns sit on the squares of its colour and smother it.',
  'openFile.toi': 'Your rook on {c} holds an open file, its ideal place.',
  'openFile.lui': 'Their rook on {c} holds an open file, its ideal place.',
  semiOpenFile: 'Half-open file for the rook on {c}: the enemy pawn on that file is a target.',
  'kingSafety.toi': 'Your king is safe: you can play on the wings without worry.',
  'kingSafety.lui': 'The enemy king is safe: a direct attack on it will be costly.',
  development:
    '{n} pieces are still on their starting squares ({cases}). Bring them out before you attack.',
  'centreControl.toi': 'You control the centre: your pieces have more squares than theirs.',
  'centreControl.lui':
    'Your opponent controls the centre: their pieces have more squares than yours.',
  oppositeCastling:
    'Opposite-side castling: push your pawns at the enemy king and count the tempi. It is a race.',
  'opposition.toi': 'You have the opposition: your opponent’s king has to give ground.',
  'opposition.lui': 'Your opponent has the opposition: your king will have to give ground.',
  'rookBehindPasser.toi':
    'Your rook on {c} stands behind the passed pawn, exactly where it belongs.',
  'rookBehindPasser.lui':
    'Their rook on {c} stands behind the passed pawn, exactly where it belongs.',
  'wrongBishop.toi':
    'Wrong-coloured bishop: yours does not control the promotion square, so the endgame is a theoretical draw.',
  'wrongBishop.lui':
    'Wrong-coloured bishop: theirs does not control the promotion square, so the endgame is a theoretical draw.',
  kingActivity: 'In the endgame, walk your king forward: it is worth an extra minor piece.',
  zugzwang: 'Zugzwang: the opponent has to move, and every move makes things worse.',
  blockade: 'Blockade on {c}: the enemy passed pawn is stopped dead.',
  'spaceAdvantage.toi': 'You have more space: avoid trades, your opponent is short of squares.',
  'spaceAdvantage.lui':
    'Your opponent has more space: look for trades, your pieces are short of squares.',
  xRayAttack: 'X-ray attack on {cases}.',
}

const tables = new Map<
  Locale,
  Pick<TableDePhrases, 'formes' | 'points'> & {
    lettres: TableDePhrases['lettres']
    phrases: Partial<Record<CleDePhrase, string>>
  }
>([
  [
    'en',
    {
      lettres: null,
      formes: {
        nu: formes('pawn', 'knight', 'bishop', 'rook', 'queen', 'king', 'piece'),
        the: formes(
          'the pawn',
          'the knight',
          'the bishop',
          'the rook',
          'the queen',
          'the king',
          'the piece',
        ),
      },
      points: { one: '{n} point of material', other: '{n} points of material' },
      phrases: ANGLAIS,
    },
  ],
])

/** Dépose la table d'une langue. À appeler une fois, quand elle est chargée. */
export function enregistrerPhrases(langue: LangueATable, table: TableDePhrases): void {
  tables.set(langue, table)
}

/**
 * La langue dans laquelle le coach écrira vraiment.
 *
 * C'est l'anglais tant que la table n'est pas arrivée. La voix le demande : une
 * phrase restée en anglais ne doit pas partir chez une voix espagnole.
 */
export function langueDuCoach(locale: Locale): Locale {
  return locale === 'fr' || tables.has(locale) ? locale : 'en'
}

/** Les lettres de pièces de cette langue, ou `null` si ce sont celles de l'anglais. */
export function lettresDeLaTable(locale: Locale): TableDePhrases['lettres'] {
  return tables.get(locale)?.lettres ?? null
}

/**
 * Compose une phrase, ou rend `null` si cette langue ne l'a pas.
 *
 * `null` et non un texte de secours : l'appelant a sa propre version anglaise
 * ou française sous la main, et c'est elle qui sert alors.
 *
 * La variable `points` est réservée : on lui donne un nombre, elle s'écrit
 * « 3 points de matériel » avec le pluriel de la langue.
 */
export function phrase(
  locale: Locale,
  cle: CleDePhrase,
  variables: Record<string, string | number> = {},
): string | null {
  const table = tables.get(locale)
  const modele = table?.phrases[cle]
  if (!table || modele === undefined) return null

  return modele.replace(/\{(\w+)(?:\|(\w+))?\}/gu, (trou, nom: string, forme?: string) => {
    const valeur = variables[nom]
    if (valeur === undefined) return trou
    if (nom === 'points') return ecrirePoints(locale, table.points, Number(valeur))
    if (forme === undefined) return String(valeur)

    const directe = table.formes[forme]
    if (directe) return directe[valeur as Piece] ?? directe.x
    const minuscule = table.formes[forme.charAt(0).toLowerCase() + forme.slice(1)]
    if (!minuscule) return trou
    const mot = minuscule[valeur as Piece] ?? minuscule.x
    // La capitale turque de « i » est « İ », pas « I ».
    return mot.charAt(0).toLocaleUpperCase(locale) + mot.slice(1)
  })
}

function ecrirePoints(locale: Locale, points: TableDePhrases['points'], n: number): string {
  const regle = new Intl.PluralRules(locale).select(n)
  const modele = (points as Record<string, string | undefined>)[regle] ?? points.other
  return modele.replace('{n}', String(n))
}

/** « a, b et c » : une énumération avec la conjonction de la langue. */
export function enumerer(locale: Locale, elements: string[], cle: 'et' | 'ou'): string | null {
  const liaison = phrase(locale, cle)
  return liaison === null ? null : elements.join(liaison)
}
