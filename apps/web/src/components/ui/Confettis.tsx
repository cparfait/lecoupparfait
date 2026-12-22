'use client'

/**
 * La pluie de confettis des victoires.
 *
 * Partagée par la fin d'un chapitre de carrière et la fin d'une partie gagnée.
 * À poser dans un conteneur positionné, `pointer-events-none` et masqué aux
 * lecteurs d'écran : elle ne dit rien que le texte ne dise. La feuille de style
 * l'efface pour qui a demandé moins d'animations.
 */

import { useMemo } from 'react'

/** Assez de pièces pour que ça pleuve, assez peu pour que ça reste fluide. */
const CONFETTIS = 46

/** Teintes des confettis : celles de la marque, plus deux chaudes. */
const TEINTES = ['#7c5cff', '#22b8cf', '#51cf66', '#fcc419', '#ff922b', '#e64980']

export function Confettis() {
  /**
   * Les confettis, tirés une seule fois.
   *
   * Dans un `useMemo` et non recalculés à chaque rendu : sans cela, le moindre
   * nouveau rendu redistribuerait les positions et la pluie sauterait d'un
   * coup. Les valeurs viennent de l'index et d'un pseudo-hasard déterministe
   * plutôt que de `Math.random`, pour que le rendu serveur et le rendu client
   * ne se contredisent pas.
   */
  const confettis = useMemo(
    () =>
      Array.from({ length: CONFETTIS }, (_, i) => {
        // Suites de Weyl : bien réparties, sans état, et identiques des deux
        // côtés. Trois pas indépendants : 0,618 et 0,382 font 1, et toute la
        // pluie tombait alors sur une seule ligne oblique.
        const a = (i * 0.618_033_988_75) % 1
        const b = (i * 0.414_213_562_37) % 1
        const c = (i * 0.732_050_807_57) % 1
        return {
          gauche: `${Math.round(a * 100)}%`,
          derive: `${Math.round((b - 0.5) * 160)}px`,
          tour: `${Math.round(b * 1080 - 360)}deg`,
          duree: `${(1.8 + b * 1.6).toFixed(2)}s`,
          retard: `${(c * 0.9).toFixed(2)}s`,
          taille: 6 + Math.round(b * 8),
          teinte: TEINTES[i % TEINTES.length]!,
          rond: i % 3 === 0,
        }
      }),
    [],
  )

  return (
    <>
      {confettis.map((c, i) => (
        <span
          key={i}
          className="animate-carriere-confetti absolute top-0 block"
          style={{
            left: c.gauche,
            width: c.taille,
            height: c.taille,
            background: c.teinte,
            borderRadius: c.rond ? '50%' : '2px',
            ['--derive' as string]: c.derive,
            ['--tour' as string]: c.tour,
            ['--duree' as string]: c.duree,
            ['--retard' as string]: c.retard,
          }}
        />
      ))}
    </>
  )
}
