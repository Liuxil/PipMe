const files=["index.html","app.webmanifest","pip-192.png","pip-512.png"]
const prefix='pip-me:'+self.registration.scope+':'
const cacheName=prefix+'bd0ae9572070af88'
const urls=files.map(f=>new URL(f,self.registration.scope).href)
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 await cache.addAll(urls.map(url=>new Request(url,{cache:'reload'})))
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const keys=await caches.keys()
 await Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==cacheName).map(k=>caches.delete(k)))
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url)
 if(event.request.method!=='GET')return
 url.search=''
 const key=url.href===self.registration.scope?urls[0]:url.href
 if(!urls.includes(key))return
 event.respondWith(caches.open(cacheName).then(async c=>(await c.match(key))||fetch(event.request)))
})
