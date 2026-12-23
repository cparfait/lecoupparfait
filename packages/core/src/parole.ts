/**
 * Ce qui se dit à voix haute, et dans quelle langue.
 *
 * La notation d'échecs n'est pas du texte : « Cf3 », « ?! » ou « # » ne se
 * prononcent pas, et chaque langue a ses mots pour les remplacer. Ce fichier
 * tient ces mots — un vocabulaire par langue — et les deux fonctions qui s'en
 * servent : `sanToSpeech` pour un coup seul, `textePourLaVoix` pour un coup
 * cité au milieu d'une phrase.
 *
 * ── Pourquoi plus de langues ici que dans `explain.ts` ──────────────────────
 *
 * Les explications du coach sont rédigées en français et en anglais, et c'est
 * `Locale` qui le dit. La voix, elle, lit aussi l'interface et les leçons, qui
 * existent en davantage de langues. Ajouter une langue ici ne prétend donc pas
 * que le coach sait l'écrire : seulement qu'on sait y dire un coup.
 *
 * `scripts/install-piper.mjs` liste les voix du serveur. Une langue de ce
 * fichier peut ne pas y avoir la sienne (le turc, le japonais) : la voix du
 * navigateur lit alors, avec ces mêmes mots.
 */

import type { PieceSymbol } from 'chess.js'
import { PIECE_NAMES, SAN_LETTER_EN, SAN_LETTER_FR } from './board.ts'

