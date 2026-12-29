// Prima la rete, poi la copia salvata: chi è online ha sempre l'ultima versione, chi è offline usa quella vecchia.
const V='piano-v2',F=['./','index.html','gare.json','manifest.webmanifest','icon-192.png','icon-512.png','font/barlow-400.woff2','font/barlow-600.woff2','font/barlow-condensed-600.woff2','font/barlow-condensed-800.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(V);try{const r=await fetch(e.request,{signal:AbortSignal.timeout(5000)});if(r.ok)c.put(e.request,r.clone());return r}catch(x){return await c.match(e.request,{ignoreSearch:true})||(e.request.mode=='navigate'?await c.match('index.html'):Response.error())}})())});
