'use client'

/**
 * « Moi » : mes jours, mon niveau, et les portes vers ce qui m'appartient.
 *
 * Rien n'est inventé pour remplir : le calendrier vient des journées jouées, le
 * palier du même calcul que sa page. Le reste tient en une liste.
 */

import Link from 'next/link'
import { ChevronRight, History } from 'lucide-react'
import { CartePalier } from '@/components/accueil/CartePalier.tsx'
import { CartesSansReseau } from '@/components/layout/CartesSansReseau.tsx'
import { ListeDEcrans } from '@/components/layout/ListeDEcrans.tsx'
import { Calendrier } from '@/components/moi/Calendrier.tsx'
import { DernierePartie } from '@/components/moi/DernierePartie.tsx'
import { RangDeCarriere } from '@/components/moi/RangDeCarriere.tsx'
import { ButtonLink } from '@/components/ui/index.tsx'
import { useIdentite } from '@/lib/auth/useIdentite.ts'
import { useT } from '@/lib/i18n/index.tsx'
import { ecransDe } from '@/lib/navigation.ts'
import { useSansReseau } from '@/lib/reseau.ts'

const ECRANS = ecransDe('/moi')

export default function MoiPage() {
  const t = useT()
  const identite = useIdentite()
  const coupe = useSansReseau()

  return (
    <div className="page max-w-[1080px]">
      <header className="mb-6 lg:mb-10">
        <h1 className="titre-affiche -my-[0.2em] truncate py-[0.2em] text-[2.3rem] lg:text-[3.4rem]">
          {identite ? identite.username : t('moi.visiteur')}
        </h1>
        {identite && !coupe && <RangDeCarriere />}
      </header>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-14">
        <div className="flex min-w-0 flex-col gap-8">
          <Calendrier />
          {/* Le palier vit sur le serveur : sans réseau, sa carte proposait de
              tout commencer à qui en est au milieu. */}
          {coupe ? <CartesSansReseau /> : <CartePalier />}
        </div>
        <div className="flex min-w-0 flex-col gap-6">
          <ListeDEcrans ecrans={ECRANS}>
            {identite && (
              <>
                <DernierePartie />
                <li className="border-b border-line">
                  <Link
                    href={`/profil/${identite.username}`}
                    className="flex min-h-[60px] items-center gap-3.5 text-[17px] font-semibold transition-colors hover:bg-surface-hover"
                  >
                    <History size={20} className="shrink-0 text-muted" aria-hidden />
                    <span className="min-w-0 flex-1 truncate">{t('moi.parties')}</span>
                    <ChevronRight
                      size={18}
                      className="shrink-0 text-faint rtl:-scale-x-100"
                      aria-hidden
                    />
                  </Link>
                </li>
              </>
            )}
          </ListeDEcrans>
          {identite === null && (
            <div className="flex flex-col gap-3">
              <p className="text-[15px] text-muted">{t('moi.compte')}</p>
              <ButtonLink href="/connexion?inscription=1" variant="primary" size="lg" fullWidth>
                {t('moi.creer')}
              </ButtonLink>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
