'use client'

/**
 * Ossature de l'application.
 *
 * Deux navigations distinctes plutôt qu'une seule adaptative :
 *  - sur **grand écran**, une barre supérieure : le nom du site qui ramène à
 *    l'accueil, les mêmes onglets que la barre du bas — Jouer, Progresser,
 *    Analyser, Plus — chacun en menu déroulant, et à droite une seule
 *    commande, le compte, qui porte aussi les préférences et les pages du site ;
 *  - sur **mobile**, une barre inférieure fixe à cinq onglets, à portée de
 *    pouce, qui reste visible pendant une partie. Le premier ramène à
 *    l'accueil — le nom du site, en haut, ne se signale pas sans survol — et
 *    le dernier, « Plus », est une page pleine qui montre ce que la barre ne
 *    porte pas.
 *
 * Le classement des rubriques est **par verbe** — jouer, progresser,
 * analyser — parce qu'on ouvre l'application en sachant ce qu'on vient faire
 * bien avant de savoir avec quel outil. La structure elle-même vit
 * dans `lib/navigation.ts` : ce fichier ne fait que la mettre en scène, et les
 * trois surfaces la lisent au même endroit.
 *
 * La barre inférieure disparaît en mode plein écran pour laisser toute la place
 * à l'échiquier.
 */

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { ChevronRight, LayoutGrid, Lock } from 'lucide-react'
import clsx from 'clsx'
import { AccountButton } from '@/components/layout/AccountButton.tsx'
import { LogoMark } from '@/components/brand/LogoMark.tsx'
import { ChallengeWatcher } from '@/components/social/ChallengeWatcher.tsx'
import { PastilleSerie } from '@/components/daily/PastilleSerie.tsx'
import { MiseEnRoute } from '@/components/layout/MiseEnRoute.tsx'
import { MesureEnAttente } from '@/components/layout/MesureEnAttente.tsx'
import { MotDeLEquipe } from '@/components/layout/MotDeLEquipe.tsx'
import { Presence } from '@/components/layout/Presence.tsx'
import { SansReseau } from '@/components/layout/SansReseau.tsx'
import { RepriseEnLigne } from '@/components/social/RepriseEnLigne.tsx'
import { Menu } from '@/components/ui/Menu.tsx'
import { PorteDuCompte } from '@/components/compte/PorteDuCompte.tsx'
import type { ReactNode } from 'react'
import { useT } from '@/lib/i18n/index.tsx'
import { useIdentite } from '@/lib/auth/useIdentite.ts'
import { brancherToucher } from '@/lib/notificationsAppli.ts'
import { brancherRetourGoogle } from '@/lib/auth/googleAppli.ts'
import { avantagePour, type AvantageCompte } from '@/lib/compte/avantages.ts'
import {
  entreesParGroupe,
  estActif,
  estDansPlus,
  PAGES_APPLICATION,
  RACCOURCIS_MOBILES,
  SECTIONS,
  sectionActive,
  type EntreeNav,
  type SectionNav,
} from '@/lib/navigation.ts'

/** Les rubriques qui ont leur onglet dans l'en-tête, et celles que « Plus » regroupe. */
const SECTIONS_DE_LA_BARRE = SECTIONS.filter((section) => !estDansPlus(section))
const SECTIONS_DE_PLUS = SECTIONS.filter(estDansPlus)

/**
 * Ce qu'il y a à dire avant d'ouvrir cette rubrique, s'il y a quelque chose.
 *
 * Rend l'explication quand la destination demande un compte **et** que
 * personne n'est connecté ; `null` sinon, et le lien fait son travail
 * ordinaire. C'est aussi ce qui décide du cadenas affiché dans les menus : une
 * seule source, donc jamais un cadenas sur une entrée qui laisse passer.
 *
 * Le cas `undefined` de l'identité — on ne sait pas encore — rend `null` lui
 * aussi, délibérément : mieux vaut une explication manquée qu'une boîte
 * s'ouvrant au nez de quelqu'un de connecté parce que la réponse tardait.
 */
type Intercepteur = (href: string) => AvantageCompte | null

