'use client'

/**
 * Relier son compte Lichess, sans passer par notre serveur.
 *
 * Lichess accepte les applications sans secret (OAuth avec PKCE) et ouvre son
 * API aux navigateurs. Tout se passe donc entre le navigateur du joueur et
 * Lichess : le jeton reste sur l'appareil, notre base ne le voit jamais, et il
 * n'y a rien à configurer sur le serveur. Il n'ouvre qu'un droit,
 * `board:play` : jouer. Ni mot de passe, ni messages, ni réglages.
 *
 * ⚠️ Le jeton n'a rien à faire dans les préférences : elles partent au serveur
 * pour les comptes connectés.
 */

import { create } from 'zustand'
import { dansAppliAndroid, moduleNatif } from '@/lib/appliAndroid.ts'
import { usePreferences } from '@/lib/store/preferences.ts'

export const LICHESS = 'https://lichess.org'
const DROITS = 'board:play'
const PAGE = '/jouer/lichess'

/**
 * Le retour dans l'appli Android, par le lien déjà déclaré dans son manifeste
 * pour Google. Le code qu'il porte est inutilisable sans le secret resté dans
 * la WebView : c'est l'objet de PKCE.
 */
export const RETOUR_LICHESS_APPLI = 'ovh.cparfait.coupparfait://connexion/lichess'

const CLE_COMPTE = 'coupparfait.lichess.compte'
const CLE_DEPART = 'coupparfait.lichess.depart'
/** Passé ce délai, un départ resté sans retour ne vaut plus rien. */
const DEPART_VALABLE_MS = 15 * 60_000

interface CompteEnregistre {
  jeton: string
  pseudo: string
}

interface Depart {
  etat: string
  secret: string
  retour: string
  a: number
}

export type ErreurDeLiaison = 'refusee' | 'echec' | 'expiree' | 'appli'

interface CompteLichess {
  /** Faux tant que l'appareil n'a pas été lu : on n'affiche rien avant. */
  pret: boolean
  compte: CompteEnregistre | null
  enCours: boolean
  erreur: ErreurDeLiaison | null
}

export const useCompteLichess = create<CompteLichess>(() => ({
  pret: false,
  compte: null,
  enCours: false,
  erreur: null,
}))

function ecrire(compte: CompteEnregistre | null) {
  try {
    if (compte) localStorage.setItem(CLE_COMPTE, JSON.stringify(compte))
    else localStorage.removeItem(CLE_COMPTE)
  } catch {
    // Stockage refusé : la liaison vaudra pour cette visite.
  }
}

/** Relit le compte gardé sur l'appareil. À appeler après le montage. */
export function chargerLeCompte() {
  if (useCompteLichess.getState().pret) return
  let compte: CompteEnregistre | null = null
  try {
    const lu = JSON.parse(localStorage.getItem(CLE_COMPTE) ?? 'null') as CompteEnregistre | null
    if (lu?.jeton && lu.pseudo) compte = lu
  } catch {
    // Rien de lisible : on repart sans compte relié.
  }
  useCompteLichess.setState({ pret: true, compte })
}

function base64url(octets: Uint8Array): string {
  return btoa(String.fromCharCode(...octets))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '')
}

const hasard = () => base64url(crypto.getRandomValues(new Uint8Array(32)))

/** Envoie le joueur chez Lichess, qui lui demande son accord. */
export async function relierLichess() {
  useCompteLichess.setState({ enCours: true, erreur: null })
  try {
    const appli = dansAppliAndroid()
    const navigateur = appli
      ? moduleNatif<{ open(options: { url: string }): Promise<void> }>('Browser')
      : null
    // Une coque trop ancienne ne saurait pas revenir de Chrome.
    if (appli && (!navigateur || !moduleNatif('App'))) {
      useCompteLichess.setState({ enCours: false, erreur: 'appli' })
      return
    }

    const depart: Depart = {
      etat: hasard(),
      secret: hasard(),
      retour: appli ? RETOUR_LICHESS_APPLI : `${window.location.origin}${PAGE}`,
      a: Date.now(),
    }
    const empreinte = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(depart.secret))
    // `localStorage` et non `sessionStorage` : Android peut fermer l'appli
    // pendant qu'on est dans Chrome, et la session de la WebView avec elle.
    localStorage.setItem(CLE_DEPART, JSON.stringify(depart))

    const adresse = new URL('/oauth', LICHESS)
    adresse.search = new URLSearchParams({
      response_type: 'code',
      client_id: window.location.host,
      redirect_uri: depart.retour,
      code_challenge_method: 'S256',
      code_challenge: base64url(new Uint8Array(empreinte)),
      scope: DROITS,
      state: depart.etat,
    }).toString()

    if (navigateur) {
      await navigateur.open({ url: adresse.href })
      // On peut revenir sans avoir répondu : le bouton doit resservir.
      useCompteLichess.setState({ enCours: false })
    } else {
      window.location.assign(adresse.href)
    }
  } catch {
    useCompteLichess.setState({ enCours: false, erreur: 'echec' })
  }
}

