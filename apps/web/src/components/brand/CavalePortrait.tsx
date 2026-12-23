'use client'

/**
 * Cavale, la sculpture du logo, en grand.
 *
 * Une seule image, le cheval de verre violet, dans les deux thèmes : c'est le
 * logo, et un logo ne change pas de matière selon l'heure. Le thème clair en
 * montrait un autre tirage, et l'on ne reconnaissait plus la marque.
 *
 * Elle est posée telle quelle, sans fondu ni halo : le détourage est propre,
 * et le socle mérite d'être vu. La taille et la place se règlent là où on la
 * pose, par `className` — `absolute` en fond, `relative` dans le flux.
 */

import clsx from 'clsx'
import Image from 'next/image'

export function CavalePortrait({ className }: { className: string }) {
  return (
    <div aria-hidden className={clsx('pointer-events-none select-none', className)}>
      <Image
        src="/brand/cavale-aurora.webp"
        alt=""
        fill
        // Servie telle quelle : un WebP de quarante kilo-octets, déjà à la
        // bonne taille. Passée par l'optimiseur de Next, elle arrivait la
        // dernière de la page.
        unoptimized
        preload
        className="object-contain"
      />
    </div>
  )
}
