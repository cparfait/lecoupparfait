#!/usr/bin/env node
/**
 * Vérifie les variantes de l'entraînement aux ouvertures.
 *
 * Une variante fausse s'apprend aussi bien qu'une juste, et par cœur. Ce qui
 * est vérifié :
 *
 *  - chaque suite est **jouable**, écrite comme chess.js l'écrit : la page
 *    compare les coups caractère pour caractère ;
 *  - elle finit sur un coup du camp qui l'apprend : sinon la dernière réponse
 *    de l'adversaire resterait sans suite ;
 *  - dans une même ouverture, une position n'a **qu'une** réponse à retenir ;
 *  - deux variantes ne se confondent pas, et chaque ouverture en a au moins
 *    deux ;
 *  - l'identifiant tient dans la colonne qui garde la progression.
 *
 * Usage :  node --experimental-strip-types scripts/check-variantes.mjs
 */

import { Chess } from 'chess.js'

const { FICHES_ENJEUX } = await import('../apps/web/src/lib/ouvertures/enjeux.ts')
const { VARIANTES, variantesDe } = await import('../apps/web/src/lib/ouvertures/variantes.ts')

let erreurs = 0
function echec(id, message) {
  erreurs++
  console.error(`  ✗ ${id} — ${message}`)
}

/** `lesson_progress.lesson_id`, préfixe compris. */
const LONGUEUR_MAX = 64
const PREFIXE = 'ouverture:'

for (const fiche of FICHES_ENJEUX) {
  const variantes = variantesDe(fiche.id)
  if (variantes.length < 2) echec(fiche.id, 'moins de deux variantes à apprendre')

  /** Position (sans compteurs) → coup à retenir. */
  const reponses = new Map()
  const suites = new Set()

  for (const variante of variantes) {
    if (!/^[a-z0-9-]+:[a-z0-9-]+$/.test(variante.id)) echec(variante.id, 'identifiant mal formé')
    if (`${PREFIXE}${variante.id}`.length > LONGUEUR_MAX)
      echec(variante.id, 'identifiant trop long')

    const cle = variante.coups.join(' ')
    if (suites.has(cle)) echec(variante.id, 'même suite qu’une autre variante')
    suites.add(cle)

    const echiquier = new Chess()
    for (const san of variante.coups) {
      const epd = echiquier.fen().split(' ').slice(0, 4).join(' ')
      const trait = echiquier.turn()
      let coup
      try {
        coup = echiquier.move(san)
      } catch {
        echec(variante.id, `coup injouable : ${san}`)
        break
      }
      if (coup.san !== san) echec(variante.id, `« ${san} » s'écrit « ${coup.san} »`)
      if (trait !== variante.camp) continue
      const connue = reponses.get(epd)
      if (connue && connue !== san) {
        echec(variante.id, `deux réponses pour la même position : ${connue} et ${san}`)
      }
      reponses.set(epd, san)
    }
    if (echiquier.turn() === variante.camp) echec(variante.id, 'finit sur un coup adverse')
  }
}

if (erreurs > 0) {
  console.error(`\n❌  ${erreurs} problème${erreurs > 1 ? 's' : ''} dans les variantes.\n`)
  process.exit(1)
}
console.log(`\n✅  ${VARIANTES.length} variantes d'ouverture valides.\n`)