/** Au retour de Lichess : échange le code reçu contre un jeton. */
export async function terminerLaLiaison() {
  const recu = new URLSearchParams(window.location.search)
  if (!recu.has('state')) return
  // Le code ne sert qu'une fois et n'a pas à rester dans l'historique.
  window.history.replaceState(window.history.state, '', PAGE)

  let depart: Depart | null = null
  try {
    depart = JSON.parse(localStorage.getItem(CLE_DEPART) ?? 'null') as Depart | null
    localStorage.removeItem(CLE_DEPART)
  } catch {
    // Traité comme un retour sans départ.
  }
  if (!depart || depart.etat !== recu.get('state') || Date.now() - depart.a > DEPART_VALABLE_MS) {
    useCompteLichess.setState({ erreur: 'echec' })
    return
  }
  const code = recu.get('code')
  if (!code) {
    useCompteLichess.setState({
      erreur: recu.get('error') === 'access_denied' ? 'refusee' : 'echec',
    })
    return
  }

  useCompteLichess.setState({ enCours: true, erreur: null })
  try {
    const reponse = await fetch(`${LICHESS}/api/token`, {
      method: 'POST',
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        code,
        code_verifier: depart.secret,
        redirect_uri: depart.retour,
        client_id: window.location.host,
      }),
    })
    if (!reponse.ok) throw new Error(`jeton refusé (${reponse.status})`)
    const { access_token: jeton } = (await reponse.json()) as { access_token: string }

    const profil = await fetch(`${LICHESS}/api/account`, {
      headers: { Authorization: `Bearer ${jeton}` },
    })
    if (!profil.ok) throw new Error(`compte illisible (${profil.status})`)
    const { username: pseudo } = (await profil.json()) as { username: string }

    const compte = { jeton, pseudo }
    ecrire(compte)
    useCompteLichess.setState({ pret: true, compte, enCours: false })
    // L'import de parties connaît déjà ce champ : autant le lui remplir.
    const preferences = usePreferences.getState()
    if (!preferences.lichessUsername.trim()) preferences.set('lichessUsername', pseudo)
  } catch {
    useCompteLichess.setState({ enCours: false, erreur: 'echec' })
  }
}

/** Oublie le compte sur cet appareil, et rend son jeton à Lichess. */
export function delierLichess() {
  const jeton = useCompteLichess.getState().compte?.jeton
  ecrire(null)
  useCompteLichess.setState({ compte: null, erreur: null })
  if (jeton) {
    void fetch(`${LICHESS}/api/token`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${jeton}` },
    }).catch(() => {
      // Hors ligne : le jeton est oublié ici, et reste révocable chez Lichess.
    })
  }
}

/** Le refus de Lichess, avec son code HTTP. `0` : pas de réponse du tout. */
export class ErreurLichess extends Error {
  readonly code: number
  constructor(code: number) {
    super(`Lichess a répondu ${code}`)
    this.code = code
  }
}

/** Un appel à l'API au nom du joueur. Rejette une `ErreurLichess`. */
export async function appelerLichess(
  chemin: string,
  options: { method?: 'GET' | 'POST'; body?: URLSearchParams; signal?: AbortSignal } = {},
): Promise<Response> {
  const jeton = useCompteLichess.getState().compte?.jeton
  if (!jeton) throw new ErreurLichess(401)
  let reponse: Response
  try {
    reponse = await fetch(`${LICHESS}${chemin}`, {
      ...options,
      headers: { Authorization: `Bearer ${jeton}` },
    })
  } catch (erreur) {
    if (options.signal?.aborted) throw erreur
    throw new ErreurLichess(0)
  }
  if (reponse.status === 401) {
    // Jeton révoqué ou expiré : le garder ferait échouer chaque geste suivant.
    ecrire(null)
    useCompteLichess.setState({ compte: null, erreur: 'expiree' })
  }
  if (!reponse.ok) throw new ErreurLichess(reponse.status)
  return reponse
}
