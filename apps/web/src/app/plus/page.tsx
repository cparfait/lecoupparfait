'use client'

/**
 * « Tout le reste » : l'application entière, sur une page.
 *
 * Les trois onglets répondent à ce qu'on vient faire neuf fois sur dix. La
 * dixième, on cherche quelque chose de précis — la pendule, l'éditeur, une
 * finale — et il faut une seule réponse à « où est-ce ? ». La voici : toutes
 * les destinations de `lib/navigation.ts`, en lignes, avec un champ pour
 * filtrer. Ajouter une entrée là-bas l'ajoute ici.
 */

import { useDeferredValue, useMemo, useState } from 'react'
import Link from 'next/link'
import { Lock, LogIn, Search, ShieldCheck, User } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import clsx from 'clsx'
import { PorteDuCompte } from '@/components/compte/PorteDuCompte.tsx'
import { Input } from '@/components/ui/index.tsx'
import { useEstAdmin, useIdentite } from '@/lib/auth/useIdentite.ts'
import { avantagePour, type AvantageCompte } from '@/lib/compte/avantages.ts'
import { useT } from '@/lib/i18n/index.tsx'
import { PAGES_APPLICATION, SECTIONS } from '@/lib/navigation.ts'

interface Ligne {
  href: string
  icone: LucideIcon
  titre: string
  phrase?: string
  bureau?: boolean
}

/** « Éléphant » se trouve en tapant « elephant ». */
function aplatir(texte: string): string {
  return texte
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
}

export default function ToutLeRestePage() {
  const t = useT()
  const me = useIdentite()
  const estAdmin = useEstAdmin()
  const [saisie, setSaisie] = useState('')
  const recherche = useDeferredValue(aplatir(saisie.trim()))
  const [porte, setPorte] = useState<{ avantage: AvantageCompte; href: string } | null>(null)

  const rubriques = useMemo(() => {
    const compte: Ligne[] = [
      me
        ? { href: `/profil/${me.username}`, icone: User, titre: t('nav.myProfile') }
        : { href: '/connexion', icone: LogIn, titre: t('nav.signIn') },
      ...(estAdmin ? [{ href: '/admin', icone: ShieldCheck, titre: t('nav.admin') }] : []),
      ...PAGES_APPLICATION.map((page) => ({
        href: page.href,
        icone: page.icon,
        titre: t(page.labelKey),
        bureau: page.bureau,
      })),
    ]
    return [
      ...SECTIONS.map((section) => ({
        id: section.id,
        titre: t(section.labelKey),
        lignes: section.entrees.map((entree): Ligne => ({
          href: entree.href,
          icone: entree.icon,
          titre: t(entree.labelKey),
          phrase: entree.hintKey ? t(entree.hintKey, entree.hintVars) : undefined,
        })),
      })),
      { id: 'compte', titre: t('nav.account'), lignes: compte },
    ]
      .map((rubrique) => ({
        ...rubrique,
        lignes: rubrique.lignes.filter((ligne) =>
          aplatir(`${ligne.titre} ${ligne.phrase ?? ''} ${rubrique.titre}`).includes(recherche),
        ),
      }))
      .filter((rubrique) => rubrique.lignes.length > 0)
  }, [me, estAdmin, t, recherche])

  return (
    <div className="page max-w-[1080px]">
      <h1 className="titre-affiche text-[2.3rem] lg:text-[3.4rem]">{t('nav.everything')}</h1>

      <div className="relative mt-5 max-w-[460px]">
        <Search
          size={19}
          className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-muted"
          aria-hidden
        />
        <Input
          type="search"
          value={saisie}
          onChange={(event) => setSaisie(event.target.value)}
          aria-label={t('moi.chercher')}
          placeholder={t('moi.chercher')}
          className="h-13 w-full ps-12 text-[16px]"
        />
      </div>

      {rubriques.map((rubrique) => (
        <section key={rubrique.id} className="mt-9" aria-labelledby={`reste-${rubrique.id}`}>
          <h2 id={`reste-${rubrique.id}`} className="mb-2 text-[20px] font-bold">
            {rubrique.titre}
          </h2>
          <ul className="grid grid-cols-1 border-t border-line md:grid-cols-2 md:gap-x-12">
            {rubrique.lignes.map(({ href, icone: Icone, titre, phrase, bureau }) => {
              // Le cadenas dit la vérité : il ne paraît que si la destination
              // demande un compte et que personne n'est connecté.
              const reservee = me === null ? avantagePour(href) : null
              return (
                <li
                  key={href}
                  className={clsx('border-b border-line', bureau && 'pointer-coarse:hidden')}
                >
                  <Link
                    href={href}
                    onClick={(event) => {
                      if (!reservee) return
                      event.preventDefault()
                      setPorte({ avantage: reservee, href })
                    }}
                    className="flex min-h-16 items-center gap-3.5 py-2.5 transition-colors hover:bg-surface-hover"
                  >
                    <Icone size={20} className="shrink-0 text-muted" aria-hidden />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[16px] font-semibold">{titre}</span>
                      {phrase && (
                        <span className="block truncate text-[14px] text-muted first-letter:uppercase">
                          {phrase}
                        </span>
                      )}
                    </span>
                    {reservee && (
                      <Lock
                        size={15}
                        className="me-1 shrink-0 text-faint"
                        aria-label={t('bits.needsAccount')}
                      />
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>
        </section>
      ))}
      {rubriques.length === 0 && <p className="mt-9 text-[16px] text-muted">{t('moi.rien')}</p>}

      {porte && (
        <PorteDuCompte
          avantage={porte.avantage}
          href={porte.href}
          onFermer={() => setPorte(null)}
        />
      )}
    </div>
  )
}
