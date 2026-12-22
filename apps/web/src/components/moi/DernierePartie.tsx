'use client'

/**
 * Revoir sa dernière partie : une ligne de la liste de « Moi ».
 *
 * On lit `/api/parties/terminee` et non le profil public : lui seul rend les
 * coups, et c'est ce qui fait de la ligne une porte plutôt qu'un constat.
 */

import { useEffect, useState } from 'react'
import { ChevronRight, RotateCw } from 'lucide-react'
import { useT } from '@/lib/i18n/index.tsx'

interface PartieJouee {
  camp: 'w' | 'b'
  adversaire: string | null
  result: string | null
  pgn: string
}

/** Dépose la partie où l'écran d'analyse va la chercher, puis y va. */
function analyser(partie: PartieJouee): void {
  try {
    sessionStorage.setItem('coupparfait.pendingAnalysis', partie.pgn)
    sessionStorage.setItem('coupparfait.pendingAnalysisSide', partie.camp)
    if (partie.result) sessionStorage.setItem('coupparfait.pendingAnalysisResult', partie.result)
  } catch {
    // Stockage refusé : l'écran d'analyse s'ouvrira vide, et la liste des
    // parties y est de toute façon proposée.
  }
  // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- Rechargement complet : ce qu'on vient de déposer dans `sessionStorage` doit être lu au montage de l'écran d'analyse.
  window.location.assign('/analyse')
}

export function DernierePartie() {
  const t = useT()
  const [partie, setPartie] = useState<PartieJouee | null>(null)

  useEffect(() => {
    let vivant = true
    void fetch('/api/parties/terminee?limite=1', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { parties?: PartieJouee[] } | null) => {
        if (vivant) setPartie(d?.parties?.[0] ?? null)
      })
      .catch(() => undefined)
    return () => {
      vivant = false
    }
  }, [])

  if (!partie) return null
  return (
    <li className="border-b border-line">
      <button
        type="button"
        onClick={() => analyser(partie)}
        className="flex min-h-[60px] w-full items-center gap-3.5 text-start text-[17px] font-semibold transition-colors hover:bg-surface-hover"
      >
        <RotateCw size={20} className="shrink-0 text-muted" aria-hidden />
        <span className="min-w-0 flex-1 truncate">
          {partie.adversaire
            ? t('chemin.reviewLastGameAgainst', { adversaire: partie.adversaire })
            : t('chemin.reviewLastGame')}
        </span>
        <ChevronRight size={18} className="shrink-0 text-faint rtl:-scale-x-100" aria-hidden />
      </button>
    </li>
  )
}
