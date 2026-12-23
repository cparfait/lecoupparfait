/**
 * Le tour du coach : dans quel ordre il traite les parties, et ce qu'il laisse
 * derrière lui quand quelque chose casse.
 *
 * Les services et le moteur sont remplacés ; la base est l'imitation des tests
 * web, qui note les écritures. La relecture, elle, est la vraie.
 */

import { strict as assert } from 'node:assert'
import { beforeEach, test } from 'node:test'
import type { PositionAnalysis } from '@coupparfait/core'
import { ErreurImport, type PartieImportee } from '@coupparfait/core/enligne'
import {
  installerFausseBase,
  type FausseBase,
  type Operation,
} from '../../web/test/support/base.ts'
import { tourDuCoach, type OutilsDuCoach } from '../src/coach.ts'
import { relire } from '../src/coach-relecture.ts'

const SUIVI = {
  userId: 'u1',
  source: 'lichess',
  username: 'Moi',
  lastGameAt: new Date(1000),
  pending: 0,
}

/* 1. e4 e5 2. Dh5 Cc6 3. Fc4 Cf6?? 4. Dxf7# — et de quoi dépasser dix demi-coups. */
const MAT = 'e4 e5 Nc3 Nc6 Nb1 Nb8 Qh5 Nc6 Bc4 Nf6 Qxf7#'

function partie(date: number, coups = MAT): PartieImportee {
  const pgn = coups
    .split(' ')
    .map((coup, i) => (i % 2 ? coup : `${i / 2 + 1}. ${coup}`))
    .join(' ')
  return {
    source: 'lichess',
    id: String(date),
    url: '',
    date,
    blanc: 'Lui',
    noir: 'Moi',
    resultat: '1-0',
    cadence: 'blitz',
    pgn,
    monCamp: 'b',
  }
}

/** Égalité partout, jusqu'à la gaffe qui laisse le mat. */
function evaluations(moves: string[]): PositionAnalysis[] {
  return Array.from({ length: moves.length + 1 }, (_, i) => ({
    fen: String(i),
    depth: 16,
    bestMove: i === 9 ? 'g7g6' : null,
    source: 'server',
    lines: [
      {
        multipv: 1,
        depth: 16,
        pv: i === 9 ? ['g7g6'] : i === 10 ? ['h5f7'] : [],
        score: i >= 10 ? { type: 'mate', value: 1 } : { type: 'cp', value: 0 },
      },
    ],
  }))
}

let base: FausseBase
let deja: unknown[]
/** Le suivi existe-t-il encore quand on écrit où l'on en est ? */
let encoreSuivi: boolean

beforeEach(() => {
  deja = []
  encoreSuivi = true
  base = installerFausseBase((op: Operation) => {
    if (op.type === 'select' && op.table === 'coach_follows') return [{ suivi: SUIVI }]
    if (op.type === 'select' && op.table === 'saved_analyses') return deja
    if (op.type === 'insert' && op.table === 'saved_analyses') return [{ id: 'a1' }]
    if (op.type === 'update' && op.table === 'coach_follows') {
      return encoreSuivi ? [{ source: 'lichess' }] : []
    }
    return []
  })
})

function outils(plus: Partial<OutilsDuCoach> = {}): OutilsDuCoach {
  return {
    charger: async () => [partie(3000), partie(2000)],
    evaluer: async (moves) => evaluations(moves),
    relire: (entree) => relire({ ...entree, livre: [] }),
    ...plus,
  }
}

const jamais = new AbortController().signal
const suivis = () =>
  base.sur('update', 'coach_follows').map((op) => op.set as Record<string, unknown>)

test('de la plus ancienne à la plus récente, le curseur avance après chaque partie', async () => {
  let demande: unknown
  const faites = await tourDuCoach(
    jamais,
    outils({
      charger: async (_source, _pseudo, options) => {
        demande = options.depuis
        return [partie(3000), partie(2000)]
      },
    }),
  )
  assert.equal(faites, 2)
  assert.equal(demande, 1000)
  assert.deepEqual(
    suivis().flatMap((s) => (s.lastGameAt ? [(s.lastGameAt as Date).getTime()] : [])),
    [2000, 3000],
  )
  assert.deepEqual(
    suivis().flatMap((s) => (s.pending === undefined ? [] : [s.pending])),
    [2, 1, 0],
  )
  assert.ok((suivis().at(-1)!.nextCheckAt as Date).getTime() > Date.now())
})

test('la gaffe du joueur rejoint ses erreurs à revoir, avec ses phases', async () => {
  await tourDuCoach(jamais, outils({ charger: async () => [partie(2000)] }))
  const analyse = base.sur('insert', 'saved_analyses')[0]!.values as Record<string, unknown>
  assert.equal(analyse.lecteur, 'b')
  assert.equal(analyse.source, 'lichess')
  assert.equal(analyse.result, '1-0')
  assert.ok(Array.isArray(analyse.phases) && analyse.phases.length > 0)
  const fautes = base.sur('insert', 'mistake_reviews')[0]!.values as Array<Record<string, unknown>>
  assert.deepEqual(
    fautes.map((f) => [f.playedSan, f.bestSan, f.quality]),
    [['Nf6', 'g6', 'blunder']],
  )
})

test('le moteur en panne : la partie sera reprise, rien n’est rangé', async () => {
  await assert.rejects(
    tourDuCoach(
      jamais,
      outils({
        evaluer: async () => {
          throw new Error('saturé')
        },
      }),
    ),
  )
  assert.ok(!suivis().some((s) => s.lastGameAt))
  assert.equal(suivis().at(-1)!.problem, 'panne')
  assert.equal(base.sur('insert', 'saved_analyses').length, 0)
})

test('un pseudo introuvable se note, et attend un jour', async () => {
  const faites = await tourDuCoach(
    jamais,
    outils({
      charger: async () => {
        throw new ErreurImport('introuvable', '')
      },
    }),
  )
  assert.equal(faites, 0)
  const [note] = suivis()
  assert.equal(note!.problem, 'introuvable')
  assert.ok((note!.nextCheckAt as Date).getTime() > Date.now() + 23 * 3600_000)
})

test('une partie déjà vue ou trop courte ne dérange pas le moteur', async () => {
  let appels = 0
  const compter = outils({
    evaluer: async (moves) => {
      appels++
      return evaluations(moves)
    },
  })
  deja = [{ depth: 16, positions: [], phases: [] }]
  assert.equal(await tourDuCoach(jamais, compter), 0)
  deja = []
  assert.equal(
    await tourDuCoach(jamais, { ...compter, charger: async () => [partie(2000, 'e4 e5')] }),
    0,
  )
  assert.equal(appels, 0)
})

test('déjà analysée à la main, plus profond : on garde ses évaluations', async () => {
  const profondes = evaluations(MAT.split(' ')).map((p) => ({ ...p, depth: 24 }))
  deja = [{ depth: 24, positions: profondes, phases: null }]
  await tourDuCoach(
    jamais,
    outils({
      charger: async () => [partie(2000)],
      evaluer: () => assert.fail('le moteur n’a rien à refaire'),
    }),
  )
  const analyse = base.sur('insert', 'saved_analyses')[0]!.values as Record<string, unknown>
  assert.equal(analyse.depth, 24)
})

test('le suivi arrêté en route : on n’analyse pas la suite', async () => {
  const faites = await tourDuCoach(
    jamais,
    outils({
      evaluer: async (moves) => {
        encoreSuivi = false
        return evaluations(moves)
      },
    }),
  )
  assert.equal(faites, 1)
})
