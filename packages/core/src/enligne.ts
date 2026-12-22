/**
 * Lire les parties publiques d'un compte Chess.com ou Lichess.
 *
 * Deux processus en ont besoin : l'application web, quand quelqu'un cherche ses
 * parties depuis l'écran d'analyse, et le serveur, quand le coach va voir ce
 * qui a été joué depuis la dernière fois. Le code vivait dans la route web ; il
 * est ici pour que les deux s'identifient de la même façon et écartent les
 * mêmes variantes.
 *
 * Hors de l'entrée principale du paquet (`@coupparfait/core/enligne`) : ce
 * module appelle le réseau, et n'a rien à faire dans le code du navigateur —
 * qui n'a de toute façon pas le droit d'appeler ces deux services.
 */

export type SourceEnLigne = 'chesscom' | 'lichess'

export interface PartieImportee {
  source: SourceEnLigne
  /** Identifiant chez la source, pour les clés de liste. */
  id: string
  /** Lien vers la partie chez la source. */
  url: string
  /** Date de fin, en millisecondes epoch. */
  date: number
  blanc: string
  noir: string
  /** `1-0`, `0-1`, `1/2-1/2` ou `*`. */
  resultat: string
  /** Cadence telle que la nomme la source : blitz, rapid, classical… */
  cadence: string
  pgn: string
  /** Camp joué par le pseudo demandé — sert à orienter l'analyse. */
  monCamp: 'w' | 'b'
}

export interface OptionsDeLecture {
  /** Nombre de parties, les plus récentes d'abord. */
  max: number
  /** Ne rend que les parties finies après cet instant (ms epoch). */
  depuis?: number
}

/**
 * Pourquoi la lecture a échoué, en un mot que le code peut lire.
 *
 * `introuvable` demande au joueur de corriger son pseudo ; les deux autres
 * passent tout seuls, et il suffit de revenir plus tard.
 */
export class ErreurImport extends Error {
  readonly code: 'introuvable' | 'limite' | 'panne'

  constructor(code: 'introuvable' | 'limite' | 'panne', message: string) {
    super(message)
    this.code = code
  }
}

/**
 * Identification auprès des deux services.
 *
 * Chess.com demande explicitement un contact dans le `User-Agent` pour pouvoir
 * joindre l'auteur d'un trafic anormal plutôt que de le bloquer sans préavis.
 *
 * **En ASCII strict, et c'est indispensable** : un en-tête HTTP est une chaîne
 * d'octets. Une apostrophe typographique ou un tiret cadratin y fait échouer
 * la requête avant même le départ, avec une erreur qui parle de `ByteString`
 * et ne mentionne ni l'en-tête ni le caractère fautif.
 */
const USER_AGENT = 'LeCoupParfait/0.1 (open-source chess platform; +https://github.com/cparfait)'

/** Nombre d'archives mensuelles remontées au maximum chez Chess.com. */
const MAX_ARCHIVES = 6

/** Un pseudo, pas un chemin : on refuse tout ce qui pourrait sortir de l'URL. */
export const PSEUDO_VALIDE = /^[A-Za-z0-9_-]{1,30}$/

/** Les dernières parties d'un compte, de la plus récente à la plus ancienne. */
export function chargerDepuis(
  source: SourceEnLigne,
  pseudo: string,
  options: OptionsDeLecture,
): Promise<PartieImportee[]> {
  return source === 'chesscom' ? chargerChessCom(pseudo, options) : chargerLichess(pseudo, options)
}

// ─────────────────────────────────────────────────────────────────────────────
//  Chess.com
// ─────────────────────────────────────────────────────────────────────────────

interface ChessComJoueur {
  username?: string
  result?: string
}
interface ChessComPartie {
  url?: string
  pgn?: string
  time_class?: string
  end_time?: number
  rules?: string
  white?: ChessComJoueur
  black?: ChessComJoueur
}

/**
 * Chess.com sert les parties par archives mensuelles, de la plus ancienne à la
 * plus récente. On remonte donc le temps mois par mois jusqu'à avoir le compte
 * demandé — la plupart des joueurs le remplissent avec le mois en cours, mais
 * un joueur occasionnel peut avoir besoin qu'on aille chercher plus loin.
 */
