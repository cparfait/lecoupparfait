/**
 * Sans réseau : ce que sert le travailleur de service, et ce que deviennent les
 * parties jouées entre-temps.
 *
 * `public/sw.js` est exécuté tel qu'il est livré, dans un contexte où le cache
 * et le réseau sont des faux. La règle à tenir est celle qui avait fait
 * renoncer au hors-ligne : avec du réseau, jamais une ancienne page.
 */

import { strict as assert } from 'node:assert'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import vm from 'node:vm'
import { demanderAMaia } from '../src/lib/game/coupMaia.ts'
import type { PartieTerminee } from '../src/lib/game/partieEnCours.ts'
import { envoyerLesPartiesEnAttente, mettreEnAttente } from '../src/lib/game/partiesEnAttente.ts'
import { fichiersPour, type ListeHorsLigne } from '../src/lib/horsLigne.ts'

const ORIGINE = 'https://exemple.test'
const CODE = readFileSync(new URL('../public/sw.js', import.meta.url), 'utf8')

type Copies = Record<string, Record<string, string>>

/** Le travailleur, avec ses copies et son réseau. Rend `null` s'il laisse passer. */
function travailleur(copies: Copies, reseau: (url: string) => Promise<Response>) {
  const ecouteurs: Record<string, (event: unknown) => void> = {}
  const cache = (nom: string) => ({
    match: (cle: string | { url: string }) => {
      const chemin = typeof cle === 'string' ? cle : new URL(cle.url).pathname
      const corps = copies[nom]?.[chemin]
      return Promise.resolve(corps === undefined ? undefined : new Response(corps))
    },
  })
  vm.runInNewContext(CODE, {
    URL,
    Response,
    Error,
    Promise,
    Date,
    encodeURIComponent,
    clearTimeout,
    // Les cinq secondes de patience, sans les attendre.
    setTimeout: (faire: () => void, ms: number) => setTimeout(faire, ms / 100),
    fetch: (request: { url: string }) => reseau(request.url),
    caches: {
      keys: () => Promise.resolve(Object.keys(copies)),
      open: (nom: string) => Promise.resolve(cache(nom)),
      match: async (cle: { url: string }) => {
        for (const nom of Object.keys(copies)) {
          const trouve = await cache(nom).match(cle)
          if (trouve) return trouve
        }
        return undefined
      },
    },
    self: {
      location: new URL(ORIGINE),
      addEventListener: (nom: string, faire: (event: unknown) => void) => {
        ecouteurs[nom] = faire
      },
    },
  })
  return (chemin: string, { mode = 'navigate', headers = {} } = {}) => {
    let reponse: Promise<Response> | null = null
    ecouteurs.fetch!({
      request: { url: ORIGINE + chemin, method: 'GET', mode, headers: new Headers(headers) },
      respondWith: (promesse: Promise<Response>) => {
        reponse = promesse
      },
    })
    return reponse as Promise<Response> | null
  }
}

const COPIE = {
  '/hors-ligne.json': '{}',
  '/hors-ligne': 'repli',
  '/apprendre': 'gardée',
  '/brand/cavale.webp': 'image',
}
const enLigne = (url: string) => Promise.resolve(new Response(`serveur ${new URL(url).pathname}`))
const coupe = (): Promise<Response> => Promise.reject(new TypeError('Failed to fetch'))
const muet = () => new Promise<Response>(() => {})
const texte = async (reponse: Promise<Response> | null) => (await reponse!).text()

test('avec du réseau, une page vient du serveur même si elle est gardée', async () => {
  const sw = travailleur({ 'hors-ligne:1:fr': COPIE }, enLigne)
  assert.equal(await texte(sw('/apprendre')), 'serveur /apprendre')
})

test('sans réseau, la page gardée, et le repli pour les autres', async () => {
  const sw = travailleur({ 'hors-ligne:1:fr': COPIE }, coupe)
  assert.equal(await texte(sw('/apprendre?x=1')), 'gardée')
  const renvoi = await sw('/puzzles?defi=1')!
  assert.equal(renvoi.status, 302)
  assert.equal(
    renvoi.headers.get('location'),
    `${ORIGINE}/hors-ligne?page=${encodeURIComponent('/puzzles?defi=1')}`,
  )
})

