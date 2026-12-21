
// Bump this identifier with each release. Install a complete version before the old one retires.
const CACHE='liftday-pwa-v1.8.18';
const POSTERS=['./assets/exercises/dumbbell-bench-press.webp', './assets/exercises/incline-bench-press.webp', './assets/exercises/exercise-ball-dumbbell-bench-press.webp', './assets/exercises/chest-dip.webp', './assets/exercises/barbell-bench-press.webp', './assets/exercises/push-up.webp', './assets/exercises/pec-dec.webp', './assets/exercises/military-press.webp', './assets/exercises/dumbbell-lateral-raise.webp', './assets/exercises/bent-over-low-pulley-rear-delt-fly.webp', './assets/exercises/seated-arnold-press.webp', './assets/exercises/cable-face-pull.webp', './assets/exercises/dumbbell-front-raise.webp', './assets/exercises/machine-reverse-fly.webp', './assets/exercises/bent-over-dumbbell-reverse-fly.webp', './assets/exercises/dumbbell-reverse-fly-on-incline-bench.webp', './assets/exercises/cable-external-rotation.webp', './assets/exercises/cable-internal-rotation.webp', './assets/exercises/bench-supported-dumbbell-external-rotation.webp', './assets/exercises/close-grip-bench-press.webp', './assets/exercises/ez-bar-skullcrusher.webp', './assets/exercises/weighted-tricep-dips.webp', './assets/exercises/cable-tricep-extension-with-v-bar.webp', './assets/exercises/two-arm-dumbbell-extension.webp', './assets/exercises/tricep-bench-dip.webp', './assets/exercises/standing-barbell-curl.webp', './assets/exercises/incline-dumbbell-curl.webp', './assets/exercises/dumbbell-hammer-preacher-curl.webp', './assets/exercises/standing-hammer-curl.webp', './assets/exercises/ez-bar-preacher-curl.webp', './assets/exercises/cable-curl.webp', './assets/exercises/seated-barbell-wrist-curl.webp', './assets/exercises/reverse-grip-barbell-curl.webp', './assets/exercises/plate-pinch-carry.webp', './assets/exercises/farmers-walk.webp', './assets/exercises/reverse-barbell-wrist-curl.webp', './assets/exercises/dumbbell-wrist-curl.webp', './assets/exercises/barbell-shrug.webp', './assets/exercises/dumbbell-shrug.webp', './assets/exercises/barbell-upright-row.webp', './assets/exercises/cable-shrug.webp', './assets/exercises/behind-the-back-barbell-shrug.webp', './assets/exercises/seated-cable-row.webp', './assets/exercises/machine-t-bar-row.webp', './assets/exercises/bent-over-row.webp', './assets/exercises/chest-supported-dumbbell-row.webp', './assets/exercises/high-inverted-row.webp', './assets/exercises/pendlay-row.webp', './assets/exercises/bent-over-dumbbell-row.webp', './assets/exercises/machine-row.webp', './assets/exercises/seated-high-cable-row.webp', './assets/exercises/lat-pull-down.webp', './assets/exercises/wide-grip-pull-up.webp', './assets/exercises/straight-arm-lat-pull-down.webp', './assets/exercises/chin-up.webp', './assets/exercises/v-bar-pull-down.webp', './assets/exercises/reverse-grip-lat-pull-down.webp', './assets/exercises/superman.webp', './assets/exercises/smith-machine-deadlift.webp', './assets/exercises/90-90-hip-crossover.webp', './assets/exercises/rollover-into-v-sits.webp', './assets/exercises/sit-up.webp', './assets/exercises/lying-floor-leg-raise.webp', './assets/exercises/weighted-crunch.webp', './assets/exercises/cable-crunch.webp', './assets/exercises/abdominal-barbell-rollouts.webp', './assets/exercises/dead-bug.webp', './assets/exercises/tall-kneeling-cable-lift.webp', './assets/exercises/tall-kneeling-cable-chop.webp', './assets/exercises/split-stance-cable-lift.webp', './assets/exercises/side-plank-with-hip-dip.webp', './assets/exercises/dumbbell-side-bends.webp', './assets/exercises/low-wood-chop.webp', './assets/exercises/barbell-hip-thrust.webp', './assets/exercises/hyperextension.webp', './assets/exercises/good-mornings.webp', './assets/exercises/bodyweight-glute-bridge.webp', './assets/exercises/curtsy-lunge.webp', './assets/exercises/glute-kick-back.webp', './assets/exercises/barbell-back-squat.webp', './assets/exercises/leg-press.webp', './assets/exercises/machine-hack-squat.webp', './assets/exercises/exercise-ball-wall-squat.webp', './assets/exercises/front-squat.webp', './assets/exercises/leg-extension.webp', './assets/exercises/dumbbell-goblet-squat.webp', './assets/exercises/stiff-leg-deadlift.webp', './assets/exercises/seated-leg-curl.webp', './assets/exercises/exercise-ball-leg-curl.webp', './assets/exercises/nordic-hamstring-curl.webp', './assets/exercises/deadlifts.webp', './assets/exercises/leg-curl.webp', './assets/exercises/glute-ham-raise.webp', './assets/exercises/hip-adduction-machine.webp', './assets/exercises/alternating-lateral-lunge-with-overhead-reach.webp', './assets/exercises/deep-squat-prying.webp', './assets/exercises/cable-hip-adduction.webp', './assets/exercises/rocking-frog-stretch.webp', './assets/exercises/adductor-foam-rolling.webp', './assets/exercises/cable-hip-abduction.webp', './assets/exercises/hip-abduction-machine.webp', './assets/exercises/standing-machine-calf-raise.webp', './assets/exercises/seated-calf-raise.webp', './assets/exercises/45-degree-leg-press-calf-raise.webp', './assets/exercises/bodyweight-standing-calf-raise.webp', './assets/exercises/seated-dumbbell-calf-raise.webp', './assets/exercises/donkey-calf-raise.webp', './assets/exercises/45-degree-toe-raise.webp', './assets/exercises/foam-rolling-anterior-calf.webp', './assets/exercises/cradle-walk.webp', './assets/exercises/fire-hydrant-circles.webp', './assets/exercises/kneeling-posterior-hip-capsule-mobilization.webp', './assets/exercises/cradle-walk-to-forward-lunge.webp', './assets/exercises/palmar-fascia-lacrosse-ball.webp', './assets/exercises/foam-rolling-hip-flexor.webp', './assets/exercises/it-band-foam-rolling.webp', './assets/exercises/neck-tiger-tail.webp', './assets/exercises/bench-t-spine-mobilization.webp', './assets/exercises/quadruped-extension-rotation.webp', './assets/exercises/foam-rolling-thoracic-spine.webp', './assets/exercises/concept-2-rowing-machine.webp', './assets/exercises/bodyweight-jump-squat.webp', './assets/exercises/barbell-thruster.webp'];
const FILES=['./','./index.html','./manifest.json','./styles.css','./progress.css',
  './icons.js','./evidence-registry.js','./moves.js','./move-content.js','./move-content-batch-01.js','./exercises.js','./exercise-ui.js','./knowledge.js','./extra-knowledge.js','./nutrition.js','./library-bridge.js','./storage.js','./plans.js','./poses.js','./backup.js','./train.js','./progress.js','./planner.js','./app.js',
  './assets/icon-180.png','./assets/icon-192.png','./assets/icon-512.png','./assets/mix.webp','./assets/read.webp',
  './assets/curated-licensed/cdc-press.jpg','./assets/curated-licensed/cdc-legpress.jpg','./assets/curated-licensed/dumbbell-romanian-deadlift-dvids.jpg',
  './assets/curated-licensed/pexels-dbrow-29825221.jpg','./assets/curated-licensed/pexels-squat-30500778.jpg','./assets/curated-licensed/pexels-shoulder-34669288.jpg','./assets/curated-licensed/pexels-fly-32695897.jpg','./assets/curated-licensed/pexels-biceps-3763115.jpg','./assets/curated-licensed/pexels-triceps-6243176.jpg','./assets/curated-licensed/pexels-plank-8691940.jpg','./assets/curated-licensed/pexels-treadmill-6455853.jpg','./assets/curated-licensed/pexels-bike-6456142.jpg',
  './assets/starter.webp','./assets/strength.webp','./assets/upper.webp',...POSTERS];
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
    const pathname=new URL(event.request.url).pathname;
    if(pathname.endsWith('.mp4')){
      try{return await fetch(event.request)}catch{return Response.error()}
    }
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

