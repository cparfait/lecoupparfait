'use client'

/**
 * Le reste de la rubrique, au bas de sa page.
 *
 * Le menu déroulé répétait les trente entrées de la navigation, alors que la
 * page « Jouer » montre déjà ses six façons de jouer : on lisait deux fois la
 * même liste, une fois en petit dans un panneau, une fois en grand dans la
 * page. Les autres rubriques, elles, n'affichaient rien — « Ouvertures » ou
 * « Éditeur » ne s'atteignaient que par le menu.
 *
 * Chaque rubrique porte donc ses voisines en bas de ses pages, et le menu
 * n'a plus qu'à conduire aux rubriques. On descend une page, on voit ce qu'il
 * y a d'autre, on y va : c'est un niveau de navigation en moins pour le pouce.
 *
 * La liste vient de `SECTIONS`, comme l'en-tête et le menu — un seul endroit
 * de vérité. La page courante s'exclut d'elle-même : se proposer soi-même est
 * la meilleure façon de faire douter qu'on y soit déjà.
 */

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronRight } from 'lucide-react'
import type { CSSProperties } from 'react'
import clsx from 'clsx'
import { entreesParGroupe, SECTIONS, type EntreeNav, type GroupeNav } from '@/lib/navigation.ts'
import { useT } from '@/lib/i18n/index.tsx'

export function AutresDeLaSection({
  section: id,
  className,
  colonne = false,
  parmi,
}: {
  /** Identifiant de la rubrique dans `SECTIONS`. */
  section: string
  className?: string
  /**
   * Ne garder que les entrées dont le chemin commence par l'un de ceux-ci.
   *
   * « Progresser » compte treize destinations. Sous un puzzle, dans une
   * colonne de trois cents pixels, les empiler toutes repoussait l'échiquier
   * suivant hors de vue ; seules les voisines immédiates — la manche
   * chronométrée, le défi du jour — y ont leur place.
   */
  parmi?: string[]
  /**
   * Une seule colonne, quel que soit l'écran.
   *
   * Dans la colonne latérale d'un puzzle — trois cents pixels —, deux cartes
   * côte à côte n'ont plus la place d'un mot : on lisait « Puzzl… » et
   * « Défi d… ». Empilées, elles gardent leur libellé et leur sous-titre.
   */
  colonne?: boolean
}) {
  const pathname = usePathname()
  const t = useT()
  const section = SECTIONS.find((entree) => entree.id === id)
  if (!section) return null

  const autres = section.entrees.filter((entree) => {
    const chemin = entree.href.split(/[?#]/)[0] ?? entree.href
    if (parmi && !parmi.some((prefixe) => chemin.startsWith(prefixe))) return false
    // Une entrée qui porte une requête — « Défi du jour » sur `/puzzles?defi=1`
    // — reste proposée depuis la page nue : ce n'est pas le même écran.
    return chemin !== pathname || entree.href.includes('?')
  })
  if (autres.length === 0) return null

  // Les groupes de la rubrique, quand elle en a — les mêmes que son menu et
  // sa page. « Progresser » proposait ici ses treize autres destinations à
  // plat, au bas de chaque page : la liste que le menu venait justement de
  // quitter. Un choix restreint par `parmi` reste d'un seul tenant : deux
  // voisines n'ont pas besoin d'intertitre.
  const enAutres = new Set(autres)
  const paquets: Array<{ groupe: GroupeNav | null; entrees: EntreeNav[] }> =
    section.groupes && !parmi
      ? entreesParGroupe(section)
          .map(({ groupe, entrees }) => ({
            groupe,
            entrees: entrees.filter((entree) => enAutres.has(entree)),
          }))
          .filter((paquet) => paquet.entrees.length > 0)
      : [{ groupe: null, entrees: autres }]

  return (
    <nav
      className={clsx(colonne ? 'mt-6' : 'mt-10', className)}
      aria-label={t('nav.restOfSection', { rubrique: t(section.labelKey) })}
    >
      {/* ── Un vrai titre, et non plus une étiquette ────────────────────
          Le bloc était une liste de rangées grises sous un libellé en
          capitales de onze pixels, toutes de la même teinte : quatre lignes
          qui se ressemblaient, en bas d'une page longue, et qu'on prenait pour
          un pied de page. C'est pourtant la seule passerelle entre les écrans
          d'une même rubrique. */}
      <div className="mb-2.5 flex items-center gap-2">
        <section.icon size={14} style={{ color: section.teinte }} aria-hidden />
        <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-faint">
          {t('misc.alsoIn', { rubrique: t(section.labelKey) })}
        </p>
      </div>

      {paquets.map(({ groupe, entrees }, n) => {
        // L'apparition échelonnée continue d'un groupe à l'autre.
        const debut = paquets.slice(0, n).reduce((total, p) => total + p.entrees.length, 0)
        return (
          <div
            key={groupe?.id ?? 'tout'}
            role={groupe ? 'group' : undefined}
            aria-label={groupe ? t(groupe.labelKey) : undefined}
            className={clsx(groupe && n > 0 && 'mt-4')}
          >
            {groupe && (
              <p className="mb-1.5 text-[13px] font-semibold text-muted">{t(groupe.labelKey)}</p>
            )}
            <div className={clsx('grid gap-2', !colonne && 'sm:grid-cols-2')}>
              {entrees.map((entree, rang) => {
                const index = debut + rang
                const Icone = entree.icon
                // La teinte de la rubrique, et elle seule : c'est l'icône qui
                // distingue une entrée de sa voisine, pas une couleur de plus.
                const teinte = section.teinte
                return (
                  <Link
                    key={entree.href}
                    href={entree.href}
                    /* L'entrée se soulève au survol, comme les portes des pages de
                       rubrique : c'est le même geste, il doit se sentir pareil. */
                    /* Sans liseré de couleur sur le flanc : la pastille d'icône
                       porte déjà la teinte, et un trait de la même couleur juste à
                       côté d'elle ne faisait que l'épaissir. */
                    className="animate-slide-up glass carte-porte group relative flex min-h-14 items-center gap-3 overflow-hidden px-3 py-2.5"
                    style={
                      {
                        animationDelay: `${index * 60}ms`,
                        '--teinte-porte': teinte,
                      } as CSSProperties
                    }
                  >
                    <span
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] transition-transform duration-300 group-hover:scale-110"
                      style={{
                        background: `linear-gradient(135deg, color-mix(in oklab, ${teinte} 34%, transparent), color-mix(in oklab, ${teinte} 10%, transparent))`,
                        boxShadow: `inset 0 0 0 1px color-mix(in oklab, ${teinte} 36%, transparent)`,
                      }}
                      aria-hidden
                    >
                      <Icone size={17} style={{ color: teinte }} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold">
                        {t(entree.labelKey)}
                      </span>
                      {entree.hintKey && (
                        <span className="block truncate text-[12px] leading-snug text-faint">
                          {t(entree.hintKey, entree.hintVars)}
                        </span>
                      )}
                    </span>
                    <ChevronRight
                      size={16}
                      className="shrink-0 text-faint transition-transform duration-300 group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </Link>
                )
              })}
            </div>
          </div>
        )
      })}
    </nav>
  )
}