test('un réseau muet ne fait pas attendre indéfiniment', async () => {
  const sw = travailleur({ 'hors-ligne:1:fr': COPIE }, muet)
  assert.equal(await texte(sw('/apprendre')), 'gardée')
})

test('une copie incomplète ne sert jamais', async () => {
  const sw = travailleur(
    { 'hors-ligne:1:fr': COPIE, 'hors-ligne:2:fr': { '/apprendre': 'à moitié' } },
    coupe,
  )
  assert.equal(await texte(sw('/apprendre')), 'gardée')
  const seule = travailleur({ 'hors-ligne:2:fr': { '/apprendre': 'à moitié' } }, coupe)
  await assert.rejects(seule('/apprendre')!)
})

test('une image retaillée retombe sur l’originale, et /api/ n’est pas touché', async () => {
  const sw = travailleur({ 'hors-ligne:1:fr': COPIE }, coupe)
  const image = '/_next/image?url=%2Fbrand%2Fcavale.webp&w=64&q=75'
  assert.equal(await texte(sw(image, { mode: 'no-cors' })), 'image')
  assert.equal(sw('/api/auth', { mode: 'cors' }), null)
})

test('le français ne télécharge aucun dictionnaire, les autres ont aussi l’anglais', () => {
  const liste: ListeHorsLigne = {
    version: '1',
    octets: 0,
    pages: [],
    fichiers: [['/a', '1']],
    langues: { en: [['/en', '2']], de: [['/de', '3']] },
  }
  const noms = (locale: string) => fichiersPour(liste, locale).map(([adresse]) => adresse)
  assert.deepEqual(noms('fr'), ['/a'])
  assert.deepEqual(noms('en'), ['/a', '/en'])
  assert.deepEqual(noms('de'), ['/a', '/en', '/de'])
})

// ── Les parties en attente ───────────────────────────────────────────────────

const stockage = new Map<string, string>()
Object.assign(globalThis, {
  window: {
    localStorage: {
      getItem: (cle: string) => stockage.get(cle) ?? null,
      setItem: (cle: string, valeur: string) => stockage.set(cle, valeur),
      removeItem: (cle: string) => stockage.delete(cle),
    },
  },
})

const PARTIE: PartieTerminee = {
  mode: 'computer',
  moves: ['e4', 'e5'],
  result: '0-1',
  playerColor: 'b',
  botLevel: 4,
  classee: true,
}

test('une partie jouée sans réseau part au retour, une fois, et jamais classée', async (t) => {
  mettreEnAttente(PARTIE)
  const envois: Array<[string, Record<string, unknown>]> = []
  const faux = t.mock.method(globalThis, 'fetch', coupe as typeof fetch)
  await envoyerLesPartiesEnAttente()
  assert.equal(faux.mock.callCount(), 1, 'essayée')

  faux.mock.mockImplementation((adresse: string | URL | Request, init?: RequestInit) => {
    envois.push([String(adresse), JSON.parse(String(init?.body)) as Record<string, unknown>])
    return Promise.resolve(Response.json({ ok: true }))
  })
  await envoyerLesPartiesEnAttente()
  await envoyerLesPartiesEnAttente()
  assert.deepEqual(
    envois.map(([adresse]) => adresse),
    ['/api/parties/terminee', '/api/progression'],
  )
  assert.equal(envois[0]![1].classee, false)
  assert.ok(envois[0]![1].startedAt)
  assert.deepEqual(envois[1]![1], { level: 4, won: true })
})

test('Maia injoignable rend null, un refus du serveur est rendu tel quel', async (t) => {
  const demande = { fen: 'x', elo: 1500, ply: 3 }
  const signal = new AbortController().signal
  const faux = t.mock.method(globalThis, 'fetch', coupe as typeof fetch)
  assert.equal(await demanderAMaia(demande, signal), null)
  faux.mock.mockImplementation(() => Promise.resolve(new Response('', { status: 503 })))
  assert.equal((await demanderAMaia(demande, signal))?.status, 503)
})
