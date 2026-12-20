
// Bump this identifier with each release. Install a complete version before the old one retires.
const CACHE='liftday-pwa-v1.2.0';
const FILES=['./','./index.html','./manifest.json','./styles.css','./progress.css',
  './icons.js','./moves.js','./exercises.js','./exercise-ui.js','./knowledge.js','./extra-knowledge.js','./nutrition.js','./library-bridge.js','./storage.js','./plans.js','./poses.js','./backup.js','./train.js','./progress.js','./app.js',
  './assets/icon-180.png','./assets/icon-192.png','./assets/icon-512.png','./assets/mix.webp','./assets/read.webp',
  './assets/starter.webp','./assets/strength.webp','./assets/upper.webp'];
self.addEventListener('install',event=>event.waitUntil(
  caches.open(CACHE).then(cache=>cache.addAll(FILES.map(url=>new Request(new URL(url,self.registration.scope),{cache:'reload'}))))
));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const name of await caches.keys())if(name.startsWith('liftday-pwa-')&&name!==CACHE)await caches.delete(name);
  await self.clients.claim();
})()));
self.addEventListener('message',event=>{
  if(event.data?.type==='SKIP_WAITING')self.skipWaiting();
});
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET'||!event.request.url.startsWith(self.registration.scope))return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    if(event.request.mode==='navigate'||new URL(event.request.url).pathname.endsWith('/index.html')){
      try{
        const fresh=await fetch(new Request(event.request,{cache:'no-store'}));
        if(fresh.ok)await cache.put('./index.html',fresh.clone());
        return fresh;
      }catch{
        return (await cache.match('./index.html'))||cache.match(event.request,{ignoreSearch:true});
      }
    }
    const cached=await cache.match(event.request,{ignoreSearch:true});
    if(cached)return cached;
    try{
      const fresh=await fetch(event.request);
      if(fresh.ok&&new URL(event.request.url).origin===self.location.origin)await cache.put(event.request,fresh.clone());
      return fresh;
    }catch{return Response.error()}
  })())
});

