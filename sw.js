const CACHE = 'pv-detektion-v80';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon.svg', 'data/sentinel_sep_nied.js', 'data/sentinel_sep_pars.js', 'data/sentinel_20260929_nied.js', 'data/sentinel_landshut.js', 'data/sentinel_tk8143.js', 'data/sentinel_tk7142.js', 'data/sentinel_tk7044.js', 'data/sentinel_tk7741.js', 'data/sentinel_tk5930.js', 'data/tk25-blaetter.json'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (url.origin === self.location.origin) {
    // App shell: network first, cache fallback (offline start)
    e.respondWith(fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request, {ignoreSearch: true})));
  }
  // Map tiles: network only, no caching
});
