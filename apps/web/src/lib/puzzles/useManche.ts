'use client'

/**
 * L'échiquier d'une manche chronométrée : enchaîner une série de puzzles.
 *
 * Partagé par la manche en solo et le duel. Ce qui change entre les deux — le
 * chronomètre, les scores, qui décide de l'arrêt — reste dans la page ; ici, il
 * n'y a que la position, la réponse adverse et le passage au puzzle suivant.
 */

import { useCallback, useEffect, useRef, useState } from 'react'
import { Chess } from 'chess.js'
import type { Color, Square } from 'chess.js'
import { coupDePuzzle, type PuzzleDeDuel } from '@coupparfait/core'
import { playMoveFor, playSound } from '@/lib/sound.ts'

/** Un coup UCI joué par l'ordinateur, avec son bruit. */
function jouerCoup(echiquier: Chess, uci: string): void {
  /*
    La manche était muette : seuls l'erreur et la réussite faisaient du bruit.
    Or c'est ici que le son sert le plus : on enchaîne quarante positions les
    yeux sur l'échiquier, et le « clac » d'une prise dit ce qui vient de se
    passer sans qu'on ait à relire la position.
  */
  playMoveFor(echiquier.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] }))
}

export function useManche({
  actif,
  onReponse,
  onEpuisee,
}: {
  /** Faux : l'échiquier n'accepte plus de coup. */
  actif: boolean
  /**
   * Un puzzle vient d'être réussi ou raté. `coups` : les coups du joueur, en
   * UCI. Rendre `false` arrête la manche au lieu de passer au suivant.
   */
  onReponse: (reponse: { rang: number; juste: boolean; coups: string[] }) => boolean
  /** Il n'y a plus de puzzle dans la série. */
  onEpuisee: () => void
}) {
  const [serie, setSerie] = useState<PuzzleDeDuel[]>([])
  const [rang, setRang] = useState(0)
  const [fen, setFen] = useState(() => new Chess().fen())
  const [prochainCoup, setProchainCoup] = useState(1)
  const [coups, setCoups] = useState<string[]>([])
  /**
   * Le camp du joueur, fixé pour tout le puzzle.
   *
   * L'orientation suivait le trait : entre le coup du joueur et la réponse, le
   * plateau se retournait pendant deux dixièmes de seconde.
   */
  const [camp, setCamp] = useState<Color>('w')
  const [eclat, setEclat] = useState<'bon' | 'faux' | null>(null)

  const reponseAdverse = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const finEclat = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(
    () => () => {
      clearTimeout(reponseAdverse.current)
      clearTimeout(finEclat.current)
    },
    [],
  )

  const charger = useCallback((puzzles: PuzzleDeDuel[], n: number) => {
    const puzzle = puzzles[n]
    if (!puzzle) return
    clearTimeout(reponseAdverse.current)
    const echiquier = new Chess(puzzle.fen)
    // La position part du coup adverse, comme sur les puzzles ordinaires.
    if (puzzle.moves[0]) jouerCoup(echiquier, puzzle.moves[0])
    setRang(n)
    setFen(echiquier.fen())
    setCamp(echiquier.turn())
    setProchainCoup(1)
    setCoups([])
  }, [])

  const lancer = useCallback(
    (puzzles: PuzzleDeDuel[], depuis = 0) => {
      setSerie(puzzles)
      charger(puzzles, depuis)
    },
    [charger],
  )

  const onMove = useCallback(
    (from: Square, to: Square, promotion?: string) => {
      const puzzle = serie[rang]
      if (!puzzle || !actif) return

      const joues = [...coups, `${from}${to}${promotion ?? ''}`]
      const apres = coupDePuzzle(fen, puzzle.moves[prochainCoup], { from, to, promotion })

      const conclure = (juste: boolean) => {
        setEclat(juste ? 'bon' : 'faux')
        clearTimeout(finEclat.current)
        finEclat.current = setTimeout(() => setEclat(null), juste ? 250 : 350)
        playSound(juste ? 'confirm' : 'error')
        if (!onReponse({ rang, juste, coups: joues })) return
        if (rang + 1 >= serie.length) onEpuisee()
        else charger(serie, rang + 1)
      }

      if (!apres) {
        conclure(false)
        return
      }

      const dernier = apres.history({ verbose: true }).at(-1)
      if (dernier) playMoveFor(dernier)
      setFen(apres.fen())
      setCoups(joues)

      const reponse = puzzle.moves[prochainCoup + 1]
      if (!reponse || apres.isCheckmate()) {
        conclure(true)
        return
      }

      reponseAdverse.current = setTimeout(() => {
        jouerCoup(apres, reponse)
        setFen(apres.fen())
        setProchainCoup(prochainCoup + 2)
      }, 180)
    },
    [serie, rang, actif, coups, fen, prochainCoup, onReponse, onEpuisee, charger],
  )

  /** Le trait est au joueur ; sinon l'adversaire est en train de répondre. */
  const aMoi = fen.split(' ')[1] === camp

  return { fen, camp, jouable: actif && aMoi ? camp : null, eclat, lancer, onMove }
}