export function AppShell({ children }: { children: ReactNode }) {
  const t = useT()
  const pathname = usePathname()
  const router = useRouter()
  const identite = useIdentite()
  const [porte, setPorte] = useState<{ avantage: AvantageCompte; href: string } | null>(null)

  // Dans l'appli Android, toucher une notification ouvre sa page — même quand
  // l'appli était fermée : le module natif garde l'événement jusqu'ici. La
  // coque est le seul composant monté partout, parties comprises.
  useEffect(() => brancherToucher((chemin) => router.push(chemin)), [router])
  // Dans l'appli, le retour de la connexion avec Google, faite dans Chrome.
  useEffect(() => brancherRetourGoogle(), [])

  const intercepter = useCallback<Intercepteur>(
    (href) => (identite === null ? avantagePour(href) : null),
    [identite],
  )

  const ouvrirPorte = useCallback((demande: { avantage: AvantageCompte; href: string }) => {
    setPorte(demande)
  }, [])

  // Toute navigation referme la boîte : « Voir quand même » navigue, et elle
  // n'a plus rien à dire sur la page où l'on vient d'arriver.
  useEffect(() => setPorte(null), [pathname])

  // Les pages de partie masquent la navigation mobile pour libérer l'écran.
  // Seulement celles où l'on joue : le choix d'une cadence et la liste des
  // parties à regarder sont des écrans de navigation, qui la perdaient aussi.
  const immersive =
    /^\/(debuter|jouer\/(ordinateur|local|partie)|puzzles\/(rush|duel\/)|apprendre\/[^/]+)/.test(
      pathname,
    )

  return (
    <div className="flex min-h-dvh flex-col">
      {/* ── Barre supérieure ─────────────────────────────────────────── */}
      {/* Zone sûre en haut : `viewport-fit=cover` fait passer la page sous la
          barre d'état et l'encoche en mode installé, et l'en-tête collant
          commençait là-dessous. Le rembourrage vaut zéro partout ailleurs. */}
      <header className="entete-site sticky top-0 z-50 border-b border-line/80 backdrop-blur-2xl pt-[env(safe-area-inset-top)]">
        {/* La barre se peignait avec la couleur de la page à 72 % : sur trois
            thèmes sur quatre, elle avait donc exactement la teinte de ce qu'elle
            surplombe, et l'on ne voyait ni où elle commençait ni ce qui passait
            dessous en défilant. Elle prend la matière des surfaces qui flottent
            — la même que les menus qu'elle ouvre — et son filet inférieur passe
            au liseré fort. */}
        <div className="absolute inset-0 -z-10 bg-[var(--flottant)]/78" aria-hidden />
        {/* Le resserrement sous 360 px n'est pas cosmétique.
            Cinq commandes à droite — série, thème, préférences, compte,
            menu — tiennent à 375 px, et débordaient à 320 du temps où la voix
            en faisait partie :
            l'en-tête gagnait une barre de défilement horizontale sur un iPhone
            SE. On récupère la place sur les marges et les écarts, qui ne se
            voient pas, plutôt qu'en retirant une commande, qui se verrait. */}
        <div className="mx-auto flex h-14 w-full max-w-[1600px] items-center gap-2 px-3 [@media(max-width:359px)]:px-1.5 sm:px-5">
          {/* Le nom, précédé d'une maison, et il ramène à l'accueil.

              Il ouvrait un menu — accueil, préférences, à propos, crédits —
              que rien n'annonçait, et l'accueil se cachait derrière un chevron.
              Le nom d'un site est le lien vers sa première page : c'est ce
              que tout le monde essaie en premier. Ce qui concerne le site
              lui-même vit dans le menu du compte, à droite, et sur « Plus ».

              Le nom seul ne suffisait pourtant pas. Écrit sans cadre ni
              pictogramme, il ne se distingue d'un titre que par un fond au
              survol — c'est-à-dire par rien du tout sur un écran tactile, et
              par peu de chose au premier coup d'œil sur un ordinateur. On le
              cherchait sans le voir. La maison ne prend que vingt points et
              dit ce que le mot ne disait pas : ceci est un bouton, et il mène
              chez soi. Elle porte l'infobulle ; le nom reste le nom
              accessible du lien.

              Mais à partir de `lg` seulement, car la maison n'habite qu'un
              endroit à la fois : celui de la navigation qui est à l'écran.
              En dessous, une autre surface porte déjà l'accueil sous la même
              maison — la barre du bas, ou sa rangée d'icônes en paysage — et
              deux maisons dans la même vue mènent au même endroit sans que
              rien distingue l'une de l'autre. C'est le cas d'une fenêtre
              d'ordinateur rétrécie sous mille vingt-quatre points : la barre
              du bas y apparaît, et l'en-tête doit alors rendre sa maison.
              Au-delà, il n'y a plus qu'elle, et c'est là qu'elle sert. */}
          <Link
            href="/"
            title={t('nav.home')}
            className="flex shrink-0 items-center gap-2 rounded-full px-2.5 py-1.5 font-display text-[16px] font-bold tracking-[-0.03em] text-ink transition-colors hover:bg-surface-hover sm:text-[18px]"
          >
            {/* La marque plutôt qu'une maison générique : Cavale, le cavalier
                de buis, est le seul dessin que personne d'autre n'a. Même rôle
                que la maison — dire que ceci est un bouton, et qu'il ramène
                chez soi.

                À toutes les largeurs, et non plus à partir de `lg` seulement.
                La règle « une seule maison à l'écran » valait pour un
                pictogramme générique ; celui-ci est le logo, et sur téléphone
                l'en-tête n'affichait plus qu'un nom, sans rien qui le signe. La
                barre du bas garde sa maison : l'une dit où l'on est, l'autre
                qui l'on est. */}
            <LogoMark size={26} />
            Le Coup Parfait
          </Link>

          {/* La navigation à plat n'apparaît qu'à partir de `lg`, pas de `md` :
              entre 768 et 900 px — tablette en portrait, téléphone en paysage
              — l'en-tête débordait de l'écran quand il portait cinq
              rubriques, seule source de défilement horizontal de tout le
              site. En dessous, la barre du bas fait le travail, et elle est
              faite pour le doigt.

              Quatre onglets et non plus cinq : les mêmes que la barre du bas,
              accueil excepté — le nom du site en tient lieu. Communauté et
              Outils, qui avaient chacun leur case ici et vivaient dans « Plus »
              sur téléphone, rejoignent « Plus » partout : une seule façon de
              ranger l'application, quelle que soit la largeur. */}
          <nav className="ml-2 hidden items-center gap-0.5 lg:flex" aria-label={t('bits.mainNav')}>
            {SECTIONS_DE_LA_BARRE.map((section) => (
              <MenuSection
                key={section.id}
                section={section}
                pathname={pathname}
                intercepter={intercepter}
                onPorte={ouvrirPorte}
              />
            ))}
            <MenuPlus pathname={pathname} intercepter={intercepter} onPorte={ouvrirPorte} />
          </nav>

          <div className="ml-auto flex items-center gap-1.5 [@media(max-width:359px)]:gap-0.5">
            <SansReseau />
            <PastilleSerie />
            {/* La voix du coach n'est plus ici.

                Un haut-parleur dans la barre de navigation ne dit pas ce
                qu'il coupe : il pouvait aussi bien désigner les bruits de
                pièces, les sons de fin de partie ou une musique. Il est
                désormais posé dans chaque écran qui parle — puzzles, leçons,
                finales, panneau du coach, analyse —, à côté de ce qu'il fait
                taire. Le réglage durable reste dans les préférences. */}
            {/* Le sélecteur de thème non plus.

                Même raison, et un an plus tard le même constat : une palette
                dans la barre est une commande de plus à côté de l'engrenage
                qui mène à la page où le même réglage se trouve, en plus grand
                et nommé. Deux chemins pour un choix qu'on fait une fois — et
                celui-ci occupait une des cinq places de la barre sur
                téléphone, là où elles se disputent la largeur. */}
            {/* Plus d'engrenage ni de porte d'administration ici : les deux
                vivent dans le menu du compte, avec les pages du site. Une
                seule commande à droite, et c'est soi. */}
            <AccountButton />
            {/* ── En paysage, les rubriques à la place du hamburger ─────
                La barre du bas s'efface en paysage pour rendre sa hauteur à
                l'échiquier, et c'est ce qui faisait vivre le bouton hamburger :
                sans lui, il n'y avait plus de sortie. Mais un bouton nommé
                « Menu » n'annonce rien de ce qu'il contient — on le déplie pour
                *voir*, ce qui est exactement le geste qu'une navigation doit
                éviter de demander.

                Les cinq onglets de la barre du bas tiennent en icônes, à même
                la barre — accueil compris, car cette rangée remplace la barre
                du bas et non l'en-tête : ce qui disparaît en bas doit
                reparaître ici, sinon l'accueil n'a plus d'onglet du tout dans
                la seule disposition où l'on joue à deux mains. Et il n'y a pas
                deux maisons pour autant : celle du nom du site ne s'allume
                qu'à partir de `lg`, c'est-à-dire jamais en même temps que
                cette rangée. Les icônes sont nommées pour les lecteurs d'écran
                et par leur infobulle, et l'on voit d'un coup d'œil laquelle
                est ouverte. Rien n'est plus replié nulle part. */}
            <nav
              className="hidden items-center gap-0.5 max-lg:paysage:flex"
              aria-label={t('bits.sections')}
            >
              {RACCOURCIS_MOBILES.map((entree) => {
                const Icone = entree.icon
                const active = estActif(entree, pathname)
                return (
                  <Link
                    key={entree.href}
                    href={entree.href}
                    aria-current={active ? 'page' : undefined}
                    aria-label={t(entree.labelKey)}
                    title={t(entree.labelKey)}
                    className={clsx(
                      'grid h-9 w-9 place-items-center rounded-[var(--radius-sm)] transition-colors cible-doigt',
                      active
                        ? 'bg-accent/20 text-accent'
                        : 'text-muted hover:bg-surface-hover hover:text-ink',
                    )}
                  >
                    <Icone size={17} aria-hidden />
                  </Link>
                )
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Hors de l'en-tête : la boîte se superpose à toute la page, et un
          parent en `backdrop-blur` avec un `z-index` propre la piégerait dans
          son contexte d'empilement. */}
      {porte && (
        <PorteDuCompte
          avantage={porte.avantage}
          href={porte.href}
          onFermer={() => setPorte(null)}
        />
      )}

      {/* ── Contenu ──────────────────────────────────────────────────── */}
      {/* Les encoches latérales en paysage, et la barre de gestes en bas des
          écrans immersifs, qui n'ont pas la barre de navigation pour les en
          protéger. */}
      <main
        className={clsx(
          'flex-1 pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)]',
          // Sous la barre du bas, la barre de gestes s'ajoute : la barre du
          // bas la respecte (`safe-bottom`) et grandit d'autant, le contenu
          // doit donc lui laisser cette hauteur en plus, sinon la dernière
          // carte finit dessous.
          immersive
            ? 'pb-[env(safe-area-inset-bottom)]'
            : 'pb-[calc(5rem+env(safe-area-inset-bottom,0px))] lg:pb-0 paysage:pb-[env(safe-area-inset-bottom)]',
        )}
      >
        {children}
      </main>

      {/* Le battement de présence, dans la coque pour la même raison que le
          guetteur : il vaut sur tous les écrans. Il ne rend rien. */}
      <Presence />

      {/* Un ami peut proposer une partie pendant qu'on lit une leçon : le
          guetteur vit donc dans la coque, pas dans une page. */}
      <ChallengeWatcher />

      {/* Le retour vers une partie en direct qu'on a quittée. Il vaut sur tous
          les écrans, y compris pendant une autre partie : la place n'est gardée
          qu'une minute, et le bandeau s'efface de lui-même sur celui de la
          partie en question. */}
      <RepriseEnLigne />

      {/* Notifications et installation, proposées une fois — mais proposées.
          Jamais sur un écran de partie : voir `MiseEnRoute`. */}
      {!immersive && <MiseEnRoute />}

      {/* Le test de niveau passé sans compte, repris dès qu'il y en a un. Ne
          rend rien ; vaut sur tous les écrans, y compris pendant une partie,
          puisqu'il n'affiche qu'un toast et seulement s'il a repris quelque
          chose. */}
      <MesureEnAttente />

      {/* Le mot de l'équipe — annonce générale ou message adressé à une
          personne. **Sur tous les écrans, partie comprise**, contrairement à
          `MiseEnRoute` : celle-ci propose et peut attendre, un message
          d'administration existe pour être lu. Il se ferme d'un bouton, d'Échap
          ou d'un clic à côté. */}
      <MotDeLEquipe />

      {/* ── Barre inférieure mobile ──────────────────────────────────── */}
      {!immersive && <BottomBar pathname={pathname} />}

      {/* Pas de pied de page sur un écran de partie.
          L'écran de jeu est calibré pour tenir exactement dans la fenêtre :
          l'échiquier se dimensionne sur la hauteur disponible, et la barre
          d'actions se place juste dessous. Un pied de page ajouté après coup
          rallonge le document de sa propre hauteur — mesuré à 74 px — et
          impose donc une barre de défilement à un écran qui, par
          construction, n'a rien à faire défiler. On perdait la barre
          d'actions sous le bord de la fenêtre. */}
      {!immersive && <SiteFooter />}
    </div>
  )
}

/**
 * Les menus de la barre ne portent pas de cadre.
 *
 * Des boîtes alignées ne se lisent plus comme des boutons : elles font une
 * rangée d'onglets grillagée. La rubrique ouverte porte son trait, et la
 * surface apparaît au survol.
 */
const MENU_BARRE =
  'flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[15px] font-medium text-muted transition-colors hover:bg-surface-hover hover:text-ink'

// ─────────────────────────────────────────────────────────────────────────────
//  Navigation sur grand écran
// ─────────────────────────────────────────────────────────────────────────────

function MenuSection({
  section,
  pathname,
  intercepter,
  onPorte,
}: {
  section: (typeof SECTIONS)[number]
  pathname: string
  intercepter: Intercepteur
  onPorte: (porte: { avantage: AvantageCompte; href: string }) => void
}) {
  const t = useT()
  const active = sectionActive(section, pathname)
  const groupes = entreesParGroupe(section)

  return (
    <Menu
      // Groupée, la rubrique s'étale en colonnes plutôt qu'en hauteur : voir
      // `SectionNav.groupes`. Le panneau se recadre de lui-même s'il déborde.
      largeur={groupes.length > 0 ? 'w-[46rem]' : 'w-72'}
      label={t(section.labelKey)}
      boutonClassName={MENU_BARRE}
      declencheur={(ouvert) => (
        <Onglet
          libelle={t(section.labelKey)}
          allume={active}
          ouvert={ouvert}
          teinte={section.teinte}
        />
      )}
    >
      {/* La page de la rubrique, en première entrée : voir `PorteDeRubrique`. */}
      {section.sommaire && (
        <PorteDeRubrique
          href={section.sommaire}
          icone={section.icon}
          teinte={section.teinte}
          titre={`${t('last.seeThePage')} ${t(section.labelKey)}`}
          phrase={t('last.wholeSection')}
        />
      )}

      {groupes.length > 0 ? (
        <div className="grid grid-cols-3 gap-1.5">
          {groupes.map(({ groupe, entrees }) => (
            <div
              key={groupe.id}
              role="group"
              aria-label={t(groupe.labelKey)}
              // Le groupe mis en avant — apprendre — est posé sur un fond cerné
              // d'un filet (le fond seul se confond avec le panneau en thème clair) :
              // c'est la première colonne qu'on lit, et la seule qui en porte.
              className={clsx(
                'rounded-[var(--radius-sm)] pb-1',
                groupe.enAvant && 'bg-surface/70 ring-1 ring-inset ring-line',
              )}
            >
              <p className="px-2.5 pb-1 pt-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-faint">
                {t(groupe.labelKey)}
              </p>
              {entrees.map((entree) => (
                <EntreeDeMenu
                  key={entree.href}
                  entree={entree}
                  teinte={groupe.enAvant ? section.teinte : undefined}
                  intercepter={intercepter}
                  onPorte={onPorte}
                />
              ))}
            </div>
          ))}
        </div>
      ) : (
        section.entrees.map((entree) => (
          <EntreeDeMenu
            key={entree.href}
            entree={entree}
            intercepter={intercepter}
            onPorte={onPorte}
          />
        ))
      )}
    </Menu>
  )
}

/**
 * « Plus » : Communauté et Outils, dans le même menu.
 *
 * Les mêmes entrées que la page `/plus`, qu'il annonce en première ligne ; le
 * compte et les réglages n'y figurent pas, puisque le bouton du compte, à
 * droite, les porte déjà. Chaque rubrique garde son intitulé, qui mène à sa
 * page, et sa teinte sur cette seule ligne.
 *
 * L'onglet s'allume sur `/plus` et sur toutes les pages des deux rubriques,
 * dans la teinte de celle qui est ouverte : c'est le trait que portait sa case
 * quand elle en avait une.
 */
function MenuPlus({
  pathname,
  intercepter,
  onPorte,
}: {
  pathname: string
  intercepter: Intercepteur
  onPorte: (porte: { avantage: AvantageCompte; href: string }) => void
}) {
  const t = useT()
  const ouverte = SECTIONS_DE_PLUS.find((section) => sectionActive(section, pathname))
  const active = ouverte != null || pathname.startsWith('/plus')

  return (
    <Menu
      largeur="w-72"
      label={t('nav.more')}
      boutonClassName={MENU_BARRE}
      declencheur={(ouvert) => (
        <Onglet
          libelle={t('nav.more')}
          allume={active}
          ouvert={ouvert}
          teinte={ouverte?.teinte ?? 'var(--accent)'}
        />
      )}
    >
      <PorteDeRubrique
        href="/plus"
        icone={LayoutGrid}
        titre={`${t('last.seeThePage')} ${t('nav.more')}`}
        phrase={t('nav.moreHint')}
      />
      {SECTIONS_DE_PLUS.map((section) => (
        <div key={section.id} role="group" aria-label={t(section.labelKey)} className="mt-1">
          {/* L'intitulé de la rubrique, et non une étiquette en capitales :
              c'est un lien vers sa page, comme la première ligne des autres
              menus, en plus discret puisqu'il y en a deux. */}
          <Link
            href={section.sommaire ?? section.entrees[0]?.href ?? '/plus'}
            role="menuitem"
            className="flex items-center gap-2 rounded-[var(--radius-sm)] px-2.5 py-1.5 text-[13px] font-semibold transition-colors hover:bg-surface-hover"
          >
            <section.icon
              size={14}
              className="shrink-0"
              style={{ color: section.teinte }}
              aria-hidden
            />
            <span className="min-w-0 flex-1">{t(section.labelKey)}</span>
            <ChevronRight size={13} className="shrink-0 text-faint" aria-hidden />
          </Link>
          {section.entrees.map((entree) => (
            <EntreeDeMenu
              key={entree.href}
              entree={entree}
              intercepter={intercepter}
              onPorte={onPorte}
            />
          ))}
        </div>
      ))}
    </Menu>
  )
}

/**
 * Le déclencheur d'un menu de la barre : le libellé, et le trait de l'onglet
 * ouvert.
 *
 * Sans chevron : des chevrons côte à côte faisaient une dentelure qui
 * n'apprenait rien — tous les boutons de la barre s'ouvrent. Le survol suffit
 * à le dire, et la rubrique ouverte garde son trait, dans la teinte de la
 * section : c'est le même code de couleur que les icônes de ses cartes.
 */
function Onglet({
  libelle,
  allume,
  ouvert,
  teinte,
}: {
  libelle: string
  allume: boolean
  ouvert: boolean
  teinte: string
}) {
  return (
    <>
      <span className={clsx((allume || ouvert) && 'text-ink')}>{libelle}</span>
      {allume && (
        <span
          className="absolute inset-x-2.5 -bottom-[11px] h-[3px] rounded-full"
          style={{ background: teinte }}
        />
      )}
    </>
  )
}

/**
 * La page de la rubrique, en première entrée d'un menu.
 *
 * Elle existait déjà, et personne ne la voyait : un titre en capitales de onze
 * pixels, gris clair, avec une flèche — c'est-à-dire la forme exacte d'une
 * étiquette de section, celle qu'on apprend justement à ne pas lire. Les pages
 * de rubrique n'étaient donc atteintes que depuis un téléphone, où la barre du
 * bas y mène, alors que ce sont elles qui présentent chaque rubrique en grand,
 * avec une phrase par destination.
 *
 * Elle devient une entrée comme les autres — icône, libellé, sous-titre — mais
 * posée sur un fond léger et séparée du reste par un filet : la première chose
 * qu'on lit en ouvrant le menu, et la seule qui ne demande pas de choisir tout
 * de suite.
 *
 * « Voir la page Jouer » et non « Jouer » : le mot seul répète le bouton qu'on
 * vient d'ouvrir, et l'on croit avoir affaire à un titre. Le verbe dit que
 * c'est une destination.
 */
function PorteDeRubrique({
  href,
  icone: Icone,
  teinte,
  titre,
  phrase,
}: {
  href: string
  icone: SectionNav['icon']
  /** La teinte de la rubrique, ici et nulle part ailleurs dans le panneau. */
  teinte?: string
  titre: string
  phrase: string
}) {
  return (
    <>
      <Link
        href={href}
        role="menuitem"
        className="flex items-center gap-2.5 rounded-[var(--radius-sm)] bg-surface/70 px-2.5 py-2 transition-colors hover:bg-surface-hover"
      >
        <Icone
          size={16}
          className={clsx('shrink-0', !teinte && 'text-muted')}
          style={teinte ? { color: teinte } : undefined}
          aria-hidden
        />
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold">{titre}</span>
          <span className="block text-[12px] leading-snug text-faint">{phrase}</span>
        </span>
        <ChevronRight size={14} className="shrink-0 text-faint" aria-hidden />
      </Link>
      <span className="my-1 block h-px bg-line/60" aria-hidden />
    </>
  )
}

/** Une destination d'un menu de la barre, avec son cadenas s'il y a lieu. */
function EntreeDeMenu({
  entree,
  teinte,
  intercepter,
  onPorte,
}: {
  entree: EntreeNav
  /** L'icône dans la teinte de la rubrique, pour le groupe mis en avant. */
  teinte?: string
  intercepter: Intercepteur
  onPorte: (porte: { avantage: AvantageCompte; href: string }) => void
}) {
  const t = useT()
  const Icone = entree.icon
  // Réservée, et seulement pour un visiteur anonyme : le cadenas disparaît dès
  // qu'il n'a plus rien à annoncer.
  const reservee = intercepter(entree.href)
  return (
    <Link
      href={entree.href}
      role="menuitem"
      onClick={(event) => {
        if (!reservee) return
        // On explique avant d'emmener. La boîte propose « Voir quand même » :
        // rien n'est interdit, seulement annoncé.
        event.preventDefault()
        onPorte({ avantage: reservee, href: entree.href })
      }}
      className="flex items-start gap-2.5 rounded-[var(--radius-sm)] px-2.5 py-2 transition-colors hover:bg-surface-hover"
    >
      <Icone
        size={16}
        className={clsx('mt-0.5 shrink-0', !teinte && 'text-muted')}
        style={teinte ? { color: teinte } : undefined}
        aria-hidden
      />
      <span className="min-w-0 flex-1">
        <span className={clsx('block text-sm', teinte ? 'font-semibold' : 'font-medium')}>
          {t(entree.labelKey)}
        </span>
        {entree.hintKey && (
          <span className="block text-[12px] leading-snug text-faint">
            {t(entree.hintKey, entree.hintVars)}
          </span>
        )}
      </span>
      {reservee && (
        <Lock size={12} className="mt-1 shrink-0 text-faint" aria-label={t('bits.needsAccount')} />
      )}
    </Link>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
//  Navigation sur mobile
// ─────────────────────────────────────────────────────────────────────────────

/*
  Cinq onglets, et rien à déplier.

  Ils ont été six, et se touchaient sur un téléphone étroit — d'abord parce
  que le libellé n'avait pas de largeur à respecter, ensuite parce que
  cinquante-trois points ne suffisaient pas à « S'entraîner ». Apprendre et
  s'entraîner sont devenus « Progresser » : l'accueil ouvre la rangée, les
  trois rubriques qu'on ouvre le plus gardent leur place, et « Plus » est une
  page pleine — pas un panneau — qui montre la communauté, les outils, le
  compte et les réglages en grand, à taille de doigt. En paysage, où la barre
  s'efface pour rendre sa hauteur à l'échiquier, les onglets passent en icônes
  dans l'en-tête.
*/

function BottomBar({ pathname }: { pathname: string }) {
  const t = useT()

  return (
    <nav
      // En paysage sur téléphone, soixante-sept pixels sur trois cent
      // quatre-vingt-dix : la barre prenait un sixième de la hauteur, et
      // recouvrait le bas de l'échiquier. C'est le seul cas où la rangée
      // d'icônes de l'en-tête reparaît, et la seule raison qui la fait vivre.
      // Même matière que l'en-tête et les menus : la barre du bas portait la
      // couleur de la page, et sur un écran sombre elle ne se détachait que par
      // un filet à 9 % de blanc. Une barre de navigation posée par-dessus le
      // contenu doit se voir comme posée.
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line-strong bg-[var(--flottant)] safe-bottom lg:hidden paysage:hidden"
      aria-label={t('bits.quickNav')}
    >
      <div className="mx-auto flex max-w-md items-stretch justify-around px-1 pt-1.5">
        {RACCOURCIS_MOBILES.map((entree) => {
          const Icone = entree.icon
          // Un onglet reste allumé sur les écrans qu'il propose : « Progresser »
          // mène au sommaire `/progresser`, dont les portes vivent sous
          // `/apprendre`, `/puzzles`, `/carriere`… Voir `actifSur` — et
          // `estActif` pour le cas de
          // l'accueil, que la comparaison par préfixe allumerait partout.
          const active = estActif(entree, pathname)
          return (
            /* ── La barre du bas, enfin visible ─────────────────────────
               Elle était en `text-faint` — la couleur des mentions
               secondaires — sur un fond translucide : des pictogrammes gris
               pâle qu'on ne distinguait ni du fond ni les uns des autres, et
               dont on ne savait pas lequel était actif sans les comparer.
               C'est pourtant la navigation principale sur téléphone.

               L'entrée courante porte maintenant une pastille d'accent sous
               son icône, un libellé en gras et l'icône en trait épais ; les
               autres passent en `text-muted`, lisible sans crier. La pastille
               fait aussi office de cible : elle épaissit la zone touchable. */
            <Link
              key={entree.href}
              href={entree.href}
              // Chargé d'avance, en entier. La langue se lit dans un témoin,
              // donc toutes les pages sont rendues à la demande : sans cela,
              // Next ne prépare rien et chaque onglet attendait le réseau.
              prefetch
              aria-current={active ? 'page' : undefined}
              className={clsx(
                'touche flex min-w-0 flex-1 flex-col items-center gap-1 rounded-[var(--radius-sm)] pb-1.5 pt-1 transition-colors',
                // Pas de marge intérieure horizontale : l'onglet est en
                // `flex-1`, donc ses huit points de `px-1` ne changeaient rien
                // à la cible du doigt — ils les prenaient au seul libellé.
                // Mesuré sur un écran de 375 px : le libellé disposait de
                // 53 points là où « Apprendre » en demande 55 et
                // « S'entraîner » 56. Deux onglets sur six tronqués pour une
                // marge que personne ne voit ; la rangée garde la sienne.
                active ? 'text-accent' : 'text-muted',
              )}
            >
              <span
                /* Seul l'onglet actif a une pastille. Les autres en avaient
                   une aussi, grise et cerclée : six anneaux côte à côte
                   faisaient une rangée de boutons de formulaire, et l'actif
                   ne se distinguait plus que par sa teinte. Une icône nue
                   pour ce qui attend, une pastille pour ce qui est ouvert. */
                className={clsx(
                  'grid h-7 w-12 place-items-center rounded-full transition-all',
                  active && 'bg-accent/20 shadow-[0_0_16px_-4px_var(--accent)]',
                )}
              >
                <Icone size={20} strokeWidth={active ? 2.5 : 2} aria-hidden />
              </span>
              {/* Onze pixels, pas dix : c'est du texte qu'on lit, et dix est
                  sous le seuil où l'on distingue encore « Progresser » de
                  « Analyser » d'un coup d'œil. Sous 360 px, en revanche, un
                  téléphone de trois cent vingt points ne laisse qu'une
                  soixantaine de points à chacun des cinq onglets, et
                  « Progresser », le plus long, s'en approche : on cède un
                  pixel de corps et un cran d'interlettrage plutôt que de le
                  laisser frôler son voisin — frôler est ce qu'on cherchait à
                  corriger quand la barre en comptait six.

                  `w-full` n'est pas décoratif. Sans lui, le libellé se
                  dimensionne sur son contenu et déborde de l'onglet des deux
                  côtés — `truncate` ne coupe que ce qui a une largeur à
                  respecter. C'est très exactement ainsi que « Communauté » et
                  « S'entraîner » se touchaient, du temps où ils étaient six :
                  le texte ne débordait pas parce qu'il y avait six onglets,
                  mais parce que rien ne le retenait. */}
              <span
                className={clsx(
                  'w-full truncate text-center text-[11px] leading-none tracking-[-0.01em]',
                  '[@media(max-width:359px)]:text-[10px] [@media(max-width:359px)]:tracking-[-0.03em]',
                  active ? 'font-bold' : 'font-medium',
                )}
              >
                {t(entree.labelKey)}
              </span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}

function SiteFooter() {
  const t = useT()
  return (
    <footer className="browser-only mt-auto hidden border-t border-line/60 py-6 lg:block">
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-3 px-5 text-xs text-faint">
        <p>{t('misc.footer')}</p>
        <nav className="flex gap-4" aria-label={t('bits.secondaryLinks')}>
          {PAGES_APPLICATION.map((page) => (
            <Link
              key={page.href}
              href={page.href}
              className={`transition-colors hover:text-ink ${page.bureau ? 'pointer-coarse:hidden' : ''}`}
            >
              {t(page.labelKey)}
            </Link>
          ))}
          <a
            href="https://github.com/official-stockfish/Stockfish"
            target="_blank"
            rel="noreferrer noopener"
            className="transition-colors hover:text-ink"
          >
            Stockfish 19
          </a>
        </nav>
      </div>
    </footer>
  )
}
