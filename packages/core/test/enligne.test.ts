/**
 * Lecture des parties chez Chess.com et Lichess, services simulés.
 *
 * Les réponses ont la forme de leurs API publiques ; aucun appel ne sort.
 */

import { strict as assert } from 'node:assert'
import { afterEach, test } from 'node:test'
import { chargerDepuis, ErreurImport } from '../src/enligne.ts'

const vraiFetch = globalThis.fetch
const appels: string[] = []

function simuler(reponses: Record<string, unknown>) {
  appels.length = 0
  globalThis.fetch = (async (url: string) => {
    appels.push(String(url))
    const cle = Object.keys(reponses).find((fin) => String(url).includes(fin))
    if (!cle) return new Response('', { status: 404 })
    const corps = reponses[cle]
    if (typeof corps === 'number') return new Response('', { status: corps })
    return new Response(typeof corps === 'string' ? corps : JSON.stringify(corps))
  }) as typeof fetch
}

afterEach(() => {
  globalThis.fetch = vraiFetch
})

const DEC = Date.UTC(2026, 11, 10) / 1000
const partie = (fin: number, plus: object = {}) => ({
  url: `https://www.chess.com/game/live/${fin}`,
  pgn: '1. e4 e5 *',
  rules: 'chess',
  time_class: 'blitz',
  end_time: fin,
  white: { username: 'Moi', result: 'win' },
  black: { username: 'Lui', result: 'resigned' },
  ...plus,
})
const CHESSCOM = {
  '/games/archives': {
    archives: [
      'https://api.chess.com/pub/player/moi/games/2026/11',
      'https://api.chess.com/pub/player/moi/games/2026/12',
    ],
  },
  '/2026/12': {
    games: [partie(DEC), partie(DEC + 100, { rules: 'chess960' }), partie(DEC + 200)],
  },
  '/2026/11': { games: [partie(DEC - 30 * 86400)] },
}

test('Chess.com : les plus récentes d’abord, sans les variantes', async () => {
  simuler(CHESSCOM)
  const parties = await chargerDepuis('chesscom', 'moi', { max: 10 })
  assert.deepEqual(
    parties.map((p) => p.date / 1000),
    [DEC + 200, DEC, DEC - 30 * 86400],
  )
  assert.equal(parties[0]!.monCamp, 'w')
  assert.equal(parties[0]!.resultat, '1-0')
})

test('Chess.com : depuis une partie, ni elle ni les mois d’avant', async () => {
  simuler(CHESSCOM)
  const parties = await chargerDepuis('chesscom', 'moi', { max: 10, depuis: DEC * 1000 })
  assert.deepEqual(
    parties.map((p) => p.date / 1000),
    [DEC + 200],
  )
  assert.ok(!appels.some((url) => url.endsWith('/2026/11')))
})

test('Lichess : seulement les parties finies après la dernière lue', async () => {
  const ligne = (id: string, lastMoveAt: number, plus: object = {}) =>
    JSON.stringify({
      id,
      createdAt: 1,
      lastMoveAt,
      variant: 'standard',
      status: 'mate',
      winner: 'black',
      pgn: '1. e4 e5 *',
      players: { white: { user: { name: 'Lui' } }, black: { user: { name: 'Moi' } } },
      ...plus,
    })
  simuler({
    'lichess.org': [
      ligne('c', 300),
      ligne('v', 250, { variant: 'atomic' }),
      ligne('b', 200),
      ligne('a', 100),
    ].join('\n'),
  })
  const parties = await chargerDepuis('lichess', 'moi', { max: 10, depuis: 100 })
  assert.deepEqual(
    parties.map((p) => p.id),
    ['c', 'b'],
  )
  assert.equal(parties[0]!.monCamp, 'b')
})

test('un pseudo inconnu et une panne ne se confondent pas', async () => {
  simuler({})
  await assert.rejects(
    chargerDepuis('lichess', 'personne', { max: 1 }),
    (e) => e instanceof ErreurImport && e.code === 'introuvable',
  )
  simuler({ 'lichess.org': 429 })
  await assert.rejects(
    chargerDepuis('lichess', 'moi', { max: 1 }),
    (e) => e instanceof ErreurImport && e.code === 'limite',
  )
  simuler({ 'lichess.org': 503 })
  await assert.rejects(
    chargerDepuis('lichess', 'moi', { max: 1 }),
    (e) => e instanceof ErreurImport && e.code === 'panne',
  )
})
