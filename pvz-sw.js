self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let p={};try{p=e.data?.json()||{}}catch{};e.waitUntil(self.registration.showNotification(p.title||'Табель ПВЗ',{body:p.body||'Проверь выплаты в табеле',tag:p.tag||'pvz-payment',icon:new URL('icon-192.png',self.registration.scope).href,data:{url:self.registration.scope}}));});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil((async()=>{const target=self.registration.scope;for(const c of await self.clients.matchAll({type:'window',includeUncontrolled:true})){if(c.url.startsWith(target)&&'focus'in c)return c.focus()}return self.clients.openWindow(target)})());});
