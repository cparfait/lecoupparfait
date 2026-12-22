/**
 * Titre de l'onglet pour le coach.
 *
 * La page est un composant client et ne peut pas exporter `metadata`. Pas
 * d'indexation : elle ne montre que les parties d'un compte.
 */

import type { Metadata } from 'next'
import { metadonnees } from '@/lib/i18n/metadonnees.ts'

export async function generateMetadata(): Promise<Metadata> {
  return metadonnees('coach.metaTitle', { description: 'coach.metaDesc', sansIndexation: true })
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
