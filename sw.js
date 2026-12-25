const CACHE_NAME = 'hogwarts-pass-v31';
const ASSETS = [
  './',
  './index.html',
  './styles.css?v=31',
  './app.js?v=31',
  './manifest.json',
  './icon.svg',
  './apple-touch-icon.png',
  './assets/hogwarts-bg.jpg',
  './assets/doan-crest.jpg',
  './assets/slytherin-crest.jpg',
  './assets/daily-prophet-family.jpg',
  './assets/daily-prophet-trevor.jpg',
  './assets/daily-prophet-all6.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Network-first for GET requests; only cache valid responses; offline fallback for navigations
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request, { cache: 'no-cache' })
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      })
      .catch(() =>
        caches.match(event.request).then((cached) => {
          if (cached) return cached;
          if (event.request.mode === 'navigate') return caches.match('./index.html');
        })
      )
  );
});
