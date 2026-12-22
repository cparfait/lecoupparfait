/**
 * Les premiers coups de Maia, tirés d'un livre d'ouvertures.
 *
 * Partagé par `/api/maia` et par les parties classées, où c'est le serveur qui
 * fait jouer l'adversaire. Pourquoi un livre : voir l'en-tête de `/api/maia`.
 */

import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { Chess } from 'chess.js'

/**
 * Nombre de demi-coups pendant lesquels on pioche dans le livre.
 *
 * Huit, soit quatre coups chacun : assez pour que deux parties ne se
 * ressemblent pas, assez peu pour qu'on affronte vraiment Maia dès que la
 * position devient intéressante.
 */
const BOOK_PLIES = 8

/** Une suite jouée moins de cinquante fois sur un million de parties est une bizarrerie. */
const MIN_OCCURRENCES = 50

interface Band {
  id: string
  label: string
  /** `{ index: [epd, [[san, total, …], …]] }` */
  positions: Record<string, [string, Array<[string, number, number, number]>]>
}

/**
 * Le livre, chargé une fois.
 *
 * Quatre mégaoctets qu'on ne relit pas à chaque coup. Le processus Next les
 * garde en mémoire pour toute sa durée de vie ; c'est le prix d'une ouverture
 * qui ne se répète pas.
 */
let book: Map<string, Map<string, Array<[string, number]>>> | null = null

async function loadBook(): Promise<typeof book> {
  if (book) return book
  const path = join(process.cwd(), 'public', 'data', 'opening-stats.json')
  const raw = JSON.parse(await readFile(path, 'utf8')) as { bands: Band[] }

  book = new Map()
  for (const band of raw.bands) {
    const byPosition = new Map<string, Array<[string, number]>>()
    for (const [epd, moves] of Object.values(band.positions)) {
      const kept = moves
        .filter(([, total]) => total >= MIN_OCCURRENCES)
        .map(([san, total]) => [san, total] as [string, number])
      if (kept.length > 0) byPosition.set(epd, kept)
    }
    book.set(band.id, byPosition)
  }
  return book
}

/**
 * La bande qui correspond au niveau demandé.
 *
 * Un adversaire de 1100 doit jouer les ouvertures qu'on rencontre à 1100 —
 * pas celles des joueurs de club. C'est la même idée que Maia elle-même,
 * appliquée aux premiers coups.
 */
function bandFor(elo: number): string {
  if (elo < 1500) return 'debutant'
  if (elo < 1900) return 'club'
  return 'fort'
}

/**
 * Un coup d'ouverture, tiré au sort **en proportion de sa fréquence réelle**.
 *
 * Le catalogue ECO ne conviendrait pas : il contient toutes les ouvertures
 * répertoriées, y compris 1.a4 et 1.Ch3, que personne ne joue. Un adversaire
 * censé imiter un humain les jouerait une fois sur dix. Les statistiques,
 * elles, viennent d'un million de vraies parties : e4 y sort 91 242 fois
 * contre 1 398 pour d3, et le tirage respecte cet écart.
 */
async function bookMove(fen: string, elo: number): Promise<string | null> {
  const loaded = await loadBook()
  if (!loaded) return null

  const epd = fen.split(' ').slice(0, 4).join(' ')
  const moves = loaded.get(bandFor(elo))?.get(epd)
  if (!moves || moves.length === 0) return null

  const total = moves.reduce((sum, [, count]) => sum + count, 0)
  let ticket = Math.random() * total
  let chosen = moves[0]![0]
  for (const [san, count] of moves) {
    ticket -= count
    if (ticket <= 0) {
      chosen = san
      break
    }
  }

  // Le livre parle en notation algébrique, le moteur en notation UCI.
  try {
    const board = new Chess(fen)
    const move = board.move(chosen)
    return `${move.from}${move.to}${move.promotion ?? ''}`
  } catch {
    // Coup du livre illégal ici : la position ne correspond pas, on laisse
    // Maia jouer plutôt que d'insister.
    return null
  }
}

/** Le coup du livre, ou `null` s'il n'y en a pas : c'est alors à Maia de jouer. */
export async function coupDuLivre(fen: string, elo: number, ply: number): Promise<string | null> {
  if (ply >= BOOK_PLIES) return null
  try {
    return await bookMove(fen, elo)
  } catch {
    // Livre indisponible : Maia jouera, ce qui reste correct — seulement plus
    // répétitif.
    return null
  }
}
