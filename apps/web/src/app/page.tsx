'use client'

/**
 * L'accueil : une colonne, un pion, un bouton.
 *
 * Il y en avait deux, une vitrine pour le visiteur et un tableau de bord pour
 * les autres, et chacun posait une dizaine de questions avant la première
 * action. Il n'y en a plus qu'une : huit cases aujourd'hui, où en est ton pion ?
 *
 * Celui qui n'a encore rien fait voit le logo et deux portes — je découvre, je
 * sais déjà jouer —, parce que la colonne ne lui dirait rien. Tout le monde
 * peut passer outre : « Choisir moi-même » mène aux leçons, aux puzzles et au
 * reste.
 */

import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { CavalePortrait } from '@/components/brand/CavalePortrait.tsx'
import { Urgences } from '@/components/accueil/Urgences.tsx'
import { Colonne } from '@/components/colonne/Colonne.tsx'
import { ButtonLink, Skeleton } from '@/components/ui/index.tsx'
import { lireNiveauEstime } from '@/lib/apprendre/palier.ts'
import { useIdentite } from '@/lib/auth/useIdentite.ts'
import { CASES } from '@/lib/colonne/cases.ts'
import { useQuotidien } from '@/lib/daily/useQuotidien.ts'
import { lireDebut } from '@/lib/debut/progression.ts'
import { useT } from '@/lib/i18n/index.tsx'

/** `nouveau` : rien sur cet appareil. `debutant` : sa première victoire est en route. */
type Arrivee = 'nouveau' | 'debutant' | 'habitue'

export default function AccueilPage() {
  const identite = useIdentite()
  const { etat } = useQuotidien()
  const [arrivee, setArrivee] = useState<Arrivee | null>(null)

  // Lu après le montage : le stockage n'existe pas au rendu du serveur.
  const dejaJoue = etat ? etat.meilleureSerie > 0 || Object.keys(etat.avancement).length > 0 : null
  useEffect(() => {
    if (identite === undefined || dejaJoue === null) return
    const debut = lireDebut()
    if (identite || dejaJoue || debut.fini || lireNiveauEstime()) setArrivee('habitue')
    else setArrivee(debut.etape > 0 ? 'debutant' : 'nouveau')
  }, [identite, dejaJoue])

  if (arrivee === null || !etat) return <Attente />
  if (arrivee !== 'habitue') return <Bienvenue reprendre={arrivee === 'debutant'} />
  return <Aujourdhui faites={etat.avancement.colonne ?? 0} connecte={identite != null} />
}

/** La hauteur de l'écran, moins l'en-tête et la barre du bas. */
const PLEIN =
  'min-h-[calc(100dvh-var(--entete)-5rem-env(safe-area-inset-bottom,0px))] lg:min-h-[calc(100dvh-var(--entete))] paysage:min-h-[calc(100dvh-var(--entete))]'

function Attente() {
  return (
    <div
      className={`${PLEIN} mx-auto flex max-w-[460px] flex-col justify-end gap-4 px-5 pb-5`}
      aria-hidden
    >
      <Skeleton className="h-12 w-2/3" />
      <Skeleton className="h-[60px] w-full" />
    </div>
  )
}

