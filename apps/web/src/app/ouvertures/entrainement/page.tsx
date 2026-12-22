'use client'

/**
 * Mes ouvertures : on choisit celles qu'on veut jouer, on les rejoue jusqu'à
 * ce qu'elles soient sues.
 *
 * Deux écrans. **Le choix** : la séance du jour en tête, puis la liste, un
 * interrupteur par ouverture. **La séance** : l'échiquier, l'adversaire qui
 * répond tout seul, et une variante après l'autre.
 *
 * Une variante jamais vue est d'abord montrée, une flèche par coup, puis
 * redemandée aussitôt de mémoire : c'est ce second passage qui compte. Une
 * variante manquée revient à la fin de la séance, jusqu'à passer sans faute.
 */

import { useCallback, useEffect, useMemo, useState } from 'react'
import { Chess, type PieceSymbol, type Square } from 'chess.js'
import { ArrowLeft, Check, Lightbulb, Play } from 'lucide-react'
import { ChessBoard } from '@/components/board/ChessBoard.tsx'
import { AutresDeLaSection } from '@/components/layout/AutresDeLaSection.tsx'
import {
  Button,
  Card,
  Chip,
  EmptyState,
  Skeleton,
  TitreDePage,
  TitreDeSection,
  Toggle,
} from '@/components/ui/index.tsx'
import { jourLocal } from '@/lib/daily/quotidien.ts'
import { useLegalMoves } from '@/lib/game/useLegalMoves.ts'
import { useOpeningBook } from '@/lib/game/useOpeningBook.ts'
import { langue, localeDuContenu, useI18n, useT } from '@/lib/i18n/index.tsx'
import { useSan } from '@/lib/notation.ts'
import { FICHES_ENJEUX, ficheEnjeux, type FicheEnjeux } from '@/lib/ouvertures/enjeux.ts'
import {
  apresPassage,
  avancement,
  choisir,
  enregistrer,
  estChoisie,
  estSue,
  instantane,
  prochaineEcheance,
  seanceDuJour,
  type Etat,
} from '@/lib/ouvertures/entrainement.ts'
import { useEntrainement } from '@/lib/ouvertures/useEntrainement.ts'
import { campDeLaFiche, variantesDe, type Variante } from '@/lib/ouvertures/variantes.ts'
import { playMoveFor, playSound } from '@/lib/sound.ts'
import { usePreferences } from '@/lib/store/preferences.ts'

/** Le temps de voir la position avant que l'adversaire réponde. */
const DELAI_REPONSE_MS = 550

export default function EntrainementOuverturesPage() {
  const etat = useEntrainement()
  const [seance, setSeance] = useState<Variante[] | null>(null)

  /*
    `?fiche=italienne` : on arrive d'une fiche, et l'on veut cette ouverture
    tout de suite. Lu une seule fois, et retiré de l'adresse : recharger la
    page après la séance ne doit pas la relancer.
  */
  const pret = etat !== null
  useEffect(() => {
    if (!pret) return
    const id = new URLSearchParams(window.location.search).get('fiche')
    if (!id || !ficheEnjeux(id)) return
    window.history.replaceState(null, '', window.location.pathname)
    if (!estChoisie(instantane() ?? {}, id)) choisir(id, true)
    setSeance(variantesDe(id))
  }, [pret])

  if (seance) {
    return <Seance variantes={seance} onQuitter={() => setSeance(null)} />
  }
  return <Choix etat={etat} onCommencer={setSeance} />
}

// ─────────────────────────────────────────────────────────────────────────────
//  Le choix
// ─────────────────────────────────────────────────────────────────────────────

