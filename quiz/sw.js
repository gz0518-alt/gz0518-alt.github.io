const C='bear-quiz-Tv9mDF73-isle1',F=['./','./index.html','./cubic.woff2','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bear-quiz-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 if(q.mode==='navigate')e.respondWith(Promise.race([fetch(q).then(r=>r.ok?r:Promise.reject()),new Promise((_,n)=>setTimeout(n,3000))]).catch(()=>caches.match('./index.html').then(r=>r||fetch(q))));
 else e.respondWith(caches.match(q,{ignoreSearch:true}).then(r=>r||fetch(q)))});
