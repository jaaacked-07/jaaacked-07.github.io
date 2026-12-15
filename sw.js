/* Service worker antigo da raiz: se remove sozinho (a Central agora mora em /jaaacked.central/). */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const ks = await caches.keys(); await Promise.all(ks.filter(k => k.startsWith('inicio-')).map(k => caches.delete(k)));
    await self.registration.unregister();
  })());
});
