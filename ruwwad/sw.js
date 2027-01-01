const C = 'ruwwad-v2';
const FILES = ['./', './index.html', './config.js', './qs.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './logo.png'];
const SDK = ['app', 'auth', 'firestore'].map(n => `https://www.gstatic.com/firebasejs/10.12.2/firebase-${n}-compat.js`);
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES).then(() => Promise.all(SDK.map(u => fetch(u, {mode: 'no-cors'}).then(r => c.put(u, r)).catch(() => {})))))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (e.request.url.startsWith('https://www.gstatic.com/firebasejs/')) {
    e.respondWith(caches.match(e.request.url).then(r => r || fetch(e.request).then(x => { const cp = x.clone(); caches.open(C).then(c => c.put(e.request.url, cp)); return x; })));
    return;
  }
  if (new URL(e.request.url).origin !== location.origin || new URL(e.request.url).pathname.startsWith('/__/')) return;
  e.respondWith(fetch(e.request, {cache: 'no-cache'}).then(r => { if (r.ok) { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); } return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
