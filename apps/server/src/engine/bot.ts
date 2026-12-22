/**
 * L'adversaire artificiel, joué par le serveur.
 *
 * Seulement dans les parties classées : ailleurs l'ordinateur joue dans le
 * navigateur, et c'est très bien ainsi. Mais un coup calculé chez le joueur
 * est un coup que le joueur peut écrire, et le classement se gagnait contre un
 * adversaire complaisant.
 *
 * ── Pourquoi pas le Stockfish de l'analyse ──────────────────────────────────
 *
 * Il ne joue pas pareil. Le binaire natif porte le réseau complet, les niveaux
 * ont été étalonnés sur le moteur `lite` du navigateur, et à réglages égaux le
 * premier a battu le second d'une centaine de points entre 430 et 1120 Elo.
 * Le joueur aurait affronté plus fort que l'étiquette. On lance donc ici **le
 * même fichier que dans le navigateur**, par Node, en UCI sur stdio.
 *
 * Deux avantages au passage : il est là même sans Stockfish natif, et il
 * n'attend pas derrière les analyses, qui ont leur propre réserve.
 *
 * ── Ce que ça coûte ─────────────────────────────────────────────────────────
 *
 * Mesuré : 118 Mo par processus, un seul fil, et par coup quelques
 * millisecondes jusqu'à 1850 Elo, 70 ms à 2050, puis le budget de temps
 * ci-dessous. Un seul processus par défaut (`BOT_POOL_SIZE`), démarré à la
 * première partie classée : quoi qu'il arrive, ces parties n'occupent pas plus
 * d'un cœur.
 */

import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import {
  botLevel,
  pickBotMove,
  uciOptionsFor,
  type EngineLine,
  type UciMove,
} from '@coupparfait/core'
import { EnginePool } from './pool.ts'

/**
 * Temps de recherche accordé à un coup, au plus.
 *
 * Les trois niveaux du sommet demandent jusqu'à six secondes. Dans un
 * téléphone c'est son affaire ; ici, c'est un cœur partagé. Deux secondes sur
 * un serveur valent bien six secondes sur un téléphone.
 */
export const RECHERCHE_MAX_MS = 2000

let reserve: EnginePool | null = null
let demarrage: Promise<void> | null = null

function moteurDuNavigateur(): string {
  const paquet = createRequire(import.meta.url).resolve('stockfish/package.json')
  // `bin/` porte la version dans ses noms de fichiers, d'où la lecture.
  const { buildVersion } = createRequire(import.meta.url)(paquet) as { buildVersion: string }
  return join(dirname(paquet), 'bin', `stockfish-${buildVersion}-lite-single.js`)
}

async function reserveDesBots(): Promise<EnginePool> {
  if (!reserve) {
    reserve = new EnginePool({
      binary: process.execPath,
      args: process.env.BOT_ENGINE_ARGS?.split(' ').filter(Boolean) ?? [moteurDuNavigateur()],
      size: Math.max(1, Number(process.env.BOT_POOL_SIZE ?? 1) || 1),
      threadsPerProcess: 1,
      hashMb: 16,
      maxDepth: 34,
    })
    demarrage = reserve.start()
  }
  try {
    await demarrage
  } catch (error) {
    // Un démarrage manqué ne condamne pas les suivants.
    reserve = null
    throw error
  }
  return reserve
}

/** Le coup de l'ordinateur dans cette position, ou `null` s'il n'en a pas. */
export async function coupDuBot(
  fen: string,
  niveau: number,
  client = '',
  chercher: (
    demande: Parameters<EnginePool['analyse']>[0],
  ) => Promise<{ lines: EngineLine[] }> = async (demande) =>
    (await reserveDesBots()).analyse(demande, 'live', client),
): Promise<UciMove | null> {
  const { engine } = botLevel(niveau)
  const analyse = await chercher({
    fen,
    depth: engine.depth,
    nodes: engine.nodes,
    movetimeMs: Math.min(engine.movetimeMs, RECHERCHE_MAX_MS),
    multiPv: engine.multiPv,
    options: uciOptionsFor(engine),
  })
  return pickBotMove(fen, analyse.lines, engine)?.uci ?? null
}

export async function disposeBots(): Promise<void> {
  await reserve?.dispose()
  reserve = null
}
