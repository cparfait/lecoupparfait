'use client'

/**
 * Sommaire de « Progresser ».
 *
 * La rubrique réunit ce que « Apprendre » et « S'entraîner » se partageaient,
 * plus la carrière : quatorze destinations. Les montrer toutes en grand aurait
 * refait le mur de cartes qu'on voulait quitter — chaque page répond à une
 * question, et le reste attend qu'on le demande.
 *
 * La page suit les groupes du menu, lus dans `navigation.ts` — apprendre,
 * s'entraîner, consulter —, pour qu'on retrouve en grand ce qu'on vient de
 * parcourir en petit. Dans chaque groupe, les portes pleines d'abord, puis le
 * reste en cartes compactes : une destination ajoutée à la rubrique y apparaît
 * d'elle-même, à sa place.
 */

import clsx from 'clsx'
import { Check, Gauge, GraduationCap, Puzzle, Target, Trophy, Zap } from 'lucide-react'
import { ProchaineEtape } from '@/components/accueil/ProchaineEtape.tsx'
import { DefiDuJour } from '@/components/daily/DefiDuJour.tsx'
import { CarteDestination } from '@/components/ui/CarteDestination.tsx'
import { Chip, TitreDePage, TitreDeSection } from '@/components/ui/index.tsx'
import { useIdentite } from '@/lib/auth/useIdentite.ts'
import { useCarriere } from '@/lib/carriere/useCarriere.ts'
import { useQuotidien } from '@/lib/daily/useQuotidien.ts'
import { queteFaite } from '@/lib/daily/quotidien.ts'
import { useT } from '@/lib/i18n/index.tsx'
import { NOMBRE_DE_LECONS } from '@/lib/lessons/compte.ts'
import { entreesParGroupe, SECTIONS } from '@/lib/navigation.ts'
import { useSansReseau } from '@/lib/reseau.ts'

const SECTION = SECTIONS.find((s) => s.id === 'progresser')
const TEINTE = SECTION?.teinte

const PORTES = [
  {
    href: '/apprendre',
    icon: GraduationCap,
    titreKey: 'progress.lessons',
    phraseKey: 'progress.lessonsBlurb',
    detailKey: 'progress.lessonsDetail',
  },
  {
    href: '/carriere',
    icon: Trophy,
    titreKey: 'progress.career',
    phraseKey: 'progress.careerBlurb',
    detailKey: 'progress.careerDetail',
  },
  {
    href: '/apprendre/palier',
    icon: Target,
    titreKey: 'progress.palier',
    phraseKey: 'progress.palierBlurb',
    detailKey: 'progress.palierDetail',
  },
  {
    href: '/apprendre/niveau',
    icon: Gauge,
    titreKey: 'progress.levelTest',
    phraseKey: 'progress.levelTestBlurb',
    detailKey: 'progress.levelTestDetail',
  },
  {
    href: '/puzzles',
    icon: Puzzle,
    titreKey: 'progress.puzzles',
    phraseKey: 'progress.puzzlesBlurb',
    detailKey: 'progress.puzzlesDetail',
  },
  {
    href: '/puzzles?defi=1',
    icon: Zap,
    titreKey: 'progress.daily',
    phraseKey: 'progress.dailyBlurb',
    detailKey: 'progress.dailyDetail',
  },
] as const

/** Les groupes de la rubrique, chacun avec ses portes pleines et le reste. */
const GROUPES = (SECTION ? entreesParGroupe(SECTION) : []).map(({ groupe, entrees }) => {
  const hrefs = new Set(entrees.map((entree) => entree.href))
  return {
    groupe,
    portes: PORTES.filter((porte) => hrefs.has(porte.href)),
    reste: entrees.filter((entree) => !PORTES.some((porte) => porte.href === entree.href)),
  }
})

export default function ProgresserPage() {
  const t = useT()
  const identite = useIdentite()
  const coupe = useSansReseau()
  const progression = useCarriere()
  const { etat: journee } = useQuotidien()
  // `null` tant que la journée n'est pas lue : on n'annonce pas « relevé » à
  // quelqu'un qui ne l'a pas fait, le temps d'un rendu.
  const defiFait = journee != null && queteFaite(journee, 'defi')

  return (
    <div className="page">
      <TitreDePage intro={t('progress.intro')}>{t('progress.title')}</TitreDePage>

      {/* La journée, et le chapitre de carrière de qui a un compte : ils
          vivaient sur l'accueil, qui ne porte plus que la colonne du jour. */}
      <div
        id="aujourdhui"
        className="mb-9 grid scroll-mt-20 grid-cols-1 items-start gap-4 lg:grid-cols-2"
      >
        <DefiDuJour />
        {identite && !coupe && <ProchaineEtape progression={progression} />}
      </div>

      {GROUPES.map(({ groupe, portes, reste }, rang) => (
        <section key={groupe.id} className={clsx(rang > 0 && 'mt-7 md:mt-10')}>
          <TitreDeSection>{t(groupe.labelKey)}</TitreDeSection>
          {portes.length > 0 && (
            <div className="grille-cartes grille-tuiles">
              {portes.map(({ href, icon, titreKey, phraseKey, detailKey }, index) => (
                <CarteDestination
                  key={href}
                  href={href}
                  icon={icon}
                  teinte={TEINTE}
                  titre={t(titreKey)}
                  phrase={t(phraseKey)}
                  detail={t(detailKey, { n: NOMBRE_DE_LECONS })}
                  badge={
                    href.includes('defi=1') && defiFait ? (
                      <Chip tone="success">
                        <Check size={11} aria-hidden />
                        {t('progress.dailyDone')}
                      </Chip>
                    ) : undefined
                  }
                  className="animate-slide-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                />
              ))}
            </div>
          )}
          {reste.length > 0 && (
            <div className={clsx('grille-cartes', portes.length > 0 && 'mt-2.5 md:mt-4')}>
              {reste.map((entree) => (
                <CarteDestination
                  key={entree.href}
                  href={entree.href}
                  icon={entree.icon}
                  teinte={TEINTE}
                  titre={t(entree.labelKey)}
                  phrase={entree.hintKey ? t(entree.hintKey, entree.hintVars) : undefined}
                  compacte
                />
              ))}
            </div>
          )}
        </section>
      ))}
    </div>
  )
}
