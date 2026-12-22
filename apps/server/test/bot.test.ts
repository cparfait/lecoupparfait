/** L'adversaire joué par le serveur : même barème, coût borné. */

import { strict as assert } from 'node:assert'
import { after, test } from 'node:test'
import { BOT_LEVELS, isUciMove, uciOptionsFor } from '@coupparfait/core'
import { coupDuBot, disposeBots, RECHERCHE_MAX_MS } from '../src/engine/bot.ts'

const FEN = 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3'
after(disposeBots)

test('chaque niveau cherche avec ses réglages, et jamais plus de deux secondes', async () => {
  for (const bot of BOT_LEVELS) {
    await coupDuBot(FEN, bot.level, '', async (demande) => {
      assert.deepEqual(demande.options, uciOptionsFor(bot.engine))
      assert.equal(demande.multiPv, bot.engine.multiPv)
      assert.equal(demande.nodes, bot.engine.nodes)
      assert.ok(demande.movetimeMs! <= RECHERCHE_MAX_MS)
      return { lines: [] }
    })
  }
})

test('le vrai moteur du navigateur répond, au premier niveau comme à un niveau bridé', async () => {
  // Pas de doublure : ce qui peut casser est justement le fichier du paquet
  // `stockfish`, que ses versions renomment.
  for (const niveau of [1, 10]) {
    const uci = await coupDuBot(FEN, niveau)
    assert.ok(uci && isUciMove(uci), `niveau ${niveau} : ${uci}`)
  }
})
