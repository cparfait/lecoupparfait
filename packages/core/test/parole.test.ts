/**
 * Ce que la voix reçoit, langue par langue.
 *
 * Une faute ici ne se voit nulle part : elle s'entend, et seulement de qui
 * parle la langue. D'où des phrases entières, écrites comme les textes du jeu.
 */

import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import { LANGUES_PARLEES, phraseDEssai, sanToSpeech, textePourLaVoix } from '../src/parole.ts'

test('un coup du moteur se dit dans chaque langue', () => {
  assert.equal(sanToSpeech('Nf3', 'es'), 'caballo f 3')
  assert.equal(sanToSpeech('Rxd5', 'es'), 'torre captura en d 5')
  assert.equal(sanToSpeech('Qh4#', 'de'), 'Dame h 4 Schachmatt')
  assert.equal(sanToSpeech('Kxe2', 'tr'), 'şah alır e 2')
  assert.equal(sanToSpeech('Bc4+', 'ru'), 'слон цэ 4 шах')
  assert.equal(sanToSpeech('O-O', 'nl'), 'korte rokade')
  assert.equal(sanToSpeech('O-O-O+', 'pl'), 'długa roszada szach')
  assert.equal(sanToSpeech('Raxd1', 'it'), 'torre prende in d 1')
  assert.equal(sanToSpeech('e8=Q+', 'pt'), 'peão é 8 promove a dama xeque')
  assert.equal(sanToSpeech('Nf3', 'uk'), 'кінь еф 3')
  assert.equal(sanToSpeech('Bxc4', 'cs'), 'střelec bere na c 4')
  assert.equal(sanToSpeech('Rd1', 'sv'), 'torn d 1')
})

test('la lettre locale passe avant la lettre anglaise', () => {
  // `R` : tour en anglais, roi en espagnol. `K` : roi en anglais, tour en turc
  // et, en cyrillique, cavalier en russe — où « Кр » est le roi.
  assert.equal(sanToSpeech('Rxd5', 'es', 'es'), 'rey captura en d 5')
  assert.equal(sanToSpeech('Ka1', 'tr', 'tr'), 'kale a 1')
  assert.equal(sanToSpeech('Крf1', 'ru', 'ru'), 'король эф 1')
  assert.equal(sanToSpeech('Кf3', 'ru', 'ru'), 'конь эф 3')
  assert.equal(sanToSpeech('Крf1', 'uk', 'uk'), 'король еф 1')
  // Le `S` tchèque est un fou, le `S` suédois un cavalier.
  assert.equal(sanToSpeech('Sf3', 'cs', 'cs'), 'střelec f 3')
  assert.equal(sanToSpeech('Sf3', 'sv', 'sv'), 'springare f 3')
})

test('un coup cité dans une phrase est épelé, dans toutes les écritures', () => {
  assert.equal(textePourLaVoix('Mieux valait Cf3.', 'fr'), 'Mieux valait cavalier f 3.')
  assert.equal(textePourLaVoix('Era mejor Cf3.', 'es'), 'Era mejor caballo f 3.')
  assert.equal(textePourLaVoix('Лучше было Кf3.', 'ru'), 'Лучше было конь эф 3.')
  assert.equal(textePourLaVoix('应该走Nf3，控制e5。', 'zh'), '应该走马 f 3，控制e 5。')
  assert.equal(textePourLaVoix('Besser war Sbd7.', 'de'), 'Besser war Springer d 7.')
})

test('aucun mot français ne passe dans une phrase étrangère', () => {
  assert.equal(textePourLaVoix('After O-O, Qh7# wins.', 'en').includes('roque'), false)
  assert.equal(
    textePourLaVoix('After O-O, Qh7# wins.', 'en'),
    'After kingside castles, queen h 7 checkmate wins.',
  )
  assert.equal(textePourLaVoix('Nf3?', 'en'), 'knight f 3, mistake,')
  // Une langue sans vocabulaire perd ses symboles, et n'emprunte aucun mot.
  assert.equal(textePourLaVoix('**Hyvä** siirto: e4!', 'fi'), 'Hyvä siirto: e 4,')
  // « pat » ne devient « patte » qu'en français.
  assert.equal(textePourLaVoix('Pat ist remis.', 'de'), 'Pat ist remis.')
  assert.equal(textePourLaVoix('Le pat est nul.', 'fr'), 'Le patte est nul.')
})

test('la ponctuation ordinaire n’est pas une annotation', () => {
  assert.equal(textePourLaVoix('Que faire ? Bravo !', 'fr'), 'Que faire ? Bravo !')
  assert.equal(textePourLaVoix('¿Qué ataca? ¡Bravo!', 'es'), '¿Qué ataca? ¡Bravo!')
})

test('chaque langue a une phrase d’essai et un alphabet sans doublon', () => {
  for (const langue of LANGUES_PARLEES) {
    assert.ok(phraseDEssai(langue).length > 15, langue)
    const noms = ['Nf3', 'Bf3', 'Rf3', 'Qf3', 'Kf3', 'f3'].map((san) => sanToSpeech(san, langue))
    assert.equal(new Set(noms).size, 6, langue)
  }
})
