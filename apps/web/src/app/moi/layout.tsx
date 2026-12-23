/** Titre de l'onglet pour « Moi » : la page est un composant client. */

import type { Metadata } from 'next'
import { metadonnees } from '@/lib/i18n/metadonnees.ts'

export async function generateMetadata(): Promise<Metadata> {
  return metadonnees('moi.title', { description: 'moi.metaDesc', sansIndexation: true })
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
