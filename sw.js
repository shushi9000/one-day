/* one day – offline + updates.
   Every file is kept under its own hash, so a new build only downloads the files that changed.
   The page itself is always asked from the network first: an update shows up on the next opening. */
const BUILD = '20261209-120539-485971';
const FILES = {
"index.html": "cde9cfff251b",
"manifest.webmanifest": "fcba64c2ae3d",
"assets/player.z.txt": "1906dbcce6fc",
"assets/boy1.z.txt": "a1e2c5d5d519",
"assets/teacher.z.txt": "b66878a12bd9",
"assets/girl4.z.txt": "823d8a32e85f",
"assets/anims.z.txt": "bbaa2b73bbd9",
"assets/girl3.z.txt": "3e3909130224",
"assets/chair.z.txt": "e53e64f6efd8",
"assets/desk.z.txt": "4bb07a01f28a",
"assets/boy6.z.txt": "5af7ba3d96a5",
"assets/girl.z.txt": "1f4c10b44921",
"assets/boy4.z.txt": "d004195bfb1d",
"assets/boy5.z.txt": "c988509ccc5b",
"assets/girl5.z.txt": "57699b3afc33",
"assets/boy2.z.txt": "33500fab76a3",
"assets/girl6.z.txt": "f03d4e011295",
"assets/boy3.z.txt": "5bf27d2a03e6",
"assets/girl1.z.txt": "b0c1f97c2b91",
"assets/girl2.z.txt": "3f46529ce1cd",
"assets/boy7.z.txt": "f04443fbf7c9",
"assets/room.z.txt": "7d5b026ae081",
"assets/girl7.z.txt": "506b16633b27",
"assets/sfx/boyLaugh.mp3": "c172834cc4c8",
"assets/sfx/atmos.mp3": "2f29af411979",
"assets/sfx/beat.mp3": "f894218df6f2",
"assets/sfx/hall.mp3": "5582eed545ec",
"assets/sfx/whisper.mp3": "5834069803ed",
"assets/sfx/yard.mp3": "10a7d4d1d057",
"assets/sfx/class.mp3": "8755ec56d3ec",
"assets/sfx/drone.mp3": "c9bc78c03cd1",
"assets/sfx/jump.mp3": "a391c42eeab2",
"assets/sfx/hum.mp3": "890780fea420",
"assets/sfx/laughGroup.mp3": "c41c2708a3f0",
"assets/sfx/hit.mp3": "ae56469933bf",
"assets/sfx/shutter.mp3": "e8c2e74880a0",
"assets/sfx/vibrate.mp3": "22e2b36ab5ea",
"assets/sfx/wind.mp3": "6eb46957ea58",
"assets/sfx/creak.mp3": "18d418caf2ce",
"assets/sfx/fall.mp3": "4f17ab83377b",
"assets/sfx/breath.mp3": "f0b7a85bec8a",
"assets/sfx/run.mp3": "50fc69065a4d",
"assets/sfx/giggle.mp3": "7dbdee1e5aa5",
"assets/sfx/punch.mp3": "8b4cec857ee0",
"assets/sfx/tinnitus.mp3": "e0997d3f14de",
"assets/sfx/heartL.mp3": "4fc4d1804a13",
"icons/maskable-512.png": "cb5319fdb5c8",
"icons/icon-192.png": "bc10d67077ce",
"icons/apple-touch-icon.png": "19c9b9084ed6",
"icons/favicon-32.png": "56c8b9ee7c4d",
"icons/icon-512.png": "39de525309cd",
"vendor/three-bundle.js": "ff468c0ab094"
};
const CACHE = 'one-day-files';
const keyOf = (path) => new URL(path + '?h=' + FILES[path], self.registration.scope).href;
const pathOf = (url) => { const u = new URL(url), s = new URL(self.registration.scope); if (u.origin !== s.origin || !u.pathname.startsWith(s.pathname)) return null; const p = u.pathname.slice(s.pathname.length); return p === '' ? 'index.html' : p; };

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    const want = Object.keys(FILES);
    // a few at a time: models are big and phones are slow
    for (let i = 0; i < want.length; i += 4) {
      await Promise.all(want.slice(i, i + 4).map(async (p) => {
        const k = keyOf(p); if (await c.match(k)) return;
        try { const r = await fetch(new URL(p + '?h=' + FILES[p], self.registration.scope).href, { cache: 'no-store' }); if (r.ok) await c.put(k, r); } catch (err) {}
      }));
    }
    self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE), keep = new Set(Object.keys(FILES).map(keyOf));
    for (const r of await c.keys()) if (!keep.has(r.url)) await c.delete(r);
    for (const n of await caches.keys()) if (n !== CACHE) await caches.delete(n);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request; if (req.method !== 'GET') return;
  const p = pathOf(req.url);
  if (req.mode === 'navigate' || p === 'index.html') {
    // newest page from the network (past any CDN copy); the saved one when offline
    e.respondWith((async () => {
      try {
        const r = await fetch(new URL('index.html?t=' + Date.now(), self.registration.scope).href, { cache: 'no-store' });
        if (r.ok) return r;
      } catch (err) {}
      const c = await caches.open(CACHE); return (FILES['index.html'] && await c.match(keyOf('index.html'))) || Response.error();
    })());
    return;
  }
  if (p && FILES[p]) {
    e.respondWith((async () => {
      const c = await caches.open(CACHE), k = keyOf(p), hit = await c.match(k); if (hit) return hit;
      const r = await fetch(new URL(p + '?h=' + FILES[p], self.registration.scope).href);
      if (r.ok) try { await c.put(k, r.clone()); } catch (err) {}
      return r;
    })());
  }
});
