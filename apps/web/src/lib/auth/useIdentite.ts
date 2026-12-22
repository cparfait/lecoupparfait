'use client'

/**
 * Qui est connecté, pour toute l'interface.
 *
 * L'identité était lue par `AccountButton`, et par lui seul. Le jour où un
 * second composant en a eu besoin — la pastille de série, qui n'a de sens que
 * pour un compte — la question s'est posée de refaire le même `fetch` ailleurs.
 * Deux requêtes identiques à chaque navigation pour une réponse qui ne change
 * pas entre elles : c'est le genre de duplication qui ne se voit pas et qui se
 * multiplie.
 *
 * L'état est donc **partagé**, comme celui de la journée dans `quotidien.ts` :
 * un seul appel, plusieurs lecteurs, et une mise à jour qui les atteint tous
 * dans le même rendu.
 *
 * `undefined` tant qu'on ne sait pas, et cette troisième valeur est le cœur du
 * sujet. Sans elle, un composant afficherait « Se connecter » pendant un
 * dixième de seconde à quelqu'un qui l'est déjà, ou ferait clignoter la série
 * de celui qui en a une. On ne montre rien tant qu'on ne sait pas.
 */

import { useEffect, useSyncExternalStore } from 'react'
import { usePathname } from 'next/navigation'
import { signalerReseau } from '@/lib/reseau.ts'

export interface Identite {
  username: string
  avatar: string | null
}

export interface StatutCourriel {
  email: string | null
  verified: boolean
}

export interface CompteGoogle {
  /** Un compte Google est lié : on peut se connecter avec. */
  lie: boolean
  /** Le compte a été créé par Google et n'a jamais eu de mot de passe. */
  sansMotDePasse: boolean
}

let identite: Identite | null | undefined = undefined

/**
 * Le dernier compte connu de cet appareil, pour quand le serveur se tait.
 *
 * Sans lui, ouvrir l'appli dans un train affichait « Se connecter » et la page
 * d'accueil des visiteurs à quelqu'un de connecté. Ce n'est qu'un nom à
 * afficher : la session reste dans son témoin, et le serveur seul en juge.
 */
const CLE_IDENTITE = 'coupparfait.identite'

function retenirIdentite(valeur: Identite | null): void {
  try {
    if (valeur) window.localStorage.setItem(CLE_IDENTITE, JSON.stringify(valeur))
    else window.localStorage.removeItem(CLE_IDENTITE)
  } catch {
    // Stockage refusé : sans réseau, on passera pour un visiteur.
  }
}

function identiteRetenue(): Identite | null {
  try {
    return JSON.parse(window.localStorage.getItem(CLE_IDENTITE) ?? 'null') as Identite | null
  } catch {
    return null
  }
}
/**
 * Le serveur sait-il envoyer un courriel ?
 *
 * Rangé ici parce que la réponse voyage déjà dans `/api/auth` : la lire
 * ailleurs voudrait dire refaire la même requête, ce que ce fichier existe
 * précisément pour éviter. `undefined` tant qu'on ne sait pas, comme
 * l'identité — on ne masque pas le lien de récupération avant d'avoir la
 * réponse, sinon il clignoterait à chaque chargement.
 */
let courriel: boolean | undefined = undefined
/**
 * État de sa propre adresse : absente, en attente de confirmation, confirmée.
 *
 * Rangé ici pour la même raison que `courriel` : `/api/auth` le renvoie déjà.
 * L'écran de profil refaisait la requête entière pour ce seul champ.
 */
let adresse: StatutCourriel | null | undefined = undefined
/**
 * Le compte courant ouvre-t-il l'administration ?
 *
 * Rangé ici pour la troisième fois la même raison : `/api/auth` le renvoie
 * déjà, et le demander ailleurs referait la requête entière. `false` par défaut
 * plutôt qu'`undefined` — on n'affiche pas une porte réservée le temps de
 * savoir, et la voir apparaître un instant chez un visiteur ordinaire suffirait
 * à lui apprendre qu'elle existe.
 */
let administrateur = false
/** Le serveur propose-t-il « Continuer avec Google » ? Faux tant qu'on ne sait pas. */
let google = false
/** Sa propre liaison avec Google ; `null` pour un visiteur. */
let compteGoogle: CompteGoogle | null = null
let enCours: Promise<void> | null = null
const abonnes = new Set<() => void>()

function souscrire(rappel: () => void): () => void {
  abonnes.add(rappel)
  return () => abonnes.delete(rappel)
}

const instantane = () => identite
/** Le rendu serveur ne connaît pas la session : rien à afficher. */
const instantaneServeur = () => undefined

/**
 * Relit l'identité auprès du serveur.
 *
 * Les appels concurrents partagent la même requête : au premier rendu, deux
 * composants montés ensemble en déclencheraient sinon deux.
 */