function Choix({
  etat,
  onCommencer,
}: {
  etat: Etat | null
  onCommencer: (variantes: Variante[]) => void
}) {
  const t = useT()
  const bcp47 = langue(useI18n().locale).bcp47

  return (
    <div className="page">
      <TitreDePage intro={t('mesOuvertures.intro')}>{t('mesOuvertures.title')}</TitreDePage>

      {etat === null ? (
        <Skeleton className="h-24 w-full" />
      ) : (
        <>
          <CarteDuJour etat={etat} bcp47={bcp47} onCommencer={onCommencer} />
          {(['Blancs', 'Noirs'] as const).map((camp) => (
            <section key={camp} className="mt-7">
              <TitreDeSection>
                {t(camp === 'Blancs' ? 'mesOuvertures.asWhite' : 'mesOuvertures.asBlack')}
              </TitreDeSection>
              <ul className="grid gap-2 lg:grid-cols-2">
                {FICHES_ENJEUX.filter((fiche) => fiche.pour === camp).map((fiche) => (
                  <LigneOuverture
                    key={fiche.id}
                    fiche={fiche}
                    etat={etat}
                    onRejouer={() => onCommencer(variantesDe(fiche.id))}
                  />
                ))}
              </ul>
            </section>
          ))}
        </>
      )}

      <AutresDeLaSection section="progresser" />
    </div>
  )
}

function CarteDuJour({
  etat,
  bcp47,
  onCommencer,
}: {
  etat: Etat
  bcp47: string
  onCommencer: (variantes: Variante[]) => void
}) {
  const t = useT()
  const seance = seanceDuJour(etat, jourLocal())
  const aucune = !FICHES_ENJEUX.some((fiche) => estChoisie(etat, fiche.id))
  const prochaine = prochaineEcheance(etat)

  if (seance.length === 0) {
    return (
      <Card className="p-4">
        <p className="text-[15px] font-medium">
          {aucune
            ? t('mesOuvertures.pickOne')
            : t('mesOuvertures.upToDate', {
                date: prochaine
                  ? new Intl.DateTimeFormat(bcp47, { day: 'numeric', month: 'long' }).format(
                      new Date(`${prochaine}T12:00:00`),
                    )
                  : '',
              })}
        </p>
      </Card>
    )
  }

  return (
    <Card glow className="flex flex-wrap items-center gap-x-4 gap-y-3 p-4">
      <p className="titre-affiche min-w-0 flex-1 text-[1.2rem]">
        {t(seance.length > 1 ? 'mesOuvertures.today' : 'mesOuvertures.todayOne', {
          n: seance.length,
        })}
      </p>
      <Button
        variant="primary"
        className="max-sm:w-full"
        icon={<Play size={16} aria-hidden />}
        onClick={() => onCommencer(seance)}
      >
        {t('mesOuvertures.start')}
      </Button>
    </Card>
  )
}

