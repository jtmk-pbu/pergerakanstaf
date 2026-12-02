/* Pergerakan JTMK telah berpindah ke https://pbuhub.com/pergerakanstaff/ (02/12/2026).
   Service worker ini menggantikan versi lama: padam semua cache app lama, berhenti mengawal laman,
   kemudian muat semula tab yang terbuka supaya makluman pindah dipaparkan. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const ks = await caches.keys();
    await Promise.all(ks.map(k => caches.delete(k)));
    await self.clients.claim();
    await self.registration.unregister();
    const cs = await self.clients.matchAll({type: 'window'});
    cs.forEach(c => { try { c.navigate(c.url); } catch (x) {} });
  })());
});
