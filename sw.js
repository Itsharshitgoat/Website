const CACHE_NAME = 'portfolio-cache-v5';

// Only small, first-party, always-needed files are precached. Large third-party
// images, fonts and API responses are deliberately left to the browser cache so
// the service worker does not eat up storage.
const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './background.webp',
  './manifest.webmanifest',
  './icons/icon-192.png'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;

  // Pages: always try the network first so content stays fresh, fall back offline.
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const copy = response.clone();
          event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.put(request, copy)));
        }
        return response;
      } catch (_) {
        const cached = await caches.match(request);
        if (cached) return cached;
        const fallback = await caches.match('./index.html');
        return fallback || Response.error();
      }
    })());
    return;
  }

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // third-party assets are not cached here

  // Local static assets: stale-while-revalidate. Return cached copies immediately
  // and refresh them in the background, without blocking on the network.
  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) {
      event.waitUntil((async () => {
        try {
          const response = await fetch(request);
          if (response && response.ok) {
            await caches.open(CACHE_NAME).then(cache => cache.put(request, response.clone()));
          }
        } catch (_) {
          // Offline: keep serving the cached copy.
        }
      })());
      return cached;
    }

    try {
      const response = await fetch(request);
      if (response && response.ok) {
        const copy = response.clone();
        event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.put(request, copy)));
      }
      return response;
    } catch (_) {
      return Response.error();
    }
  })());
});
