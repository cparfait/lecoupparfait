/** Titre de l'onglet et aperçu du lien : la page elle-même est cliente. */

import type { Metadata } from 'next'
import { metadonnees } from '@/lib/i18n/metadonnees.ts'

export async function generateMetadata(): Promise<Metadata> {
  return metadonnees('meta.debut', { description: 'meta.debutDesc' })
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
