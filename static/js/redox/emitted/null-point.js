/* MEITOU protein · emitted from RNA petals/null-point.ts · do not hand-edit */
"use strict";
(() => {
  // shim:amalgam-shim
  function register(id, api2) {
    const w2 = window;
    if (!w2.GaiaAmalgam || !w2.GaiaAmalgam.register) {
      console.warn("[emit] GaiaAmalgam missing for", id);
      return { ok: false, err: "no-bus" };
    }
    api2.rna = true;
    api2.emit = true;
    return w2.GaiaAmalgam.register(id, api2);
  }

  // ../../../../../../Development/FORGE/sporeGarden/rustscript/src/option.ts
  var NONE = Object.freeze({ some: false });

  // src/types/common.ts
  var STACK_LAW = "github>hud-skin>nest-body~primals";

  // src/petals/null-point.ts
  var N = {
    ok: true,
    id: "surface-null",
    label: "SURFACE NULL",
    addr: "4422 Southgate Ave",
    lat: 42.6890292,
    lon: -84.5431238,
    plumb: { lat: 0, lon: -84.5431238 },
    gaia_null: "molten core of Terra",
    tri: "///tuebor.northgate.hearth",
    zoom: 13,
    v: 3
  };
  var applying = false;
  var HUD_CH = "gaia-origin-v1";
  var FP_CH = "footprint-origin-v1";
  var bcHud = null;
  var bcFp = null;
  try {
    if (typeof BroadcastChannel !== "undefined") bcHud = new BroadcastChannel(HUD_CH);
  } catch {
  }
  try {
    if (typeof BroadcastChannel !== "undefined") bcFp = new BroadcastChannel(FP_CH);
  } catch {
  }
  function stampDom() {
    const r = document.documentElement;
    r.dataset.nullLat = String(N.lat);
    r.dataset.nullLon = String(N.lon);
    r.dataset.nullId = N.id;
    r.dataset.sharedNull = "1";
    r.dataset.unifiedOver = "1";
    r.dataset.stack = String(STACK_LAW);
  }
  function lockOuro() {
    try {
      const am = window.GaiaEarthAmalgam;
      am?.merge?.([{ id: "surface-null", lat: N.lat, lon: N.lon, col: "#fde047", href: "/senses#null" }]);
    } catch {
    }
    try {
      const w2 = window;
      const g = w2.__GaiaOuroState || w2.__GaiaOuroBase?.state;
      if (g) {
        g.mercCenterLon = N.lon;
        g.activeBeacon = { id: N.id, lat: N.lat, lon: N.lon, label: N.label, tri: N.tri };
        if (w2.__GaiaOuroBase?.latToMercNorm) g.mercCenterY = w2.__GaiaOuroBase.latToMercNorm(N.lat);
        const fleet = w2.__GaiaOuroBase?.FLEET_CLOUDS;
        if (fleet) {
          for (let i = 0; i < fleet.length; i++) {
            if (fleet[i].id === "surfaceNull" || fleet[i].organ === "null") {
              g.selectedIdx = i;
              fleet[i].lat = N.lat;
              fleet[i].lon = N.lon;
              break;
            }
          }
        }
      }
      w2.GaiaOuroborosHUD?.kick?.();
    } catch {
    }
  }
  function lockStereo() {
    try {
      const c = window.GaiaChiasmCore;
      c?.setFocus?.({ x: 0.5, y: 0.5, view: "null", organ: "null" });
    } catch {
    }
  }
  function originPayload(eye) {
    return {
      type: "origin",
      eye: eye || document.documentElement.dataset.rgbEye || "center",
      lat: N.lat,
      lon: N.lon,
      zoom: N.zoom || 13,
      id: N.id,
      label: N.label,
      tri: N.tri,
      at: Date.now(),
      source: "hud"
    };
  }
  function broadcast(fromRemote) {
    const msg = {
      type: "gaia-null",
      null: { lat: N.lat, lon: N.lon, id: N.id, label: N.label, tri: N.tri, zoom: N.zoom }
    };
    try {
      window.dispatchEvent(new CustomEvent("gaia-null", { detail: msg.null }));
    } catch {
    }
    try {
      window.dispatchEvent(new CustomEvent("gaia-origin", { detail: originPayload() }));
    } catch {
    }
    try {
      document.querySelectorAll("iframe").forEach((f) => {
        try {
          f.contentWindow?.postMessage(msg, "*");
        } catch {
        }
        try {
          f.contentWindow?.postMessage(originPayload(), "*");
        } catch {
        }
      });
    } catch {
    }
    if (!fromRemote && !applying) {
      const o = originPayload();
      try {
        bcHud?.postMessage(o);
      } catch {
      }
      try {
        bcFp?.postMessage(o);
      } catch {
      }
    }
  }
  function paintPill() {
    if (!document.getElementById("gaia-null-pill")) {
      const p = document.createElement("div");
      p.id = "gaia-null-pill";
      p.style.cssText = "position:fixed;right:10px;bottom:48px;z-index:10040;padding:3px 9px;border-radius:999px;font:10px ui-monospace,monospace;color:#fde047;background:rgba(5,8,15,.88);border:1px solid rgba(250,204,21,.45);pointer-events:none";
      (document.body || document.documentElement).appendChild(p);
    }
    const el = document.getElementById("gaia-null-pill");
    if (el) {
      el.textContent = `NULL \xB7 ${N.lat.toFixed(4)} \xB7 ${N.lon.toFixed(4)}`;
      el.title = `${N.label} \xB7 UNIFIED OVER \xB7 3 \u03C0-body eyes \xB7 ${N.addr || ""}`;
    }
    const over = document.getElementById("hud-over-origin");
    if (over) {
      over.textContent = `ORIGIN \xB7 ${N.lat.toFixed(6)} \xB7 ${N.lon.toFixed(6)}`;
      over.title = "same ORIGIN \xB7 R dawn \xB7 G noon \xB7 B dusk";
    }
  }
  function apply(j, opts) {
    if (!j || typeof j.lat !== "number" || typeof j.lon !== "number") return;
    if (Math.abs(N.lat - j.lat) < 1e-7 && Math.abs(N.lon - j.lon) < 1e-7 && !(opts && opts.force)) return;
    N.lat = j.lat;
    N.lon = j.lon;
    if (j.label) N.label = j.label;
    if (j.addr) N.addr = j.addr;
    if (j.id) N.id = j.id;
    if (j.plumb) N.plumb = j.plumb;
    if (j.tri) N.tri = j.tri;
    if (typeof j.zoom === "number") N.zoom = j.zoom;
    stampDom();
    lockOuro();
    lockStereo();
    paintPill();
    broadcast(!!(opts && opts.fromRemote));
  }
  function ingestOrigin(m, fromRemote) {
    if (!m) return;
    const nul = m.null;
    let lat = typeof m.lat === "number" ? m.lat : nul?.lat;
    let lon = typeof m.lon === "number" ? m.lon : nul && (nul.lon != null ? nul.lon : nul.lng);
    if (typeof lon !== "number" && typeof m.lng === "number") lon = m.lng;
    if (typeof lat !== "number" || typeof lon !== "number") return;
    applying = true;
    apply(
      {
        lat,
        lon,
        zoom: typeof m.zoom === "number" ? m.zoom : N.zoom,
        id: m.id || nul?.id || N.id,
        label: m.label || nul?.label || N.label,
        tri: m.tri || N.tri
      },
      { fromRemote, force: true }
    );
    applying = false;
  }
  function lockAll() {
    stampDom();
    lockOuro();
    lockStereo();
    paintPill();
    broadcast(false);
  }
  function onBc(ev) {
    const m = ev && ev.data;
    if (!m) return;
    if (m.type !== "origin" && m.type !== "gaia-null") return;
    if (m.source === "hud" && m.at && Date.now() - m.at < 30) return;
    ingestOrigin(m.type === "gaia-null" ? m : m, true);
  }
  async function boot() {
    stampDom();
    try {
      const r = await fetch("/static/null-point.json", { cache: "no-store" });
      if (r.ok) apply(await r.json(), { force: true });
    } catch {
    }
    lockAll();
    if (bcHud) bcHud.onmessage = onBc;
    if (bcFp) bcFp.onmessage = onBc;
    window.addEventListener("message", (ev) => {
      const d = ev.data;
      if (!d) return;
      if (d.type === "gaia-null-ask") {
        try {
          ev.source?.postMessage(
            { type: "gaia-null", null: { lat: N.lat, lon: N.lon, id: N.id, label: N.label, tri: N.tri, zoom: N.zoom } },
            "*"
          );
        } catch {
        }
        return;
      }
      if (d.type === "origin" || d.type === "gaia-null") ingestOrigin(d, true);
    });
    window.addEventListener("gaia-origin", (ev) => {
      if (applying) return;
      if (ev.detail) ingestOrigin(ev.detail, false);
    });
    let n = 0;
    const t = window.setInterval(() => {
      lockOuro();
      if (++n > 20) window.clearInterval(t);
    }, 400);
  }
  var api = {
    get: () => ({
      lat: N.lat,
      lon: N.lon,
      id: N.id,
      label: N.label,
      addr: N.addr,
      plumb: N.plumb,
      tri: N.tri,
      zoom: N.zoom
    }),
    apply: (j) => apply(j, { force: true }),
    setOrigin: (lat, lon, extra) => apply(Object.assign({ lat, lon }, extra || {}), { force: true }),
    lockAll,
    lockOuro,
    channels: { hud: HUD_CH, footprint: FP_CH },
    v: 3,
    rna: true,
    stack: STACK_LAW,
    legacyGlobal: "GaiaNull"
  };
  register("null-point", api);
  var w = window;
  w.GaiaNull = api;
  try {
    if (!w.GaiaDeskEdge) {
      const s = document.createElement("script");
      s.src = "/static/js/redox/emitted/hud-desk-edge.js?v=1";
      s.async = true;
      (document.head || document.documentElement).appendChild(s);
    }
  } catch {
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => {
    void boot();
  });
  else void boot();
})();
