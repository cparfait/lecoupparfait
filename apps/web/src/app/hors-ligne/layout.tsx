/** Titre de l'onglet : la page est un composant client et ne peut pas l'exporter. */

import type { Metadata } from 'next'
import { metadonnees } from '@/lib/i18n/metadonnees.ts'

export async function generateMetadata(): Promise<Metadata> {
  return metadonnees('horsLigne.title', { sansIndexation: true })
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
