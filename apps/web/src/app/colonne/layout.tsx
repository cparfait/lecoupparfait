/** Titre de l'onglet pour la séance du jour : la page est un composant client. */

import type { Metadata } from 'next'
import { metadonnees } from '@/lib/i18n/metadonnees.ts'

export async function generateMetadata(): Promise<Metadata> {
  return metadonnees('colonne.metaTitle', { description: 'colonne.metaDesc' })
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
