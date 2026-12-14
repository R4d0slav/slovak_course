/* cache-first service worker; bump CACHE when files change */
const CACHE = 'skc1-v3';
const CORE = ['./', 'index.html', 'lesson.html', 'games.html', 'exam.html', 'assets/css/style.css', 'assets/js/core.js', 'assets/js/lesson.js', 'assets/js/games.js', 'assets/js/exam.js', 'data/catalog.js', 'audio/available.js', 'manifest.webmanifest', 'icon.svg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: e.request.mode === 'navigate' }).then(r => r || fetch(e.request).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  })));
});
