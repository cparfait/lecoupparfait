'use client'

import Link from 'next/link'
import { LayoutGrid } from 'lucide-react'
import { useT } from '@/lib/i18n/index.tsx'

/**
 * La porte de sortie d'un écran de partie, sous `lg`.
 *
 * L'en-tête s'y efface pour rendre sa place à l'échiquier (`.ecran-de-partie`,
 * dans `globals.css`), et il portait le seul lien pour s'en aller. Celui-ci est
 * tout en bas : assez loin des actions pour ne pas partir par mégarde. La
 * partie contre l'ordinateur n'en a pas besoin, son menu « Options » y mène.
 */
export function SortieDePartie() {
  const t = useT()
  return (
    <Link
      href="/jouer"
      className="mx-auto mt-4 flex min-h-11 w-fit items-center gap-1.5 px-4 text-[14px] font-medium text-muted transition-colors hover:text-ink lg:hidden"
    >
      <LayoutGrid size={14} aria-hidden />
      {t('game.over.backToMenu')}
    </Link>
  )
}
