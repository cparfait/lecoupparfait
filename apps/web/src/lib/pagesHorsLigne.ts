/**
 * Les pages qui s'ouvrent sans réseau.
 *
 * Les trois onglets, la séance du jour, les leçons, les ouvertures à rejouer et
 * les parties qui se jouent sur l'appareil. Le reste a besoin du serveur —
 * puzzles, duels, amis, Lichess, classement — et mène, sans réseau, à la page
 * `/hors-ligne`.
 *
 * Sans `'use client'` : `scripts/build-hors-ligne.mjs` lit aussi cette liste.
 */

import { ALL_LESSONS } from './lessons/index.ts'

export const PAGE_DE_REPLI = '/hors-ligne'

export const PAGES_HORS_LIGNE: readonly string[] = [
  '/',
  '/colonne',
  '/moi',
  '/jouer',
  '/jouer/ordinateur',
  '/jouer/local',
  '/progresser',
  '/debuter',
  '/apprendre',
  '/analyse',
  '/plus',
  '/preferences',
  '/ouvertures/entrainement',
  PAGE_DE_REPLI,
  ...ALL_LESSONS.map((lecon) => `/apprendre/${lecon.id}`),
]

/** Le dossier de `app/` qui rend cette page. */
export function routeDeLaPage(page: string): string {
  return ALL_LESSONS.some((lecon) => page === `/apprendre/${lecon.id}`)
    ? '/apprendre/[lessonId]'
    : page
}
