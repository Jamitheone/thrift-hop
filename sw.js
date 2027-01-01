// Offline copy. Each release is one complete set of files, checked by hash, so old and new never mix. GET only.
// A new release waits until the game says it is a good moment ('go'). tools/web_games/release.py writes the next two lines.
const NAME = 'thrift-hop', VERSION = '2ad5a60b72';
const FILES = {"audio.js": "db6b85ab6c", "avatar.js": "13632ef649", "garments.js": "a68aa4e7e8", "icon-192.png": "01c8c91a06", "index.html": "262bddf6ab", "keep.js": "a4090d37a7", "main.js": "28b9f9c1c8", "manifest.webmanifest": "2e217768fd", "map.js": "c451448ed8", "news.js": "9e91d51fc4", "privacy.html": "ef58a635d3", "props.js": "86745cd6e7", "rack.js": "9a4e596f88", "screens.js": "d1a8048544", "sim.js": "4b806b365d", "style.css": "47fd7ff51e", "town.js": "c469b27052", "ui.js": "b25eb59714", "vendor/three.core.min.js": "6486aa0d71", "vendor/three.module.min.js": "36a60b0120"};
const CACHE = `${NAME}-${VERSION}`, hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('').slice(0, 10);
const pull = async (c, u, h) => { const r = await fetch(new Request(u, { cache: 'reload' })); if (!r.ok || hex(await crypto.subtle.digest('SHA-256', await r.clone().arrayBuffer())) !== h) throw new Error(`not ready: ${u}`); await c.put(u, r); };
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => Promise.all(Object.entries(FILES).map(([u, h]) => pull(c, u, h))))); });
// 'go' = the game says now is a good moment. 'check' = put back anything that went missing, because other pages on this address have cleared it before.
self.addEventListener('message', (e) => { if (e.data === 'go') self.skipWaiting(); if (e.data === 'check') e.waitUntil(caches.open(CACHE).then(async (c) => { const have = new Set((await c.keys()).map((r) => r.url)); await Promise.allSettled(Object.entries(FILES).filter(([u]) => !have.has(new URL(u, self.location).href)).map(([u, h]) => pull(c, u, h))); })); });
// other games live on this address too: only ever remove our own old copies
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith(`${NAME}-`) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url), root = new URL('./', self.location).pathname; if (e.request.method !== 'GET' || u.origin !== self.location.origin || !u.pathname.startsWith(root)) return;
  const f = decodeURIComponent(u.pathname.slice(root.length)) || 'index.html'; if (!Object.hasOwn(FILES, f) || f === 'sw.js') return;
  const v = u.searchParams.get('v'); if (v && v !== FILES[f]) return; // a page from another release asks the network for its own files
  e.respondWith(caches.open(CACHE).then((c) => c.match(f)).then((hit) => hit || fetch(e.request)));
});