function Aujourdhui({ faites, connecte }: { faites: number; connecte: boolean }) {
  const t = useT()
  const reste = CASES - faites
  const fini = reste <= 0

  return (
    <div
      className={`${PLEIN} mx-auto grid w-full max-w-[1080px] content-start justify-items-center gap-6 pb-5 lg:grid-cols-[auto_minmax(0,460px)] lg:content-center lg:justify-center lg:gap-x-24 lg:py-8 paysage:grid-cols-[auto_minmax(0,1fr)] paysage:content-center paysage:gap-x-8 paysage:px-5 paysage:py-3`}
    >
      {/* La hauteur commande : cinq rangées sur téléphone, huit au-delà. */}
      <Colonne
        faites={faites}
        className="w-[min(100%,calc((100dvh-24.75rem)*.6))] min-w-[150px] lg:w-[calc((100dvh-8.5rem)*.375)] paysage:min-w-0 paysage:w-[calc((100dvh-6rem)*.6)]"
      />

      <div className="flex w-full max-w-[460px] flex-col gap-5 px-5 lg:justify-center lg:gap-7 lg:px-0">
        <div className="max-lg:hors-paysage:text-center">
          <h1 className="titre-affiche text-[clamp(2.3rem,10.5vw,3.2rem)] lg:text-[4.2rem]">
            {fini
              ? t('colonne.finiTitre')
              : faites === 0
                ? t('colonne.debutTitre')
                : reste === 1
                  ? t('colonne.resteTitreUne')
                  : t('colonne.resteTitre', { n: reste })}
          </h1>
          <p className="mt-2 text-[17px] text-muted lg:mt-4 lg:text-[20px]">
            {fini
              ? t('colonne.finiPhrase')
              : t(faites === 0 ? 'colonne.debutPhrase' : 'colonne.restePhrase')}
          </p>
        </div>

        <div className="flex flex-col gap-1.5">
          <ButtonLink
            href={fini ? '/jouer' : '/colonne'}
            variant="primary"
            size="lg"
            fullWidth
            className="min-h-[60px] text-[18px]"
          >
            {t(
              fini
                ? 'colonne.jouerPartie'
                : faites === 0
                  ? 'colonne.commencer'
                  : 'colonne.continuer',
            )}
          </ButtonLink>
          <ButtonLink
            href={fini ? '/colonne?encore=1' : '/progresser'}
            variant="ghost"
            size="lg"
            fullWidth
          >
            {t(fini ? 'colonne.encore' : 'colonne.choisir')}
          </ButtonLink>
        </div>

        <Urgences connecte={connecte} />
      </div>
    </div>
  )
}

function Bienvenue({ reprendre }: { reprendre: boolean }) {
  const t = useT()
  return (
    <div
      className={`${PLEIN} mx-auto grid w-full max-w-[1080px] content-center justify-items-center gap-7 px-5 py-6 lg:grid-cols-[auto_minmax(0,480px)] lg:justify-center lg:gap-x-20 paysage:grid-cols-[auto_minmax(0,1fr)] paysage:gap-x-8 paysage:py-3`}
    >
      {/* Le logo, entier, sur sa nuit : dans le thème clair aussi, c'est son
          fond, et le verre ne se lit que là. */}
      <div className="relative aspect-[4/5] w-[min(74vw,calc((100dvh-28.4rem)*.8))] min-w-[150px] overflow-hidden rounded-[var(--radius-xl)] bg-[var(--nuit)] lg:w-[min(400px,calc((100dvh-10rem)*.8))] paysage:w-[calc((100dvh-6rem)*.8)] paysage:min-w-0">
        <CavalePortrait className="absolute inset-x-[8%] bottom-0 top-[7%]" />
      </div>
      <div className="flex w-full max-w-[480px] flex-col gap-6">
        <div className="max-lg:hors-paysage:text-center">
          <h1 className="titre-affiche text-[clamp(2.1rem,9.4vw,3rem)] lg:text-[4.2rem]">
            {t('colonne.visiteurTitre')}
          </h1>
          <p className="mt-3 text-[17px] text-muted lg:mt-5 lg:text-[20px]">
            {t('colonne.visiteurPhrase')}
          </p>
        </div>
        <div className="flex flex-col gap-1.5">
          <ButtonLink
            href="/debuter"
            variant="primary"
            size="lg"
            fullWidth
            className="min-h-[60px] text-[18px]"
          >
            {t(reprendre ? 'colonne.visiteurReprendre' : 'colonne.visiteurDebuter')}
            <ArrowRight size={20} className="rtl:-scale-x-100" aria-hidden />
          </ButtonLink>
          <ButtonLink href="/apprendre/niveau" variant="ghost" size="lg" fullWidth>
            {t('colonne.visiteurSait')}
          </ButtonLink>
        </div>
      </div>
    </div>
  )
}
