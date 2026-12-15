/* OrthodoxCalendar service worker: offline page and fonts.
   Put this file next to index.html. Bump V to clear old caches after a big release. */
const V = 'orthodoxcalendar-v1';
const CORE = ['./', './index.html', './favicon.svg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== V).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  const fonts = u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com';

  // The page: network first (so updates arrive), cache when offline.
  if (r.mode === 'navigate') {
    e.respondWith(
      fetch(r)
        .then(res => { if (res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); } return res; })
        .catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match('./index.html')))
    );
    return;
  }

  // Own files and Google Fonts: cache first, refresh in the background.
  if (fonts || u.origin === self.location.origin) {
    e.respondWith(
      caches.open(V).then(async c => {
        const hit = await c.match(r);
        const net = fetch(r)
          .then(res => { if (res && (res.ok || res.type === 'opaque')) c.put(r, res.clone()); return res; })
          .catch(() => hit || Response.error());
        return hit || net;
      })
    );
  }
});

// The page asks to cache the font stylesheets it uses, together with the font files they point to.
self.addEventListener('message', e => {
  if (e.data && e.data.type === 'cache') e.waitUntil(warm(e.data.urls || []));
});

async function warm(urls) {
  const c = await caches.open(V);
  for (const url of urls) {
    try {
      const res = await fetch(url, { mode: 'cors' });
      if (!res.ok) continue;
      const css = await res.clone().text();
      await c.put(url, res);
      const files = [...css.matchAll(/url\((https:[^)]+)\)/g)].map(m => m[1]);
      await Promise.all(files.map(async f => {
        try {
          if (!(await c.match(f))) {
            const fr = await fetch(f, { mode: 'cors' });
            if (fr.ok) await c.put(f, fr);
          }
        } catch (_) {}
      }));
    } catch (_) {}
  }
}
