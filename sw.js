/* SP Studio : service worker
   - Met l'appli en cache pour qu'elle s'ouvre hors connexion.
   - Sur Chrome et Edge, ajoute les en-têtes d'isolation (COOP/COEP) : le moteur IA peut alors utiliser plusieurs cœurs du processeur. */
const VERSION = 'sp-studio-v1';
const ASSETS = ['./', 'index.html', 'stemrack.html', 'mastering.html', 'platines.html', 'sp-bridge.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'];
const ISOLATE = /Chrome\//.test(self.navigator.userAgent);

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

function withHeaders(r) {
  if (!ISOLATE || !r || r.status === 0 || r.type === 'opaque') return r;
  const h = new Headers(r.headers);
  h.set('Cross-Origin-Opener-Policy', 'same-origin');
  h.set('Cross-Origin-Embedder-Policy', 'credentialless');
  return new Response(r.body, { status: r.status, statusText: r.statusText, headers: h });
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // CDN, polices, modèle IA : réseau direct
  // Réseau d'abord (pour recevoir les mises à jour), cache si hors connexion
  e.respondWith(
    fetch(req).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)).catch(() => {}); }
      return withHeaders(r);
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('index.html')).then(withHeaders))
  );
});