export function rafraichirIdentite(): Promise<void> {
  if (enCours) return enCours
  enCours = fetch('/api/auth')
    .then(
      (reponse) => {
        signalerReseau(true)
        return reponse.json()
      },
      (erreur: unknown) => {
        signalerReseau(false)
        throw erreur
      },
    )
    .then(
      (donnees: {
        user: Identite | null
        courriel?: boolean
        email?: StatutCourriel
        admin?: boolean
        google?: boolean
        compteGoogle?: CompteGoogle
      }) => {
        identite = donnees.user
        retenirIdentite(donnees.user)
        courriel = donnees.courriel ?? false
        adresse = donnees.email ?? null
        administrateur = donnees.admin ?? false
        google = donnees.google ?? false
        compteGoogle = donnees.compteGoogle ?? null
      },
    )
    .catch(() => {
      // Serveur injoignable : on garde le dernier compte connu, ou personne,
      // plutôt que de rester indéfiniment dans l'état « on ne sait pas », qui
      // masquerait le bouton de connexion pour de bon.
      identite = identiteRetenue()
      // Même raisonnement en sens inverse : on ne prétend pas savoir envoyer un
      // courriel auprès d'un serveur qu'on ne joint pas.
      courriel = false
      adresse = null
      administrateur = false
      google = false
      compteGoogle = null
    })
    .finally(() => {
      enCours = null
      for (const rappel of abonnes) rappel()
    })
  return enCours
}

export function useIdentite(): Identite | null | undefined {
  const valeur = useSyncExternalStore(souscrire, instantane, instantaneServeur)

  // La navigation relit l'identité : c'est ce qui met l'en-tête à jour après
  // une connexion, une inscription ou une déconnexion, sans rechargement.
  const pathname = usePathname()
  useEffect(() => {
    void rafraichirIdentite()
  }, [pathname])

  return valeur
}

const instantaneCourriel = () => courriel
const instantaneCourrielServeur = () => undefined

/**
 * Le serveur peut-il envoyer un courriel ?
 *
 * `undefined` tant qu'on l'ignore : les écrans qui s'en servent masquent une
 * porte de récupération, et la faire disparaître après coup est pire que de
 * l'afficher un instant de trop.
 */
export function useCourrielDisponible(): boolean | undefined {
  const valeur = useSyncExternalStore(souscrire, instantaneCourriel, instantaneCourrielServeur)
  useEffect(() => {
    void rafraichirIdentite()
  }, [])
  return valeur
}

const instantaneAdresse = () => adresse
const instantaneAdresseServeur = () => undefined

/**
 * L'état de sa propre adresse électronique.
 *
 * `undefined` tant qu'on ne sait pas, `null` pour un visiteur. Ne concerne
 * jamais que soi : la fiche publique d'un joueur n'expose pas son adresse, ni
 * même qu'il en a une — c'est la route qui s'en charge, pas cet appel.
 */
export function useStatutCourriel(): StatutCourriel | null | undefined {
  const valeur = useSyncExternalStore(souscrire, instantaneAdresse, instantaneAdresseServeur)
  useEffect(() => {
    void rafraichirIdentite()
  }, [])
  return valeur
}

const instantaneAdministrateur = () => administrateur
/** Le serveur ne connaît pas la session au rendu : rien de réservé n'apparaît. */
const instantaneAdministrateurServeur = () => false

/**
 * Le compte courant ouvre-t-il l'administration ?
 *
 * Sert à décider si la porte s'affiche, jamais à ouvrir quoi que ce soit :
 * chaque route d'administration revérifie de son côté et répond 404. Forcer ce
 * booléen dans la console ferait apparaître un lien, et rien derrière.
 *
 * Pas de troisième valeur ici, contrairement à l'identité : `false` tant qu'on
 * ne sait pas. Le doute doit se résoudre du côté où l'on ne montre rien.
 */
export function useEstAdmin(): boolean {
  const valeur = useSyncExternalStore(
    souscrire,
    instantaneAdministrateur,
    instantaneAdministrateurServeur,
  )
  useEffect(() => {
    void rafraichirIdentite()
  }, [])
  return valeur
}

const instantaneGoogle = () => google
const instantaneGoogleServeur = () => false

/**
 * Le serveur propose-t-il la connexion avec Google ?
 *
 * Faux tant qu'on ne sait pas, comme pour l'administration : mieux vaut un
 * bouton qui apparaît qu'un bouton qui mène à « non disponible ».
 */
export function useGoogleDisponible(): boolean {
  const valeur = useSyncExternalStore(souscrire, instantaneGoogle, instantaneGoogleServeur)
  useEffect(() => {
    void rafraichirIdentite()
  }, [])
  return valeur
}

const instantaneCompteGoogle = () => compteGoogle
const instantaneCompteGoogleServeur = () => null

/** Sa propre liaison avec Google, ou `null` pour un visiteur et tant qu'on ne sait pas. */
export function useCompteGoogle(): CompteGoogle | null {
  const valeur = useSyncExternalStore(
    souscrire,
    instantaneCompteGoogle,
    instantaneCompteGoogleServeur,
  )
  useEffect(() => {
    void rafraichirIdentite()
  }, [])
  return valeur
}
