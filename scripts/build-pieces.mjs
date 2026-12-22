#!/usr/bin/env node
/**
 * Dessine le jeu de pièces de la maison.
 *
 * Les dix jeux récupérés chez Lichess sont faits pour des damiers gris ou
 * bruns, avec des dégradés et des traits fins. Sur les cases jaunes, et à
 * quarante pixels sur un téléphone, on ne distinguait plus le fou du pion.
 * Celui-ci tient en six silhouettes pleines : une forme par pièce, un trait,
 * rien d'autre.
 *
 * Les deux camps partagent le même tracé. Les blanches sont pleines de blanc et
 * cernées d'encre ; les noires sont pleines d'encre et cernées de blanc, d'un
 * trait plus fin — sans lui, elles disparaissaient sur le fond de nuit quand
 * elles sont montrées hors du plateau.
 *
 * Usage :  node scripts/build-pieces.mjs
 */

import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ici = dirname(fileURLToPath(import.meta.url))
const dossier = join(resolve(ici, '..'), 'apps', 'web', 'public', 'pieces', 'maison')

const ENCRE = '#17122e'
const BLANC = '#ffffff'

/** Dans un carré de 100. `trait` : les détails, tracés dans la couleur opposée. */
const FORMES = {
  P: {
    corps:
      'M50 14a15 15 0 0 1 10 26c3 1 5 3 5 6s-3 5-6 5c1 13 5 20 14 27 3 2 4 5 4 9H23c0-4 1-7 4-9 9-7 13-14 14-27-3 0-6-2-6-5s2-5 5-6a15 15 0 0 1 10-26z',
  },
  R: {
    corps: 'M24 14h13v9h8v-9h10v9h8v-9h13v22l-9 8 3 27c6 2 9 6 9 16H21c0-10 3-14 9-16l3-27-9-8z',
  },
  B: {
    corps:
      'M50 7a6 6 0 0 1 4 10c11 8 17 18 17 27 0 7-4 12-10 15 1 7 4 11 10 15 5 3 7 7 7 13H22c0-6 2-10 7-13 6-4 9-8 10-15-6-3-10-8-10-15 0-9 6-19 17-27a6 6 0 0 1 4-10z',
    trait: 'M50 27v20M40 37h20',
  },
  N: {
    corps:
      'M42 8l9 10c20 3 30 20 30 44 0 9-1 17-3 25H26c0-14 6-21 14-27 5-4 7-8 6-13-5 5-12 7-18 7-2 5-6 8-10 7-5-1-8-6-6-11 5-9 11-15 15-24 2-5 6-8 11-9z',
    oeil: [41, 30, 3],
  },
  Q: {
    corps:
      'M50 6a6 6 0 0 1 3 11l9 20 11-17a6 6 0 1 1 7 3l-8 36c-2 6-3 9 1 13 5 3 7 8 7 15H20c0-7 2-12 7-15 4-4 3-7 1-13l-8-36a6 6 0 1 1 7-3l11 17 9-20a6 6 0 0 1 3-11z',
    trait: 'M29 62h42',
  },
  K: {
    corps:
      'M45 4h10v8h8v9h-8v8c4 1 7 3 9 6 11-5 24 1 24 14 0 9-7 16-14 23 4 4 6 9 6 15H20c0-6 2-11 6-15-7-7-14-14-14-23 0-13 13-19 24-14 2-3 5-5 9-6v-8h-8v-9h8z',
    trait: 'M28 70h44M50 38v24',
  },
}

mkdirSync(dossier, { recursive: true })
for (const [piece, { corps, trait, oeil }] of Object.entries(FORMES)) {
  for (const camp of ['w', 'b']) {
    const plein = camp === 'w' ? BLANC : ENCRE
    const contre = camp === 'w' ? ENCRE : BLANC
    const morceaux = [
      `<path d="${corps}" fill="${plein}" stroke="${contre}" stroke-width="${camp === 'w' ? 4 : 2.5}" stroke-linejoin="round"/>`,
      trait &&
        `<path d="${trait}" fill="none" stroke="${contre}" stroke-width="4" stroke-linecap="round"/>`,
      oeil && `<circle cx="${oeil[0]}" cy="${oeil[1]}" r="${oeil[2]}" fill="${contre}"/>`,
    ].filter(Boolean)
    // Une marge de 4 : la dame et le roi touchent le haut du carré, et leur
    // trait serait rogné.
    writeFileSync(
      join(dossier, `${camp}${piece}.svg`),
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 108 108">${morceaux.join('')}</svg>\n`,
    )
  }
}
console.log(`  ✓ maison : ${Object.keys(FORMES).length * 2} pièces dans ${dossier}`)
