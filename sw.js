/* Coach Ahmed: opens the app without internet.
   Keeps a copy on the phone of the page, the Firebase code and the fonts. No client data is kept
   here: that lives in the app's own database (see index.html). The app also works without this file. */
const CACHE='coach-v2';
const SDK='https://www.gstatic.com/firebasejs/10.12.2/'; /* same version as FB_SDK in index.html */
const FONTS='https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Barlow:wght@400;500;600;700&display=swap';
const good=r=>r&&r.ok&&!r.redirected;
const keep=async(key,r)=>{if(good(r))await(await caches.open(CACHE)).put(key,r.clone());return r};

self.addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await caches.open(CACHE);
  /* the page and Firebase must all be here, otherwise the install is tried again next time */
  await Promise.all([
    c.add(new Request('./',{cache:'reload'})),
    ...['firebase-app-compat.js','firebase-auth-compat.js','firebase-firestore-compat.js'].map(f=>c.add(new Request(SDK+f,{mode:'cors'})).catch(async()=>c.put(SDK+f,await fetch(SDK+f,{mode:'no-cors'}))))
  ]);
  try{
    const r=await fetch(FONTS,{mode:'cors'}),css=await r.clone().text();
    if(good(r)){await c.put(FONTS,r);await Promise.all([...css.matchAll(/url\((https:[^)]+)\)/g)].map(m=>c.add(new Request(m[1],{mode:'cors'})).catch(()=>{})))}
  }catch(x){}
  self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith('coach-')&&k!==CACHE)await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'&&u.origin===location.origin){
    /* the copy opens at once; the newest page is fetched behind it and used the next time */
    const key=u.origin+u.pathname;
    const net=(async()=>{
      const old=await caches.match(key),was=old&&await old.text(),r=await fetch(q,{cache:'no-cache'});
      if(good(r)){const now=await r.clone().text();if(now!==was){await keep(key,r);if(was){await new Promise(f=>setTimeout(f,1500));for(const c of await self.clients.matchAll())c.postMessage('new-page')}}}
      return r;
    })();
    e.waitUntil(net.catch(()=>{}));
    e.respondWith((async()=>await caches.match(key)||net.catch(async x=>{const c=await caches.match('./');if(c)return c;throw x}))());
    return;
  }
  /* these files never change: copy first */
  if(q.url.startsWith(SDK)||u.host==='fonts.googleapis.com'||u.host==='fonts.gstatic.com')
    e.respondWith((async()=>await caches.match(q.url)||keep(q.url,await fetch(q.url,{mode:'cors',credentials:'omit'})))());
});
