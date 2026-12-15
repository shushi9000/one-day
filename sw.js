/* one day – offline + updates.
   Every file is kept under its own hash, so a new build only downloads the files that changed.
   The page itself is always asked from the network first: an update shows up on the next opening. */
const BUILD = '20261215-194118-731e77';
const FILES = {
"index.html": "64994b13c971",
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
"assets/sfx/vo_B05.mp3": "e6c1a283e877",
"assets/sfx/vo_D02m.mp3": "ccc383c8c8b5",
"assets/sfx/vo_T02.mp3": "342270131c18",
"assets/sfx/vo_T15.mp3": "1513d205e886",
"assets/sfx/boyLaugh.mp3": "c172834cc4c8",
"assets/sfx/atmos.mp3": "2f29af411979",
"assets/sfx/vo_B20f.mp3": "41dc28b90169",
"assets/sfx/vo_T03.mp3": "640f88ac75e8",
"assets/sfx/vo_B03.mp3": "8c95611d9e1f",
"assets/sfx/vo_D07f.mp3": "0a758c25f890",
"assets/sfx/vo_C04m.mp3": "1cdac7ace771",
"assets/sfx/beat.mp3": "f894218df6f2",
"assets/sfx/vo_B02.mp3": "b52afe8a1979",
"assets/sfx/hall.mp3": "5582eed545ec",
"assets/sfx/vo_D03m.mp3": "f35ffbed80fc",
"assets/sfx/vo_T16.mp3": "a12747a8302c",
"assets/sfx/vo_E02m.mp3": "3471d1f8ea24",
"assets/sfx/vo_B01.mp3": "9b01bb226743",
"assets/sfx/vo_H3f.mp3": "c4e7463fc674",
"assets/sfx/whisper.mp3": "5834069803ed",
"assets/sfx/yard.mp3": "10a7d4d1d057",
"assets/sfx/vo_N4.mp3": "e50239fc211b",
"assets/sfx/class.mp3": "8755ec56d3ec",
"assets/sfx/drone.mp3": "c9bc78c03cd1",
"assets/sfx/vo_C03f.mp3": "9d8db46424f1",
"assets/sfx/vo_D03f.mp3": "236b6fd6ca69",
"assets/sfx/vo_T09.mp3": "38ed4ff9b0dd",
"assets/sfx/vo_C05m.mp3": "9ebea0d22a85",
"assets/sfx/vo_H5f.mp3": "e9646865b42b",
"assets/sfx/jump.mp3": "a391c42eeab2",
"assets/sfx/vo_T07.mp3": "96aa598c563a",
"assets/sfx/vo_N1.mp3": "bdcdf0d59655",
"assets/sfx/vo_T12.mp3": "214fbd384efa",
"assets/sfx/vo_E01f.mp3": "6b9816bdd060",
"assets/sfx/vo_N3.mp3": "ef3b43d4ac35",
"assets/sfx/exitfx.mp3": "49ea86ff845d",
"assets/sfx/vo_T11.mp3": "0d8cd3c981e4",
"assets/sfx/vo_C01.mp3": "8e283cb0bc50",
"assets/sfx/hum.mp3": "890780fea420",
"assets/sfx/vo_N5.mp3": "43212844b58b",
"assets/sfx/vo_T10.mp3": "c18ea057673a",
"assets/sfx/vo_D01m.mp3": "680c06a5d97e",
"assets/sfx/vo_T06.mp3": "2afc0b5407fe",
"assets/sfx/laughGroup.mp3": "c41c2708a3f0",
"assets/sfx/menu.mp3": "74b13c7661a3",
"assets/sfx/vo_D04m.mp3": "daf891a8b768",
"assets/sfx/vo_T08.mp3": "c6db31ec92db",
"assets/sfx/vo_C05f.mp3": "749b5db17b4e",
"assets/sfx/vo_B19m.mp3": "bb46e40f48d2",
"assets/sfx/hit.mp3": "ae56469933bf",
"assets/sfx/vo_A03.mp3": "869e57bd348c",
"assets/sfx/vo_D08f.mp3": "241ae801326f",
"assets/sfx/vo_T04.mp3": "8857592d4e40",
"assets/sfx/vo_D06m.mp3": "67fbf78fe6a7",
"assets/sfx/shutter.mp3": "e8c2e74880a0",
"assets/sfx/vibrate.mp3": "22e2b36ab5ea",
"assets/sfx/vo_B18.mp3": "4257b832bdb4",
"assets/sfx/vo_D04f.mp3": "4f58ec9c68cc",
"assets/sfx/vo_D02f.mp3": "6046074f8238",
"assets/sfx/vo_N2.mp3": "66cf111c3d96",
"assets/sfx/vo_C03m.mp3": "e66bdc72169f",
"assets/sfx/wind.mp3": "6eb46957ea58",
"assets/sfx/vo_T01.mp3": "ab965d59cfb1",
"assets/sfx/vo_C02f.mp3": "71805b2e10f6",
"assets/sfx/creak.mp3": "18d418caf2ce",
"assets/sfx/vo_H6m.mp3": "ba2df24a1125",
"assets/sfx/vo_A01m.mp3": "6a57ea0c1089",
"assets/sfx/vo_C07.mp3": "cf75a2c73b65",
"assets/sfx/fall.mp3": "4f17ab83377b",
"assets/sfx/breath.mp3": "f0b7a85bec8a",
"assets/sfx/vo_D05f.mp3": "2e8fe0c731a1",
"assets/sfx/vo_B20m.mp3": "0df6eaaf432d",
"assets/sfx/vo_C04f.mp3": "767e93b3c459",
"assets/sfx/run.mp3": "50fc69065a4d",
"assets/sfx/vo_C02m.mp3": "a76ac919aa95",
"assets/sfx/vo_A02f.mp3": "07da90f332ac",
"assets/sfx/vo_T13.mp3": "e0a529282c91",
"assets/sfx/giggle.mp3": "7dbdee1e5aa5",
"assets/sfx/punch.mp3": "8b4cec857ee0",
"assets/sfx/vo_A04f.mp3": "a659bf4e10f3",
"assets/sfx/vo_N6.mp3": "bc32db90f97f",
"assets/sfx/vo_H4m.mp3": "905ef5b30d58",
"assets/sfx/vo_D01f.mp3": "b14d222604ce",
"assets/sfx/vo_T14.mp3": "489c940a4514",
"assets/sfx/vo_T05.mp3": "748553a6ffe6",
"assets/sfx/vo_H1f.mp3": "c2c9c901d923",
"assets/sfx/vo_H2m.mp3": "a877c52d1bd4",
"assets/sfx/vo_B04.mp3": "72f57efb3027",
"assets/sfx/tinnitus.mp3": "e0997d3f14de",
"assets/sfx/vo_C06.mp3": "d5548e8f11f1",
"assets/sfx/heartL.mp3": "4fc4d1804a13",
"assets/sfx/vo_B19f.mp3": "69d8dc6e14d1",
"icons/maskable-512.png": "06c45a30976b",
"icons/icon-192.png": "5e8d18655f65",
"icons/apple-touch-icon.png": "a9bc4fa5dfb2",
"icons/favicon-32.png": "8d264111d2a1",
"icons/icon-512.png": "78af43e4b99f",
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
      const c = await caches.open(CACHE), k = keyOf(p), hit = await c.match(k); if (hit) return ranged(req, hit);
      const r = await fetch(new URL(p + '?h=' + FILES[p], self.registration.scope).href);
      if (r.ok) { try { await c.put(k, r.clone()); } catch (err) {} return ranged(req, r); }
      return r;
    })());
  }
});

// <audio> asks for byte ranges, and Safari plays nothing unless it gets a 206 back (the menu music, the exit sound)
async function ranged(req, res) {
  const range = req.headers.get('range'); if (!range || res.status !== 200) return res;
  const m = /^bytes=(\d*)-(\d*)$/.exec(range.trim()); if (!m) return res;
  const buf = await res.arrayBuffer(), size = buf.byteLength;
  let start = m[1] === '' ? Math.max(0, size - Number(m[2])) : Number(m[1]), end = m[1] === '' || m[2] === '' ? size - 1 : Math.min(Number(m[2]), size - 1);
  if (start >= size || start > end) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + size } });
  return new Response(buf.slice(start, end + 1), { status: 206, statusText: 'Partial Content', headers: {
    'Content-Type': res.headers.get('Content-Type') || 'audio/mpeg', 'Content-Range': 'bytes ' + start + '-' + end + '/' + size,
    'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes' } });
}
