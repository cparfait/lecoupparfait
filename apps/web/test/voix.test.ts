/**
 * Quelle langue la voix annonce, pour quel texte.
 *
 * Le navigateur est simulé au plus court : une synthèse qui retient ce qu'on
 * lui donne. Le défaut visé ne lève rien — une phrase est lue, avec le mauvais
 * accent.
 */
import assert from 'node:assert/strict'
import { beforeEach, test } from 'node:test'

interface Enonce {
  text: string
  lang: string
  voice?: { name: string }
}
const dits: Enonce[] = []
const voix = (name: string, lang: string) => ({ name, lang, localService: true, default: false })

class Utterance {
  text: string
  lang = ''
  constructor(text: string) {
    this.text = text
  }
}
Object.assign(globalThis, {
  localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
  SpeechSynthesisUtterance: Utterance,
  window: {
    localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
    SpeechSynthesisUtterance: Utterance,
    addEventListener: () => {},
    speechSynthesis: {
      getVoices: () => [
        voix('Paul', 'fr-FR'),
        voix('Kate', 'en-GB'),
        voix('Jorge', 'es-ES'),
        voix('Joana', 'pt-PT'),
        voix('Luciana', 'pt_BR'),
        voix('Sinji', 'zh-HK'),
      ],
      cancel: () => {},
      speak: (enonce: Enonce) => dits.push(enonce),
    },
  },
})

const { chargerLangue } = await import('../src/lib/i18n/chargement.ts')
const { langueDeLaCle } = await import('../src/lib/i18n/resoudre.ts')
const { usePreferences } = await import('../src/lib/store/preferences.ts')
const { langueDuTexte, listVoices, speak, speakMove } = await import('../src/lib/speech.ts')

await chargerLangue('es')

beforeEach(() => {
  dits.length = 0
  usePreferences.setState({
    locale: 'es',
    voiceEnabled: true,
    voiceEngine: 'system',
    voiceName: null,
  })
})

test('le coach parle espagnol avec une voix espagnole', () => {
  speak('Error. Pierdes una torre.')
  assert.equal(dits[0]?.lang, 'es-ES')
  assert.equal(dits[0]?.voice?.name, 'Jorge')
})

test('une phrase restée en anglais garde une voix anglaise', () => {
  speak('Mistake. You lose a rook.', { langue: 'en' })
  assert.equal(dits[0]?.lang, 'en-GB')
  assert.equal(dits[0]?.voice?.name, 'Kate')
})

test('un coup annoncé se dit dans la langue de l’interface', () => {
  speakMove('Nf3')
  assert.equal(dits[0]?.text, 'caballo f 3')
  assert.equal(dits[0]?.voice?.name, 'Jorge')
})

test('la voix choisie ne lit pas une autre langue que la sienne', () => {
  usePreferences.setState({ voiceName: 'Jorge' })
  speak('Mistake.', { langue: 'en' })
  assert.equal(dits[0]?.voice?.name, 'Kate')
})

test('la langue d’une phrase est celle où elle est écrite, clé par clé', () => {
  const dictionnaires = {
    fr: { a: 'un', b: 'deux', c: 'trois' },
    en: { a: 'one', b: 'two' },
    es: { a: 'uno' },
  } as never
  assert.equal(langueDeLaCle('es', 'a', dictionnaires), 'es')
  assert.equal(langueDeLaCle('es', 'b', dictionnaires), 'en')
  assert.equal(langueDeLaCle('es', 'c', dictionnaires), 'fr')
  assert.equal(langueDeLaCle('fr', 'a', dictionnaires), 'fr')
})

test('un cadre traduit autour d’un texte anglais se lit en anglais', () => {
  assert.equal(langueDuTexte('game.check'), 'es')
  // Une clé absente partout vaut un texte non traduit.
  assert.notEqual(langueDuTexte('game.check', 'cle.inventee'), 'es')
})

test('le portugais préfère le Brésil, et le chinois prend ce qu’il trouve', async () => {
  assert.deepEqual(
    (await listVoices('pt')).map((entree) => entree.name),
    ['Luciana'],
  )
  assert.deepEqual(
    (await listVoices('zh')).map((entree) => entree.name),
    ['Sinji'],
  )
})
