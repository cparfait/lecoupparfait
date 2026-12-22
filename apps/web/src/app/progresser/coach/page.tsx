'use client'

/**
 * Mon coach.
 *
 * Le joueur note son pseudo Chess.com ou Lichess une fois ; ses parties sont
 * ensuite lues et analysées sans lui (`apps/server/src/coach.ts`). Cette page
 * répond à une question, « qu'est-ce que je travaille ? », et le reste passe
 * dessous : d'abord un conseil et ses erreurs à revoir, puis les chiffres qui
 * l'expliquent, puis les parties.
 */

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import clsx from 'clsx'
import { ChevronRight, Lock, RotateCcw, Target, X } from 'lucide-react'
import type { PhaseGrade } from '@coupparfait/core'
import { MarqueService } from '@/components/brand/MarqueService.tsx'
import {
  Button,
  ButtonLink,
  Card,
  EmptyState,
  Spinner,
  TitreDePage,
  TitreDeSection,
} from '@/components/ui/index.tsx'
import { useIdentite } from '@/lib/auth/useIdentite.ts'
import {
  lireLeCoach,
  reglerLeSuivi,
  type CompteSuivi,
  type EtatDuCoach,
  type PartieDuCoach,
} from '@/lib/coach/coach.ts'
import { useT, type TranslationKey } from '@/lib/i18n/index.tsx'
import { SOURCES } from '@/lib/import/enligne.ts'
import { usePreferences } from '@/lib/store/preferences.ts'

/** Pendant une analyse, on vient voir où elle en est. */
const RELECTURE_MS = 10_000

const PHASES: Record<
  PhaseGrade['phase'],
  { nom: TranslationKey; conseil: TranslationKey; action: TranslationKey; lien: string }
> = {
  opening: {
    nom: 'coach.opening',
    conseil: 'coach.adviceOpening',
    action: 'coach.trainOpening',
    lien: '/ouvertures/entrainement',
  },
  middlegame: {
    nom: 'coach.middlegame',
    conseil: 'coach.adviceMiddlegame',
    action: 'coach.trainMiddlegame',
    lien: '/puzzles',
  },
  endgame: {
    nom: 'coach.endgame',
    conseil: 'coach.adviceEndgame',
    action: 'coach.trainEndgame',
    lien: '/finales',
  },
}

/** La couleur d'une note, prise au barème des coups. */
const COULEUR_DE_NOTE: Record<PhaseGrade['grade'], string> = {
  A: 'var(--q-best)',
  B: 'var(--q-good)',
  C: 'var(--q-inaccuracy)',
  D: 'var(--q-blunder)',
}

export default function CoachPage() {
  const t = useT()
  const identite = useIdentite()
  // `undefined` : on n'a pas encore lu ; `null` : la lecture a échoué.
  const [etat, setEtat] = useState<EtatDuCoach | null | undefined>(undefined)

  const charger = useCallback(async () => {
    const lu = await lireLeCoach()
    // Un raté pendant qu'on affiche déjà quelque chose ne l'efface pas.
    setEtat((avant) => lu ?? avant ?? null)
  }, [])

  useEffect(() => {
    if (identite) void charger()
  }, [identite, charger])

  const auTravail = etat?.suivis.some((s) => s.etat === 'attente' || s.etat === 'analyse') ?? false
  useEffect(() => {
    if (!auTravail) return
    const minuterie = setInterval(() => {
      if (document.visibilityState === 'visible') void charger()
    }, RELECTURE_MS)
    return () => clearInterval(minuterie)
  }, [auTravail, charger])

  const titre = <TitreDePage intro={t('coach.intro')}>{t('coach.title')}</TitreDePage>

  if (identite === null) {
    return (
      <div className="page-etroite">
        {titre}
        <EmptyState
          icon={<Lock size={28} aria-hidden />}
          title={t('coach.gateTitle')}
          description={t('coach.gateWhy')}
          action={
            <ButtonLink href="/connexion" variant="primary">
              {t('nav.signIn')}
            </ButtonLink>
          }
        />
      </div>
    )
  }

  if (etat === undefined) {
    return (
      <div className="page-etroite">
        {titre}
        <div className="grid place-items-center py-16" role="status">
          <Spinner size={24} />
        </div>
      </div>
    )
  }

  if (etat === null) {
    return (
      <div className="page-etroite">
        {titre}
        <EmptyState
          icon={<X size={28} aria-hidden />}
          title={t('coach.loadFailed')}
          action={<Button onClick={() => void charger()}>{t('common.retry')}</Button>}
        />
      </div>
    )
  }

  const { bilan, parties, suivis, aRevoir } = etat
  const comptes = <Comptes suivis={suivis} onChange={charger} />

  if (parties.length === 0) {
    return (
      <div className="page-etroite space-y-4">
        {titre}
        {comptes}
      </div>
    )
  }

  return (
    <div className="page-etroite space-y-4">
      {titre}
      <Conseil bilan={bilan} aRevoir={aRevoir} />
      <Card className="p-4 sm:p-5">
        <Resultats bilan={bilan} />
        {bilan.phases.length > 0 && <Phases phases={bilan.phases} />}
      </Card>
      <section className="pt-2">
        <TitreDeSection>{t('coach.lastGames')}</TitreDeSection>
        <ul className="glass overflow-hidden">
          {parties.map((partie) => (
            <Partie key={partie.id} partie={partie} />
          ))}
        </ul>
      </section>
      <section className="pt-2">
        <TitreDeSection>{t('coach.accounts')}</TitreDeSection>
        {comptes}
      </section>
    </div>
  )
}

