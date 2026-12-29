const prefix="ams-patrol-"+self.registration.scope+"-"
const cacheName=prefix+"index-CMkHP6lX.js"
const shell=new URL("./",self.registration.scope).href
const files=new Set(["assets/index-DYo7o5lw.css","assets/Tracker-DlyC3Ln5.css","assets/patrol-CVtoKwAD.css","assets/Internal-DNI2aj80.css","assets/CloudPanel-CtnobN0e.css","assets/index-CMkHP6lX.js","assets/StagingWorkspace-eW3_gQj-.js","assets/Tracker-Dv6CgGDh.js","assets/Patrol-CUv0b3st.js","assets/model-Cd-AXw7u.js","assets/patrol-ZTVus5f5.js","assets/Internal-BSL5yYyO.js","assets/CloudPanel-DcOGFJzJ.js","assets/storage-AMTe5-e3.js","assets/showcase-DHGZq9P7.js","assets/report-Cpk-gyMe.js","assets/exceljs.min-DjplSJzw.js","assets/demo-BR-KYeGA.js","assets/dist-DU8mjiW6.js","assets/html2canvas.esm-DXEQVQnt.js","assets/purify.es-CvZeefXj.js","assets/index.es-CON6O5Fx.js","patrol.svg","patrol.webmanifest"].map(path=>new URL(path,shell).href))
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
