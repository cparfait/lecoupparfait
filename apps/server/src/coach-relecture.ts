/**
 * Le fil de relecture du coach : des évaluations du moteur au verdict.
 *
 * Lancé par `coach.ts` pour une partie, il rend son résultat et s'arrête. Il
 * ne touche ni à la base ni au moteur — tout lui est donné.
 */

import { parentPort, workerData } from 'node:worker_threads'
import {
  analyseGame,
  gradePhases,
  OpeningBook,
  releverLesErreurs,
  type CompactOpeningsFile,
  type PositionARevoir,
  type PositionAnalysis,
} from '@coupparfait/core'
import type { PhaseDuCoach } from '@coupparfait/db'

export interface ARelire {
  moves: string[]
  startFen: string
  positions: PositionAnalysis[]
  lecteur: 'w' | 'b'
  livre: CompactOpeningsFile['rows']
}

export interface Relecture {
  eco: string | null
  ouverture: string | null
  precision: { w: number; b: number }
  phases: PhaseDuCoach[]
  fautes: PositionARevoir[]
}

export async function relire(entree: ARelire): Promise<Relecture> {
  const { moves, startFen, positions, lecteur, livre } = entree
  let rang = 0
  const rapport = await analyseGame({
    moves,
    startFen,
    lecteur,
    multiPv: 3,
    book: livre.length
      ? new OpeningBook({ format: 'coupparfait-openings-v2', source: '', fields: [], rows: livre })
      : undefined,
    analyser: async () => positions[rang++]!,
  })

  return {
    eco: rapport.opening?.eco ?? null,
    ouverture: rapport.opening?.name ?? null,
    precision: rapport.accuracy,
    phases: gradePhases(rapport, lecteur).map(({ phase, moves, accuracy, mistakes }) => ({
      phase,
      moves,
      accuracy,
      mistakes,
    })),
    fautes: await releverLesErreurs({ moves, startFen, positions, lecteur }),
  }
}

if (parentPort) {
  parentPort.postMessage(await relire(workerData as ARelire))
}
