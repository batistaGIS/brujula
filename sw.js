// Guarda la app en el móvil para abrirla sin cobertura.
// Responde con la copia guardada y la actualiza por detrás para la próxima vez.
const C='brujula-app';
const A=['./','manifest.webmanifest','icono-192.png','icono-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!='GET'||!r.url.startsWith(self.registration.scope))return;
  const k=r.mode=='navigate'?self.registration.scope:r.url;
  e.respondWith(caches.open(C).then(async c=>{
    const v=await c.match(k);
    const n=fetch(k,{cache:'no-cache'}).then(async x=>{if(x.ok)await c.put(k,x.clone());return x});
    if(v){e.waitUntil(n.catch(()=>{}));return v}
    return n;
  }));
});
