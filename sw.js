/* Guarda el juego para usarlo sin internet. Con internet siempre baja la version nueva. */
var CACHE='mi-cuento-v1';
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(['./','index.html'])}))});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){
  var r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).then(function(res){
    if(res.ok){var copy=res.clone();e.waitUntil(caches.open(CACHE).then(function(c){return c.put(r,copy)}))}
    return res;
  }).catch(function(){
    return caches.match(r,{ignoreSearch:true}).then(function(m){return m||(r.mode==='navigate'?caches.match('./'):Response.error())});
  }));
});
