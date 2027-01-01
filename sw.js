// Offline cache. Network first so an update lands on the next visit, cache when there is no network. GET only.
const CACHE = 'thrift-hop-2', FILES = ['./', 'index.html', 'privacy.html', 'style.css', 'main.js', 'sim.js', 'map.js', 'town.js', 'rack.js', 'garments.js', 'avatar.js', 'props.js', 'screens.js', 'ui.js', 'audio.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'vendor/three.core.min.js', 'vendor/three.module.min.js'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => Promise.allSettled(FILES.map((u) => c.add(u)))).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('thrift-hop') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match('./'))));
});