export const LANGUES_PARLEES = [
  'fr',
  'en',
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

export type LangueParlee = (typeof LANGUES_PARLEES)[number]

export function estParlee(langue: string): langue is LangueParlee {
  return (LANGUES_PARLEES as readonly string[]).includes(langue)
}

interface Vocabulaire {
  /** Lettre de chaque pièce dans la notation de cette langue. */
  lettres: Record<PieceSymbol, string>
  pieces: Record<PieceSymbol, string>
  prend: string
  promotion: string
  echec: string
  mat: string
  petitRoque: string
  grandRoque: string
  /** Les annotations : `?!`, `!!`, `??`, `?` et `!`. */
  imprecision: string
  brillant: string
  grosseErreur: string
  erreur: string
  tresBon: string
  /** Le signe moins d'une évaluation. */
  moins: string
  /**
   * Le nom des colonnes, quand la lettre latine se lirait mal.
   *
   * Une voix russe lit « c 5 » à l'anglaise, « si piat' », alors qu'un joueur
   * russe dit « tsé ». Le portugais, lui, prend « e » pour la conjonction et
   * l'avale en « i ». Vérifié sur les phonèmes d'espeak-ng, celui de Piper.
   */
  colonnes?: Record<string, string>
  /** Phrase d'essai des préférences. */
  essai: string
}

const lettres = (
  k: string,
  q: string,
  r: string,
  b: string,
  n: string,
): Record<PieceSymbol, string> => ({ p: '', k, q, r, b, n })

const pieces = (
  p: string,
  n: string,
  b: string,
  r: string,
  q: string,
  k: string,
): Record<PieceSymbol, string> => ({ p, n, b, r, q, k })

function nomsDuCoeur(locale: 'fr' | 'en'): Record<PieceSymbol, string> {
  const nom = (piece: PieceSymbol) => PIECE_NAMES[piece][locale]
  return pieces(nom('p'), nom('n'), nom('b'), nom('r'), nom('q'), nom('k'))
}

const VOCABULAIRE: Record<LangueParlee, Vocabulaire> = {
  fr: {
    lettres: SAN_LETTER_FR,
    pieces: nomsDuCoeur('fr'),
    prend: 'prend en',
    promotion: 'promu en dame',
    echec: 'échec',
    mat: 'échec et mat',
    petitRoque: 'petit roque',
    grandRoque: 'grand roque',
    imprecision: 'imprécision',
    brillant: 'coup brillant',
    grosseErreur: 'grosse erreur',
    erreur: 'erreur',
    tresBon: 'très bon coup',
    moins: 'moins',
    essai: 'Cavalier f 3. Excellent coup : tu développes une pièce et tu contrôles le centre.',
  },
  en: {
    lettres: SAN_LETTER_EN,
    pieces: nomsDuCoeur('en'),
    prend: 'takes on',
    promotion: 'promotes to queen',
    echec: 'check',
    mat: 'checkmate',
    petitRoque: 'kingside castles',
    grandRoque: 'queenside castles',
    imprecision: 'inaccuracy',
    brillant: 'brilliant move',
    grosseErreur: 'blunder',
    erreur: 'mistake',
    tresBon: 'very good move',
    moins: 'minus',
    essai: 'Knight f 3. Excellent move: you develop a piece and control the centre.',
  },
  es: {
    lettres: lettres('R', 'D', 'T', 'A', 'C'),
    pieces: pieces('peón', 'caballo', 'alfil', 'torre', 'dama', 'rey'),
    prend: 'captura en',
    promotion: 'corona dama',
    echec: 'jaque',
    mat: 'jaque mate',
    petitRoque: 'enroque corto',
    grandRoque: 'enroque largo',
    imprecision: 'imprecisión',
    brillant: 'jugada brillante',
    grosseErreur: 'error grave',
    erreur: 'error',
    tresBon: 'muy buena jugada',
    moins: 'menos',
    essai: 'Caballo f 3. Excelente jugada: desarrollas una pieza y controlas el centro.',
  },
  de: {
    lettres: lettres('K', 'D', 'T', 'L', 'S'),
    pieces: pieces('Bauer', 'Springer', 'Läufer', 'Turm', 'Dame', 'König'),
    prend: 'schlägt auf',
    promotion: 'wird zur Dame',
    echec: 'Schach',
    mat: 'Schachmatt',
    petitRoque: 'kurze Rochade',
    grandRoque: 'lange Rochade',
    imprecision: 'Ungenauigkeit',
    brillant: 'brillanter Zug',
    grosseErreur: 'grober Fehler',
    erreur: 'Fehler',
    tresBon: 'sehr guter Zug',
    moins: 'minus',
    essai:
      'Springer f 3. Ausgezeichneter Zug: Du entwickelst eine Figur und kontrollierst das Zentrum.',
  },
  it: {
    lettres: lettres('R', 'D', 'T', 'A', 'C'),
    pieces: pieces('pedone', 'cavallo', 'alfiere', 'torre', 'donna', 're'),
    prend: 'prende in',
    promotion: 'promuove a donna',
    echec: 'scacco',
    mat: 'scacco matto',
    petitRoque: 'arrocco corto',
    grandRoque: 'arrocco lungo',
    imprecision: 'imprecisione',
    brillant: 'mossa brillante',
    grosseErreur: 'errore grave',
    erreur: 'errore',
    tresBon: 'ottima mossa',
    moins: 'meno',
    essai: 'Cavallo f 3. Ottima mossa: sviluppi un pezzo e controlli il centro.',
  },
  pt: {
    lettres: lettres('R', 'D', 'T', 'B', 'C'),
    pieces: pieces('peão', 'cavalo', 'bispo', 'torre', 'dama', 'rei'),
    prend: 'captura em',
    promotion: 'promove a dama',
    echec: 'xeque',
    mat: 'xeque-mate',
    petitRoque: 'roque pequeno',
    grandRoque: 'roque grande',
    imprecision: 'imprecisão',
    brillant: 'lance brilhante',
    grosseErreur: 'erro grave',
    erreur: 'erro',
    tresBon: 'lance muito bom',
    moins: 'menos',
    colonnes: { a: 'á', e: 'é' },
    essai: 'Cavalo f 3. Excelente lance: você desenvolve uma peça e controla o centro.',
  },
  nl: {
    lettres: lettres('K', 'D', 'T', 'L', 'P'),
    pieces: pieces('pion', 'paard', 'loper', 'toren', 'dame', 'koning'),
    prend: 'slaat op',
    promotion: 'promoveert tot dame',
    echec: 'schaak',
    mat: 'schaakmat',
    petitRoque: 'korte rokade',
    grandRoque: 'lange rokade',
    imprecision: 'onnauwkeurigheid',
    brillant: 'briljante zet',
    grosseErreur: 'grote fout',
    erreur: 'fout',
    tresBon: 'zeer goede zet',
    moins: 'min',
    essai: 'Paard f 3. Uitstekende zet: je ontwikkelt een stuk en beheerst het centrum.',
  },
  pl: {
    lettres: lettres('K', 'H', 'W', 'G', 'S'),
    pieces: pieces('pion', 'skoczek', 'goniec', 'wieża', 'hetman', 'król'),
    prend: 'bije na',
    promotion: 'promocja na hetmana',
    echec: 'szach',
    mat: 'szach i mat',
    petitRoque: 'krótka roszada',
    grandRoque: 'długa roszada',
    imprecision: 'niedokładność',
    brillant: 'genialny ruch',
    grosseErreur: 'gruby błąd',
    erreur: 'błąd',
    tresBon: 'bardzo dobry ruch',
    moins: 'minus',
    essai: 'Skoczek f 3. Znakomity ruch: rozwijasz figurę i kontrolujesz centrum.',
  },
  ru: {
    lettres: lettres('Кр', 'Ф', 'Л', 'С', 'К'),
    pieces: pieces('пешка', 'конь', 'слон', 'ладья', 'ферзь', 'король'),
    prend: 'берёт на',
    promotion: 'превращается в ферзя',
    echec: 'шах',
    mat: 'шах и мат',
    petitRoque: 'короткая рокировка',
    grandRoque: 'длинная рокировка',
    imprecision: 'неточность',
    brillant: 'блестящий ход',
    grosseErreur: 'грубая ошибка',
    erreur: 'ошибка',
    tresBon: 'очень хороший ход',
    moins: 'минус',
    colonnes: { a: 'а', b: 'бэ', c: 'цэ', d: 'дэ', e: 'е', f: 'эф', g: 'жэ', h: 'аш' },
    essai: 'Конь эф 3. Отличный ход: ты развиваешь фигуру и контролируешь центр.',
  },
  tr: {
    lettres: lettres('Ş', 'V', 'K', 'F', 'A'),
    pieces: pieces('piyon', 'at', 'fil', 'kale', 'vezir', 'şah'),
    prend: 'alır',
    promotion: 'vezir olur',
    echec: 'şah',
    mat: 'şah mat',
    petitRoque: 'kısa rok',
    grandRoque: 'uzun rok',
    imprecision: 'isabetsiz hamle',
    brillant: 'parlak hamle',
    grosseErreur: 'büyük hata',
    erreur: 'hata',
    tresBon: 'çok iyi hamle',
    moins: 'eksi',
    essai: 'At f 3. Mükemmel hamle: bir taş geliştiriyor ve merkezi kontrol ediyorsun.',
  },
  // L'hindi et le chinois écrivent les coups avec les lettres anglaises.
  hi: {
    lettres: SAN_LETTER_EN,
    pieces: pieces('प्यादा', 'घोड़ा', 'ऊँट', 'हाथी', 'वज़ीर', 'राजा'),
    prend: 'मारता है',
    promotion: 'वज़ीर बनता है',
    echec: 'शह',
    mat: 'शहमात',
    petitRoque: 'छोटी किलेबंदी',
    grandRoque: 'बड़ी किलेबंदी',
    imprecision: 'अशुद्ध चाल',
    brillant: 'शानदार चाल',
    grosseErreur: 'भारी ग़लती',
    erreur: 'ग़लती',
    tresBon: 'बहुत अच्छी चाल',
    moins: 'माइनस',
    essai: 'घोड़ा f 3. बेहतरीन चाल: आप एक मोहरा विकसित करते हैं और केंद्र पर नियंत्रण रखते हैं।',
  },
  zh: {
    lettres: SAN_LETTER_EN,
    pieces: pieces('兵', '马', '象', '车', '后', '王'),
    prend: '吃',
    promotion: '升变为后',
    echec: '将军',
    mat: '将死',
    petitRoque: '短易位',
    grandRoque: '长易位',
    imprecision: '不精确',
    brillant: '妙着',
    grosseErreur: '严重失误',
    erreur: '失误',
    tresBon: '好棋',
    moins: '负',
    essai: '马 f 3。好棋：你出动了一个棋子，并控制了中心。',
  },
  ja: {
    lettres: SAN_LETTER_EN,
    pieces: pieces('ポーン', 'ナイト', 'ビショップ', 'ルーク', 'クイーン', 'キング'),
    prend: 'テイク',
    promotion: 'クイーンに昇格',
    echec: 'チェック',
    mat: 'チェックメイト',
    petitRoque: '小さいキャスリング',
    grandRoque: '大きいキャスリング',
    imprecision: '不正確',
    brillant: '妙手',
    grosseErreur: '大悪手',
    erreur: 'ミス',
    tresBon: 'とても良い手',
    moins: 'マイナス',
    essai: 'ナイト f 3。良い手です。駒を展開し、中央を押さえます。',
  },
  ar: {
    lettres: SAN_LETTER_EN,
    pieces: pieces('بيدق', 'حصان', 'فيل', 'رخ', 'وزير', 'ملك'),
    prend: 'يأخذ على',
    promotion: 'يترقى إلى وزير',
    echec: 'كش',
    mat: 'كش مات',
    petitRoque: 'تبييت قصير',
    grandRoque: 'تبييت طويل',
    imprecision: 'عدم دقة',
    brillant: 'نقلة رائعة',
    grosseErreur: 'خطأ فادح',
    erreur: 'خطأ',
    tresBon: 'نقلة جيدة جدًا',
    moins: 'ناقص',
    colonnes: { a: 'إيه', b: 'بي', c: 'سي', d: 'دي', e: 'إي', f: 'إف', g: 'جي', h: 'إتش' },
    essai: 'حصان إف 3. نقلة ممتازة: تطوّر قطعة وتسيطر على الوسط.',
  },
  ko: {
    lettres: SAN_LETTER_EN,
    pieces: pieces('폰', '나이트', '비숍', '룩', '퀸', '킹'),
    prend: '잡고',
    promotion: '퀸으로 승진',
    echec: '체크',
    mat: '체크메이트',
    petitRoque: '짧은 캐슬링',
    grandRoque: '긴 캐슬링',
    imprecision: '부정확한 수',
    brillant: '탁월한 수',
    grosseErreur: '큰 실수',
    erreur: '실수',
    tresBon: '아주 좋은 수',
    moins: '마이너스',
    essai: '나이트 f 3. 훌륭한 수입니다. 기물을 전개하고 중앙을 지배합니다.',
  },
  uk: {
    lettres: lettres('Кр', 'Ф', 'Т', 'С', 'К'),
    pieces: pieces('пішак', 'кінь', 'слон', 'тура', 'ферзь', 'король'),
    prend: 'бере на',
    promotion: 'перетворюється на ферзя',
    echec: 'шах',
    mat: 'шах і мат',
    petitRoque: 'коротка рокіровка',
    grandRoque: 'довга рокіровка',
    imprecision: 'неточність',
    brillant: 'блискучий хід',
    grosseErreur: 'груба помилка',
    erreur: 'помилка',
    tresBon: 'дуже добрий хід',
    moins: 'мінус',
    colonnes: { a: 'а', b: 'бе', c: 'це', d: 'де', e: 'е', f: 'еф', g: 'же', h: 'аш' },
    essai: 'Кінь еф 3. Чудовий хід: ти розвиваєш фігуру й контролюєш центр.',
  },
  vi: {
    lettres: SAN_LETTER_EN,
    pieces: pieces('tốt', 'mã', 'tượng', 'xe', 'hậu', 'vua'),
    prend: 'bắt ở',
    promotion: 'phong hậu',
    echec: 'chiếu',
    mat: 'chiếu hết',
    petitRoque: 'nhập thành ngắn',
    grandRoque: 'nhập thành dài',
    imprecision: 'thiếu chính xác',
    brillant: 'nước xuất sắc',
    grosseErreur: 'sai lầm nghiêm trọng',
    erreur: 'sai lầm',
    tresBon: 'nước rất tốt',
    moins: 'trừ',
    essai: 'Mã f 3. Nước rất hay: bạn phát triển một quân và kiểm soát trung tâm.',
  },
  id: {
    lettres: SAN_LETTER_EN,
    pieces: pieces('pion', 'kuda', 'gajah', 'benteng', 'menteri', 'raja'),
    prend: 'makan di',
    promotion: 'promosi menjadi menteri',
    echec: 'skak',
    mat: 'skakmat',
    petitRoque: 'rokade pendek',
    grandRoque: 'rokade panjang',
    imprecision: 'kurang akurat',
    brillant: 'langkah brilian',
    grosseErreur: 'blunder',
    erreur: 'kesalahan',
    tresBon: 'langkah sangat bagus',
    moins: 'minus',
    essai: 'Kuda f 3. Langkah hebat: kamu mengembangkan buah dan menguasai pusat.',
  },
  cs: {
    lettres: lettres('K', 'D', 'V', 'S', 'J'),
    pieces: pieces('pěšec', 'jezdec', 'střelec', 'věž', 'dáma', 'král'),
    prend: 'bere na',
    promotion: 'promění se v dámu',
    echec: 'šach',
    mat: 'šach mat',
    petitRoque: 'malá rošáda',
    grandRoque: 'velká rošáda',
    imprecision: 'nepřesnost',
    brillant: 'skvělý tah',
    grosseErreur: 'hrubá chyba',
    erreur: 'chyba',
    tresBon: 'velmi dobrý tah',
    moins: 'minus',
    essai: 'Jezdec f 3. Výborný tah: vyvíjíš figuru a ovládáš centrum.',
  },
  sv: {
    lettres: lettres('K', 'D', 'T', 'L', 'S'),
    pieces: pieces('bonde', 'springare', 'löpare', 'torn', 'dam', 'kung'),
    prend: 'slår på',
    promotion: 'förvandlas till dam',
    echec: 'schack',
    mat: 'schackmatt',
    petitRoque: 'kort rockad',
    grandRoque: 'lång rockad',
    imprecision: 'onoggrannhet',
    brillant: 'briljant drag',
    grosseErreur: 'grovt fel',
    erreur: 'misstag',
    tresBon: 'mycket bra drag',
    moins: 'minus',
    essai: 'Springare f 3. Utmärkt drag: du utvecklar en pjäs och behärskar centrum.',
  },
}

/** La phrase d'essai de la voix, dans une langue. */
export function phraseDEssai(langue: LangueParlee): string {
  return VOCABULAIRE[langue].essai
}

// ─────────────────────────────────────────────────────────────────────────────
//  Un coup seul
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Notation d'origine d'un coup à prononcer.
 *
 * Les alphabets se disputent quelques lettres, et le roi est toujours dans
 * l'affaire : `R` est la **tour** en anglais et le **roi** en français, en
 * espagnol ou en italien ; `K` est le roi en anglais et la tour en turc. Sur
 * ces lettres, il n'existe aucun moyen de deviner, et se tromper s'entend
 * immédiatement.
 *  - `'en'` — le coup vient de chess.js ou du moteur, format d'échange du
 *    projet. C'est le cas courant, donc la valeur par défaut.
 *  - une autre langue — le coup a déjà été traduit pour l'affichage, et on
 *    relit du texte écrit pour un lecteur de cette langue.
 */
export type SanDialect = LangueParlee

/**
 * Notation épelée pour la synthèse vocale.
 * `Cf3` devient « cavalier f 3 », `O-O` devient « petit roque ».
 */
export function sanToSpeech(san: string, langue: LangueParlee, dialect: SanDialect = 'en'): string {
  const mots = VOCABULAIRE[langue]
  const mate = san.includes('#')
  const check = !mate && san.includes('+')
  const suffixe = mate ? ` ${mots.mat}` : check ? ` ${mots.echec}` : ''

  if (san.startsWith('O-O-O')) return mots.grandRoque + suffixe
  if (san.startsWith('O-O')) return mots.petitRoque + suffixe

  // On essaie d'abord l'alphabet annoncé, les autres ensuite : un `Nf3` anglais
  // resté dans un texte français se lit toujours « cavalier », puisque `N`
  // n'existe pas en notation française.
  const found =
    pieceEnTete(san, VOCABULAIRE[dialect].lettres) ??
    pieceEnTete(san, mots.lettres) ??
    pieceEnTete(san, SAN_LETTER_EN)

  const parts = [mots.pieces[found?.piece ?? 'p']]
  if (san.includes('x')) parts.push(mots.prend)
  // La case d'arrivée est la dernière du coup : « Tad1 » et « e8=D » compris.
  const target = san.match(/[a-h][1-8]/g)?.at(-1)
  if (target) parts.push(epeler(target, mots))
  if (san.includes('=')) parts.push(mots.promotion)
  return parts.join(' ') + suffixe
}

/** Reconnaît la lettre de pièce en tête d'un coup, dans une notation donnée. */
export function pieceEnTete(
  san: string,
  alphabet: Record<PieceSymbol, string>,
): { piece: PieceSymbol; length: number } | null {
  // La plus longue l'emporte : en russe, « Кр » est le roi et « К » le cavalier.
  let meilleur: { piece: PieceSymbol; length: number } | null = null
  for (const [piece, letter] of Object.entries(alphabet) as Array<[PieceSymbol, string]>) {
    if (letter === '' || !san.startsWith(letter)) continue
    if (!meilleur || letter.length > meilleur.length) meilleur = { piece, length: letter.length }
  }
  return meilleur
}

/** Épelle une case : `f3` → « f 3 ». */
function epeler(square: string, mots: Vocabulaire | null): string {
  const file = square[0]!
  return `${mots?.colonnes?.[file] ?? file} ${square[1]!}`
}

// ─────────────────────────────────────────────────────────────────────────────
//  Une phrase entière
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Corrections de prononciation du français.
 *
 * Le vocabulaire des échecs échappe aux règles usuelles du français, et le
 * phonémiseur s'y trompe. Chaque entrée a été **vérifiée sur les phonèmes**
 * produits, pas devinée à l'oreille :
 *
 * | écrit      | avant       | après        |
 * | ---------- | ----------- | ------------ |
 * | `pat`      | `pˈa`       | `pˈat`       |
 * | `clouage`  | `klwˈaʒ`    | `klˈuˈaʒ`    |
 *
 * La colonne de droite s'écrit mal exprès : ce texte n'est jamais affiché, il
 * n'a qu'à **sonner** juste. Pour en ajouter une, faire dire le mot à Piper
 * avec `--debug` et comparer les phonèmes avant et après.
 */
const PRONONCIATION_FR: Array<[RegExp, string]> = [
  // « pat » suivait la règle du t final muet, comme « plat ».
  [/\bpat\b/gi, 'patte'],
  // Le « ou » se fondait en glissante : « klwaj » au lieu de « klou-aj ».
  [/\bclouage\b/gi, 'clou-age'],
  [/\bclouages\b/gi, 'clou-ages'],
]

/**
 * Ce qui ne peut pas toucher un coup.
 *
 * Pas `\b`, qui ne connaît que l'alphabet anglais : il ne voyait ni « Кf3 »
 * dans une phrase russe, ni la fin d'un mot accentué. Et pas « toute lettre »
 * non plus : le chinois colle le coup au mot qui précède, sans espace.
 */
const AVANT = String.raw`(?<![\p{Script=Latin}\p{Script=Cyrillic}\d])`
const APRES = String.raw`(?![\p{Script=Latin}\p{Script=Cyrillic}\d])`

/** Une case isolée : « f6 » collé se lit comme un mot, « f 6 » s'épelle. */
const CASE = new RegExp(`${AVANT}[a-h][1-8]${APRES}`, 'gu')

/**
 * Un coup au milieu d'une phrase, dans l'alphabet de la langue ou en anglais.
 *
 * Lettre de pièce, éventuelle précision de départ, éventuelle prise, case
 * d'arrivée, et le signe d'échec. Les coups de pion simples sont laissés à la
 * règle des cases : « e4 » n'a pas besoin d'être annoncé « pion e 4 » en
 * pleine phrase.
 */
const motifDuCoup = new Map<LangueParlee, RegExp>()
function coupDansLaPhrase(langue: LangueParlee): RegExp {
  let motif = motifDuCoup.get(langue)
  if (!motif) {
    const alphabet = [
      ...Object.values(VOCABULAIRE[langue].lettres),
      ...Object.values(SAN_LETTER_EN),
    ].filter(Boolean)
    const choix = [...new Set(alphabet)].sort((a, b) => b.length - a.length).join('|')
    motif = new RegExp(`${AVANT}(?:${choix})[a-h]?[1-8]?x?[a-h][1-8](?:[+#]|${APRES})`, 'gu')
    motifDuCoup.set(langue, motif)
  }
  return motif
}

/**
 * Prépare un texte pour la synthèse vocale.
 *
 * Les symboles d'échecs et le balisage Markdown se prononcent très mal :
 * « ?! » devient « point d'interrogation point d'exclamation », et « ** » se
 * lit « astérisque astérisque ». On les remplace ou on les supprime.
 *
 * `langue` est celle **du texte**, pas celle de l'interface : ce sont les mots
 * qu'on va glisser dedans. Ils étaient français quelle que soit la phrase, et
 * une voix anglaise lisait « petit roque » au milieu d'une phrase anglaise.
 *
 * Une langue sans vocabulaire est simplement débarrassée de ses symboles :
 * mieux vaut une annotation tue qu'un mot anglais dans une phrase suédoise.
 */
export function textePourLaVoix(text: string, langue: string): string {
  const mots = estParlee(langue) ? VOCABULAIRE[langue] : null
  const dire = (mot: string | undefined) => (mot ? `, ${mot},` : ',')

  let out = text.replace(/\*\*/g, '').replace(/[«»"]/g, '')

  // Un coup écrit en toutes lettres au milieu d'une phrase — « Mieux valait
  // Cf3 » — est épelé « cé eff trois ». On le confie au traducteur des
  // annonces, qui en fait « cavalier f 3 ».
  //
  // Ces phrases sont écrites pour être lues : les coups qu'elles citent sont
  // déjà dans la notation du lecteur. Le préciser est indispensable sur le
  // roi — « Rxd5 » se lisait « tour prend en d 5 », la seule lettre que les
  // deux notations se disputent.
  //
  // Les annotations qui suivent un coup passent d'abord : elles se
  // reconnaissent à la case qu'elles touchent.
  out = out
    .replace(/\?!/g, dire(mots?.imprecision))
    .replace(/!!/g, dire(mots?.brillant))
    .replace(/\?\?/g, dire(mots?.grosseErreur))
    // Les simples se confondent avec la ponctuation. Le français met une espace
    // avant « ? » et « ! », si bien que « qu'est-ce qu'il attaque ? » était lu
    // « qu'est-ce qu'il attaque, erreur » et « Bravo ! » devenait « Bravo, très
    // bon coup ». On n'annote donc que ce qui suit immédiatement un coup, sans
    // espace : « Cf3? », « e4! ».
    .replace(/([a-h][1-8])\?/g, `$1${dire(mots?.erreur)}`)
    .replace(/([a-h][1-8])!/g, `$1${dire(mots?.tresBon)}`)

  if (mots && estParlee(langue)) {
    out = out
      .replace(/(?<![\w-])O-O-O(?![\w-])/g, mots.grandRoque)
      .replace(/(?<![\w-])O-O(?![\w-])/g, mots.petitRoque)
      .replace(coupDansLaPhrase(langue), (san) => sanToSpeech(san, langue, langue))
  }

  out = out
    .replace(/#/g, mots ? ` ${mots.mat} ` : ' ')
    .replace(/\+/g, mots ? ` ${mots.echec} ` : ' ')
    .replace(/−/g, mots ? `${mots.moins} ` : '-')
    // Une case collée est lue comme un mot ; séparée, elle est épelée.
    .replace(CASE, (square) => epeler(square, mots))

  if (langue === 'fr') {
    for (const [motif, remplacement] of PRONONCIATION_FR) out = out.replace(motif, remplacement)
  }

  return out.replace(/\s+/g, ' ').trim()
}
