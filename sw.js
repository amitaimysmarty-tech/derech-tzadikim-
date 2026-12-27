var C="dt-v1";
self.addEventListener("install",function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(["./","data.json","geo.json","places.json","prayers.json","cal.json","ded.json","tehillim.json","tikkun.json","world.json"])}))});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim())});
self.addEventListener("fetch",function(e){var r=e.request,u=new URL(r.url);if(r.method!=="GET"||u.origin!==location.origin)return;
  e.respondWith(fetch(r).then(function(x){if(x.ok&&x.status===200){var y=x.clone();e.waitUntil(caches.open(C).then(function(c){return c.put(r,y)}).catch(function(){}))}return x},function(){return caches.match(r,{ignoreSearch:true}).then(function(m){return m||(r.mode==="navigate"?caches.match("./"):Response.error())})}))});
