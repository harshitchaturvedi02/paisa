const CACHE='paisa-static-v30';
const LEGACY_CACHE_PREFIX='pocketspend-static-';
const CORE=['./','./index.html','./manifest.webmanifest','./icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(u=>new Request(new URL(u,self.registration.scope).href,{cache:'no-store'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>(k.startsWith('paisa-static-')||k.startsWith(LEGACY_CACHE_PREFIX))&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  let url;try{url=new URL(req.url)}catch{return}
  if(url.origin!==self.location.origin)return;
  const cachePromise=caches.open(CACHE);
  const cachedPromise=cachePromise.then(cache=>cache.match(req,{ignoreSearch:req.mode==='navigate'}));
  const net=fetch(req,{cache:'no-store'}).then(res=>{
    // Cache only successful, same-origin basic responses (never opaque/error responses).
    if(res&&res.ok&&res.type==='basic')cachePromise.then(cache=>cache.put(req,res.clone())).catch(()=>{});
    return res;
  }).catch(()=>null);
  e.waitUntil(net.then(()=>{}));
  e.respondWith((async()=>{
    // Network-first: prefer fresh content, fall back to cache and then the app shell offline.
    const fresh=await net;
    if(fresh)return fresh;
    const cached=await cachedPromise;
    if(cached)return cached;
    if(req.mode==='navigate'){
      const cache=await cachePromise;
      const shell=await cache.match('./index.html');
      if(shell)return shell;
    }
    return new Response('Offline',{status:503,statusText:'Offline',headers:{'Content-Type':'text/plain; charset=utf-8'}});
  })());
});
