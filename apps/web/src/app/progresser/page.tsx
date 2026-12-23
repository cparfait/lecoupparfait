'use client'

/**
 * Apprendre : ce qu'on travaille aujourd'hui, puis cinq sujets.
 *
 * L'écran listait dix-huit destinations en cartes. Il n'en reste que ce qu'on
 * vient travailler — des leçons, des puzzles, des ouvertures, des finales, une
 * carrière — et chacun ouvre sur ses volets.
 */

import { ProchaineEtape } from '@/components/accueil/ProchaineEtape.tsx'
import { ListeDEcrans } from '@/components/layout/ListeDEcrans.tsx'
import { DefiDuJour } from '@/components/daily/DefiDuJour.tsx'
import { useIdentite } from '@/lib/auth/useIdentite.ts'
import { useCarriere } from '@/lib/carriere/useCarriere.ts'
import { useT } from '@/lib/i18n/index.tsx'
import { ecransDe } from '@/lib/navigation.ts'
import { useSansReseau } from '@/lib/reseau.ts'

const ECRANS = ecransDe('/progresser')

export default function ApprendrePage() {
  const t = useT()
  const identite = useIdentite()
  const coupe = useSansReseau()
  const progression = useCarriere()

  return (
    <div className="page max-w-[1080px]">
      <h1 className="titre-affiche mb-6 text-[2.3rem] lg:mb-10 lg:text-[3.4rem]">
        {t('ecrans.apprendre')}
      </h1>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-14">
        <ListeDEcrans ecrans={ECRANS} />
        {/* La carrière et le défi vivent sur le serveur : sans réseau, leurs
            cartes proposeraient de tout recommencer. */}
        {!coupe && (
          <div id="aujourdhui" className="flex min-w-0 scroll-mt-20 flex-col gap-4">
            {identite && <ProchaineEtape progression={progression} />}
            <DefiDuJour />
          </div>
        )}
      </div>
    </div>
  )
}
