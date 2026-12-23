'use client'

/** Des écrans, un par ligne : une icône, un nom, et rien à lire de plus. */

import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { useT } from '@/lib/i18n/index.tsx'
import type { TranslationKey } from '@/lib/i18n/index.tsx'

export function ListeDEcrans({
  ecrans,
  children,
}: {
  ecrans: Array<{ href: string; icon: LucideIcon; labelKey: TranslationKey; note?: ReactNode }>
  /** Des lignes propres à la page, avant les écrans. */
  children?: ReactNode
}) {
  const t = useT()
  return (
    <ul className="border-t border-line">
      {children}
      {ecrans.map(({ href, icon: Icone, labelKey, note }) => (
        <li key={href} className="border-b border-line">
          <Link
            href={href}
            className="flex min-h-[60px] items-center gap-3.5 text-[17px] font-semibold transition-colors hover:bg-surface-hover"
          >
            <Icone size={20} className="shrink-0 text-muted" aria-hidden />
            <span className="min-w-0 flex-1 truncate">{t(labelKey)}</span>
            {note}
            <ChevronRight size={18} className="shrink-0 text-faint rtl:-scale-x-100" aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  )
}
