'use client'

/**
 * Ce qu'on voit en ouvrant, sans réseau, une page qui a besoin du serveur.
 *
 * `public/sw.js` y renvoie, avec l'adresse demandée dans `?page=`. On propose
 * d'abord ce qui marche tout de suite, puis de réessayer.
 */

import { RotateCw, WifiOff } from 'lucide-react'
import { CartesSansReseau } from '@/components/layout/CartesSansReseau.tsx'
import { Button } from '@/components/ui/index.tsx'
import { useT } from '@/lib/i18n/index.tsx'

/** L'adresse demandée, si c'en est une de ce site. */
function pageDemandee(): string {
  const page = new URLSearchParams(window.location.search).get('page') ?? '/'
  const cible = new URL(page, window.location.origin)
  return cible.origin === window.location.origin ? cible.pathname + cible.search : '/'
}

export default function HorsLignePage() {
  const t = useT()
  return (
    <div className="page-etroite flex flex-col gap-5">
      <div className="flex flex-col items-center gap-3 pt-6 text-center">
        <WifiOff size={36} strokeWidth={1.6} className="text-faint" aria-hidden />
        <h1 className="font-display text-2xl font-semibold">{t('horsLigne.title')}</h1>
        <p className="text-sm text-muted">{t('horsLigne.pageNeedsNetwork')}</p>
        <Button
          icon={<RotateCw size={15} />}
          onClick={() => window.location.replace(pageDemandee())}
        >
          {t('horsLigne.retry')}
        </Button>
      </div>

      <CartesSansReseau />
    </div>
  )
}
