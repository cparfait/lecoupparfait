/**
 * La marque du Coup Parfait : Cavale, le cheval de verre violet.
 *
 * Le cavalier plutôt que le roi ou la dame, parce que c'est la pièce qui saute
 * par-dessus les autres — l'idée d'un chemin qu'on ne voyait pas.
 *
 * C'est une **image**, pas un tracé : une sculpture éclairée réduite à sa
 * silhouette perd ce qui la rendait belle. Elle est produite par
 * `scripts/build-cavale.mjs`, prompt et graine versionnés dans le script.
 *
 * La vignette de l'en-tête a longtemps montré une autre sculpture, celle de
 * buis, sur fond noir : le logo de la barre n'était pas celui de l'accueil.
 * C'est désormais la même pièce partout, sur la nuit du logo — un fond qui ne
 * suit pas le thème, parce qu'il fait partie de la marque.
 */

import Image from 'next/image'
import clsx from 'clsx'

export function LogoMark({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <span
      className={clsx(
        'relative block shrink-0 overflow-hidden rounded-[24%] bg-[var(--nuit)]',
        className,
      )}
      style={{ width: size, height: size }}
      aria-hidden
    >
      <Image
        src="/brand/cavale-aurora.webp"
        alt=""
        width={size * 2}
        height={size * 3}
        // Au-dessus de la ligne de flottaison sur toutes les pages, et
        // minuscule. `priority` et non `preload` : ce dernier n'existe pas
        // côté `Image` rendu au serveur.
        priority
        // Cadrée sur la tête : la sculpture entière, réduite à vingt-huit
        // pixels, n'est plus qu'un trait violet.
        className="absolute start-1/2 top-[4%] h-auto w-[92%] max-w-none -translate-x-1/2 rtl:translate-x-1/2"
      />
    </span>
  )
}

/** Le verrou complet : la marque et le nom. */
export function Logo({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <span className={className}>
      <LogoMark size={size} />
      <span className="font-display font-semibold tracking-tight">Le Coup Parfait</span>
    </span>
  )
}
