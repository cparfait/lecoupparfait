/**
 * La structure de la navigation, en un seul endroit.
 *
 * Le principe de rangement : **à gauche ce qu'on veut faire, à droite soi.**
 * On ouvre l'application en sachant qu'on vient jouer, ou progresser, bien
 * avant de savoir avec quel outil — d'où un classement par verbe plutôt que
 * par nature d'objet. Ranger « finales » dans une « bibliothèque » obligerait à
 * deviner dans quelle boîte on l'a mise.
 *
 * Trois verbes, et non plus quatre : jouer, progresser, analyser. « Apprendre »
 * et « S'entraîner » se disputaient la même intention — devenir meilleur — et
 * obligeaient à choisir entre deux mots avant de trouver le palier, le test de
 * niveau ou les finales, que chacun des deux aurait pu revendiquer. Le test de
 * niveau figurait d'ailleurs dans les deux. Ils ne font plus qu'une rubrique,
 * « Progresser », et la barre du téléphone y gagne un onglet d'air.
 *
 * Ce fichier ne contient que des données. L'en-tête, le menu mobile et la barre
 * inférieure les lisent tous les trois : auparavant chacun tenait sa propre
 * liste, et elles divergeaient — sept pages n'étaient plus atteignables depuis
 * nulle part.
 */

