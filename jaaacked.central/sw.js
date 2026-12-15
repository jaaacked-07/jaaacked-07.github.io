/* Central: guarda só os próprios arquivos. A Agenda e o Plantonista (pastas agenda/ e plantonista/)
   têm o seu próprio service worker e passam direto por aqui. */
const VERSION = 'central-v1';
const BASE = '/jaaacked.central/';
const SHELL = ['', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png', 'favicon.png'].map(f => BASE + f);
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => (k.startsWith('central-') || k.startsWith('inicio-')) && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== location.origin || !SHELL.includes(u.pathname)) return;
  if (u.pathname === BASE || u.pathname === BASE + 'index.html') {
    e.respondWith((async () => {
      const c = await caches.open(VERSION);
      const net = fetch(r, { cache: 'no-store' }).then(res => { if (res && res.ok) c.put(BASE + 'index.html', res.clone()); return res; });
      try { const res = await Promise.race([net, new Promise(ok => setTimeout(() => ok(null), 4000))]); if (res) return res; } catch (_) {}
      const hit = await c.match(BASE + 'index.html');
      if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
      return net;
    })());
    return;
  }
  e.respondWith(caches.open(VERSION).then(async c => (await c.match(r)) || fetch(r).then(res => { if (res.ok) c.put(r, res.clone()); return res; })));
});
