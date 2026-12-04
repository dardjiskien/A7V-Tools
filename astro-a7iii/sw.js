// Service worker de la page astro A7 III : met la page en cache pour un usage hors-ligne.
// Incrémente CACHE_VERSION à chaque modification de index.html (et APP_VERSION dans index.html).
// Le préfixe est propre à cette page : la page focus stacking a son propre cache sur le même site.
const PREFIX = 'a7iii-astro-';
const CACHE_VERSION = PREFIX + 'v2';
const ASSETS = ['./', './index.html', './manifest.json', './apple-touch-icon.png', './icon-192.png', './icon-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((c) => c.addAll(ASSETS.map((u) => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  // Ne supprime que les anciennes versions de CE cache, jamais celui de la page focus stacking.
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE_VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.open(CACHE_VERSION).then((cache) =>
      cache.match(event.request, { ignoreSearch: true }).then((cached) =>
        cached || fetch(event.request).catch(() =>
          event.request.mode === 'navigate' ? cache.match('./index.html') : undefined
        )
      )
    )
  );
});
