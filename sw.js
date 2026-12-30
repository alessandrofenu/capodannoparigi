const C='cp-v1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.add('./')));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.mode!=='navigate')return;const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put('./',k)))}return r}),old=()=>caches.match('./');e.respondWith(Promise.race([net,new Promise(r=>setTimeout(r,4000))]).then(async r=>r||await old()||net).catch(old))});
