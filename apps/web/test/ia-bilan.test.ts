/**
 * Le bilan de partie par une IA : ce qui part chez le fournisseur, et ce qu'on
 * comprend de sa réponse.
 */

import { strict as assert } from 'node:assert'
import { afterEach, test } from 'node:test'
import { analyseGame, summariseForCoach, type PositionAnalysis } from '@coupparfait/core'
import { contexteDeLaPartie } from '../src/lib/ia/partie.ts'
import { FiltreDeReflexion, sansReflexion } from '../src/lib/ia/reflexion.ts'
import { appelChatFlux, PANNES_IA } from '../src/lib/ia/transport.ts'
import { demanderEnFlux, messageErreur } from '../src/lib/ia/coach.ts'
import { estGratuit, getProvider, PROVIDERS } from '../src/lib/ia/providers/index.ts'
import type { AIProvider } from '../src/lib/ia/types.ts'

const fournisseur = (id: string) => getProvider(id) as AIProvider
const vraiFetch = globalThis.fetch
afterEach(() => {
  globalThis.fetch = vraiFetch
})

/** Mat du berger : 3… Cf6 perd la partie, le moteur voulait 3… g6. */
async function matDuBerger() {
  let rang = 0
  const report = await analyseGame({
    moves: ['e4', 'e5', 'Qh5', 'Nc6', 'Bc4', 'Nf6', 'Qxf7#'],
    locale: 'fr',
    notation: 'lettres',
    analyser: async (fen: string): Promise<PositionAnalysis> => {
      const ici = rang++
      const perdu = ici >= 6
      return {
        fen,
        depth: 12,
        lines: [
          {
            uci: ici === 5 ? 'g7g6' : '',
            score: perdu ? { type: 'mate', value: 1 } : { type: 'cp', value: 20 },
            pv: ici === 5 ? ['g7g6', 'h5f3'] : [],
          },
        ],
      } as unknown as PositionAnalysis
    },
  })
  const coach = {
    w: summariseForCoach(report, 'w', 'fr'),
    b: summariseForCoach(report, 'b', 'fr'),
  }
  return { report, coach }
}

/** Répond en flux, un morceau par ligne ; note les corps reçus. */
function simulerFlux(lignes: string[], puis: { casse?: boolean } = {}) {
  globalThis.fetch = (async () =>
    new Response(
      new ReadableStream({
        start(controleur) {
          for (const ligne of lignes) controleur.enqueue(new TextEncoder().encode(`${ligne}\n`))
          if (!puis.casse) controleur.close()
        },
        pull(controleur) {
          if (puis.casse) controleur.error(new Error('réseau'))
        },
      }),
    )) as typeof fetch
}
const lire = (provider: AIProvider, vus: string[] = []) =>
  appelChatFlux(provider, provider.streamChatUrl('m', ''), [], {}, (texte) => vus.push(texte))
const oa = (texte: string, fin: string | null = null) =>
  `data: ${JSON.stringify({ choices: [{ delta: { content: texte }, finish_reason: fin }] })}`