async function chargerChessCom(
  pseudo: string,
  { max, depuis = 0 }: OptionsDeLecture,
): Promise<PartieImportee[]> {
  const listeArchives = await recuperer(
    `https://api.chess.com/pub/player/${encodeURIComponent(pseudo.toLowerCase())}/games/archives`,
  )
  const archives = ((listeArchives as { archives?: string[] }).archives ?? []).slice(-MAX_ARCHIVES)

  const parties: PartieImportee[] = []
  for (const url of [...archives].reverse()) {
    if (parties.length >= max) break
    // Un mois déjà refermé quand on a lu la dernière partie n'a plus rien de
    // neuf : on n'y retourne pas.
    if (finDuMois(url) <= depuis) break

    const mois = (await recuperer(url)) as { games?: ChessComPartie[] }
    // Chess.com donne les parties du plus ancien au plus récent : on inverse
    // pour que la liste affichée commence par la dernière partie jouée.
    const dumois = [...(mois.games ?? [])].reverse()

    for (const partie of dumois) {
      if (parties.length >= max) break
      if ((partie.end_time ?? 0) * 1000 <= depuis) break
      // On écarte les variantes : notre moteur et nos explications parlent des
      // échecs orthodoxes, une partie de Chess960 donnerait une analyse fausse.
      if (partie.rules && partie.rules !== 'chess') continue
      if (!partie.pgn) continue

      const blanc = partie.white?.username ?? '?'
      const noir = partie.black?.username ?? '?'
      const monCamp = blanc.toLowerCase() === pseudo.toLowerCase() ? 'w' : 'b'

      parties.push({
        source: 'chesscom',
        id: partie.url ?? `${blanc}-${noir}-${partie.end_time ?? 0}`,
        url: partie.url ?? '',
        date: (partie.end_time ?? 0) * 1000,
        blanc,
        noir,
        resultat: resultatChessCom(partie),
        cadence: partie.time_class ?? 'inconnue',
        pgn: partie.pgn,
        monCamp,
      })
    }
  }

  return parties
}

/** Fin du mois d'une archive (`…/games/2026/12`), ou l'infini si l'adresse ne le dit pas. */
function finDuMois(url: string): number {
  const date = /\/(\d{4})\/(\d{2})$/.exec(url)
  return date ? Date.UTC(Number(date[1]), Number(date[2]), 1) : Number.POSITIVE_INFINITY
}

/**
 * Chess.com n'envoie pas le score de la partie, mais le sort de chaque joueur
 * (`win`, `checkmated`, `agreed`, `timeout`…). On le reconstitue.
 */
function resultatChessCom(partie: ChessComPartie): string {
  if (partie.white?.result === 'win') return '1-0'
  if (partie.black?.result === 'win') return '0-1'
  const nulles = new Set([
    'agreed',
    'repetition',
    'stalemate',
    'insufficient',
    'timevsinsufficient',
    '50move',
  ])
  if (partie.white?.result && nulles.has(partie.white.result)) return '1/2-1/2'
  return '*'
}

// ─────────────────────────────────────────────────────────────────────────────
//  Lichess
// ─────────────────────────────────────────────────────────────────────────────

interface LichessPartie {
  id?: string
  createdAt?: number
  lastMoveAt?: number
  speed?: string
  variant?: string
  status?: string
  winner?: 'white' | 'black'
  pgn?: string
  players?: {
    white?: { user?: { name?: string } }
    black?: { user?: { name?: string } }
  }
}

/** États dans lesquels la partie n'a pas vraiment eu lieu. */
const INACHEVEES = new Set(['created', 'started', 'aborted', 'noStart'])

/**
 * Résultat d'une partie Lichess.
 *
 * L'absence de vainqueur ne signifie pas « nulle » : elle couvre aussi les
 * fins irrégulières. Conclure à la nulle afficherait « nulle » sous des
 * parties qui n'en sont pas — d'où le passage par le statut.
 */
