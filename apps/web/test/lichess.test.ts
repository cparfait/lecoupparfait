/** Lire les flux de Lichess et traduire ses parties. */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { remainingAt } from '@coupparfait/core'
import { lireLeFlux } from '../src/lib/lichess/flux.ts'
import {
  estJouableIci,
  pendule,
  rejouerLaPartie,
  resultatDeLaPartie,
  statutDeLaPartie,
  type EtatLichess,
  type PartieEnCours,
  type PartieLichess,
} from '../src/lib/lichess/partie.ts'

const etat = (partiel: Partial<EtatLichess>): EtatLichess => ({
  type: 'gameState',
  moves: '',
  wtime: 600_000,
  btime: 600_000,
  status: 'started',
  ...partiel,
})

function flux(morceaux: string[], fermer = true) {
  return new ReadableStream<Uint8Array>({
    start(controleur) {
      for (const morceau of morceaux) controleur.enqueue(new TextEncoder().encode(morceau))
      if (fermer) controleur.close()
    },
  })
}

test('un objet coupé entre deux paquets se lit en entier, les battements se taisent', async () => {
  const recus: unknown[] = []
  await lireLeFlux(flux(['{"a":1}\n\n{"b"', ':2}\n', 'illisible\n{"c":3}']), (o) => recus.push(o))
  assert.deepEqual(recus, [{ a: 1 }, { b: 2 }, { c: 3 }])
})

test('un flux qui se tait est tenu pour mort', async () => {
  await assert.rejects(lireLeFlux(flux(['\n'], false), () => {}, { silenceMax: 20 }))
})

test('le roque « roi sur tour » de Lichess se joue, des deux côtés', () => {
  const court = 'e2e4 e7e5 g1f3 g8f6 f1c4 f8c5 e1h1 e8h8'
  assert.deepEqual(rejouerLaPartie(court).history().slice(-2), ['O-O', 'O-O'])
  assert.deepEqual(rejouerLaPartie(court.replace('e1h1', 'e1g1')).history().slice(-2), [
    'O-O',
    'O-O',
  ])
  const long = 'd2d4 d7d5 b1c3 b8c6 c1f4 c8f5 d1d2 d8d7 e1a1 e8a8'
  assert.deepEqual(rejouerLaPartie(long).history().slice(-2), ['O-O-O', 'O-O-O'])
})

test('une dame qui va de e1 à h1 ne roque pas', () => {
  const coups = 'e2e4 a7a6 g1f3 b7b6 f1c4 c7c6 h2h4 d7d6 h1h3 e7e6 e1e2 f7f6 d1e1 g7g6 e1h1'
  assert.equal(rejouerLaPartie(coups).history().at(-1), 'Qh1')
})

test('une promotion garde la pièce choisie', () => {
  const coups = 'a2a4 b7b5 a4b5 a7a6 b5a6 c8b7 a6b7 b8c6 b7a8n'
  assert.equal(rejouerLaPartie(coups).history().at(-1), 'bxa8=N')
})

test('la fin de partie dit comment et pour qui', () => {
  const vide = rejouerLaPartie('')
  const fin = (partiel: Partial<EtatLichess>) => {
    const e = etat(partiel)
    const statut = statutDeLaPartie(e, vide)
    return [statut, resultatDeLaPartie(e, statut)]
  }
  assert.deepEqual(fin({}), ['playing', '*'])
  assert.deepEqual(fin({ status: 'mate', winner: 'black' }), ['checkmate', '0-1'])
  assert.deepEqual(fin({ status: 'outoftime', winner: 'white' }), ['timeout', '1-0'])
  assert.deepEqual(fin({ status: 'outoftime' }), ['timeout', '1/2-1/2'])
  assert.deepEqual(fin({ status: 'timeout', winner: 'white' }), ['abandoned', '1-0'])
  assert.deepEqual(fin({ status: 'draw' }), ['draw', '1/2-1/2'])
  assert.deepEqual(fin({ status: 'aborted' }), ['aborted', '*'])
  assert.deepEqual(fin({ status: 'noStart' }), ['aborted', '*'])
})

test('la répétition se reconnaît sous une nulle sans précision', () => {
  const coups = 'g1f3 g8f6 f3g1 f6g8 g1f3 g8f6 f3g1 f6g8'
  assert.equal(
    statutDeLaPartie(etat({ status: 'draw', moves: coups }), rejouerLaPartie(coups)),
    'threefold',
  )
})

test('la pendule attend le premier coup de chacun, puis suit le trait', () => {
  const partie = { clock: { initial: 600_000, increment: 5000 } } as PartieLichess
  assert.equal(pendule(partie, etat({ moves: 'e2e4' }), 0)?.running, null)
  const lancee = pendule(partie, etat({ moves: 'e2e4 e7e5', wtime: 590_000 }), 1000)!
  assert.equal(lancee.running, 'w')
  assert.deepEqual(lancee.control, { initial: 600, increment: 5 })
  assert.deepEqual(remainingAt(lancee, 4000), { w: 587_000, b: 600_000 })
  const finie = etat({ moves: 'e2e4 e7e5', status: 'resign', winner: 'black' })
  assert.equal(pendule(partie, finie, 0)?.running, null)
  assert.equal(pendule({ clock: null } as PartieLichess, etat({}), 0), null)
})

test('seules les parties que l’API laisse jouer se reprennent', () => {
  const partie = (speed: string, key = 'standard') => ({ speed, variant: { key } }) as PartieEnCours
  assert.ok(estJouableIci(partie('rapid')))
  assert.ok(!estJouableIci(partie('blitz')))
  assert.ok(!estJouableIci(partie('rapid', 'chess960')))
})
