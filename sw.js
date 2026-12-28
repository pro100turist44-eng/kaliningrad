const C='kgd-v1',L='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon.png',L+'js',L+'css'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=e.request.url;if(u.includes('routing.'))return;
  const net=()=>fetch(e.request).then(r=>{const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy));return r});
  const tile=u.includes('tile.openstreetmap');
  e.respondWith(tile?caches.match(e.request).then(h=>h||net()):net().catch(()=>caches.match(e.request)))});
