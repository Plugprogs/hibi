const cacheName='hibi-japanese-v20'
const files=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./audio.js?v=8',
  './kanji-data.js','./kanji-usage.js','./handwriting.js','./kanji.js','./word-audio.js?v=8',...Array.from({length:36},(_,i)=>'./speech/'+i+'.js')]
self.addEventListener('install', event=>{
  event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(files)).then(()=>self.skipWaiting()))
})
self.addEventListener('activate', event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('hibi-japanese-')&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))
})
self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url)
  if(event.request.method!=='GET'||!url.href.startsWith(self.registration.scope)||url.searchParams.has('code')||url.searchParams.has('state'))return
  const path='./'+url.pathname.slice(new URL(self.registration.scope).pathname.length)+(/\/(word-)?audio\.js$/.test(url.pathname)?url.search:'')
  if(!files.includes(path))return
  event.respondWith((async()=>{
    const cache=await caches.open(cacheName)
    if(path.startsWith('./speech/')||path.startsWith('./word-audio.js?')||path.startsWith('./audio.js?')){
      const stored=await cache.match(path)
      if(stored)return stored
    }
    try{
      const response=await fetch(event.request)
      if(response.ok){
        await cache.put(path,response.clone())
        return response
      }
      return await cache.match(path)||response
    }catch{
      return await cache.match(path)||Response.error()
    }
  })())
})
