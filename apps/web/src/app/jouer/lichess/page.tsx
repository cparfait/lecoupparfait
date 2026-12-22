'use client'

/**
 * Jouer contre un joueur de Lichess.
 *
 * La file d'attente d'ici ne met en relation que les gens présents ici, et il
 * n'y en a souvent aucun. Lichess, lui, a toujours quelqu'un : on y cherche un
 * adversaire avec son propre compte, et la partie se joue sur notre échiquier.
 *
 * Trois états sur la même carte : relier son compte, choisir une cadence,
 * attendre. Rien ne passe par notre serveur : voir `lib/lichess/compte.ts`.
 */

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ChevronRight, Loader2, Search } from 'lucide-react'
import clsx from 'clsx'
import { MarqueService } from '@/components/brand/MarqueService.tsx'
import {
  Button,
  Card,
  SectionTitle,
  SegmentedControl,
  Skeleton,
  TitreDePage,
} from '@/components/ui/index.tsx'
import { useEcranAllume } from '@/lib/ecranAllume.ts'
import { useT } from '@/lib/i18n/index.tsx'
import {
  chargerLeCompte,
  delierLichess,
  relierLichess,
  terminerLaLiaison,
  useCompteLichess,
} from '@/lib/lichess/compte.ts'
import { useRechercheLichess } from '@/lib/lichess/useRechercheLichess.ts'

/**
 * Les cadences où Lichess a du monde, parmi celles qu'il ouvre aux autres
 * applications : il refuse d'y chercher un inconnu en bullet ou en blitz.
 */
const CADENCES = [
  { minutes: 10, increment: 0 },
  { minutes: 10, increment: 5 },
  { minutes: 15, increment: 10 },
  { minutes: 30, increment: 0 },
  { minutes: 30, increment: 20 },
]

function duree(ms: number): string {
  const secondes = Math.max(0, Math.floor(ms / 1000))
  return `${Math.floor(secondes / 60)}:${String(secondes % 60).padStart(2, '0')}`
}

export default function JouerSurLichessPage() {
  const t = useT()
  const { pret, compte, enCours, erreur } = useCompteLichess()

  useEffect(() => {
    chargerLeCompte()
    void terminerLaLiaison()
    // Revenu en arrière depuis Lichess : le navigateur rend la page telle
    // qu'il l'a quittée, bouton en attente compris.
    const auRetour = (evenement: PageTransitionEvent) => {
      if (evenement.persisted) useCompteLichess.setState({ enCours: false })
    }
    window.addEventListener('pageshow', auRetour)
    return () => window.removeEventListener('pageshow', auRetour)
  }, [])

  return (
    <div className="page-etroite">
      <TitreDePage intro={t('lichess.intro')}>{t('lichess.title')}</TitreDePage>
      {!pret ? (
        <Skeleton className="mt-5 h-56" />
      ) : compte ? (
        <Recherche pseudo={compte.pseudo} />
      ) : (
        <Card className="mt-5 p-6 text-center">
          <MarqueService service="lichess" taille={56} className="mx-auto rounded-[14px]" />
          <p className="mx-auto mt-4 max-w-xs text-sm text-muted">{t('lichess.linkHint')}</p>
          {erreur && (
            <p role="alert" className="mt-3 text-sm font-medium">
              {t(`lichess.linkErrors.${erreur}`)}
            </p>
          )}
          <Button
            variant="primary"
            size="lg"
            fullWidth
            className="mt-5"
            loading={enCours}
            onClick={() => void relierLichess()}
          >
            {t('lichess.link')}
          </Button>
          <a
            href="https://lichess.org/signup"
            target="_blank"
            rel="noopener noreferrer"
            className="lien mt-2 inline-flex min-h-11 items-center text-[14px]"
          >
            {t('lichess.signUp')}
          </a>
        </Card>
      )}
    </div>
  )
}

