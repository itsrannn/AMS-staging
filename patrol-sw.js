const prefix="ams-patrol-"+self.registration.scope+"-"
const cacheName=prefix+"index-BpgIqzXy.js"
const shell=new URL("./",self.registration.scope).href
const files=new Set(["assets/index-Da8Wq2d-.css","assets/Tracker-DlyC3Ln5.css","assets/patrol-CVtoKwAD.css","assets/Internal-DNI2aj80.css","assets/CloudPanel-CtnobN0e.css","assets/index-BpgIqzXy.js","assets/StagingWorkspace-BhbwhscW.js","assets/Tracker-BYGV2cY3.js","assets/Patrol-31sVUZto.js","assets/chevron-right-IM5Wn87c.js","assets/patrol-ZTVus5f5.js","assets/Internal-C1OPRXO8.js","assets/CloudPanel-DXKzIZI2.js","assets/storage-vHsKAfwH.js","assets/model-xjbVB7O4.js","assets/showcase-8nKfPByB.js","assets/report-BljhT0yl.js","assets/exceljs.min-C528cJde.js","assets/demo-C2y0EpFK.js","assets/dist-DU8mjiW6.js","assets/html2canvas.esm-DXEQVQnt.js","assets/purify.es-CvZeefXj.js","assets/index.es-CJgLGYKP.js","patrol.svg","patrol.webmanifest"].map(path=>new URL(path,shell).href))
self.addEventListener("install",event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 await cache.addAll([shell,...files].map(url=>new Request(url,{cache:"reload"})))
})()))
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==cacheName)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener("fetch",event=>{
 const req=event.request
 if(req.method!=="GET")return
 if(req.mode==="navigate"&&new URL(req.url).pathname===new URL(shell).pathname){
  event.respondWith(fetch(req).catch(async()=>await (await caches.open(cacheName)).match(shell)||Response.error()))
 }else if(files.has(req.url)){
  event.respondWith((async()=>await (await caches.open(cacheName)).match(req.url)||fetch(req))())
 }
})
