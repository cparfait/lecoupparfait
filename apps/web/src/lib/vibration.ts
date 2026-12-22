/**
 * Ce qu'on sent sous le doigt pendant une partie.
 *
 * Même vocabulaire que les bruitages (`sound.ts`), pour qui joue en silence :
 * un coup ordinaire se devine à peine, une prise est plus nette, un échec
 * frappe deux fois, un mat insiste. Le motif dit ce qui s'est passé, il ne
 * décore pas — d'où des durées très courtes, et rien ailleurs qu'en partie.
 *
 * Un appareil sans vibreur, ou un navigateur qui n'expose pas l'API (Safari),
 * ne fait rien. L'appli Android a besoin de la permission `VIBRATE`, déclarée
 * dans son manifeste.
 */

import type { MoveSoundContext } from './sound.ts'
import { getPreferences } from './store/preferences.ts'

/** Vibration, pause, vibration… en millisecondes. */
export function motifDuCoup(coup: MoveSoundContext): number[] {
  // Même ordre d'importance que `playMoveSound`.
  if (coup.isCheckmate) return [40, 60, 40, 60, 140]
  if (coup.isCheck) return [28, 45, 28]
  if (coup.isPromotion) return [15, 40, 35]
  if (coup.isCapture) return [32]
  if (coup.isCastle) return [12, 70, 12]
  return [12]
}

export function vibrer(motif: number | number[]): void {
  if (typeof navigator === 'undefined' || !getPreferences().hapticsEnabled) return
  navigator.vibrate?.(motif)
}

export function vibrerPourLeCoup(coup: MoveSoundContext): void {
  vibrer(motifDuCoup(coup))
}