/** La seule chose à retenir de la page, et le geste qui va avec. */
function Conseil({ bilan, aRevoir }: { bilan: EtatDuCoach['bilan']; aRevoir: number }) {
  const t = useT()
  const phase = bilan.aTravailler ? PHASES[bilan.aTravailler] : null

  return (
    <Card className="p-4 sm:p-5">
      <p className="flex items-center gap-1.5 text-[13px] font-semibold text-muted">
        <Target size={15} className="shrink-0 text-[var(--rub-entrainer)]" aria-hidden />
        {t('coach.toWorkOn')}
      </p>
      <h2 className="titre-affiche mt-1 text-[1.45rem]">
        {t(phase ? phase.nom : aRevoir > 0 ? 'coach.yourMistakes' : 'coach.nothingStandsOut')}
      </h2>
      <p className="mt-1 text-[14px] leading-snug text-muted">
        {t(phase ? phase.conseil : 'coach.keepPlaying')}
      </p>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        {aRevoir > 0 && (
          <ButtonLink
            href="/progresser/erreurs"
            variant="primary"
            icon={<RotateCcw size={16} aria-hidden />}
          >
            {t(aRevoir > 1 ? 'coach.review' : 'coach.reviewOne', { n: aRevoir })}
          </ButtonLink>
        )}
        {phase && (
          <ButtonLink href={phase.lien} variant={aRevoir > 0 ? 'secondary' : 'primary'}>
            {t(phase.action)}
          </ButtonLink>
        )}
      </div>
    </Card>
  )
}

function Resultats({ bilan }: { bilan: EtatDuCoach['bilan'] }) {
  const t = useT()
  const cases: Array<{ cle: string; valeur: string; nom: string; couleur?: string }> = [
    {
      cle: 'gagnees',
      valeur: String(bilan.gagnees),
      nom: t('coach.won'),
      couleur: 'var(--q-best)',
    },
    { cle: 'nulles', valeur: String(bilan.nulles), nom: t('coach.drawn') },
    {
      cle: 'perdues',
      valeur: String(bilan.perdues),
      nom: t('coach.lost'),
      couleur: 'var(--q-blunder)',
    },
  ]
  if (bilan.precision !== null) {
    cases.push({
      cle: 'precision',
      valeur: t('coach.percent', { n: bilan.precision }),
      nom: t('coach.accuracy'),
    })
  }
  return (
    <dl className="grid grid-flow-col auto-cols-fr gap-2 text-center">
      {cases.map((c) => (
        <div key={c.cle} className="flex min-w-0 flex-col-reverse">
          <dt className="truncate text-[12px] text-muted">{c.nom}</dt>
          <dd
            className="font-display text-[1.5rem] font-bold leading-tight tabular-nums"
            style={{ color: c.couleur }}
          >
            {c.valeur}
          </dd>
        </div>
      ))}
    </dl>
  )
}

function Phases({ phases }: { phases: PhaseGrade[] }) {
  const t = useT()
  return (
    <ul className="mt-4 space-y-3 border-t border-line/60 pt-4">
      {phases.map((phase) => (
        <li key={phase.phase}>
          <div className="flex items-baseline justify-between gap-3 text-[14px]">
            <span className="font-medium">{t(PHASES[phase.phase].nom)}</span>
            {/* La note, et non le pourcentage : la précision d'une partie
                pénalise les à-coups, celle d'une phase non. Côte à côte, on
                lisait 84 % en tout pour 90 et 93 % dans le détail. */}
            <span className="font-display font-bold">{phase.grade}</span>
          </div>
          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-strong" aria-hidden>
            <div
              className="h-full rounded-full"
              style={{ width: `${phase.accuracy}%`, background: COULEUR_DE_NOTE[phase.grade] }}
            />
          </div>
        </li>
      ))}
    </ul>
  )
}

