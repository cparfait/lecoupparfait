/**
 * Le travailleur de service.
 *
 * Il fait deux choses : **recevoir les notifications**, et **resservir la copie
 * gardée sur l'appareil quand le réseau manque**.
 *
 * Il n'a longtemps rien mis en cache, par crainte de servir un jour une version
 * du plateau qui ne parle plus à une version du moteur. La crainte était bonne,
 * et ces règles y répondent :
 *
 *  - il ne range rien lui-même. La copie est faite par la page
 *    (`src/lib/horsLigne.ts`), version par version, chaque fichier vérifié ;
 *  - il ne se sert d'une copie que **complète**, donc d'une seule version ;
 *  - avec du réseau, une page vient **toujours** du serveur. Une nouvelle
 *    version du site arrive au premier chargement, sans rien vider ni fermer.
 *    Seuls les fichiers de `/_next/static/`, dont le nom change avec le
 *    contenu, sont pris d'abord sur l'appareil ;
 *  - il ne touche jamais à `/api/`.
 *
 * Il est écrit en JavaScript ordinaire, servi tel quel depuis `public/` : le
 * faire passer par la compilation ajouterait une étape pour un fichier qui ne
 * dépend de rien.
 */

/*
  Prise de fonction immédiate.

  Sans ces deux lignes, une version corrigée du travailleur reste « en
  attente » jusqu'à ce que tous les onglets soient fermés — sur un téléphone où
  l'application reste ouverte des semaines, cela veut dire jamais.
*/
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()))

// ── Sans réseau ──────────────────────────────────────────────────────────────

/** Les mêmes que dans `src/lib/horsLigne.ts`, qui range la copie. */
const PREFIXE = 'hors-ligne:'
const LISTE = '/hors-ligne.json'
const PAGE_DE_REPLI = '/hors-ligne'

/**
 * Au-delà, on se sert de la copie sans plus attendre le serveur.
 *
 * Un train passe plus souvent par un réseau qui ne répond pas que par pas de
 * réseau du tout : la requête ne tombe alors pas en erreur, elle attend.
 */
const PATIENCE_MS = 5000
/** Après un silence, on n'attend plus à chaque page pendant ce temps-là. */
const MEMOIRE_DU_SILENCE_MS = 20000
let dernierSilence = 0

/** Une réponse du serveur, ou une erreur s'il ne dit rien à temps. */
function auServeur(request) {
  return new Promise((resolve, reject) => {
    const minuteur = setTimeout(() => {
      dernierSilence = Date.now()
      reject(new Error('silence'))
    }, PATIENCE_MS)
    fetch(request)
      .then((reponse) => {
        dernierSilence = 0
        resolve(reponse)
      }, reject)
      .finally(() => clearTimeout(minuteur))
  })
}

const silenceRecent = () => Date.now() - dernierSilence < MEMOIRE_DU_SILENCE_MS

/** La copie complète la plus récente, ou `null`. La liste, rangée en dernier, fait foi. */
async function copieComplete() {
  const noms = (await caches.keys()).filter((nom) => nom.startsWith(PREFIXE))
  for (const nom of noms.reverse()) {
    const copie = await caches.open(nom)
    if (await copie.match(LISTE)) return copie
  }
  return null
}

async function pageGardee(url) {
  const copie = await copieComplete()
  return copie ? copie.match(url.pathname, { ignoreVary: true }) : undefined
}

async function servirUnePage(request, url) {
  const gardee = await pageGardee(url)
  if (gardee) {
    if (silenceRecent()) return gardee
    return auServeur(request).catch(() => gardee)
  }
  try {
    return await fetch(request)
  } catch (erreur) {
    // Une page qui a besoin du serveur : on le dit, et on propose ce qui
    // marche. Une redirection, pour que l'adresse affichée soit la bonne.
    if (await pageGardee(new URL(PAGE_DE_REPLI, url))) {
      const cible = `${PAGE_DE_REPLI}?page=${encodeURIComponent(url.pathname + url.search)}`
      return Response.redirect(new URL(cible, url).href, 302)
    }
    throw erreur
  }
}

/**
 * Le passage d'une page à l'autre, que Next demande au serveur.
 *
 * On n'en garde pas de copie : une erreur suffit, Next recharge alors la page
 * entière, et `servirUnePage` la donne. Sur un réseau muet, encore faut-il que
 * l'erreur vienne vite.
 */