function resultatLichess(partie: LichessPartie): string {
  if (partie.winner === 'white') return '1-0'
  if (partie.winner === 'black') return '0-1'
  const nulles = new Set(['draw', 'stalemate'])
  return partie.status && nulles.has(partie.status) ? '1/2-1/2' : '*'
}

/**
 * Lichess répond en NDJSON — un objet JSON complet par ligne, envoyé au fil de
 * l'eau. C'est plus économe qu'un tableau géant, mais il faut découper soi-même.
 */
async function chargerLichess(
  pseudo: string,
  { max, depuis = 0 }: OptionsDeLecture,
): Promise<PartieImportee[]> {
  const url = new URL(`https://lichess.org/api/games/user/${encodeURIComponent(pseudo)}`)
  url.searchParams.set('max', String(max))
  url.searchParams.set('pgnInJson', 'true')
  // Ni horloges ni évaluations : on ne s'en sert pas, et les demander alourdit
  // la réponse d'un facteur trois.
  url.searchParams.set('clocks', 'false')
  url.searchParams.set('evals', 'false')

  const texte = await recuperer(url.toString(), 'application/x-ndjson')
  if (typeof texte !== 'string') return []

  const parties: PartieImportee[] = []
  for (const ligne of texte.split('\n')) {
    if (!ligne.trim()) continue
    let brut: LichessPartie
    try {
      brut = JSON.parse(ligne) as LichessPartie
    } catch {
      continue
    }
    if (!brut.pgn) continue
    if (brut.variant && brut.variant !== 'standard') continue
    // Une partie abandonnée avant le premier coup, ou encore en cours, n'a
    // rien à faire dans une liste de parties à analyser.
    if (brut.status && INACHEVEES.has(brut.status)) continue
    // Trié ici plutôt que par le paramètre `since` de Lichess, qui regarde le
    // début de la partie : une partie par correspondance commencée avant notre
    // dernier passage et finie après lui échapperait.
    if ((brut.lastMoveAt ?? brut.createdAt ?? 0) <= depuis) continue

    const blanc = brut.players?.white?.user?.name ?? 'Anonyme'
    const noir = brut.players?.black?.user?.name ?? 'Anonyme'

    parties.push({
      source: 'lichess',
      id: brut.id ?? `${blanc}-${noir}-${brut.createdAt ?? 0}`,
      url: brut.id ? `https://lichess.org/${brut.id}` : '',
      date: brut.lastMoveAt ?? brut.createdAt ?? 0,
      blanc,
      noir,
      resultat: resultatLichess(brut),
      cadence: brut.speed ?? 'inconnue',
      pgn: brut.pgn,
      monCamp: blanc.toLowerCase() === pseudo.toLowerCase() ? 'w' : 'b',
    })
  }

  return parties
}

// ─────────────────────────────────────────────────────────────────────────────
//  Appel commun
// ─────────────────────────────────────────────────────────────────────────────

/** Un appel sortant, avec identification, délai et messages d'erreur parlants. */
async function recuperer(url: string, accept = 'application/json'): Promise<unknown> {
  const controleur = new AbortController()
  const minuterie = setTimeout(() => controleur.abort(), 20_000)

  try {
    const reponse = await fetch(url, {
      headers: { Accept: accept, 'User-Agent': USER_AGENT },
      signal: controleur.signal,
    })

    if (reponse.status === 404) {
      throw new ErreurImport('introuvable', 'Pseudo introuvable chez ce service.')
    }
    if (reponse.status === 429) {
      throw new ErreurImport('limite', 'Le service limite les demandes. Réessaie dans une minute.')
    }
    if (!reponse.ok) {
      throw new ErreurImport('panne', `Le service a répondu ${reponse.status}.`)
    }

    return accept.includes('ndjson') ? await reponse.text() : await reponse.json()
  } catch (erreur) {
    if (erreur instanceof Error && erreur.name === 'AbortError') {
      throw new ErreurImport('panne', 'Le service a mis trop de temps à répondre.')
    }
    throw erreur
  } finally {
    clearTimeout(minuterie)
  }
}
