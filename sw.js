// 저장해 둔 화면을 바로 보여주고, 인터넷이 되면 뒤에서 새 버전을 받아 다음 실행 때 쓴다.
const CACHE='color-reaction-1';
const FILES=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('color-reaction-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const q=e.request;
 if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 const key=q.mode==='navigate'?'./':q;
 const fresh=fetch(q.mode==='navigate'?'./':q,{cache:'no-cache'}).then(async r=>{if(r.ok)await(await caches.open(CACHE)).put(key,r.clone());return r});
 e.waitUntil(fresh.catch(()=>{}));
 e.respondWith(caches.match(key).then(hit=>hit||fresh));
});
