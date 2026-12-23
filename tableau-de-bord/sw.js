// Copie locale de la page seulement (jamais du journal) : le réseau d'abord, la copie si on est hors ligne
const CACHE = 'helike-tableau-bb29965263', FILES = ["./","app.js","app.css","manifest.webmanifest","icon-192.png","icon-512.png","schibsted-grotesk-latin-wght-normal.woff2","schibsted-grotesk-latin-ext-wght-normal.woff2"];
addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => skipWaiting())));
addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('helike-tableau-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => clients.claim())));
addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(registration.scope)) return;
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
