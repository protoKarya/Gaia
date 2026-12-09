/* MEITOU protein · emitted from RNA petals/pi-bus.ts · do not hand-edit */
"use strict";
(() => {
  // shim:amalgam-shim
  function register(id, api2) {
    const w = window;
    if (!w.GaiaAmalgam || !w.GaiaAmalgam.register) {
      console.warn("[emit] GaiaAmalgam missing for", id);
      return { ok: false, err: "no-bus" };
    }
    api2.rna = true;
    api2.emit = true;
    return w.GaiaAmalgam.register(id, api2);
  }

  // ../../../../../../Development/FORGE/sporeGarden/rustscript/src/option.ts
  var NONE = Object.freeze({ some: false });

  // src/types/common.ts
  var STACK_LAW = "github>hud-skin>nest-body~primals";

  // src/petals/pi-bus.ts
  var boot = () => {
  };
  (function() {
    "use strict";
    let cache = {};
    let _m = window._membrane || {};
    let PI = _m.PI || Math.PI;
    let PI2 = PI * PI;
    let throttle = window._membraneThrottle || {};
    let mult = throttle.rateMultiplier || 1;
    let RATES = {
      fast: Math.round(PI2 * 1e3 * mult),
      // full: π²≈10s, reduced: 20s, minimal: 30s
      medium: Math.round(PI2 * PI * 1e3 * mult),
      // full: π³≈31s, reduced: 62s, minimal: 93s
      slow: Math.round(PI2 * PI * PI * 1e3 * mult)
      // full: π⁴≈97s, reduced: 194s, minimal: 291s
    };
    let _fetchQueue = [];
    let _fetching = 0;
    let MAX_CONCURRENT = throttle.tier === "minimal" ? 1 : throttle.tier === "reduced" ? 2 : 4;
    function _doFetch(url) {
      let c = cache[url];
      if (!c) return;
      if (document.hidden) return;
      _fetching++;
      fetch(url, { cache: "no-store" }).then(function(r) {
        return r.ok ? url.endsWith(".json") ? r.json() : r.text() : null;
      }).then(function(d) {
        _fetching--;
        if (d !== null) {
          c.data = d;
          c.ts = Date.now();
          for (let i = 0; i < c.subs.length; i++) {
            try {
              c.subs[i](d);
            } catch (e) {
            }
          }
        }
        _drainQueue();
      }).catch(function() {
        _fetching--;
        _drainQueue();
      });
    }
    function _drainQueue() {
      while (_fetchQueue.length > 0 && _fetching < MAX_CONCURRENT) {
        _doFetch(_fetchQueue.shift());
      }
    }
    function _fetch(url) {
      if (_fetching >= MAX_CONCURRENT) {
        if (_fetchQueue.indexOf(url) === -1) _fetchQueue.push(url);
        return;
      }
      _doFetch(url);
    }
    function sub(url, callback, rate) {
      rate = rate || "fast";
      if (!cache[url]) {
        cache[url] = { data: null, ts: 0, subs: [], timer: null, rate };
        _fetch(url);
        cache[url].timer = setInterval(function() {
          _fetch(url);
        }, RATES[rate] || RATES.fast);
      }
      cache[url].subs.push(callback);
      if (cache[url].data !== null) {
        try {
          callback(cache[url].data);
        } catch (e) {
        }
      }
    }
    function get(url) {
      return cache[url] ? cache[url].data : null;
    }
    let _timers = [];
    document.addEventListener("visibilitychange", function() {
      if (document.hidden) {
        for (let url in cache) {
          if (cache[url].timer) {
            clearInterval(cache[url].timer);
            _timers.push({ url, rate: cache[url].rate });
            cache[url].timer = null;
          }
        }
      } else {
        for (let i = 0; i < _timers.length; i++) {
          let t = _timers[i];
          if (cache[t.url]) {
            _fetch(t.url);
            cache[t.url].timer = setInterval(/* @__PURE__ */ function(u) {
              return function() {
                _fetch(u);
              };
            }(t.url), RATES[t.rate] || RATES.fast);
          }
        }
        _timers = [];
      }
    });
    window._piBus = { sub, get, cache, RATES };
    console.log("[pi-bus] v2 tier=" + (throttle.tier || "full") + " mult=" + mult + " maxConcurrent=" + MAX_CONCURRENT + " rates: fast=" + RATES.fast + "ms medium=" + RATES.medium + "ms slow=" + RATES.slow + "ms");
    boot = function() {
    };
  })();
  var api = {
    v: 2,
    rna: true,
    boot: () => boot(),
    stack: STACK_LAW
  };
  register("pi-bus", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
