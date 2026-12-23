/**
 * Le nom d'une finale par son matériel, dans la langue du lecteur.
 *
 * La base donne « Rook Two Pawns vs Rook » et sa version française, cent
 * trente-quatre fois. Décliner ces noms demanderait des cas et des pluriels
 * que chaque langue forme à sa façon : on
 * écrit donc le matériel comme un inventaire, « Ладья + Пешка ×2 – Ладья »,
 * avec les noms de pièces que les quarante et une langues ont déjà.
 */

import type { TranslationKey } from '@/lib/i18n/index.tsx'

const PIECES: Record<string, TranslationKey> = {
  king: 'board.pieceKing',
  queen: 'board.pieceQueen',
  rook: 'board.pieceRook',
  bishop: 'board.pieceBishop',
  knight: 'board.pieceKnight',
  pawn: 'board.piecePawn',
}

const NOMBRES: Record<string, number> = { one: 1, two: 2, three: 3, four: 4, five: 5 }

/** « Rook Two Pawns » → [tour ×1, pion ×2]. */
function inventaire(camp: string): { piece: TranslationKey; nombre: number }[] {
  const sortie: { piece: TranslationKey; nombre: number }[] = []
  let nombre = 1
  for (const mot of camp.toLowerCase().split(/\s+/)) {
    if (NOMBRES[mot]) {
      nombre = NOMBRES[mot]
      continue
    }
    const piece = PIECES[mot.replace(/s$/, '')]
    if (piece) sortie.push({ piece, nombre })
    nombre = 1
  }
  return sortie
}

export function nomDuMateriel(
  t: (cle: TranslationKey) => string,
  locale: string,
  groupe: { name: string; nameFr: string },
): string {
  if (locale === 'fr') return groupe.nameFr
  if (locale === 'en') return groupe.name
  return groupe.name
    .split(' vs ')
    .map((camp) =>
      inventaire(camp)
        .map(({ piece, nombre }) => (nombre > 1 ? `${t(piece)} ×${nombre}` : t(piece)))
        .join(' + '),
    )
    .join(' – ')
}
