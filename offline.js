// Build replaces these literals with a content-derived version and the complete static file list.
const cacheName = "fieldwork-gtm-demo-20a17089598d1b2f";
const files = ["index.html", "app.js", "style.css", "favicon.svg", "desk.zip", "browser-client.js", "desk-worker.js", "runtime/pyodide.mjs", "runtime/pyodide.asm.js", "runtime/pyodide.asm.wasm", "runtime/python_stdlib.zip", "runtime/pyodide-lock.json", "runtime/sqlite3-1.0.0-cp312-cp312-pyodide_2024_0_wasm32.whl"];
self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(files.map(file => new Request(new URL(file,self.registration.scope), {cache:"reload"})));
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys())
      if (name.startsWith("fieldwork-gtm-demo-") && name !== cacheName) await caches.delete(name);
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || !url.href.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    const relative = url.pathname.slice(new URL(self.registration.scope).pathname.length);
    const key = new URL(relative || "index.html", self.registration.scope);
    return (await cache.match(key)) || fetch(event.request);
  })());
});
