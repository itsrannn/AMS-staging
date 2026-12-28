const prefix="ams-patrol-"+self.registration.scope+"-"
const cacheName=prefix+"index-D3TIXZyE.js"
const shell=new URL("./",self.registration.scope).href
const files=new Set(["assets/index-WwKumBQk.css","assets/patrol-CVtoKwAD.css","assets/Internal-DNI2aj80.css","assets/CloudPanel-CtnobN0e.css","assets/index-D3TIXZyE.js","assets/StagingWorkspace-BfTLCnaK.js","assets/Tracker-BCQmaocj.js","assets/Patrol-CjztroLa.js","assets/model-DTHx7SlE.js","assets/patrol-ZTVus5f5.js","assets/Internal-B_HPMbT3.js","assets/CloudPanel-CBDlhHTF.js","assets/storage-DV8fFAgj.js","assets/showcase-CQEFxvUP.js","assets/report-7Jnleo1x.js","assets/exceljs.min-BvYtcJy7.js","assets/demo-B3B7uX7t.js","assets/dist-DU8mjiW6.js","assets/html2canvas.esm-DXEQVQnt.js","assets/purify.es-CvZeefXj.js","assets/index.es-CS3Dor88.js","patrol.svg","patrol.webmanifest"].map(path=>new URL(path,shell).href))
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
