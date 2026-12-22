'use client'

/**
 * Suivre et jouer une partie de Lichess.
 *
 * Lichess fait foi : on affiche ce que son flux envoie, et l'on se reconnecte
 * tant que la partie n'est pas finie. Chaque reconnexion rend l'état complet,
 * il n'y a donc rien à rattraper soi-même.
 */

import { useCallback, useEffect, useRef, useState } from 'react'
import { ErreurLichess, appelerLichess } from './compte.ts'
import { lireLeFlux } from './flux.ts'
import { estFinie, type AdversaireParti, type EtatLichess, type PartieLichess } from './partie.ts'

/** Silence qui suffit, au retour au premier plan, à ne plus croire le flux. */
const SILENCE_AU_RETOUR_MS = 8000
/** Lichess demande une minute entière après un « trop de requêtes ». */
const ATTENTE_429_MS = 60_000

export type GesteLichess =
  `move/${string}` | 'resign' | 'abort' | 'draw/yes' | 'draw/no' | 'claim-victory'

export function usePartieLichess(id: string, actif: boolean) {
  const [partie, setPartie] = useState<PartieLichess | null>(null)
  const [etat, setEtat] = useState<{ valeur: EtatLichess; recuA: number } | null>(null)
  const [connecte, setConnecte] = useState(false)
  const [introuvable, setIntrouvable] = useState(false)
  /** L'instant à partir duquel la victoire se réclame ; `null` s'il est là. */
  const [partiJusqua, setPartiJusqua] = useState<number | null>(null)
  const dernierSigne = useRef(0)

  useEffect(() => {
    if (!actif) return
    let vivant = true
    let finie = false
    let controle = new AbortController()
    let reveiller: (() => void) | null = null

    const attendre = (ms: number) =>
      new Promise<void>((suite) => {
        const minuterie = setTimeout(suite, ms)
        reveiller = () => {
          clearTimeout(minuterie)
          suite()
        }
      })

    const recevoirEtat = (valeur: EtatLichess) => {
      finie = estFinie(valeur)
      setEtat({ valeur, recuA: Date.now() })
    }

    const surObjet = (objet: unknown) => {
      if (!vivant) return
      const message = objet as PartieLichess | EtatLichess | AdversaireParti
      if (message.type === 'gameFull') {
        setPartie(message)
        setPartiJusqua(null)
        recevoirEtat(message.state)
      } else if (message.type === 'gameState') {
        recevoirEtat(message)
      } else if (message.type === 'opponentGone') {
        setPartiJusqua(message.gone ? Date.now() + (message.claimWinInSeconds ?? 0) * 1000 : null)
      }
    }

    const suivre = async () => {
      let echecs = 0
      while (vivant && !finie) {
        controle = new AbortController()
        let delai = Math.min(1000 * 2 ** echecs, 10_000)
        try {
          const reponse = await appelerLichess(`/api/board/game/stream/${id}`, {
            signal: controle.signal,
          })
          if (!vivant) return
          echecs = 0
          delai = 1000
          dernierSigne.current = Date.now()
          setConnecte(true)
          await lireLeFlux(reponse.body!, surObjet, {
            surBattement: () => {
              dernierSigne.current = Date.now()
            },
          })
        } catch (cause) {
          echecs += 1
          if (cause instanceof ErreurLichess) {
            if (cause.code === 401) return
            if (cause.code === 400 || cause.code === 403 || cause.code === 404) {
              if (vivant) setIntrouvable(true)
              return
            }
            if (cause.code === 429) delai = ATTENTE_429_MS
          }
        }
        if (!vivant || finie) return
        setConnecte(false)
        await attendre(delai)
      }
    }
    void suivre()

    // Un téléphone sorti de poche : la connexion semble ouverte et ne l'est
    // plus. On n'attend pas que le silence le prouve, la pendule tourne.
    const auRetour = () => {
      if (document.visibilityState !== 'visible') return
      if (Date.now() - dernierSigne.current > SILENCE_AU_RETOUR_MS) controle.abort()
    }
    // Le réseau revient : inutile de finir l'attente.
    const auReseau = () => reveiller?.()
    document.addEventListener('visibilitychange', auRetour)
    window.addEventListener('online', auReseau)
    return () => {
      vivant = false
      controle.abort()
      reveiller?.()
      document.removeEventListener('visibilitychange', auRetour)
      window.removeEventListener('online', auReseau)
    }
  }, [id, actif])

  /** Envoie un geste à Lichess. Rejette si Lichess le refuse. */
  const envoyer = useCallback(
    async (geste: GesteLichess) => {
      await appelerLichess(`/api/board/game/${id}/${geste}`, { method: 'POST' })
    },
    [id],
  )

  return {
    partie,
    etat: etat?.valeur ?? null,
    recuA: etat?.recuA ?? 0,
    connecte,
    introuvable,
    partiJusqua,
    envoyer,
  }
}
