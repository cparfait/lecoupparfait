'use client'

/**
 * Ossature de l'application.
 *
 * Trois onglets, les mêmes partout : en bas du téléphone, à portée de pouce ;
 * dans l'en-tête sur grand écran et en paysage, où la barre du bas mangerait le
 * plateau. Ni menu déroulant, ni sous-menu : ce qui n'est pas un onglet est
 * dans « Tout le reste », en une page. Voir `ONGLETS` dans `lib/navigation.ts`.
 *
 * Les deux barres s'effacent sur les écrans où l'on joue.
 */

import { useEffect } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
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
import type { ReactNode } from 'react'
import { useT } from '@/lib/i18n/index.tsx'
import { brancherToucher } from '@/lib/notificationsAppli.ts'
import { brancherRetourGoogle } from '@/lib/auth/googleAppli.ts'
import { ongletDe, ONGLETS, PAGES_APPLICATION } from '@/lib/navigation.ts'

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()

  // Dans l'appli Android, toucher une notification ouvre sa page — même quand
  // l'appli était fermée : le module natif garde l'événement jusqu'ici. La
  // coque est le seul composant monté partout, parties comprises.
  useEffect(() => brancherToucher((chemin) => router.push(chemin)), [router])
  // Dans l'appli, le retour de la connexion avec Google, faite dans Chrome.
  useEffect(() => brancherRetourGoogle(), [])

  // Les pages de partie masquent la navigation mobile pour libérer l'écran.
  // Seulement celles où l'on joue : le choix d'une cadence et la liste des
  // parties à regarder sont des écrans de navigation, qui la perdaient aussi.
  const immersive =
    /^\/(colonne|debuter|jouer\/(ordinateur|local|partie)|puzzles\/(rush|duel\/)|apprendre\/(?!principes|ecoute|palier)[^/]+)/.test(
      pathname,
    )

  return (
    <div className="flex min-h-dvh flex-col">
      {/* ── Barre supérieure ─────────────────────────────────────────── */}
      {/* Zone sûre en haut : `viewport-fit=cover` fait passer la page sous la
          barre d'état et l'encoche en mode installé. */}
      <header className="entete-site sticky top-0 z-50 border-b border-line bg-[var(--flottant)] pt-[env(safe-area-inset-top)]">
        <div className="mx-auto flex h-14 w-full max-w-[1200px] items-center gap-2 px-3 [@media(max-width:359px)]:px-1.5 sm:px-5">
          <Link
            href="/"
            className="flex min-h-11 shrink-0 items-center gap-2.5 font-display text-[17px] font-bold tracking-[-0.03em] text-ink sm:text-[19px]"
          >
            <LogoMark size={34} />
            Le Coup Parfait
          </Link>
          <Onglets
            pathname={pathname}
            className="ms-6 hidden gap-1 lg:flex paysage:ms-2 paysage:flex"
          />
          <div className="ms-auto flex items-center gap-1.5 [@media(max-width:359px)]:gap-0.5">
            <SansReseau />
            <PastilleSerie />
            <AccountButton />
          </div>
        </div>
      </header>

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
      {!immersive && (
        <div className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-[var(--flottant)] safe-bottom lg:hidden paysage:hidden">
          <Onglets
            pathname={pathname}
            className="mx-auto flex max-w-md justify-between gap-1 px-2 pb-2 pt-2 sm:px-3"
          />
        </div>
      )}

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
 * Les quatre onglets, en toutes lettres.
 *
 * Sans icône : quatre mots courts se lisent plus vite que quatre pictogrammes
 * qu'il faut apprendre. L'onglet ouvert est plein, les autres sont nus.
 */
function Onglets({ pathname, className }: { pathname: string; className: string }) {
  const t = useT()
  const ouvert = ongletDe(pathname)
  return (
    <nav aria-label={t('bits.mainNav')} className={className}>
      {ONGLETS.map((onglet) => {
        const actif = onglet.href === ouvert
        return (
          <Link
            key={onglet.href}
            href={onglet.href}
            // Chargé d'avance, en entier. La langue se lit dans un témoin, donc
            // toutes les pages sont rendues à la demande : sans cela, Next ne
            // prépare rien et chaque onglet attendait le réseau.
            prefetch
            aria-current={actif ? 'page' : undefined}
            className={clsx(
              'touche flex min-h-11 min-w-0 items-center justify-center rounded-[var(--radius-sm)] px-2.5 text-[15px] font-semibold transition-colors sm:px-4 max-lg:hors-paysage:min-h-12',
              actif
                ? 'bg-ink text-[var(--bg)]'
                : 'text-muted hover:bg-surface-hover hover:text-ink',
            )}
          >
            <span className="truncate">{t(onglet.labelKey)}</span>
          </Link>
        )
      })}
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
