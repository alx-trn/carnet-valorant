const V='carnet-v21',IMG='carnet-img';
const CORE=['./','index.html','en.html','manifest.webmanifest','logo.svg','logo-180.png','logo-192.png','logo-512.png','logo-maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!==IMG).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const cacheFirst=(r,name)=>caches.match(r.url,{ignoreVary:true}).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(name).then(c=>c.put(r.url,cp))}return res}));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin===location.origin){
    if(r.mode==='navigate'){const k=/en\.html$/.test(u.pathname)?'en.html':'index.html';e.respondWith(fetch(r.url,{cache:'no-cache',credentials:'same-origin'}).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(k,cp))}return res}).catch(()=>caches.match(k)));return}
    e.respondWith(caches.match(r).then(m=>m||fetch(r)));return;
  }
  if(u.hostname==='media.valorant-api.com'){e.respondWith(cacheFirst(r,IMG));return}
  if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(cacheFirst(r,V))}
});