test('le bloc de faits porte toute la partie, écrite comme à l’écran', async () => {
  const { report, coach } = await matDuBerger()
  const faits = contexteDeLaPartie(report, coach, {
    locale: 'fr',
    notation: 'lettres',
    camp: 'b',
    issue: 'w',
  })
  assert.match(faits, /jouait les Noirs/)
  assert.match(faits, /les Blancs ont gagné/)
  assert.match(faits, /1\. e4 .*2\. Dh5 .*3\. Fc4 .*Cf6.*4\. Dxf7#/s)
  assert.match(faits, /3… Cf6 \(Noirs, .*le moteur préférait g6/)
  assert.ok(faits.includes(coach.b.focus))
})

test('regardée de l’extérieur, la partie n’a pas de « tes coups »', async () => {
  const { report, coach } = await matDuBerger()
  const faits = contexteDeLaPartie(report, coach, {
    locale: 'fr',
    notation: 'lettres',
    camp: null,
    issue: null,
  })
  assert.match(faits, /de l’extérieur/)
  assert.ok(!faits.includes(coach.w.focus))
  assert.ok(!faits.includes('Résultat'))
})

test('la réflexion du modèle ne s’affiche pas, même coupée entre deux fragments', () => {
  const filtre = new FiltreDeReflexion()
  const vu = ['<thi', 'nk>Hmm, wait', '</th', 'ink>\n\nTon ', 'tournant'].map((f) =>
    filtre.ajouter(f),
  )
  assert.equal(vu.join(''), 'Ton tournant')
  assert.equal(sansReflexion('brouillon</think>Réponse'), 'Réponse')
  assert.equal(sansReflexion('<think>jamais fini'), '')
})

test('une réponse arrêtée au plafond est signalée', async () => {
  simulerFlux([oa('Bonne '), oa('partie'), oa('', 'length'), 'data: [DONE]'])
  const vus: string[] = []
  assert.deepEqual(await lire(fournisseur('groq'), vus), { texte: 'Bonne partie', coupee: true })
  assert.deepEqual(vus, ['Bonne ', 'partie'])

  simulerFlux([oa('Fini.'), oa('', 'stop')])
  assert.equal((await lire(fournisseur('groq'))).coupee, false)
})

test('une erreur annoncée dans le flux n’est plus une réponse vide', async () => {
  simulerFlux(['data: {"error":{"message":"quota"}}'])
  await assert.rejects(lire(fournisseur('openrouter')), /quota/)
  simulerFlux(['data: {"type":"error","error":{"message":"overloaded"}}'])
  await assert.rejects(lire(fournisseur('anthropic')), /overloaded/)
  simulerFlux([oa('', 'stop')])
  await assert.rejects(lire(fournisseur('groq')), { message: PANNES_IA.vide })
})

test('un réseau qui lâche garde ce qui était déjà écrit', async () => {
  simulerFlux([oa('Le début')], { casse: true })
  assert.deepEqual(await lire(fournisseur('groq')), { texte: 'Le début', coupee: true })
})

test('un modèle Ollama qui tient à réfléchir est rappelé sans l’option', async () => {
  const corps: Array<Record<string, unknown>> = []
  globalThis.fetch = (async (_url: unknown, init: RequestInit) => {
    corps.push(JSON.parse(String(init.body)))
    return corps.length === 1
      ? new Response('think refused', { status: 400 })
      : new Response('{"message":{"content":"Bien joué"}}\n{"done":true,"done_reason":"stop"}')
  }) as typeof fetch
  const reponse = await demanderEnFlux({
    provider: fournisseur('ollama'),
    model: 'm',
    apiKey: '',
    locale: 'fr',
    t: ((cle: string) => cle) as never,
    messages: [{ role: 'user', content: '?' }],
    maxTokens: 100,
    onFragment: () => {},
  })
  assert.equal(reponse.texte, 'Bien joué')
  assert.equal(corps[0]?.think, false)
  assert.ok(!('think' in (corps[1] ?? {})))
})

test('la limite gratuite atteinte invite à changer de service', () => {
  const t = ((cle: string) => cle) as never
  const erreur = new Error('HTTP 429: quota')
  assert.equal(messageErreur(erreur, t, fournisseur('ovhcloud')), 'ia.freeLimit')
  assert.equal(messageErreur(erreur, t, fournisseur('openai')), 'parts.iaTooMany')
})

test('sans clé, aucun en-tête d’autorisation ne part', () => {
  const entetes = (cle: string) =>
    fournisseur('ovhcloud')
      .buildHeaders(cle)
      .map(([nom]) => nom)
  assert.ok(!entetes('').includes('Authorization'))
  assert.ok(entetes('abc').includes('Authorization'))
})

test('« gratuit » ne se dit que de ce qui l’est quel que soit le modèle', () => {
  const gratuits = PROVIDERS.filter(estGratuit).map((provider) => provider.id)
  assert.deepEqual(gratuits, ['ollama', 'kilo', 'ovhcloud', 'llm7', 'groq', 'nvidia', 'cohere'])
  assert.equal(new Set(PROVIDERS.map((provider) => provider.id)).size, PROVIDERS.length)
})