import {
  BarChart3,
  BookMarked,
  BookOpen,
  Calculator,
  Crown,
  Dices,
  Eye,
  Gauge,
  Globe,
  GraduationCap,
  Grid3x3,
  Handshake,
  Headphones,
  Home,
  Info,
  LayoutGrid,
  ListChecks,
  Mail,
  Monitor,
  MonitorDown,
  Puzzle,
  Radar,
  Repeat,
  RotateCcw,
  Scale,
  Settings,
  ShieldCheck,
  Star,
  Swords,
  Target,
  Timer,
  TrendingUp,
  Trophy,
  Users,
  Zap,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { TranslationKey } from './i18n/index.tsx'
import { NOMBRE_DE_LECONS } from './lessons/compte.ts'

export interface EntreeNav {
  href: string
  labelKey: TranslationKey
  icon: LucideIcon
  /** Une demi-phrase affichée sous le libellé, dans les panneaux déroulants. */
  hintKey?: TranslationKey
  /** Valeurs interpolées dans `hintKey` — un nombre calculé, jamais recopié. */
  hintVars?: Record<string, string | number>
  /**
   * Autres chemins que cette entrée éclaire dans la barre inférieure.
   *
   * « Progresser » mène au sommaire `/progresser`, mais ce qu'il propose vit
   * sous `/apprendre`, `/puzzles`, `/finales`, `/carriere`… : sans cela,
   * l'onglet s'éteignait dès qu'on ouvrait ce qu'il venait de proposer — on ne
   * savait plus dans quelle rubrique on se trouvait.
   */
  actifSur?: string[]
  /**
   * Réservée à l'ordinateur : masquée au doigt — téléphone, tablette, appli
   * Android —, où elle ne mènerait à rien d'utile.
   */
  bureau?: boolean
  /** Le groupe de la rubrique où ranger l'entrée — voir `SectionNav.groupes`. */
  groupe?: string
}

export interface GroupeNav {
  id: string
  labelKey: TranslationKey
  /**
   * Le groupe que le menu met en avant : posé sur un fond, ses icônes dans la
   * teinte de la rubrique. Un seul par rubrique, sinon plus aucun ne l'est.
   */
  enAvant?: boolean
}

export interface SectionNav {
  id: string
  labelKey: TranslationKey
  icon: LucideIcon
  /**
   * Page-sommaire de la section, quand elle existe.
   *
   * Le titre du panneau y renvoie : un menu déroulant se referme au premier
   * clic, et quelqu'un qui veut simplement « voir ce qu'il y a dans Jouer »
   * doit pouvoir atterrir quelque part plutôt que d'avoir à choisir tout de
   * suite.
   */
  sommaire?: string
  /**
   * Chemins qui relèvent de la rubrique sans figurer dans ses entrées.
   *
   * Les anciennes pages-sommaires `/entrainer` et `/apprendre` restent
   * ouvertes — des liens y mènent encore — mais ne sont plus des entrées du
   * menu. Sans cette liste, leur titre perdait la teinte de sa rubrique et
   * l'en-tête n'allumait plus aucun onglet : on arrivait nulle part.
   */
  aussiSur?: string[]
  /**
   * Teinte de la section.
   *
   * Une teinte par rubrique, et aucune n'est le violet de l'action. Elles
   * étaient quatre pour six rubriques, deux servaient donc deux fois, et le
   * violet teintait « Jouer » et « Analyse » en plus des boutons : la couleur
   * ne disait plus rien. Chaque rubrique a la sienne (`--rub-*` dans
   * `globals.css`), posée à un seul endroit — la pastille d'icône de ses cartes
   * et le trait de son onglet. Dedans, une page est monochrome.
   *
   * Toujours une variable du thème, jamais une valeur en dur : le thème clair
   * assombrit chacune pour tenir le contraste.
   */
  teinte: string
  /**
   * Les groupes de la rubrique, dans l'ordre — quand elle en a.
   *
   * « Progresser » a fini par compter quatorze destinations. Alignées dans un
   * menu, elles demandaient 890 pixels et une barre de défilement : les leçons
   * se perdaient entre les puzzles et le glossaire, alors qu'apprendre est la
   * raison d'être de l'application. Rangées en groupes titrés, elles tiennent
   * en colonnes côte à côte, et la page de la rubrique reprend les mêmes.
   *
   * Chaque entrée nomme son groupe (`EntreeNav.groupe`) ; les entrées d'un même
   * groupe se suivent dans `entrees`, et l'ordre de `entrees` reste celui de
   * lecture partout ailleurs.
   */
  groupes?: GroupeNav[]
  entrees: EntreeNav[]
}

export const SECTIONS: SectionNav[] = [
  {
    id: 'jouer',
    teinte: 'var(--rub-jouer)',
    labelKey: 'nav.play',
    icon: Swords,
    sommaire: '/jouer',
    entrees: [
      // D'abord les deux façons de jouer une partie tout de suite : contre la
      // machine, contre quelqu'un. Ce sont elles qu'on vient chercher, et elles
      // ne demandent rien.
      {
        href: '/jouer/ordinateur',
        labelKey: 'nav.vsComputer',
        icon: Monitor,
        hintKey: 'nav.vsComputerHint',
      },
      // « Contre quelqu'un » couvre les deux rythmes : le lien en temps réel et
      // la correspondance sur plusieurs jours. Ils étaient séparés, ce qui
      // faisait choisir le mécanisme avant la cadence.
      {
        href: '/jouer/ami',
        labelKey: 'nav.vsFriend',
        icon: Handshake,
        hintKey: 'nav.vsFriendHint',
      },
      {
        href: '/jouer/lichess',
        labelKey: 'nav.lichess',
        icon: Globe,
        hintKey: 'nav.lichessHint',
      },
      // Ni séance pédagogique ni carrière ici.
      //
      // La séance était une entrée à part alors que c'est la même partie contre
      // l'ordinateur, avec un thème annoncé et un bilan : elle devient une
      // option de ce réglage, et sa page `/jouer/pedagogique` reste ouverte aux
      // liens qui y mènent. La carrière, elle, passe dans « Progresser » : on
      // y joue, mais on y vient pour avancer d'un chapitre, pas pour faire une
      // partie — c'est la même question que le palier.
      {
        href: '/jouer/local',
        labelKey: 'nav.localGame',
        icon: Users,
        hintKey: 'nav.localGameHint',
      },
      // La boîte des correspondances, revenue dans « Jouer ».
      //
      // Elle avait été rangée dans « Communauté » au motif qu'elle concerne des
      // gens plutôt qu'une façon de jouer. C'est vrai de la liste, et faux de
      // ce qu'on vient y faire : on l'ouvre pour **jouer son coup**. Personne
      // ne cherche « où en sont mes parties par correspondance ? » dans la même
      // rubrique que le classement et le carnet d'adresses.
      {
        href: '/correspondance',
        labelKey: 'nav.correspondence',
        icon: Mail,
        hintKey: 'nav.correspondenceHint',
      },
      {
        href: '/tournois',
        labelKey: 'nav.tournaments',
        icon: Trophy,
        hintKey: 'nav.tournamentsHint',
      },
      { href: '/jouer/regarder', labelKey: 'nav.watch', icon: Eye, hintKey: 'nav.watchHint' },
    ],
  },
  /**
   * Progresser : tout ce qui sert à devenir meilleur, en une rubrique.
   *
   * Elle réunit ce qui vivait dans « Apprendre » et « S'entraîner », plus la
   * carrière, et range le tout en trois groupes : ce qu'on apprend, ce qu'on
   * pratique, ce qu'on consulte.
   *
   * Apprendre d'abord, et les leçons en tête. Le palier ouvrait la liste —
   * « où j'en suis ? » avant « qu'est-ce que je fais ? » —, mais sur quatorze
   * lignes à plat, la première qui enseignait quelque chose arrivait en
   * troisième position, et l'on ne voyait plus que l'application sert d'abord
   * à apprendre. Le palier et le test de niveau restent dans le même groupe :
   * ils disent par quoi commencer.
   *
   * Une seule teinte, celle d'« Apprendre » : deux couleurs dans une même
   * rubrique auraient redessiné la frontière qu'on vient de retirer. Les
   * groupes se distinguent par leur titre, pas par une couleur.
   */
  {
    id: 'progresser',
    teinte: 'var(--rub-apprendre)',
    labelKey: 'nav.progress',
    icon: TrendingUp,
    sommaire: '/progresser',
    // L'ancienne page-sommaire de l'entraînement reste ouverte aux liens, mais
    // n'est plus l'entrée d'aucun menu. `/apprendre`, lui, est l'entrée
    // « Leçons ».
    aussiSur: ['/entrainer'],
    groupes: [
      { id: 'apprendre', labelKey: 'nav.groupLearn', enAvant: true },
      { id: 'entrainer', labelKey: 'nav.groupTrain' },
      { id: 'consulter', labelKey: 'nav.groupReference' },
    ],
    entrees: [
      // En tête : c'est la seule porte qui ne suppose rien de connu.
      {
        href: '/debuter',
        labelKey: 'nav.firstWin',
        icon: Star,
        hintKey: 'nav.firstWinHint',
        groupe: 'apprendre',
      },
      {
        href: '/apprendre',
        labelKey: 'nav.lessons',
        icon: GraduationCap,
        hintKey: 'nav.lessonsHint',
        hintVars: { n: NOMBRE_DE_LECONS },
        groupe: 'apprendre',
      },
      {
        href: '/carriere',
        labelKey: 'nav.career',
        icon: Trophy,
        hintKey: 'nav.careerHint',
        groupe: 'apprendre',
      },
      // Le palier répond à « je suis à 900, qu'est-ce qui me coûte des
      // points ? », et le test dit dans quel palier on est. Il figurait dans
      // les deux anciennes rubriques, faute d'en avoir une.
      {
        href: '/apprendre/palier',
        labelKey: 'nav.palier',
        icon: Target,
        hintKey: 'nav.palierHint',
        groupe: 'apprendre',
      },
      {
        href: '/apprendre/niveau',
        labelKey: 'nav.levelTest',
        icon: Gauge,
        hintKey: 'nav.levelTestHint',
        groupe: 'apprendre',
      },
      {
        href: '/puzzles',
        labelKey: 'nav.puzzles',
        icon: Puzzle,
        hintKey: 'nav.puzzlesHint',
        groupe: 'entrainer',
      },
      {
        href: '/puzzles?defi=1',
        labelKey: 'nav.dailyChallenge',
        icon: Zap,
        hintKey: 'nav.dailyChallengeHint',
        groupe: 'entrainer',
      },
      {
        href: '/puzzles/rush',
        labelKey: 'nav.puzzleRush',
        icon: Timer,
        hintKey: 'nav.puzzleRushHint',
        groupe: 'entrainer',
      },
      {
        href: '/puzzles/duel',
        labelKey: 'nav.puzzleDuel',
        icon: Swords,
        hintKey: 'nav.puzzleDuelHint',
        groupe: 'entrainer',
      },
      // Avant les erreurs à revoir, qu'il remplit : il lit les parties jouées
      // sur Chess.com et Lichess et dit quoi travailler.
      {
        href: '/progresser/coach',
        labelKey: 'coach.nav',
        icon: Radar,
        hintKey: 'coach.navHint',
        groupe: 'entrainer',
      },
      // Ses propres fautes, après les positions des autres : même geste que
      // les puzzles, mais le matériau vient de ses analyses. Sous
      // `/progresser`, ce qui allume la rubrique sans rien ajouter à
      // `actifSur`.
      {
        href: '/progresser/erreurs',
        labelKey: 'revoir.nav',
        icon: RotateCcw,
        hintKey: 'revoir.navHint',
        groupe: 'entrainer',
      },
      // Ses ouvertures, choisies puis rejouées de mémoire. L'explorateur et les
      // fiches, qui se lisent, restent dans « Consulter ».
      {
        href: '/ouvertures/entrainement',
        labelKey: 'mesOuvertures.nav',
        icon: Repeat,
        hintKey: 'mesOuvertures.navHint',
        groupe: 'entrainer',
      },
      // Les finales se pratiquent — on les joue contre le moteur —, et la
      // vision aussi : elles s'entraînent, elles ne se consultent pas.
      {
        href: '/finales',
        labelKey: 'nav.endgames',
        icon: Crown,
        hintKey: 'nav.endgamesHint',
        groupe: 'entrainer',
      },
      {
        href: '/vision',
        labelKey: 'nav.vision',
        icon: Eye,
        hintKey: 'nav.visionHint',
        groupe: 'entrainer',
      },
      // Puis les références, qu'on consulte plus qu'on ne les pratique.
      {
        href: '/ouvertures',
        labelKey: 'nav.openings',
        icon: BookOpen,
        hintKey: 'nav.openingsHint',
        groupe: 'consulter',
      },
      {
        href: '/apprendre/principes',
        labelKey: 'nav.principes',
        icon: ListChecks,
        hintKey: 'nav.principesHint',
        groupe: 'consulter',
      },
      {
        href: '/glossaire',
        labelKey: 'nav.glossary',
        icon: BookMarked,
        hintKey: 'nav.glossaryHint',
        groupe: 'consulter',
      },
      {
        href: '/apprendre/ecoute',
        labelKey: 'nav.listen',
        icon: Headphones,
        hintKey: 'nav.listenHint',
        groupe: 'consulter',
      },
    ],
  },
  {
    id: 'analyser',
    teinte: 'var(--rub-analyser)',
    labelKey: 'nav.analysis',
    icon: Gauge,
    sommaire: '/analyse',
    entrees: [
      {
        href: '/analyse',
        labelKey: 'nav.analyseGame',
        icon: Gauge,
        hintKey: 'nav.analyseGameHint',
      },
      { href: '/etudes', labelKey: 'nav.studies', icon: BookMarked, hintKey: 'nav.studiesHint' },
      { href: '/editeur', labelKey: 'nav.editor', icon: Grid3x3, hintKey: 'nav.editorHint' },
    ],
  },
  {
    id: 'communaute',
    teinte: 'var(--rub-communaute)',
    labelKey: 'nav.community',
    icon: Users,
    // La seule rubrique qui n'avait pas de page à elle. Ses quatre écrans ne se
    // rejoignaient donc nulle part, et sur téléphone ils n'existaient que dans
    // le panneau « Menu » — un bouton qui ne dit pas ce qu'il contient. Le
    // panneau a disparu : la rubrique vit dans « Plus », la page sur téléphone
    // et le menu de l'en-tête sur ordinateur (voir `SECTIONS_DANS_PLUS`).
    sommaire: '/communaute',
    entrees: [
      {
        href: '/classement',
        labelKey: 'nav.leaderboard',
        icon: Trophy,
        hintKey: 'nav.leaderboardHint',
      },
      { href: '/amis', labelKey: 'nav.friends', icon: Users, hintKey: 'nav.friendsHint' },
      {
        href: '/statistiques',
        labelKey: 'nav.stats',
        icon: BarChart3,
        hintKey: 'nav.statsHint',
      },
    ],
  },
  /**
   * Outils.
   *
   * La dernière rubrique, et la seule qui ne serve pas à jouer une partie sur
   * l'écran : ce qu'on y trouve accompagne une partie qui se joue ailleurs —
   * sur un vrai plateau, en face de quelqu'un. La pendule l'a inaugurée ; le
   * calculateur Elo, le tirage au sort et l'aide-mémoire d'arbitrage suivent
   * le même principe, l'écran au service du bois et non l'inverse.
   */
  {
    id: 'outils',
    teinte: 'var(--rub-outils)',
    labelKey: 'nav.tools',
    icon: Timer,
    sommaire: '/outils',
    entrees: [
      {
        href: '/outils/pendule',
        labelKey: 'nav.clock',
        icon: Timer,
        hintKey: 'nav.clockHint',
      },
      {
        href: '/outils/elo',
        labelKey: 'nav.eloCalculator',
        icon: Calculator,
        hintKey: 'nav.eloCalculatorHint',
      },
      { href: '/outils/tirage', labelKey: 'nav.draw', icon: Dices, hintKey: 'nav.drawHint' },
      {
        href: '/outils/arbitrage',
        labelKey: 'nav.arbiter',
        icon: Scale,
        hintKey: 'nav.arbiterHint',
      },
    ],
  },
]

/**
 * Les pages qui concernent l'application elle-même, et non le jeu.
 *
 * Une seule liste, lue par le menu du compte, la page « Plus » et le pied de
 * page : elles vivaient dans un menu sous le nom du site, derrière un
 * engrenage, et dans un pied de page invisible sous `lg`, c'est-à-dire à trois
 * endroits dont aucun n'était le bon.
 *
 * L'appli Android n'y figure plus, le temps qu'elle arrive sur le Play Store :
 * `/appli` reste en ligne pour qui l'a déjà, et ses mises à jour continuent de
 * s'annoncer dans l'appli elle-même.
 */
export const PAGES_APPLICATION: EntreeNav[] = [
  { href: '/preferences', labelKey: 'nav.settings', icon: Settings },
  { href: '/installer', labelKey: 'nav.installDesktop', icon: MonitorDown, bureau: true },
  { href: '/a-propos', labelKey: 'nav.about', icon: Info },
  { href: '/credits', labelKey: 'nav.credits', icon: Scale },
  { href: '/confidentialite', labelKey: 'nav.privacy', icon: ShieldCheck },
]

/**
 * Les rubriques que « Plus » regroupe, sur téléphone comme sur ordinateur.
 *
 * L'en-tête du bureau les alignait avec les trois autres, à plat : cinq
 * rubriques en haut, quatre onglets en bas, et deux façons de ranger la même
 * application selon la largeur de la fenêtre. Il suit désormais la barre du
 * bas — Jouer, Progresser, Analyser, Plus — et « Plus » y est un menu qui
 * reprend les entrées de la page `/plus`.
 */
export const SECTIONS_DANS_PLUS = ['communaute', 'outils'] as const

/** Vrai si la rubrique vit dans « Plus » plutôt que dans sa propre case. */
export function estDansPlus(section: SectionNav): boolean {
  return (SECTIONS_DANS_PLUS as readonly string[]).includes(section.id)
}

/**
 * Barre inférieure sur téléphone : l'accueil, trois rubriques, et « Plus ».
 *
 * Cinq onglets, et non plus six. La barre en a porté six — accueil, jouer,
 * apprendre, s'entraîner, analyser, plus — et chacun n'y disposait que de
 * cinquante-trois points : « S'entraîner » y frôlait son voisin, et deux
 * onglets sur six disaient à peu près la même chose. Apprendre et s'entraîner
 * ne font plus qu'un, « Progresser », et chaque onglet regagne un cinquième
 * de largeur.
 *
 * L'accueil garde sa place en tête : sans lui, il n'est atteignable que par le
 * nom du site, en haut à gauche — un lien que rien ne signale sur un écran
 * tactile, faute de survol. Personne ne le trouvait. « Communauté » et
 * « Outils » vivent dans « Plus ».
 *
 * `actifSur` doit couvrir toutes les adresses de la rubrique, anciennes
 * pages-sommaires comprises : un lien profond vers `/apprendre` ou
 * `/entrainer` doit allumer « Progresser », sinon on ne sait plus où l'on est.
 *
 * `href: '/'` demande un soin particulier : tous les chemins commencent par
 * une barre oblique, donc la comparaison par préfixe qui allume les autres
 * onglets allumerait celui-ci partout. Voir `estActif`.
 */
export const RACCOURCIS_MOBILES: EntreeNav[] = [
  { href: '/', labelKey: 'nav.home', icon: Home },
  {
    href: '/jouer',
    labelKey: 'nav.play',
    icon: Swords,
    actifSur: ['/correspondance', '/tournois'],
  },
  {
    href: '/progresser',
    labelKey: 'nav.progress',
    icon: TrendingUp,
    actifSur: [
      '/debuter',
      '/apprendre',
      '/entrainer',
      '/carriere',
      '/puzzles',
      '/finales',
      '/ouvertures',
      '/vision',
      '/glossaire',
    ],
  },
  { href: '/analyse', labelKey: 'nav.analysis', icon: Gauge, actifSur: ['/etudes', '/editeur'] },
  {
    href: '/plus',
    labelKey: 'nav.more',
    icon: LayoutGrid,
    actifSur: [
      '/communaute',
      '/classement',
      '/amis',
      '/statistiques',
      '/outils',
      '/preferences',
      '/profil',
      '/connexion',
      '/appli',
      '/installer',
      '/confidentialite',
      '/compte',
      '/a-propos',
      '/credits',
      '/admin',
    ],
  },
]

/**
 * Les entrées de la rubrique, groupe par groupe, dans l'ordre de `groupes`.
 *
 * Vide quand la rubrique n'a pas de groupes. Une entrée qui ne nomme aucun
 * groupe connu n'apparaît pas : le contrôle de `navigation.test.ts` y veille.
 */
export function entreesParGroupe(
  section: SectionNav,
): Array<{ groupe: GroupeNav; entrees: EntreeNav[] }> {
  return (section.groupes ?? []).map((groupe) => ({
    groupe,
    entrees: section.entrees.filter((entree) => entree.groupe === groupe.id),
  }))
}

/**
 * Vrai si le chemin courant relève de cette section.
 *
 * On compare sur le chemin seul : une entrée peut porter une requête ou une
 * ancre (`/puzzles?defi=1`, `/analyse#en-ligne`) et doit tout de même éclairer
 * sa section.
 */
export function sectionActive(section: SectionNav, pathname: string): boolean {
  // La page-sommaire compte, même quand elle ne figure pas dans les entrées :
  // `/progresser` n'est aucun des écrans qu'elle propose, et la rubrique
  // s'éteindrait donc sur sa propre page d'accueil. Même chose pour les
  // anciennes pages-sommaires qu'elle a absorbées (`aussiSur`).
  if (section.sommaire && pathname.startsWith(section.sommaire)) return true
  if (section.aussiSur?.some((chemin) => pathname.startsWith(chemin))) return true
  return section.entrees.some((entree) => {
    const chemin = entree.href.split(/[?#]/)[0] ?? entree.href
    return chemin === '/' ? pathname === '/' : pathname.startsWith(chemin)
  })
}

/**
 * Vrai si l'onglet éclaire le chemin courant.
 *
 * La barre du bas et la rangée d'icônes du paysage tenaient chacune sa copie
 * de ce calcul, et toutes deux comparaient par préfixe. L'accueil est le seul
 * chemin qui exige mieux : `'/'` préfixe absolument tout, si bien que son
 * onglet se serait allumé sur chaque page, à côté de celui de la rubrique
 * ouverte — deux onglets actifs, donc aucune information.
 */
export function estActif(entree: EntreeNav, pathname: string): boolean {
  return [entree.href, ...(entree.actifSur ?? [])].some((chemin) =>
    chemin === '/' ? pathname === '/' : pathname.startsWith(chemin),
  )
}