function Partie({ partie }: { partie: PartieDuCoach }) {
  const t = useT()
  const issue = partie.issue
  return (
    <li className="border-b border-line/60 last:border-0">
      <Link
        href={`/analyse?enregistree=${partie.id}`}
        className="flex min-h-14 items-center gap-3 px-3.5 py-2 transition-colors hover:bg-surface-hover"
      >
        <span
          aria-hidden
          className={clsx(
            'h-7 w-1 shrink-0 rounded-full',
            issue === 'gagnee' && 'bg-[var(--q-best)]',
            issue === 'perdue' && 'bg-[var(--q-blunder)]',
            issue !== 'gagnee' && issue !== 'perdue' && 'bg-surface-strong',
          )}
        />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[14px] font-medium">
            {t('common.versus', { nom: partie.adversaire ?? '?' })}
          </span>
          <span className="block truncate text-[12px] text-muted">
            {t(
              issue === 'gagnee'
                ? 'rest.won'
                : issue === 'perdue'
                  ? 'rest.lost'
                  : issue === 'nulle'
                    ? 'rest.drawn'
                    : 'rest.noResult',
            )}
            {' · '}
            {partie.fautes === 0
              ? t('coach.noMistake')
              : t(partie.fautes > 1 ? 'coach.mistakes' : 'coach.mistakesOne', {
                  n: partie.fautes,
                })}
          </span>
        </span>
        {partie.precision !== null && (
          <span className="shrink-0 text-[14px] font-semibold tabular-nums">
            {t('coach.percent', { n: partie.precision })}
          </span>
        )}
        <ChevronRight size={16} className="shrink-0 text-faint rtl:-scale-x-100" aria-hidden />
      </Link>
    </li>
  )
}

function Comptes({ suivis, onChange }: { suivis: CompteSuivi[]; onChange: () => Promise<void> }) {
  return (
    <Card className="divide-y divide-line/60 px-4 sm:px-5">
      {SOURCES.map((service) => (
        <Compte
          key={service.id}
          service={service}
          suivi={suivis.find((s) => s.source === service.id) ?? null}
          onChange={onChange}
        />
      ))}
    </Card>
  )
}

function Compte({
  service,
  suivi,
  onChange,
}: {
  service: (typeof SOURCES)[number]
  suivi: CompteSuivi | null
  onChange: () => Promise<void>
}) {
  const t = useT()
  const cle = service.id === 'chesscom' ? 'chesscomUsername' : 'lichessUsername'
  const pseudo = usePreferences((state) => state[cle])
  const set = usePreferences((state) => state.set)
  const [envoi, setEnvoi] = useState(false)
  const [erreur, setErreur] = useState<string | null>(null)

  const regler = async (valeur: string | null) => {
    setEnvoi(true)
    setErreur(null)
    const resultat = await reglerLeSuivi(service.id, valeur)
    if (resultat.ok) await onChange()
    else setErreur(resultat.erreur ?? t('coach.saveFailed'))
    setEnvoi(false)
  }

  if (suivi) {
    const souci = suivi.etat === 'introuvable' || suivi.etat === 'panne'
    return (
      <div className="flex min-h-16 items-center gap-3 py-3">
        <MarqueService service={service.id} taille={26} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[14px] font-medium">{suivi.pseudo}</p>
          <p
            role="status"
            className={clsx(
              'flex items-center gap-1.5 text-[12px]',
              souci ? 'text-[var(--q-inaccuracy-text)]' : 'text-muted',
            )}
          >
            {(suivi.etat === 'attente' || suivi.etat === 'analyse') && <Spinner size={11} />}
            {suivi.etat === 'attente' && t('coach.stateWaiting')}
            {suivi.etat === 'analyse' &&
              t(suivi.enAttente > 1 ? 'coach.stateAnalysing' : 'coach.stateAnalysingOne', {
                n: suivi.enAttente,
              })}
            {suivi.etat === 'ajour' && t('coach.stateUpToDate')}
            {suivi.etat === 'introuvable' && t('coach.unknownPlayer')}
            {suivi.etat === 'panne' && t('coach.stateTrouble')}
          </p>
          {erreur && <p className="text-[12px] text-[var(--q-blunder)]">{erreur}</p>}
        </div>
        <Button
          size="sm"
          variant="ghost"
          loading={envoi}
          onClick={() => void regler(null)}
          aria-label={t('coach.stopAria', { service: service.label })}
        >
          {t('coach.stop')}
        </Button>
      </div>
    )
  }

  return (
    <form
      className="py-3.5"
      onSubmit={(event) => {
        event.preventDefault()
        void regler(pseudo.trim())
      }}
    >
      <label className="block">
        <span className="mb-1.5 flex items-center gap-1.5 text-[13px] font-semibold">
          <MarqueService service={service.id} taille={16} />
          {service.label}
        </span>
        <span className="flex gap-2">
          <input
            value={pseudo}
            onChange={(event) => set(cle, event.target.value)}
            placeholder={t(
              service.id === 'chesscom' ? 'misc.chesscomHandle' : 'misc.lichessHandle',
            )}
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="none"
            className="h-11 min-w-0 flex-1 rounded-[var(--radius-sm)] border border-line bg-surface px-3 text-[16px] placeholder:text-faint focus:border-accent focus:outline-none"
          />
          <Button
            type="submit"
            variant={pseudo.trim() ? 'primary' : 'secondary'}
            className="h-11"
            loading={envoi}
            disabled={!pseudo.trim()}
          >
            {t('coach.follow')}
          </Button>
        </span>
      </label>
      {erreur && (
        <p role="alert" className="mt-1.5 text-[12px] text-[var(--q-blunder)]">
          {erreur}
        </p>
      )}
    </form>
  )
}
