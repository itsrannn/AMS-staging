const prefix="ams-patrol-"+self.registration.scope+"-"
const cacheName=prefix+"index-DGvEoxfc.js"
const shell=new URL("./",self.registration.scope).href
const files=new Set(["assets/index-Da8Wq2d-.css","assets/Tracker-DlyC3Ln5.css","assets/patrol-CVtoKwAD.css","assets/Internal-DNI2aj80.css","assets/CloudPanel-CGnAg0B9.css","assets/index-DGvEoxfc.js","assets/StagingWorkspace-DBXy54qn.js","assets/Tracker-k_WD4rCv.js","assets/Patrol-D7zgaPuD.js","assets/chevron-right-B6UcD0N4.js","assets/patrol-ZTVus5f5.js","assets/Internal-BArV4Nd6.js","assets/CloudPanel-C_stMe5T.js","assets/storage-XfOvuyae.js","assets/model-xjbVB7O4.js","assets/showcase-B8q5hRrd.js","assets/report-CVipsMnU.js","assets/exceljs.min-CHza-Aki.js","assets/demo-DIVw6LJn.js","assets/dist-DU8mjiW6.js","assets/html2canvas.esm-DXEQVQnt.js","assets/purify.es-CvZeefXj.js","assets/index.es-DVNpk7e_.js","patrol.svg","patrol.webmanifest"].map(path=>new URL(path,shell).href))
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
