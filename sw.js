
// Bump this identifier with each release. Install a complete version before the old one retires.
const CACHE='liftday-pwa-v1.1.0';
const FILES=['./','./index.html','./manifest.json','./styles.css','./progress.css',
  './icons.js','./moves.js','./exercises.js','./exercise-ui.js','./knowledge.js','./extra-knowledge.js','./nutrition.js','./library-bridge.js','./plans.js','./poses.js','./backup.js','./train.js','./progress.js','./app.js',
  './assets/icon-180.png','./assets/icon-192.png','./assets/icon-512.png','./assets/mix.webp','./assets/read.webp',
  './assets/starter.webp','./assets/strength.webp','./assets/upper.webp'];
self.addEventListener('install',event=>event.waitUntil(
  caches.open(CACHE).then(cache=>cache.addAll(FILES.map(url=>new Request(new URL(url,self.registration.scope),{cache:'reload'}))))
));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const name of await caches.keys())if(name.startsWith('liftday-pwa-')&&name!==CACHE)await caches.delete(name);
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET'||!event.request.url.startsWith(self.registration.scope))return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    const cached=await cache.match(event.request,{ignoreSearch:true});
    return cached||fetch(event.request)
  })())
});

