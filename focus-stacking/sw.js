// Service worker : met toute l'app en cache pour un usage 100 % hors-ligne.
// Incrémente CACHE_VERSION à chaque modification de index.html.
const PREFIX = 'a7v-focus-';
const CACHE_VERSION = PREFIX + 'v12';
const ASSETS = ['./', './index.html', './manifest.json', './apple-touch-icon.png', './icon-192.png', './icon-512.png'];

self.addEventListener('install', (event) => {
  // cache: 'reload' : on ignore le cache HTTP de Safari (GitHub Pages autorise 10 min),
  // sinon une nouvelle version pourrait embarquer l'ancien index.html.
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((c) => c.addAll(ASSETS.map((u) => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE_VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.open(CACHE_VERSION).then((c) => c.match(event.request, { ignoreSearch: true })).then((cached) =>
      cached || fetch(event.request).catch(() =>
        event.request.mode === 'navigate' ? caches.match('./index.html') : undefined
      )
    )
  );
});
