/**
 * Titre de l'onglet de la pendule, dont la page est un composant client et ne
 * peut donc pas exporter `metadata` elle-même.
 */

import type { Metadata } from 'next'
import { metadonnees } from '@/lib/i18n/metadonnees.ts'

export async function generateMetadata(): Promise<Metadata> {
  return metadonnees('nav.clock', { description: 'tools.clockBlurb' })
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
