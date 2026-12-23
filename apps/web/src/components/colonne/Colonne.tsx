'use client'

/**
 * La colonne du jour, en géant : trois cases de large, et le pion qui monte.
 *
 * C'est l'écran d'accueil, et c'est toute l'idée de l'application en une image :
 * une case par exercice, et au bout une dame. Pas de barre, pas de pourcentage,
 * pas de points : on voit où l'on en est parce que le pion y est.
 *
 * Sur téléphone, cinq rangées suivent le pion ; sur grand écran, les huit
 * tiennent dans la hauteur. La rangée zéro n'est pas une case : c'est le bord
 * du plateau, où le pion attend le premier exercice.
 */

import type { CSSProperties } from 'react'
import clsx from 'clsx'
import { pieceUrl } from '@/components/board/boardKit.ts'
import { CASES } from '@/lib/colonne/cases.ts'
import { useT } from '@/lib/i18n/index.tsx'
import { usePreferences } from '@/lib/store/preferences.ts'

/** Rangées montrées sur un écran étroit. */
const FENETRE = 5

/** Les colonnes c, d, e : la case d1 est claire, comme sur un vrai plateau. */
const COLONNES = [2, 3, 4]
const MILIEU = 3

export function Colonne({ faites, className }: { faites: number; className?: string }) {
  const t = useT()
  // La fenêtre du téléphone : le pion sur la deuxième rangée en partant du bas,
  // et la case de la dame toujours en haut quand elle est à portée.
  // Une fois parti, le pion ne laisse pas de rangée vide derrière lui.
  const premiere = faites > 0 ? 1 : 0
  const bas = Math.max(premiere, Math.min(CASES + 1 - FENETRE, faites - 1))
  const rangees = Array.from({ length: CASES + 1 - premiere }, (_, i) => CASES - i)

  return (
    <div
      role="img"
      aria-label={t('colonne.avance', { n: faites, total: CASES })}
      className={clsx('grid grid-cols-3', className)}
    >
      {rangees.map((rangee) =>
        COLONNES.map((colonne) => {
          const surLePlateau = rangee > 0
          const foncee = (colonne + rangee - 1) % 2 === 0
          const chemin = colonne === MILIEU
          const ici = chemin && rangee === faites
          const arrivee = chemin && rangee === CASES && !ici
          return (
            <span
              key={`${rangee}-${colonne}`}
              style={
                surLePlateau
                  ? ({
                      background: foncee ? 'var(--case-foncee)' : 'var(--case-claire)',
                      color: foncee ? 'var(--case-encre-foncee)' : 'var(--case-encre)',
                    } as CSSProperties)
                  : undefined
              }
              className={clsx(
                'relative grid aspect-square place-items-center',
                // Hors de la fenêtre : montrée seulement sur grand écran.
                (rangee < bas || rangee >= bas + FENETRE) && 'max-lg:hidden',
              )}
            >
              {chemin && surLePlateau && (
                <span className="absolute start-[7%] top-[4%] text-[clamp(.75rem,.6rem+.7vw,1.1rem)] font-semibold leading-none opacity-80">
                  {rangee}
                </span>
              )}
              {/* Les cases déjà gravies gardent une trace du passage. */}
              {chemin && surLePlateau && rangee < faites && (
                <span className="h-[16%] w-[16%] rounded-full bg-current" />
              )}
              {arrivee && <Piece type="q" className="opacity-30" />}
              {ici && (
                <Piece
                  type={rangee === CASES ? 'q' : 'p'}
                  className={faites > 0 ? 'animate-colonne-monter' : undefined}
                />
              )}
            </span>
          )
        }),
      )}
    </div>
  )
}

function Piece({ type, className }: { type: 'p' | 'q'; className?: string }) {
  // Le jeu du joueur, comme sur tous ses échiquiers.
  const jeu = usePreferences((s) => s.pieceSet)
  return (
    /* eslint-disable-next-line @next/next/no-img-element -- Un SVG local, déjà à la bonne taille. */
    <img
      src={pieceUrl(jeu, 'w', type)}
      alt=""
      className={clsx('h-[86%] w-[86%]', className)}
      draggable={false}
    />
  )
}
