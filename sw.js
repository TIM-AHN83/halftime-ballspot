/* 하프타임 공 찰 곳 서비스워커 — build.py 가 만든다(손으로 고치지 않음). 판 8f7f4fdbdd
   화면(index.html)은 인터넷에서 새로 받고, 안 되면 저장해 둔 것을 연다. 지도 경계·그림은 저장해 둔 것을 먼저 쓰고 뒤에서 새로 받는다.
   다른 사이트(지도 길 그림·글꼴·예약 사이트)는 손대지 않는다. */
const V = 'ballspot-8f7f4fdbdd';
const CORE = ['./', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './geo/base.json', './img/hero.jpg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('ballspot-') && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url); if (u.origin !== location.origin) return;
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put('./', cp)); } return res; })
      .catch(() => caches.match('./')));
    return;
  }
  e.respondWith(caches.match(r).then(hit => {
    const net = fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); } return res; }).catch(() => hit);
    return hit || net;
  }));
});
