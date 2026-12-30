const prefix='ai-studio-creative-'
const cacheName=prefix+'b974d883ab917545'
const files=["./","index.html","app.webmanifest","app.js","create.css","studio.svg","wave.svg","doubao.svg","qwen.svg","deepseek.svg","LICENSE.txt","icon-180.png","icon-192.png","icon-512.png"]
self.addEventListener('install',event=>event.waitUntil(
 caches.open(cacheName).then(c=>c.addAll(files.map(file=>new Request(new URL(file,self.registration.scope),{cache:'reload'}))))
))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==cacheName)await caches.delete(name)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url)
 if(event.request.method!=='GET'||!url.href.startsWith(self.registration.scope))return
 if(!files.includes(url.href.slice(self.registration.scope.length)||'./'))return
 event.respondWith(caches.open(cacheName).then(async c=>(await c.match(event.request))||fetch(event.request)))
})
