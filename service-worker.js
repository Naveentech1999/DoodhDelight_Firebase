const CACHE='doodh-delight-firebase-v26';
const ASSETS=['./','./index.html','./manifest.webmanifest','./assets/nb-doodh-delight-app-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==self.location.origin)return;e.respondWith((async()=>{if(e.request.mode==='navigate'){try{const r=await fetch(e.request,{cache:'no-store'});if(r.ok)caches.open(CACHE).then(c=>c.put(e.request,r.clone()));return r}catch{return (await caches.match(e.request))||caches.match('./index.html')}}const c=await caches.match(e.request);if(c)return c;const r=await fetch(e.request);if(r.ok)caches.open(CACHE).then(x=>x.put(e.request,r.clone()));return r})())});