function LigneOuverture({
  fiche,
  etat,
  onRejouer,
}: {
  fiche: FicheEnjeux
  etat: Etat
  onRejouer: () => void
}) {
  const t = useT()
  const choisie = estChoisie(etat, fiche.id)
  const part = Math.round(avancement(etat, fiche.id) * 100)
  const sue = variantesDe(fiche.id).every((variante) => estSue(etat, variante))

  return (
    <li>
      <Card className="flex min-h-14 items-center gap-2 px-4 py-1.5">
        <div className="min-w-0 flex-1">
          <Toggle
            checked={choisie}
            onChange={(oui) => choisir(fiche.id, oui)}
            label={t(fiche.nom)}
          />
          {choisie && (
            <div
              className="mb-1.5 h-1 overflow-hidden rounded-full bg-surface-strong"
              role="progressbar"
              aria-label={t('mesOuvertures.progressOf', { nom: t(fiche.nom) })}
              aria-valuenow={part}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div className="h-full rounded-full bg-accent" style={{ width: `${part}%` }} />
            </div>
          )}
        </div>
        {choisie && (
          <button
            type="button"
            onClick={onRejouer}
            aria-label={t('mesOuvertures.replay', { nom: t(fiche.nom) })}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-[var(--radius-sm)] text-muted transition-colors hover:bg-surface-hover hover:text-ink"
          >
            {sue ? <Check size={18} aria-hidden /> : <Play size={18} aria-hidden />}
          </button>
        )}
      </Card>
    </li>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
//  La séance
// ─────────────────────────────────────────────────────────────────────────────

interface Passage {
  variante: Variante
  /** Montrée, flèche à l'appui : on découvre, rien n'est retenu. */
  montree: boolean
}

/** Une variante jamais vue passe deux fois : montrée, puis de mémoire. */
function preparer(variantes: Variante[]): Passage[] {
  const etat = instantane() ?? {}
  return variantes.flatMap((variante) =>
    etat[variante.id]
      ? [{ variante, montree: false }]
      : [
          { variante, montree: true },
          { variante, montree: false },
        ],
  )
}

function Seance({ variantes, onQuitter }: { variantes: Variante[]; onQuitter: () => void }) {
  const t = useT()
  const [file, setFile] = useState(() => preparer(variantes))
  const [rang, setRang] = useState(0)
  const passage = file[rang]

  /** Variantes passées sans faute, pour l'avancement affiché. */
  const reussies = variantes.length - new Set(file.slice(rang).map((p) => p.variante.id)).size

  const terminer = useCallback(
    (fautes: number) => {
      const fini = file[rang]
      if (!fini || fini.montree) return
      // Seul le premier passage de la séance change la boîte. Les suivants
      // n'ont plus rien à dire : la variante n'est plus due.
      const entree = apresPassage(instantane() ?? {}, fini.variante, fautes === 0, new Date())
      if (entree) enregistrer(entree)
      if (fautes > 0) setFile((f) => [...f, { variante: fini.variante, montree: false }])
    },
    [file, rang],
  )

  return (
    <div className="page">
      <div className="mb-3 flex items-center gap-3">
        <Button variant="ghost" icon={<ArrowLeft size={16} aria-hidden />} onClick={onQuitter}>
          {t('mesOuvertures.quit')}
        </Button>
        <Chip tone="accent" className="ms-auto">
          {reussies} / {variantes.length}
        </Chip>
      </div>

      {passage ? (
        <Exercice
          key={rang}
          passage={passage}
          onTermine={terminer}
          onSuivante={() => setRang((r) => r + 1)}
        />
      ) : (
        <EmptyState
          icon={<Check size={28} aria-hidden />}
          title={t('mesOuvertures.doneTitle')}
          description={t('mesOuvertures.doneHint')}
          action={
            <Button variant="primary" onClick={onQuitter}>
              {t('mesOuvertures.backToList')}
            </Button>
          }
        />
      )}
    </div>
  )
}

type Retour = 'aucun' | 'faux' | 'autre'

function Exercice({
  passage: { variante, montree },
  onTermine,
  onSuivante,
}: {
  passage: Passage
  onTermine: (fautes: number) => void
  onSuivante: () => void
}) {
  const t = useT()
  const san = useSan()
  const { book } = useOpeningBook()
  const locale = usePreferences((state) => localeDuContenu(state.locale))
  const fiche = ficheEnjeux(variante.ficheId)!
  const camp = campDeLaFiche(fiche)

  /** La variante rejouée une fois : chaque position, et le coup qui en part. */
  const { fens, coups } = useMemo(() => {
    const echiquier = new Chess()
    const fens = [echiquier.fen()]
    const coups = variante.coups.map((coup) => {
      const joue = echiquier.move(coup)
      fens.push(echiquier.fen())
      return joue
    })
    return { fens, coups }
  }, [variante])

  const [ply, setPly] = useState(0)
  const [fautes, setFautes] = useState(0)
  const [retour, setRetour] = useState<Retour>('aucun')
  /** Vrai quand la réponse est montrée sur l'échiquier. */
  const [aide, setAide] = useState(false)

  const fen = fens[ply]!
  const attendu = coups[ply]
  const fini = !attendu
  const aMoi = attendu?.color === camp
  const legaux = useLegalMoves(fen, aMoi)
  const precedent = coups[ply - 1]
  /*
    Le nom de la fiche, puis la variante du livre. Le livre seul déroute : par
    transposition, il range le Réti sous l'anglaise, et l'on croirait s'être
    trompé d'ouverture.
  */
  const ouverture = t(fiche.nom)
  const sousNom = book
    ?.identify(variante.coups, locale)
    ?.label.split(/\s*:\s*/)[1]
    ?.replace(`${ouverture}, `, '')

  // L'adversaire répond seul.
  useEffect(() => {
    if (!attendu || aMoi) return
    const minuteur = setTimeout(() => {
      playMoveFor(attendu)
      setPly((p) => p + 1)
    }, DELAI_REPONSE_MS)
    return () => clearTimeout(minuteur)
  }, [attendu, aMoi])

  const compterUneFaute = () => {
    // Deux erreurs sur le même coup n'en font qu'une : la réponse est déjà
    // montrée après la première.
    if (!montree && !aide) setFautes((n) => n + 1)
    setAide(true)
  }

  const surCoup = (from: Square, to: Square, promotion?: PieceSymbol) => {
    if (!attendu || !aMoi) return
    if (from === attendu.from && to === attendu.to) {
      playMoveFor(attendu)
      setPly(ply + 1)
      setRetour('aucun')
      setAide(false)
      if (ply + 1 === coups.length) {
        playSound('victory')
        onTermine(fautes)
      }
      return
    }

    // Un autre coup de théorie n'est pas une faute : le dire faux
    // apprendrait quelque chose d'inexact. On redemande celui de la variante,
    // une fois : le livre nomme presque tous les premiers coups, et l'on
    // pourrait sinon les essayer l'un après l'autre.
    const echiquier = new Chess(fen)
    echiquier.move({ from, to, promotion: promotion ?? 'q' })
    if (retour !== 'autre' && !aide && !montree && book?.isInBook(echiquier.fen())) {
      setRetour('autre')
      return
    }
    playSound('error')
    setRetour('faux')
    compterUneFaute()
  }

  const fleche =
    aMoi && attendu && (montree || aide)
      ? [{ from: attendu.from, to: attendu.to, color: 'green' as const }]
      : []

  return (
    <div className="grid gap-3 paysage:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-4">
      <div className="mx-auto w-full min-w-0 max-w-[560px]">
        <ChessBoard
          fen={fen}
          orientation={camp}
          playable={aMoi ? camp : null}
          legalMoves={legaux}
          onMove={surCoup}
          lastMove={precedent ? { from: precedent.from, to: precedent.to } : null}
          dernierCoupSan={precedent?.san ?? null}
          arrows={fleche}
        />
      </div>

      <Card className="self-start p-4">
        <p className="text-[13px] leading-snug text-muted">
          {sousNom && sousNom !== ouverture ? `${ouverture} · ${sousNom}` : ouverture}
        </p>
        <div aria-live="polite">
          {fini ? (
            <>
              <p
                className="titre-affiche mt-1 flex items-center gap-2 text-[1.2rem]"
                style={{ color: fautes === 0 ? 'var(--q-best)' : undefined }}
              >
                {fautes === 0 && <Check size={20} strokeWidth={3} aria-hidden />}
                {t(
                  montree
                    ? 'mesOuvertures.seen'
                    : fautes === 0
                      ? 'mesOuvertures.clean'
                      : 'mesOuvertures.again',
                )}
              </p>
              {/* Le plan plutôt que la suite des coups : c'est lui qui sert
                  quand l'adversaire sort de la variante. */}
              {!montree && (
                <p className="mt-2 text-[14px] leading-relaxed text-muted">
                  {t(camp === 'w' ? fiche.planBlancs : fiche.planNoirs)}
                </p>
              )}
            </>
          ) : (
            <p className="titre-affiche mt-1 text-[1.2rem]">
              {retour === 'autre'
                ? t('mesOuvertures.alsoPlayed')
                : (montree || aide) && aMoi
                  ? t('mesOuvertures.playThis', { coup: san(attendu.san) })
                  : t('mesOuvertures.yourMove')}
            </p>
          )}
        </div>

        {fini ? (
          <Button variant="primary" className="mt-4 w-full" onClick={onSuivante}>
            {t(montree ? 'mesOuvertures.fromMemory' : 'mesOuvertures.next')}
          </Button>
        ) : (
          !montree && (
            <Button
              className="mt-4 w-full"
              icon={<Lightbulb size={16} aria-hidden />}
              disabled={!aMoi || aide}
              onClick={() => {
                setRetour('aucun')
                compterUneFaute()
              }}
            >
              {t('mesOuvertures.showMe')}
            </Button>
          )
        )}
      </Card>
    </div>
  )
}
