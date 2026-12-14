/* MEITOU protein · emitted from RNA petals/pages-bounce-sw.ts · do not hand-edit */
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

  // src/petals/pages-bounce-sw.ts
  var HOME = "/hud";
  var SITES = ["/hud/", "/nestgate.io/", "/sporePrint/"];
  var HOUSE = "https://primals.eco";
  var LEARNED = "/hud/thymus/asks.json";
  var LEARN_EVERY = 30 * 60 * 1e3;
  var MAX_TOLD = 8;
  var SAY = { "/mirror-message": { heard: false, why: "no ear on this door yet" } };
  var learned = null;
  var learnedAt = 0;
  var placed = /* @__PURE__ */ new Map();
  var missed = /* @__PURE__ */ new Map();
  var MISS_FOR = 5 * 60 * 1e3;
  var told = 0;
  self.addEventListener("install", function() {
    self.skipWaiting();
  });
  self.addEventListener("activate", function(e) {
    e.waitUntil(self.clients.claim());
  });
  function siteOf(path) {
    for (var i = 0; i < SITES.length; i++) if (path.indexOf(SITES[i]) === 0) return SITES[i];
    return "/";
  }
  function learn() {
    if (learned && Date.now() - learnedAt < LEARN_EVERY) return Promise.resolve(learned);
    return fetch(LEARNED, { cache: "no-cache" }).then(function(r) {
      return r.ok ? r.json() : null;
    }).then(
      function(j) {
        learned = j || learned || {};
        learnedAt = Date.now();
        return learned;
      },
      function() {
        learned = learned || {};
        learnedAt = Date.now();
        return learned;
      }
    );
  }
  function tellHouse(path) {
    if (told >= MAX_TOLD) return;
    told++;
    caches.open("gaia-asked").then(function(c) {
      return c.match(path).then(function(hit) {
        if (hit) return;
        return fetch(HOUSE + path, { mode: "no-cors", cache: "no-store", credentials: "omit", referrerPolicy: "no-referrer" }).then(function() {
          return c.put(path, new Response("", { headers: { "x-asked": String(Date.now()) } }));
        });
      });
    }).catch(function() {
    });
  }
  function elsewhere(req, url, c) {
    return fetch(c + url.search, { headers: req.headers, credentials: "same-origin" });
  }
  function place(req, url) {
    var p = url.pathname, fromRoot = siteOf(p) === "/";
    var known = placed.get(p);
    if (known) return known === p ? fetch(req) : elsewhere(req, url, known);
    var gone = missed.get(p);
    if (gone && Date.now() - gone < MISS_FOR) return fetch(req);
    var first = fromRoot ? null : fetch(req).then(function(res) {
      return res.status === 404 ? null : res;
    });
    return Promise.resolve(first).then(function(res) {
      if (res) return res;
      return learn().then(function(L) {
        var list = [], seen = {};
        function add(c) {
          if (c && !seen[c] && (fromRoot || c !== p)) {
            seen[c] = 1;
            list.push(c);
          }
        }
        if (L.solved && L.solved[p]) add(L.solved[p]);
        if (fromRoot) {
          add(HOME + p);
          add(p);
        } else {
          add(p.slice(HOME.length));
        }
        var i = 0;
        function next() {
          if (i >= list.length) {
            missed.set(p, Date.now());
            tellHouse(p);
            return fetch(req);
          }
          var c = list[i++];
          return (c === p ? fetch(req) : elsewhere(req, url, c)).then(function(r) {
            if (r.status === 404) return next();
            if (r.ok) placed.set(p, c);
            return r;
          }, function() {
            return next();
          });
        }
        return next();
      });
    });
  }
  self.addEventListener("fetch", function(e) {
    var req = e.request, url;
    try {
      url = new URL(req.url);
    } catch (err) {
      return;
    }
    if (url.origin !== self.location.origin) return;
    if (req.method === "POST" && SAY[url.pathname]) {
      e.respondWith(new Response(JSON.stringify(SAY[url.pathname]), { headers: { "Content-Type": "application/json" } }));
      return;
    }
    if (req.method !== "GET" || req.mode === "navigate") return;
    var site = siteOf(url.pathname);
    if (site !== "/" && site !== "/hud/") return;
    if (url.pathname === LEARNED || url.pathname === "/hud/sw.js") return;
    e.respondWith(place(req, url));
  });
  try {
    register("pages-bounce-sw", { rna: true, v: 1, kind: "worker" });
  } catch (e) {
  }
})();
