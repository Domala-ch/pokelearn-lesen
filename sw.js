// PokeLearn opens from the device: the page and its small files come out of this cache at once, also without a connection.
// The newest page is fetched in the background each time and used from the next opening on (the page itself notices a new
// version within seconds, see APPV in index.html, and reloads when nothing is in progress).
// Left alone on purpose: version.txt, the voice and reading models (they keep their own copies), card photos, recordings,
// Claude, GitHub – everything that is not listed here goes straight to the network.
const C = "pokelearn-app-1", ROOT = new URL("./", self.location).href, PAGE = ROOT + "index.html";
const ok = r => r && r.status === 200 && r.type === "basic";
const page = async () => { const c = await caches.open(C), r = await fetch(PAGE, { cache: "no-cache" }); if (ok(r) && /<\/html>\s*$/.test(await r.clone().text())) await c.put(PAGE, r.clone()); return r };
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil((async () => { const c = await caches.open(C); await page(); await Promise.all(["fonts/fredoka.woff2", "fonts/nunito.woff2", "icons/icon-180.png", "manifest.webmanifest"].map(f => c.add(ROOT + f).catch(() => {}))) })()) });
self.addEventListener("activate", e => e.waitUntil((async () => { for (const k of await caches.keys()) if (/^pokelearn-app-/.test(k) && k !== C) await caches.delete(k); await self.clients.claim() })()));
self.addEventListener("fetch", e => {
  const q = e.request; if (q.method !== "GET" || q.headers.has("range")) return;
  const u = new URL(q.url); if (!u.href.startsWith(ROOT)) return;
  const p = u.href.slice(ROOT.length).split("?")[0];
  // the page itself (also with a set-up link behind the «?»; the page reads that on its own)
  if (q.mode === "navigate") { if (p !== "" && p !== "index.html") return;
    e.respondWith((async () => { const hit = await caches.match(PAGE, { cacheName: C }); const net = page(); if (hit) { e.waitUntil(net.catch(() => {})); return hit } return net })()); return }
  // files that carry their version in the address, and files that never change: once is enough
  const fixed = /^(fonts|icons)\//.test(p) || (/^(tutor|voice)\/[^/]+\.js$/.test(p) && u.searchParams.has("v"));
  // files that do change now and then: the copy at once, a fresh one for next time
  const soon = /^cards\/[^?]*\.json$/.test(p) || /^tutor\/.*\.(jpg|png|json)$/.test(p) || p === "manifest.webmanifest";
  if (!fixed && !soon) return;
  e.respondWith((async () => { const c = await caches.open(C), hit = await c.match(q);
    const get = async () => { const r = await fetch(q, soon ? { cache: "no-cache" } : undefined); if (ok(r)) { await c.put(q, r.clone());
      if (fixed && u.search) for (const k of await c.keys()) { const o = new URL(k.url); if (o.pathname === u.pathname && o.search !== u.search) await c.delete(k) } } return r };
    if (hit) { if (soon) e.waitUntil(get().catch(() => {})); return hit } return get() })());
});
