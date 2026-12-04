// Ancien service worker de la racine : remplacé par celui de chaque page (focus-stacking/, astro-a7iii/).
// Cette version vide l'ancien cache puis se désinstalle, pour ne plus couvrir les sous-dossiers.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('a7v-stacking-')).map((k) => caches.delete(k))))
      .then(() => self.registration.unregister())
  );
});
