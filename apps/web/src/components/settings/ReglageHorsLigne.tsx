'use client'

/**
 * La copie gardée pour jouer sans réseau, depuis les préférences.
 *
 * Elle se fait d'elle-même en Wi-Fi. Cette carte dit si elle est prête — avant
 * de monter dans le train — et permet de la lancer sur un forfait mobile.
 */

import { useEffect } from 'react'
import { Check, Download, WifiOff } from 'lucide-react'
import { Button, Card, SectionTitle } from '@/components/ui/index.tsx'
import { preparerHorsLigne, useHorsLigne } from '@/lib/horsLigne.ts'
import { useI18n, useT } from '@/lib/i18n/index.tsx'

export function ReglageHorsLigne() {
  const t = useT()
  const { locale } = useI18n()
  const etat = useHorsLigne()

  useEffect(() => {
    void preparerHorsLigne(locale)
  }, [locale])

  if (etat.etape === 'inconnu' || etat.etape === 'impossible') return null

  return (
    <Card className="p-5">
      <SectionTitle hint={t('notifications.thisDeviceOnly')}>
        <span className="flex items-center gap-2">
          <WifiOff size={16} className="text-accent" aria-hidden />
          {t('horsLigne.settingTitle')}
        </span>
      </SectionTitle>
      <p className="text-sm text-muted">{t('horsLigne.settingBlurb')}</p>

      <div className="mt-3" role="status">
        {etat.etape === 'prete' ? (
          <p className="flex items-center gap-2 text-sm text-ink">
            <Check size={15} className="text-[var(--q-best)]" aria-hidden />
            {t('horsLigne.ready')}
          </p>
        ) : etat.etape === 'telechargement' ? (
          <p className="text-sm text-ink">{t('horsLigne.downloading', { n: etat.pourcentage })}</p>
        ) : (
          <>
            {etat.echec && (
              <p className="mb-2 text-sm text-[var(--q-blunder)]">{t('horsLigne.failed')}</p>
            )}
            <Button
              size="sm"
              icon={<Download size={14} />}
              onClick={() => void preparerHorsLigne(locale, { demande: true })}
            >
              {etat.octets === null
                ? t('horsLigne.download')
                : t('horsLigne.downloadSize', { mo: Math.ceil(etat.octets / 1024 / 1024) })}
            </Button>
          </>
        )}
      </div>
    </Card>
  )
}
