/**
 * Où est chaque chose, une fois pour toutes.
 *
 * Quatre onglets, et sous chacun une poignée d'écrans. Il y a eu cinq
 * rubriques, vingt-cinq puis trente-huit destinations, trois pages-sommaires,
 * enfin une page « Tout le reste » qui les listait toutes : ranger n'est pas
 * simplifier. La règle est maintenant la suivante :
 *
 *  - un **écran** répond à un besoin — des puzzles, les ouvertures, mes amis —
 *    et n'apparaît que dans un seul onglet ;
 *  - ce qui en est une variante est un **volet** de cet écran, et non une
 *    destination de plus : la manche chronométrée est une façon de faire des
 *    puzzles, l'éditeur une façon d'arriver à l'analyse.
 *
 * Chaque volet garde son adresse : un lien partagé ou un favori mène au bon
 * endroit, et le bouton « précédent » fonctionne. `TitreDePage` dessine les
 * volets tout seul, d'après l'adresse ; aucune page n'a rien à déclarer.
 *
 * Ce fichier ne contient que des données.
 */

import {
  BookOpen,
  ChartNoAxesColumnIncreasing,
  Crown,
  Gauge,
  GraduationCap,
  Handshake,
  Info,
  Monitor,
  MonitorDown,
  Puzzle,
  Scale,
  Settings,
  ShieldCheck,
  Swords,
  Target,
  Timer,
  Trophy,
  User,
  Users,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { TranslationKey } from './i18n/index.tsx'

export interface EntreeNav {
  href: string
  labelKey: TranslationKey
  icon: LucideIcon
  /** Réservée à l'ordinateur : masquée au doigt, où elle ne mènerait à rien. */
  bureau?: boolean
}

export interface Volet {
  href: string
  labelKey: TranslationKey
}

export interface Ecran extends EntreeNav {
  id: string
  /** L'onglet qui le propose, et vers lequel il remonte. */
  onglet: '/progresser' | '/jouer' | '/moi'
  /** Ses façons de s'en servir. La première est toujours `href`. */
  volets?: Volet[]
}

export const ECRANS: Ecran[] = [
  // ── Apprendre ──────────────────────────────────────────────────────────
  {
    id: 'lecons',
    onglet: '/progresser',
    href: '/apprendre',
    labelKey: 'ecrans.lecons',
    icon: GraduationCap,
    volets: [
      { href: '/apprendre', labelKey: 'ecrans.programme' },
      { href: '/apprendre/principes', labelKey: 'ecrans.principes' },
      { href: '/glossaire', labelKey: 'ecrans.lexique' },
      { href: '/apprendre/ecoute', labelKey: 'ecrans.ecouter' },
    ],
  },
  {
    id: 'puzzles',
    onglet: '/progresser',
    href: '/puzzles',
    labelKey: 'ecrans.puzzles',
    icon: Puzzle,
    volets: [
      { href: '/puzzles', labelKey: 'ecrans.monNiveau' },
      { href: '/puzzles?defi=1', labelKey: 'ecrans.defi' },
      { href: '/puzzles/rush', labelKey: 'ecrans.rush' },
      { href: '/puzzles/duel', labelKey: 'ecrans.duel' },
      { href: '/vision', labelKey: 'ecrans.vision' },
    ],
  },
  {
    id: 'ouvertures',
    onglet: '/progresser',
    href: '/ouvertures',
    labelKey: 'ecrans.ouvertures',
    icon: BookOpen,
    volets: [
      { href: '/ouvertures', labelKey: 'ecrans.explorer' },
      { href: '/ouvertures/entrainement', labelKey: 'ecrans.reviser' },
      { href: '/ouvertures/enjeux', labelKey: 'ecrans.idees' },
    ],
  },
  {
    id: 'finales',
    onglet: '/progresser',
    href: '/finales',
    labelKey: 'ecrans.finales',
    icon: Crown,
  },
  {
    id: 'carriere',
    onglet: '/progresser',
    href: '/carriere',
    labelKey: 'ecrans.carriere',
    icon: Trophy,
  },

  // ── Jouer ──────────────────────────────────────────────────────────────
  {
    id: 'ordinateur',
    onglet: '/jouer',
    href: '/jouer/ordinateur',
    labelKey: 'nav.vsComputer',
    icon: Monitor,
  },
  {
    id: 'quelquun',
    onglet: '/jouer',
    href: '/jouer/ami',
    labelKey: 'ecrans.quelquun',
    icon: Handshake,
    volets: [
      { href: '/jouer/ami', labelKey: 'ecrans.unAmi' },
      { href: '/jouer/lichess', labelKey: 'ecrans.surLichess' },
      { href: '/correspondance', labelKey: 'ecrans.correspondance' },
      { href: '/jouer/local', labelKey: 'ecrans.memeEcran' },
    ],
  },
  {
    id: 'theme',
    onglet: '/jouer',
    href: '/jouer/pedagogique',
    labelKey: 'ecrans.theme',
    icon: Target,
  },
  {
    id: 'galerie',
    onglet: '/jouer',
    href: '/jouer/adversaires',
    labelKey: 'ecrans.adversaires',
    icon: Users,
  },
  {
    id: 'tournois',
    onglet: '/jouer',
    href: '/tournois',
    labelKey: 'ecrans.tournois',
    icon: Trophy,
    volets: [
      { href: '/tournois', labelKey: 'ecrans.arenes' },
      { href: '/jouer/regarder', labelKey: 'ecrans.enDirect' },
    ],
  },

  // ── Moi ────────────────────────────────────────────────────────────────
  {
    id: 'progres',
    onglet: '/moi',
    href: '/apprendre/palier',
    labelKey: 'ecrans.progres',
    icon: ChartNoAxesColumnIncreasing,
    volets: [
      { href: '/apprendre/palier', labelKey: 'ecrans.palier' },
      { href: '/progresser/erreurs', labelKey: 'ecrans.erreurs' },
      { href: '/progresser/coach', labelKey: 'ecrans.coach' },
      { href: '/statistiques', labelKey: 'ecrans.chiffres' },
    ],
  },
  {
    id: 'analyse',
    onglet: '/moi',
    href: '/analyse',
    labelKey: 'ecrans.analyse',
    icon: Gauge,
    volets: [
      { href: '/analyse', labelKey: 'ecrans.unePartie' },
      { href: '/editeur', labelKey: 'ecrans.unePosition' },
      { href: '/etudes', labelKey: 'ecrans.etudes' },
    ],
  },
  {
    id: 'amis',
    onglet: '/moi',
    href: '/amis',
    labelKey: 'ecrans.amis',
    icon: Users,
    volets: [
      { href: '/amis', labelKey: 'ecrans.mesAmis' },
      { href: '/classement', labelKey: 'ecrans.classement' },
    ],
  },
  {
    id: 'club',
    onglet: '/moi',
    href: '/outils/pendule',
    labelKey: 'ecrans.club',
    icon: Timer,
    volets: [
      { href: '/outils/pendule', labelKey: 'ecrans.pendule' },
      { href: '/outils/elo', labelKey: 'ecrans.elo' },
      { href: '/outils/tirage', labelKey: 'ecrans.tirage' },
      { href: '/outils/arbitrage', labelKey: 'ecrans.arbitrage' },
    ],
  },
  {
    id: 'reglages',
    onglet: '/moi',
    href: '/preferences',
    labelKey: 'moi.reglages',
    icon: Settings,
  },
]

/** Les écrans d'un onglet, dans l'ordre où il les montre. */
export function ecransDe(onglet: Ecran['onglet']): Ecran[] {
  return ECRANS.filter((ecran) => ecran.onglet === onglet)
}

/** Ce qu'on ne lit qu'une fois : le pied de page, et le bas des réglages. */
export const PAGES_APPLICATION: EntreeNav[] = [
  { href: '/installer', labelKey: 'nav.installDesktop', icon: MonitorDown, bureau: true },
  { href: '/a-propos', labelKey: 'nav.about', icon: Info },
  { href: '/credits', labelKey: 'nav.credits', icon: Scale },
  { href: '/confidentialite', labelKey: 'nav.privacy', icon: ShieldCheck },
]

/**
 * Les quatre onglets : aujourd'hui, apprendre, jouer, moi.
 *
 * `sous` dit ce que chacun éclaire en plus de son adresse et de ses écrans.
 * Le préfixe le plus long l'emporte : `/apprendre/palier` est dans « Moi »
 * alors que `/apprendre` est dans « Apprendre ».
 */
export const ONGLETS: Array<EntreeNav & { sous: string[] }> = [
  { href: '/', labelKey: 'nav.today', icon: Crown, sous: ['/colonne', '/debuter'] },
  {
    href: '/progresser',
    labelKey: 'ecrans.apprendre',
    icon: GraduationCap,
    sous: ['/apprendre'],
  },
  { href: '/jouer', labelKey: 'nav.play', icon: Swords, sous: [] },
  {
    href: '/moi',
    labelKey: 'nav.me',
    icon: User,
    sous: [
      '/apprendre/niveau',
      '/profil',
      '/connexion',
      '/appli',
      '/compte',
      '/admin',
      ...PAGES_APPLICATION.map((page) => page.href),
    ],
  },
]

const chemin = (href: string) => href.split(/[?#]/)[0] ?? href

/** `/jouer` couvre `/jouer/ami`, mais pas `/jouerie`. */
const couvre = (racine: string, pathname: string) =>
  pathname === racine || (racine !== '/' && pathname.startsWith(`${racine}/`))

/** Toutes les adresses connues, et l'onglet de chacune. */
const ADRESSES: Array<[string, string]> = [
  ...ONGLETS.flatMap((onglet) =>
    [onglet.href, ...onglet.sous].map((href): [string, string] => [href, onglet.href]),
  ),
  ...ECRANS.flatMap((ecran) =>
    [ecran.href, ...(ecran.volets ?? []).map((volet) => volet.href)].map(
      (href): [string, string] => [chemin(href), ecran.onglet],
    ),
  ),
]

/** L'adresse de l'onglet qui éclaire ce chemin, ou `null`. */
export function ongletDe(pathname: string): string | null {
  let trouve: [string, string] | null = null
  for (const adresse of ADRESSES) {
    if (couvre(adresse[0], pathname) && adresse[0].length > (trouve?.[0].length ?? 0)) {
      trouve = adresse
    }
  }
  return trouve?.[1] ?? null
}

/**
 * L'écran dont ce chemin est un volet, au caractère près.
 *
 * `/puzzles/duel/abc` est une partie en cours, pas un volet : les volets n'y
 * paraissent pas.
 */
export function ecranDuVolet(pathname: string): Ecran | null {
  return (
    ECRANS.find((ecran) => ecran.volets?.some((volet) => chemin(volet.href) === pathname)) ?? null
  )
}