function Recherche({ pseudo }: { pseudo: string }) {
  const t = useT()
  const router = useRouter()
  const [choix, setChoix] = useState(1)
  const [classee, setClassee] = useState<'non' | 'oui'>('non')
  const { parties, depuis, erreur, chercher, annuler } = useRechercheLichess({
    actif: true,
    onTrouvee: (id) => router.push(`/jouer/lichess/${id}`),
  })
  const cadence = CADENCES[choix]!
  const libelle = `${cadence.minutes} + ${cadence.increment}`

  // L'écran qui s'éteint coupe la connexion, et retire l'annonce avec elle.
  useEcranAllume(depuis !== null)

  // Tenue dans un état et non lue au rendu, comme toute heure affichée ici.
  const [maintenant, setMaintenant] = useState(0)
  useEffect(() => {
    if (depuis === null) return
    setMaintenant(Date.now())
    const minuterie = setInterval(() => setMaintenant(Date.now()), 1000)
    return () => clearInterval(minuterie)
  }, [depuis])

  if (depuis !== null) {
    return (
      <Card className="mt-5 p-6 text-center">
        <span
          className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-accent/15 text-accent"
          aria-hidden
        >
          <Loader2 size={24} className="animate-spin motion-reduce:animate-none" />
        </span>
        <h2 className="font-display text-xl font-semibold" aria-live="polite">
          {t('appariement.searching')}
        </h2>
        <p className="mt-2 text-sm tabular-nums text-muted">
          {libelle} · {duree(maintenant - depuis)}
        </p>
        <Button variant="secondary" fullWidth className="mt-5" onClick={annuler}>
          {t('appariement.cancel')}
        </Button>
      </Card>
    )
  }

  return (
    <>
      {parties.length > 0 && (
        <Card className="mt-5 p-4 sm:p-5">
          <SectionTitle>{t('lichess.ongoing')}</SectionTitle>
          <ul className="space-y-1.5">
            {parties.map((partie) => (
              <li key={partie.gameId}>
                <button
                  type="button"
                  onClick={() => router.push(`/jouer/lichess/${partie.gameId}`)}
                  className="flex min-h-12 w-full items-center gap-2 rounded-[var(--radius-sm)] bg-surface px-3 text-start text-sm ring-1 ring-line transition-colors hover:bg-surface-hover"
                >
                  <span className="min-w-0 flex-1 truncate font-semibold">
                    {partie.opponent.username}
                    {partie.opponent.rating != null && (
                      <span className="ms-1.5 font-normal tabular-nums text-muted">
                        {partie.opponent.rating}
                      </span>
                    )}
                  </span>
                  {partie.isMyTurn && (
                    <span className="shrink-0 font-medium text-accent">{t('game.yourTurn')}</span>
                  )}
                  <ChevronRight
                    size={16}
                    className="shrink-0 text-faint rtl:-scale-x-100"
                    aria-hidden
                  />
                </button>
              </li>
            ))}
          </ul>
        </Card>
      )}

      <Card className="mt-5 p-4 sm:p-5">
        <SectionTitle>{t('play.timeControl')}</SectionTitle>
        <div
          role="radiogroup"
          aria-label={t('play.timeControl')}
          className="grid grid-cols-5 gap-1.5"
        >
          {CADENCES.map(({ minutes, increment }, index) => (
            <button
              key={`${minutes}+${increment}`}
              type="button"
              role="radio"
              aria-checked={choix === index}
              onClick={() => setChoix(index)}
              className={clsx(
                'min-h-12 whitespace-nowrap rounded-[var(--radius-sm)] border px-0.5 text-[13px] font-semibold tabular-nums transition-colors sm:text-sm',
                choix === index
                  ? 'border-accent bg-accent/15 text-ink ring-1 ring-accent'
                  : 'border-line bg-surface text-muted hover:bg-surface-hover hover:text-ink',
              )}
            >
              {minutes} + {increment}
            </button>
          ))}
        </div>

        <div className="mt-3">
          <SegmentedControl
            label={t('lichess.stakes')}
            value={classee}
            onChange={setClassee}
            options={[
              { value: 'non', label: t('friendGame.casual') },
              { value: 'oui', label: t('friendGame.rated'), title: t('lichess.ratedHint') },
            ]}
          />
        </div>

        {erreur && (
          <p role="alert" className="mt-3 text-sm font-medium">
            {t(`lichess.searchErrors.${erreur}`)}
          </p>
        )}

        <Button
          variant="primary"
          size="lg"
          fullWidth
          className="mt-4"
          icon={<Search size={17} />}
          onClick={() => void chercher(cadence, classee === 'oui')}
        >
          {t('appariement.search')}
        </Button>
        <p className="mt-3 text-center text-[13px] text-muted">{t('lichess.noHelp')}</p>
      </Card>

      <div className="mt-3 flex items-center gap-2 px-1 text-sm text-muted">
        <MarqueService service="lichess" taille={18} />
        <span className="min-w-0 flex-1 truncate">{t('lichess.linkedAs', { pseudo })}</span>
        <Button size="sm" variant="ghost" onClick={delierLichess}>
          {t('lichess.unlink')}
        </Button>
      </div>
    </>
  )
}
