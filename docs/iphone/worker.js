'use strict';
// Cache just this edition's static game files. No personal data, documents or API traffic.
const tag='yaya-iphone-f21c32acac12d8', files=["actors.js", "audio.js", "breakfast.js", "clay.js", "food.js", "game.js", "garden.css", "gestures.js", "icon.png", "index.html", "install.js", "kitchen.js", "landscapes.js", "library.js", "manifest.webmanifest", "meals.js", "music.js", "narration.js", "progress.js", "rooms.js", "stage.js", "stories.js", "together.js", "touch.png", "toys.js", "vendor/NOTICES.txt", "vendor/three-LICENSE.txt", "vendor/three.min.js", "words.js"];
const base=self.registration.scope;
const keys=files.map(p=>new URL(p,base).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(tag);
 for(const key of keys){
   const res=await fetch(key,{credentials:'same-origin',redirect:'error',cache:'no-store'});
   if(!res.ok||res.type!=='basic'||(res.headers.get('Content-Type')?.includes('text/html')&&!key.endsWith('index.html')))throw Error('Not a game asset');
   await cache.put(key,res);
 }
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('yaya-iphone-')&&k!==tag)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||req.headers.has('Range'))return;
 const key=req.url===base?base+'index.html':req.url;
 if(!keys.includes(key))return;
 event.respondWith(caches.open(tag).then(c=>c.match(key)).then(r=>r||fetch(req)));
});
