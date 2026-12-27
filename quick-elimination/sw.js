/*
 * Quick Elimination service worker: the app shell, offline. Adapted from TTePub's.
 *
 * www.labrarf.com is one origin for every app on the site. This worker is registered with
 * scope /quick-elimination/, and every cache it creates or deletes starts with
 * "quick-elimination-".
 *
 * Music is left out of the install: it is large and optional. The page itself keeps each
 * track it has played in "quick-elimination-music" (see src/app/tracks.ts), which lasts
 * across deploys and is read from there first.
 *
 * The page registers it as `sw.js?v=<commit>`, the SHA the build stamps into index.html, so
 * each deploy installs a new worker with its own cache. Pages are fetched from the network
 * first; the cache is only the fallback with no network. A new worker takes over at once:
 * the app is a single bundle, so there is nothing to swap under a running page.
 */

/**
 * KILL SWITCH: flip to `true`, commit, `npm run deploy`. Every installed copy then deletes
 * its caches and unregisters on its next visit.
 */
const KILL_SWITCH = false;

const PREFIX = "quick-elimination-";
const BUILD = new URL(self.location.href).searchParams.get("v") || "dev";
const SHELL = `${PREFIX}shell-${BUILD}`;
/** Filled and pruned by the page, not here. */
const MUSIC = `${PREFIX}music`;

/** Files the app needs offline that index.html's asset names don't cover. */
const EXTRAS = [
  "./manifest.webmanifest",
  "./favicon-32.png",
  "./icon-192.png",
  "./icon-512.png",
  "./apple-touch-icon.png",
];

/** Delete this app's caches, except `keep`, and nothing else on the origin. */
async function dropCaches(...keep) {
  const names = await caches.keys();
  await Promise.all(names.filter((n) => n.startsWith(PREFIX) && !keep.includes(n)).map((n) => caches.delete(n)));
}

/**
 * Store an index.html as the offline shell only if it is this worker's build. After a deploy
 * the old worker sees the new HTML (and the new worker may see the old, from the CDN), and
 * GitHub Pages can serve an error page mid-deploy. Returns the HTML if stored.
 */
async function cacheShell(res) {
  if (!res.ok) return;
  const html = await res.text();
  if (html.match(/<meta name="quick-elimination-build" content="([^"]+)"/)?.[1] !== BUILD) return;
  const cache = await caches.open(SHELL);
  await cache.put("./", new Response(html, { headers: res.headers }));
  return html;
}

/** Every "assets/…" path a text file names (index.html, the script, the stylesheet). */
function assetRefs(text) {
  return [...text.matchAll(/assets\/[^"'`)\s?#]+/g)].map((m) => `./${m[0]}`);
}

/**
 * Cache the whole app. Any failure rejects the install, so a half-filled cache never
 * replaces a working one; the browser tries again on a later visit.
 */
async function precache() {
  const html = await cacheShell(await fetch("./", { cache: "reload" }));
  if (!html) throw new Error("The page is not this build");
  const cache = await caches.open(SHELL);
  // The stylesheet names the fonts, so scripts and styles are read for more names.
  const queue = assetRefs(html);
  const seen = new Set();
  while (queue.length) {
    const url = queue.shift();
    if (seen.has(url) || url.endsWith(".m4a")) continue;
    seen.add(url);
    const res = await fetch(url);
    if (!res.ok) throw new Error(`${url}: ${res.status}`);
    await cache.put(url, res.clone());
    if (/\.(js|css)$/.test(url)) queue.push(...assetRefs(await res.text()));
  }
  await cache.addAll(EXTRAS);
}

self.addEventListener("install", (e) => {
  e.waitUntil((KILL_SWITCH ? Promise.resolve() : precache()).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) =>
  e.waitUntil(
    (async () => {
      if (KILL_SWITCH) {
        await dropCaches();
        await self.registration.unregister();
        return;
      }
      await dropCaches(SHELL, MUSIC);
      await self.clients.claim();
    })(),
  ),
);

self.addEventListener("fetch", (e) => {
  if (KILL_SWITCH) return; // answer nothing: every request goes to the network
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || !url.href.startsWith(self.registration.scope)) return;

  // version.json is how a deploy is verified: never from a cache.
  if (url.pathname.endsWith("/version.json")) return;

  // Pages: network first, revalidated, so the browser's HTTP cache can't hand back an old one.
  if (req.mode === "navigate") {
    e.respondWith(
      (async () => {
        try {
          const res = await fetch(req.url, { cache: "no-cache" });
          e.waitUntil(cacheShell(res.clone()).catch(() => {}));
          return res;
        } catch {
          const cache = await caches.open(SHELL);
          return (await cache.match("./")) ?? Response.error();
        }
      })(),
    );
    return;
  }

  // Hashed build assets never change, so the cache is correct. Everything else asks the
  // network first and falls back to the cache.
  e.respondWith(
    (async () => {
      const cache = await caches.open(SHELL);
      const cached = () => cache.match(req, { ignoreVary: true });
      if (url.pathname.includes("/assets/")) return (await cached()) ?? fetch(req);
      try {
        return await fetch(req);
      } catch {
        return (await cached()) ?? Response.error();
      }
    })(),
  );
});