async function servirUnPassage(request, url) {
  if (!(await pageGardee(url))) return fetch(request)
  if (silenceRecent()) return Response.error()
  return auServeur(request).catch(() => Response.error())
}

async function servirUnFichierDate(request) {
  return (await caches.match(request, { ignoreVary: true })) ?? fetch(request)
}

/** Pièces, sons, moteur : leur nom ne change pas, le serveur passe donc d'abord. */
async function servirUneRessource(request, url) {
  try {
    return await auServeur(request)
  } catch (erreur) {
    // Une image retaillée par Next : l'originale est dans la copie.
    const source = url.pathname === '/_next/image' ? url.searchParams.get('url') : null
    const copie = await copieComplete()
    const gardee = await copie?.match(source ?? url.pathname, { ignoreVary: true })
    if (gardee) return gardee
    if (erreur instanceof Error && erreur.message === 'silence') return fetch(request)
    throw erreur
  }
}

const RESSOURCES = /^\/(_next\/image$|(pieces|sounds|brand|icons|engine)\/|data\/openings\.json$)/

/*
  Ne pas appeler `respondWith` laisse le navigateur suivre son chemin habituel :
  c'est le sort de tout ce qui n'est pas cité ici, `/api/` en premier.
*/
self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return
  if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/telechargements/')) return

  if (request.mode === 'navigate') event.respondWith(servirUnePage(request, url))
  else if (url.pathname.startsWith('/_next/static/')) {
    event.respondWith(servirUnFichierDate(request))
  } else if (RESSOURCES.test(url.pathname)) event.respondWith(servirUneRessource(request, url))
  // Les préchargements ne pressent personne : seul un vrai passage est écourté.
  else if (request.headers.has('rsc') && !request.headers.has('next-router-prefetch')) {
    event.respondWith(servirUnPassage(request, url))
  }
})

// ── Les notifications ────────────────────────────────────────────────────────

self.addEventListener('push', (event) => {
  /*
    Toujours afficher quelque chose.

    L'abonnement est pris en `userVisibleOnly: true` : le navigateur exige une
    notification visible pour chaque message reçu, et sanctionne — jusqu'à
    couper l'abonnement — celui qui reçoit sans rien montrer. Un message
    illisible vaut donc mieux qu'un silence.
  */
  let charge = {}
  try {
    charge = event.data ? event.data.json() : {}
  } catch {
    charge = {}
  }

  const titre = charge.titre || 'Le Coup Parfait'
  const options = {
    body: charge.corps || 'Quelque chose vous attend.',
    icon: '/icons/icon-192.png',
    badge: '/icons/badge-96.png',
    lang: 'fr',
    // La vibration ne se déclenche que sur les appareils qui en ont une, et
    // reste courte : c'est une invitation aux échecs, pas une alarme.
    vibrate: [80, 40, 80],
    data: { url: charge.url || '/' },
    /*
      Un fil par sorte de notification.

      `tag` fait qu'une nouvelle notification remplace la précédente du même
      fil au lieu de s'empiler. Trois invitations en deux minutes doivent
      laisser une ligne dans le volet, pas trois.
    */
    tag: charge.fil || 'coupparfait',
    renotify: charge.fil === 'invitation',
  }

  event.waitUntil(self.registration.showNotification(titre, options))
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  const cible = (event.notification.data && event.notification.data.url) || '/'

  /*
    Réutiliser l'onglet déjà ouvert plutôt qu'en ouvrir un autre.

    Quelqu'un qui a l'application au premier plan et qui touche la
    notification s'attend à voir sa page changer, pas à se retrouver avec deux
    copies de l'application — et sur téléphone, la seconde repartirait de zéro,
    moteur WebAssembly compris.
  */
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((fenetres) => {
      for (const fenetre of fenetres) {
        if (fenetre.url.includes(new URL(cible, self.location.origin).pathname)) {
          return fenetre.focus()
        }
      }
      const premiere = fenetres[0]
      if (premiere && 'navigate' in premiere) {
        return premiere.navigate(cible).then((f) => (f ? f.focus() : undefined))
      }
      return self.clients.openWindow(cible)
    }),
  )
})
