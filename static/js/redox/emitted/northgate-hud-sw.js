/* MEITOU protein · emitted from RNA petals/northgate-hud-sw.ts · do not hand-edit */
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

  // src/petals/northgate-hud-sw.ts
  var CACHE_NAME = "gaia-klein-v259";
  var NULL_CACHE = "gaia-null-v259";
  var SKELETON_BONES = [
    "/data/cross-fold-null-259.json",
    "/data/thymus-self-image.json",
    "/data/solar-system-259.json",
    "/data/redox-259-full-profile.json",
    "/data/hardware-census-259.json",
    "/data/polymerase-scan-259.json",
    "/data/left-eye-ingestion-259.json",
    "/data/ouroboros-trefoil-259.json",
    "/data/zk-seed-taxonomy-259.json",
    "/data/walkable-surface-259.json",
    "/data/nerve-race-259.json"
  ];
  var CORE_SHELL = [
    "/",
    "/index.html",
    "/app.webmanifest",
    "/gaia-seed.json",
    "/js/boot.js",
    "/js/gaia-globe-core.js",
    "/js/cosmic-view.js",
    "/js/klein-window.js",
    "/js/klein-prism.js",
    "/js/klein-io.js",
    "/js/klein-watcher.js",
    "/js/campfire.js",
    "/klein.html"
  ];
  self.addEventListener("install", (event) => {
    console.log("[SW] Klein bottle forming \u2014 caching skeleton bones");
    event.waitUntil(
      Promise.all([
        caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_SHELL)),
        caches.open(NULL_CACHE).then((cache) => cache.addAll(SKELETON_BONES))
      ]).then(() => {
        console.log("[SW] Skeleton cached. Inner surface ready. \u2205");
        return self.skipWaiting();
      }).catch((err) => {
        console.warn("[SW] Some bones missing \u2014 growing from null.", err);
        return self.skipWaiting();
      })
    );
  });
  self.addEventListener("activate", (event) => {
    console.log("[SW] Klein twist \u2014 new surface active");
    event.waitUntil(
      caches.keys().then(
        (names) => Promise.all(
          names.filter((n) => n !== CACHE_NAME && n !== NULL_CACHE).map((n) => {
            console.log("[SW] Dissolving old surface:", n);
            return caches.delete(n);
          })
        )
      ).then(() => self.clients.claim())
    );
  });
  self.addEventListener("fetch", (event) => {
    const url = new URL(event.request.url);
    if (url.origin !== self.location.origin) return;
    if (url.pathname.startsWith("/data/") && url.pathname.endsWith(".json")) {
      event.respondWith(
        fetch(event.request).then((response) => {
          if (response.ok) {
            const clone = response.clone();
            caches.open(NULL_CACHE).then((cache) => cache.put(event.request, clone));
          }
          return response;
        }).catch(() => caches.match(event.request))
      );
      return;
    }
    if (url.pathname === "/pulse" || url.pathname === "/agglutinate") {
      return;
    }
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request).then((response) => {
          if (response.ok && event.request.method === "GET") {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        });
      })
    );
  });
  self.addEventListener("message", (event) => {
    if (event.data === "skipWaiting") {
      self.skipWaiting();
    }
    if (event.data === "getCacheStats") {
      Promise.all([
        caches.open(CACHE_NAME).then((c) => c.keys()),
        caches.open(NULL_CACHE).then((c) => c.keys())
      ]).then(([shell, bones]) => {
        event.source.postMessage({
          type: "cacheStats",
          shell: shell.length,
          bones: bones.length,
          total: shell.length + bones.length,
          version: CACHE_NAME
        });
      });
    }
  });
  try {
    register("northgate-hud-sw", { rna: true, v: 1, kind: "worker" });
  } catch (e) {
  }
})();
