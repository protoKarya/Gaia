/* MEITOU protein · emitted from RNA petals/gaia-sw.ts · do not hand-edit */
"use strict";
(() => {
  // shim:amalgam-shim
  function register(id, api) {
    const w = window;
    if (!w.GaiaAmalgam || !w.GaiaAmalgam.register) {
      console.warn("[emit] GaiaAmalgam missing for", id);
      return { ok: false, err: "no-bus" };
    }
    api.rna = true;
    api.emit = true;
    return w.GaiaAmalgam.register(id, api);
  }

  // src/petals/gaia-sw.ts
  var CACHE = "gaia-v1";
  var ASSETS = ["/sense", "/talk", "/spacedock", "/outer-face", "/manifest.json"];
  self.addEventListener("install", (e) => {
    e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)));
    self.skipWaiting();
  });
  self.addEventListener("activate", (e) => {
    e.waitUntil(clients.claim());
  });
  self.addEventListener("fetch", (e) => {
    e.respondWith(
      fetch(e.request).then((r) => {
        if (r.ok) {
          const clone = r.clone();
          caches.open(CACHE).then((c) => c.put(e.request, clone));
        }
        return r;
      }).catch(() => caches.match(e.request))
    );
  });
  self.addEventListener("sync", (e) => {
    if (e.tag === "gaia-pulse") {
      e.waitUntil(fetch("/api/iphone/ingest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ gate: "southGate", type: "bg-sync", ts: (/* @__PURE__ */ new Date()).toISOString() })
      }).catch(() => {
      }));
    }
  });
  try {
    register("gaia-sw", { rna: true, v: 1, kind: "worker" });
  } catch (e) {
  }
})();
