'use client'

/**
 * Le bilan de la partie entière, par l'IA que le joueur a branchée.
 *
 * L'assistant ne savait parler que d'un coup à la fois, et n'apparaissait que
 * si on l'avait déjà configuré dans les préférences : depuis l'analyse, rien ne
 * disait qu'il existait. Cette carte fait les deux — elle propose de brancher
 * une IA, puis de lui faire relire la partie.
 *
 * Les réglages s'ouvrent **par-dessus** l'analyse. Partir vers les préférences
 * la perdrait, et la refaire prend parfois plusieurs minutes.
 *
 * Tout tient dans cette carte et dans ses propriétés : on la déplace en
 * déplaçant une ligne.
 */

import { useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Settings2, Sparkles, X } from 'lucide-react'
import type { Color } from '@coupparfait/core'
import { Button, Card } from '@/components/ui/index.tsx'
import type { AnalysisOutcome } from '@/lib/analysis/runner.ts'
import { contexteDeLaPartie } from '@/lib/ia/partie.ts'
import { useAssistant } from '@/lib/ia/useAssistant.ts'
import { localeDuContenu, useT } from '@/lib/i18n/index.tsx'
import { usePreferences } from '@/lib/store/preferences.ts'
import { useDialogue } from '@/lib/useDialogue.ts'
import { PanneauIA } from './PanneauIA.tsx'
import { QuestionLibre } from './QuestionLibre.tsx'

/**
 * Plafond du bilan, en tokens.
 *
 * Les 250 mots demandés en font 400 ; le reste est pour les modèles qui
 * réfléchissent avant d'écrire. Avec la marge des fournisseurs, on reste sous
 * les 4 096 que les petits modèles acceptent au plus.
 */
const PLAFOND = 3000

export function BilanIA({
  outcome,
  camp,
  issue,
  lectureSeule = false,
}: {
  outcome: AnalysisOutcome
  /** Camp du joueur, `null` quand la partie n'est pas la sienne. */
  camp: Color | null
  issue: Color | 'nulle' | null
  /** Analyse reçue par un lien : on ne propose pas de réglages à un visiteur. */
  lectureSeule?: boolean
}) {
  const t = useT()
  const { disponible } = useAssistant()
  const locale = usePreferences((state) => localeDuContenu(state.locale))
  const notation = usePreferences((state) => state.notation)
  const setPreference = usePreferences((state) => state.set)
  const [reglages, setReglages] = useState(false)

  const contexte = useMemo(
    () => contexteDeLaPartie(outcome.report, outcome.coach, { locale, notation, camp, issue }),
    [outcome, locale, notation, camp, issue],
  )

  if (!disponible && lectureSeule) return null

  return (
    <Card className="p-4">
      <div className="flex items-center gap-2">
        <Sparkles size={16} className="shrink-0 text-muted" aria-hidden />
        <h2 className="min-w-0 flex-1 text-[15px] font-semibold">{t('ia.gameTitle')}</h2>
        {disponible && (
          <button
            type="button"
            onClick={() => setReglages(true)}
            aria-label={t('ia.gameSettings')}
            title={t('ia.gameSettings')}
            className="-m-2.5 grid h-11 w-11 shrink-0 place-items-center rounded-[var(--radius-sm)] text-muted transition-colors hover:text-ink"
          >
            <Settings2 size={16} aria-hidden />
          </button>
        )}
      </div>

      {disponible ? (
        <>
          <QuestionLibre
            contexte={contexte}
            questionParDefaut={t('prompt.wholeGame')}
            libelle={t('ia.gameStart')}
            suggestions={[t('ia.askHabit'), t('ia.askTraining')]}
            maxTokens={PLAFOND}
            lectureAuto={false}
            className="mt-3"
          />
          <p className="mt-2 text-xs text-faint">{t('ia.gameWarning')}</p>
        </>
      ) : (
        <>
          <p className="mt-1.5 text-[14px] leading-snug text-muted">{t('ia.gameInvite')}</p>
          <Button
            size="sm"
            variant="secondary"
            className="mt-3"
            onClick={() => {
              // Appuyer ici, c'est l'activer : retrouver l'interrupteur éteint
              // dans la boîte demanderait deux fois la même chose.
              setPreference('iaEnabled', true)
              setReglages(true)
            }}
          >
            {t('ia.gameConnect')}
          </Button>
        </>
      )}

      {reglages && <BoiteReglages onFermer={() => setReglages(false)} />}
    </Card>
  )
}

function BoiteReglages({ onFermer }: { onFermer: () => void }) {
  const t = useT()
  const boite = useRef<HTMLDivElement>(null)
  useDialogue(boite, { onFermer })

  // Hors de la carte : en paysage, la colonne qui la porte défile et rognerait
  // la boîte. `document` existe forcément, elle ne s'ouvre que sur un clic.
  return createPortal(
    <div
      className="fixed inset-0 z-[95] grid place-items-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={t('ia.gameSettings')}
    >
      <div className="absolute inset-0 bg-black/45" onClick={onFermer} aria-hidden />
      <div
        ref={boite}
        className="popover animate-slide-up relative flex max-h-[88dvh] w-full max-w-xl flex-col overflow-hidden shadow-[var(--shadow-lg)]"
      >
        <button
          type="button"
          onClick={onFermer}
          className="absolute end-1 top-1 z-10 grid h-11 w-11 place-items-center text-faint transition-colors hover:text-ink"
          aria-label={t('common.close')}
        >
          <X size={16} aria-hidden />
        </button>
        <div className="min-h-0 overflow-y-auto overscroll-contain">
          <PanneauIA />
        </div>
        <div className="border-t border-line p-3">
          <Button fullWidth onClick={onFermer}>
            {t('common.close')}
          </Button>
        </div>
      </div>
    </div>,
    document.body,
  )
}
