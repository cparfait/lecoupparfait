'use client'

/**
 * La fiche « enjeux » d'une ouverture.
 *
 * Affichée à deux endroits, d'où ce composant plutôt qu'un bloc recopié : sur
 * la page qui les liste toutes, et dans l'explorateur dès que les coups joués
 * correspondent à l'une d'elles. Le second cas est le plus utile — on lit « ce
 * que cherche la sicilienne » au moment où on vient de la jouer sur
 * l'échiquier.
 *
 * L'ordre des cinq blocs n'est pas indifférent : l'idée d'abord parce qu'elle
 * donne le sens, la structure ensuite parce que c'est elle qui commande les
 * plans, les deux plans côte à côte parce qu'ils s'opposent et qu'on doit les
 * lire ensemble, le piège à la fin parce que c'est ce qu'on retient.
 */

import Link from 'next/link'
import clsx from 'clsx'
import { AlertTriangle, GraduationCap, Grid3x3, Repeat } from 'lucide-react'
import { Card, Chip } from '@/components/ui/index.tsx'
import { EnTeteDeCarte } from '@/components/ui/EnTeteDeCarte.tsx'
import { BoutonEcouter } from '@/components/ui/BoutonEcouter.tsx'
import type { FicheEnjeux } from '@/lib/ouvertures/enjeux.ts'
import { useT } from '@/lib/i18n/index.tsx'

const TEINTE = 'var(--rub-apprendre)'

export function CarteEnjeux({
  fiche,
  /** Le lien « voir sur l'échiquier ». Omis quand on y est déjà. */
  versEchiquier = true,
  /** Les coups, écrits dans la notation choisie par le lecteur. */
  ecrire,
  className,
}: {
  fiche: FicheEnjeux
  versEchiquier?: boolean
  ecrire?: (san: string) => string
  className?: string
}) {
  const t = useT()
  const suite = fiche.coups
    .map((coup, index) =>
      index % 2 === 0
        ? `${index / 2 + 1}.${ecrire ? ecrire(coup) : coup}`
        : ecrire
          ? ecrire(coup)
          : coup,
    )
    .join(' ')

  return (
    /* L'ancre porte l'identifiant de la fiche : c'est ce que visent les noms
       d'ouverture rendus cliquables au fil des textes — un principe qui cite
       « l'est-indienne » mène ici, sur la bonne carte, et pas en haut d'une
       liste de vingt-cinq. */
    <Card
      id={fiche.id}
      className={clsx(
        // L'en-tête de l'application est collant : une ancre visée sans marge
        // amène la carte pile sous lui, titre compris. On réserve sa hauteur,
        // comme le fait déjà l'explorateur pour son plateau.
        'scroll-mt-[calc(var(--entete)+0.75rem)]',
        className,
      )}
    >
      <EnTeteDeCarte
        titre={t(fiche.nom)}
        icone={<Grid3x3 size={14} aria-hidden />}
        teinte={TEINTE}
        fin={
          <BoutonEcouter
            quoi={t(fiche.nom)}
            annonce={t('stakes.listenStakes', { nom: t(fiche.nom) })}
            texte={t('stakes.spoken', {
              nom: t(fiche.nom),
              idee: t(fiche.idee),
              structure: t(fiche.structure),
              planBlancs: t(fiche.planBlancs),
              planNoirs: t(fiche.planNoirs),
              piege: t(fiche.piege),
            })}
            cles={[
              'stakes.spoken',
              fiche.nom,
              fiche.idee,
              fiche.structure,
              fiche.planBlancs,
              fiche.planNoirs,
              fiche.piege,
            ]}
          />
        }
      />

      <div className="p-4">
        <div className="flex flex-wrap items-center gap-1.5">
          <Chip tone="accent">{fiche.eco}</Chip>
          <Chip>{t(fiche.pour === 'Blancs' ? 'stakes.forWhite' : 'stakes.forBlack')}</Chip>
          <bdi dir="ltr" className="font-mono text-[12px] text-muted">
            {suite}
          </bdi>
        </div>

        <p className="mt-3 text-[15px] leading-relaxed">{t(fiche.idee)}</p>

        <div className="mt-4">
          <p className="text-[12px] font-semibold text-faint">{t('stakes.structure')}</p>
          <p className="mt-1 text-[14px] leading-relaxed text-muted">{t(fiche.structure)}</p>
        </div>

        {/* Les deux plans côte à côte sur grand écran : une ouverture n'a pas un
            plan mais deux qui s'opposent, et les empiler l'un sous l'autre les
            fait lire comme une succession au lieu d'une opposition. */}
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-[var(--radius-sm)] border border-line bg-bg-elev p-3">
            <p className="flex items-center gap-1.5 text-[12px] font-semibold text-faint">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--eval-white)]" aria-hidden />
              {t('stakes.whitePlan')}
            </p>
            <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{t(fiche.planBlancs)}</p>
          </div>
          <div className="rounded-[var(--radius-sm)] border border-line bg-bg-elev p-3">
            <p className="flex items-center gap-1.5 text-[12px] font-semibold text-faint">
              <span
                className="h-2.5 w-2.5 rounded-full bg-[var(--eval-black)] ring-1 ring-line"
                aria-hidden
              />
              {t('stakes.blackPlan')}
            </p>
            <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{t(fiche.planNoirs)}</p>
          </div>
        </div>

        {/* Le piège, en ambre : c'est un avertissement, et c'est ce qui décide
            les parties en club bien avant la théorie. */}
        <div
          className="mt-4 rounded-[var(--radius-sm)] border p-3"
          style={{
            borderColor: 'color-mix(in oklab, var(--q-inaccuracy) 35%, transparent)',
            background: 'color-mix(in oklab, var(--q-inaccuracy) 8%, transparent)',
          }}
        >
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-[var(--q-inaccuracy-text)]">
            <AlertTriangle size={12} aria-hidden />
            {t('stakes.trap')}
          </p>
          <p className="mt-1.5 text-[14px] leading-relaxed">{t(fiche.piege)}</p>
        </div>

        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
          <Link
            href={`/ouvertures/entrainement?fiche=${encodeURIComponent(fiche.id)}`}
            className="lien inline-flex items-center gap-1.5"
          >
            <Repeat size={13} aria-hidden />
            {t('mesOuvertures.train')}
          </Link>
          {fiche.lecon && (
            <Link
              href={`/apprendre/${fiche.lecon}`}
              className="lien inline-flex items-center gap-1.5"
            >
              <GraduationCap size={13} aria-hidden />
              {t('stakes.guidedLesson')}
            </Link>
          )}
          {versEchiquier && (
            <Link
              href={`/ouvertures?fiche=${encodeURIComponent(fiche.id)}`}
              className="lien inline-flex items-center gap-1.5"
            >
              <Grid3x3 size={13} aria-hidden />
              {t('stakes.seeOnBoard')}
            </Link>
          )}
        </div>
      </div>
    </Card>
  )
}
