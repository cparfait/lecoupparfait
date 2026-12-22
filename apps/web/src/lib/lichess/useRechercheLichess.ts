'use client'

/**
 * Chercher un inconnu sur Lichess, et retrouver ses parties en cours.
 *
 * L'annonce (« seek ») ne vit que tant que sa connexion reste ouverte, et ne dit
 * jamais quelle partie elle a trouvée : c'est un second flux, celui des
 * événements du compte, qui l'annonce. On l'ouvre donc **avant** l'annonce,
 * sinon un adversaire immédiat passerait inaperçu.
 */

import { useCallback, useEffect, useRef, useState } from 'react'
import { ErreurLichess, appelerLichess } from './compte.ts'
import { lireLeFlux } from './flux.ts'
import { estJouableIci, type PartieEnCours } from './partie.ts'

export type ErreurDeRecherche = 'reseau' | 'attendre' | 'refus' | 'personne'

/** Le temps laissé à l'annonce de la partie, une fois l'annonce prise. */
const DELAI_ANNONCE_MS = 2500

const pause = (ms: number) => new Promise((suite) => setTimeout(suite, ms))

async function partiesEnCours(signal?: AbortSignal): Promise<PartieEnCours[]> {
  const reponse = await appelerLichess('/api/account/playing?nb=50', { signal })
  const { nowPlaying } = (await reponse.json()) as { nowPlaying: PartieEnCours[] }
  return nowPlaying
}

function motif(erreur: unknown): ErreurDeRecherche {
  if (!(erreur instanceof ErreurLichess) || erreur.code === 0) return 'reseau'
  return erreur.code === 429 ? 'attendre' : 'refus'
}

export function useRechercheLichess({
  actif,
  onTrouvee,
}: {
  /** Vrai quand un compte est relié. */
  actif: boolean
  onTrouvee: (id: string) => void
}) {
  const [parties, setParties] = useState<PartieEnCours[]>([])
  /** L'instant du clic, ou `null` hors recherche. */
  const [depuis, setDepuis] = useState<number | null>(null)
  const [erreur, setErreur] = useState<ErreurDeRecherche | null>(null)
  const arret = useRef<AbortController | null>(null)
  const trouvee = useRef(onTrouvee)
  trouvee.current = onTrouvee

  const rafraichir = useCallback(async () => {
    try {
      setParties((await partiesEnCours()).filter(estJouableIci))
    } catch {
      // La liste est un raccourci : son absence n'empêche pas de chercher.
    }
  }, [])

  useEffect(() => {
    if (!actif) {
      setParties([])
      return
    }
    void rafraichir()
    const auRetour = () => {
      if (document.visibilityState === 'visible') void rafraichir()
    }
    document.addEventListener('visibilitychange', auRetour)
    return () => document.removeEventListener('visibilitychange', auRetour)
  }, [actif, rafraichir])

  // Quitter la page retire l'annonce : personne ne doit tomber sur un absent.
  useEffect(() => () => arret.current?.abort(), [])

  const chercher = useCallback(
    async (cadence: { minutes: number; increment: number }, classee: boolean) => {
      arret.current?.abort()
      const controle = new AbortController()
      arret.current = controle
      const { signal } = controle
      setErreur(null)
      setDepuis(Date.now())

      const finir = (motifDeFin: ErreurDeRecherche | null) => {
        if (signal.aborted) return
        controle.abort()
        setErreur(motifDeFin)
        setDepuis(null)
      }

      try {
        // Lichess rejoue à l'ouverture du flux les parties déjà en cours : il
        // faut les connaître pour ne pas prendre l'une d'elles pour la nouvelle.
        const connues = new Set((await partiesEnCours(signal)).map((partie) => partie.gameId))
        const arriver = (id: string) => {
          if (signal.aborted || connues.has(id)) return
          controle.abort()
          trouvee.current(id)
        }

        const evenements = await appelerLichess('/api/stream/event', { signal })
        // Sa chute n'arrête rien : la liste relue plus bas prend le relais.
        void lireLeFlux(evenements.body!, (objet) => {
          const evenement = objet as { type: string; game?: { gameId: string } }
          if (evenement.type === 'gameStart' && evenement.game) arriver(evenement.game.gameId)
        }).catch(() => {})

        const annonce = await appelerLichess('/api/board/seek', {
          method: 'POST',
          signal,
          body: new URLSearchParams({
            time: String(cadence.minutes),
            increment: String(cadence.increment),
            rated: String(classee),
          }),
        })
        await lireLeFlux(annonce.body!, () => {})

        // Annonce refermée par Lichess : prise par quelqu'un, ou expirée.
        await pause(DELAI_ANNONCE_MS)
        if (signal.aborted) return
        const nouvelle = (await partiesEnCours(signal)).find(
          (partie) => !connues.has(partie.gameId) && estJouableIci(partie),
        )
        if (nouvelle) arriver(nouvelle.gameId)
        else finir('personne')
      } catch (cause) {
        finir(motif(cause))
      }
    },
    [],
  )

  const annuler = useCallback(() => {
    arret.current?.abort()
    setDepuis(null)
    // Un adversaire a pu arriver au même instant : la partie apparaît alors
    // dans la liste, au lieu de se perdre au temps sans qu'on l'ait vue.
    void pause(1000).then(rafraichir)
  }, [rafraichir])

  return { parties, depuis, erreur, chercher, annuler }
}
