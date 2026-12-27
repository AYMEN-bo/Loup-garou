self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
 const u=e.request.url;
 if(e.request.method!=='GET'||!u.startsWith(self.location.origin))return;
 e.respondWith(fetch(u,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();caches.open('lg-v1').then(x=>x.put(u,c))}return r}).catch(()=>caches.match(u)));
});
