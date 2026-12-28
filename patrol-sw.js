const cacheName="ams-patrol-"+"index-D9nkZPSm.js"
const shell=new URL("./",self.registration.scope).href
const files=new Set(["assets/index-WwKumBQk.css","assets/patrol-CVtoKwAD.css","assets/Internal-DNI2aj80.css","assets/CloudPanel-CtnobN0e.css","assets/index-D9nkZPSm.js","assets/StagingWorkspace-B_a27D38.js","assets/Tracker-BNCvmPsS.js","assets/Patrol-DyKke7I8.js","assets/model-BF_goTN2.js","assets/patrol-ZTVus5f5.js","assets/Internal-CA87-Vk2.js","assets/CloudPanel-DyB6Y3kc.js","assets/storage-2bcIn-5w.js","assets/showcase-guJY8Lhi.js","assets/report-B0_AVXen.js","assets/exceljs.min-C9s8eybv.js","assets/demo-CkKxbsoN.js","assets/dist-DU8mjiW6.js","assets/html2canvas.esm-DXEQVQnt.js","assets/purify.es-CvZeefXj.js","assets/index.es-BdhAqVpc.js","patrol.svg","patrol.webmanifest"].map(path=>new URL(path,shell).href))
self.addEventListener("install",event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 await cache.addAll([shell,...files].map(url=>new Request(url,{cache:"reload"})))
})()))
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith("ams-patrol-")&&key!==cacheName)await caches.delete(key)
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
