/**
 * La dernière sauvegarde de la base, telle que le service `backup` la déclare.
 *
 * La sauvegarde quotidienne a cessé d'écrire le moindre fichier, et rien ne le
 * disait. Le service dépose maintenant une date et une taille après chaque dump
 * **relu en entier** ; l'interface ne voit que ces deux valeurs, jamais les
 * dumps.
 */

import { readFile } from 'node:fs/promises'

/** Un dump par jour, plus deux heures de marge pour l'écrire et le relire. */
const AGE_MAXIMAL_MS = 26 * 3600 * 1000

export interface EtatSauvegarde {
  /** Vrai si la dernière sauvegarde relue a moins de 26 heures. */
  recente: boolean
  date: string | null
  octets: number | null
}

const AUCUNE: EtatSauvegarde = { recente: false, date: null, octets: null }

/**
 * Ne lève jamais : un fichier absent ou illisible veut dire qu'aucune
 * sauvegarde n'est attestée, et c'est justement ce que la page doit montrer.
 */
export async function lireSauvegarde(
  chemin = process.env.SAUVEGARDE_ETAT,
  maintenant = Date.now(),
): Promise<EtatSauvegarde> {
  if (!chemin) return AUCUNE
  try {
    const lu = JSON.parse(await readFile(chemin, 'utf8')) as { date?: unknown; octets?: unknown }
    const instant = typeof lu.date === 'string' ? Date.parse(lu.date) : NaN
    const octets = typeof lu.octets === 'number' && lu.octets > 0 ? lu.octets : null
    if (Number.isNaN(instant) || octets === null) return AUCUNE
    return {
      recente: maintenant - instant < AGE_MAXIMAL_MS,
      date: new Date(instant).toISOString(),
      octets,
    }
  } catch {
    return AUCUNE
  }
}
