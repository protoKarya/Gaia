/* MEITOU protein · emitted from RNA petals/hud-body-origin.ts · do not hand-edit */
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

  // src/petals/hud-body-origin.ts
  var ORGANISM = "o.69.0.96.O";
  var FALLBACK = {
    family_id: "gaia-pi",
    organism_ip: ORGANISM,
    organism_glyph: "o . 6 9 . 0 . 9 6 . O",
    localhost_for_all: ORGANISM,
    athome: { name: "GAIA@HOME", ip: ORGANISM, collapse: "http://192.168.4.248:8080/?at=home" },
    pi: {
      veil: "3.14~~~~~~~",
      house: "\u03C0.house",
      body: "\u03C0.43.38.32",
      desk: "\u03C0.69.39.93",
      brain: "\u03C0.82.9.74"
    },
    body: {
      ip: "192.168.4.147",
      pi: "\u03C0.43.38.32",
      http: "http://192.168.4.147:8080",
      https: "https://192.168.4.147:8443",
      hud: "http://192.168.4.147:8080/static/dual-ide.htm",
      nestgate: "https://nestgate.io/"
    },
    brain: { ip: "192.168.4.244", pi: "\u03C0.82.9.74", http: "http://192.168.4.244:8080" },
    desk: { ip: "192.168.4.100", pi: "\u03C0.69.39.93" },
    footprint: {
      ip: "192.168.4.114",
      /** CIS mesh window onto ONE FootPrint continuum (biomegate true · Willis WAN) */
      url: "https://footprint.primals.eco/footprint/",
      embed: "https://footprint.primals.eco/footprint/?view=globe&keepView=1&suppressGuide=1&embed=1&goggles=1&cis=1",
      lan: "https://footprint.primals.eco/",
      athome: "https://footprint.primals.eco/?view=local&keepView=1",
      api_home: "https://footprint.primals.eco/footprint/",
      ide: true,
      globe: true,
      rustscript: "CIS shared view \xB7 FootPrint one object continuum"
    },
    piLan: {
      self_ip: ORGANISM,
      self_gate: "GAIA@HOME",
      organism_ip: ORGANISM,
      northGate: "192.168.4.147",
      eastGate: "192.168.4.248",
      brain: "192.168.4.244",
      blueGate: "192.168.4.100"
    },
    spheres: {
      organism: { id: "GAIA@HOME", ip: ORGANISM, pi: "3.14~~~~~~~", role: "localhost for ALL" },
      northGate: { ip: "192.168.4.147", pi: "\u03C0.43.38.32" },
      eastGate: { ip: "192.168.4.244", pi: "\u03C0.82.9.74" },
      eastFace: { ip: "192.168.4.248", pi: "\u03C0.house" },
      blueGate: { ip: "192.168.4.100", pi: "\u03C0.69.39.93" },
      sporeGate: { ip: "192.168.4.3", pi: "\u03C0.86.20.89" },
      grapheneGate: { ip: "192.168.4.104", pi: "\u03C0.50.28.84" },
      wan: { ip: "162.226.225.148", pi: "\u03C0.wan" },
      loopback: { ip: "127.0.0.1", evolves_to: ORGANISM },
      localhost: { ip: "localhost", evolves_to: ORGANISM }
    },
    wan: { public: "162.226.225.148", hud: "https://hud.primals.eco" }
  };
  var LOOP_RE = /^(127\.0\.0\.1|localhost|\[::1\]|::1)$/i;
  var LOOP_IN_URL = /^https?:\/\/(127\.0\.0\.1|localhost|\[::1\])(:\d+)?/i;
  var state = {
    cfg: FALLBACK,
    ready: false,
    evolved: 0,
    observer: null
  };
  function organismIp() {
    return state.cfg.organism_ip || ORGANISM;
  }
  function bodyIp() {
    return state.cfg.body && state.cfg.body.ip || FALLBACK.body.ip;
  }
  function bodyHttp() {
    return state.cfg.body && state.cfg.body.http || FALLBACK.body.http;
  }
  function nestgateUrl() {
    return state.cfg.body && state.cfg.body.nestgate || FALLBACK.body.nestgate;
  }
  function piVeil() {
    return state.cfg.pi && state.cfg.pi.veil || FALLBACK.pi.veil;
  }
  function bodyPi() {
    return state.cfg.body && state.cfg.body.pi || FALLBACK.pi.body;
  }
  function spheres() {
    return state.cfg.spheres || FALLBACK.spheres || {};
  }
  function isLoopHost(h) {
    return !!h && LOOP_RE.test(String(h).trim());
  }
  function isHomeHost(hRaw) {
    const h = String(hRaw || "").trim();
    if (!h) return false;
    if (h === organismIp() || h === "GAIA@HOME" || /^gaia@home$/i.test(h)) return true;
    if (isLoopHost(h)) return true;
    if (h === "hud.gaia" || h === "pi.gaia") return true;
    if (h === bodyIp()) return true;
    const S = spheres();
    for (const k of Object.keys(S)) {
      if (S[k] && S[k].ip === h) return true;
    }
    return /^192\.168\./.test(h);
  }
  function fpEmbed(extra) {
    const base = state.cfg.footprint && state.cfg.footprint.embed || FALLBACK.footprint.embed;
    if (!extra) return base;
    try {
      const u = new URL(base);
      Object.keys(extra).forEach((k) => u.searchParams.set(k, extra[k]));
      return u.toString();
    } catch {
      return base;
    }
  }
  function fpUrl() {
    return state.cfg.footprint && state.cfg.footprint.url || FALLBACK.footprint.url;
  }
  function fpApiHome() {
    return state.cfg.footprint && state.cfg.footprint.api_home || FALLBACK.footprint.api_home;
  }
  function evolveUrl(url) {
    if (!url) return url;
    const s = String(url);
    if (!LOOP_IN_URL.test(s)) return s;
    try {
      const u = new URL(s);
      const body = state.cfg.body || FALLBACK.body;
      const fp = state.cfg.footprint || FALLBACK.footprint;
      if (u.port === "3002" || /:3002(\/|$)/.test(s)) {
        if (u.pathname.indexOf("/api/") === 0) {
          return `http://${fp.ip}:3002${u.pathname}${u.search}${u.hash}`;
        }
        return fpEmbed(Object.fromEntries(u.searchParams.entries()));
      }
      if (u.port === "8795") {
        u.hostname = body.ip;
        u.port = "8795";
        return u.toString();
      }
      u.hostname = body.ip;
      if (!u.port || u.port === "80") u.port = "8080";
      return u.toString();
    } catch {
      return s.replace(/127\.0\.0\.1|localhost|\[::1\]/gi, bodyIp());
    }
  }
  function hostToPi(hRaw) {
    const h = String(hRaw || "").trim();
    if (isLoopHost(h) || h === organismIp()) return piVeil();
    const S = spheres();
    for (const k of Object.keys(S)) {
      if (S[k] && S[k].ip === h && S[k].pi) return S[k].pi;
    }
    if (state.cfg.pi_gates) {
      for (const g of Object.keys(state.cfg.pi_gates)) {
        const gate = state.cfg.piLan && state.cfg.piLan[g] || S[g] && S[g].ip;
        if (gate === h) return state.cfg.pi_gates[g];
      }
    }
    if (/^192\.168\./.test(h)) return state.cfg.pi && state.cfg.pi.house || "\u03C0.house";
    return bodyPi();
  }
  function evolveAttr(el, attr) {
    if (!el || !el.getAttribute) return false;
    const v = el.getAttribute(attr);
    if (!v || !LOOP_IN_URL.test(v)) return false;
    const next = evolveUrl(v);
    if (next && next !== v) {
      el.setAttribute(attr, next);
      state.evolved++;
      return true;
    }
    return false;
  }
  function evolveAllDom(root) {
    const r = root || document;
    let n = 0;
    r.querySelectorAll("a[href], iframe[src], img[src], source[src], link[href]").forEach((el) => {
      const attr = el.hasAttribute("href") && (el.tagName === "A" || el.tagName === "LINK") ? "href" : "src";
      if (evolveAttr(el, attr)) n++;
    });
    return n;
  }
  function ensureAthomePill() {
    const existing = document.getElementById("pi-athome-pill");
    if (existing) return existing;
    const home = document.getElementById("pi-home-pill");
    if (!home || !home.parentNode) return null;
    const a = document.createElement("a");
    a.id = "pi-athome-pill";
    a.className = "hot";
    a.setAttribute("data-athome", "1");
    home.parentNode.insertBefore(a, home.nextSibling);
    return a;
  }
  function ensureSphereStrip() {
    const chrome = document.querySelector("#hud-aperture-cross .ap-chrome");
    if (!chrome) return null;
    let row = chrome.querySelector(".ap-spheres");
    if (!row) {
      row = document.createElement("div");
      row.className = "ap-spheres";
      row.style.cssText = "display:flex;flex-wrap:wrap;gap:4px;width:100%;margin-top:2px;font:9px/1.2 ui-monospace,monospace";
      row.setAttribute("aria-label", "ALL sphere IPs \xB7 evolved to GAIA@HOME");
      const org = chrome.querySelector(".ap-org");
      if (org && org.nextSibling) chrome.insertBefore(row, org.nextSibling);
      else chrome.appendChild(row);
    }
    const S = spheres();
    const keys = ["organism", "northGate", "eastFace", "eastGate", "blueGate", "sporeGate", "grapheneGate", "wan"];
    row.innerHTML = keys.map((k) => {
      const s = S[k];
      if (!s) return "";
      const pi = s.pi || (k === "organism" ? "3.14~~~~~~~" : "\u03C0.house");
      const label = k === "organism" ? `GAIA@HOME \xB7 ${ORGANISM}` : `${k} \xB7 ${pi}`;
      const tip = `${s.role || k} \xB7 nestgate.io \xB7 water \u03C0`;
      const color = k === "organism" ? "#fde68a" : "#7dd3fc";
      const border = k === "organism" ? "#fbbf2466" : "#38bdf844";
      return `<span title="${tip}" style="border:1px solid ${border};color:${color};border-radius:999px;padding:1px 7px;background:#0b122088">${label}</span>`;
    }).join("");
    return row;
  }
  function applyDom() {
    const body = state.cfg.body || FALLBACK.body;
    const org = organismIp();
    const pi = bodyPi();
    const veil = piVeil();
    const root = document.documentElement;
    root.dataset.bodyIp = body.ip || "";
    root.dataset.organismIp = org;
    root.dataset.bodyPi = pi;
    root.dataset.piVeil = veil;
    root.dataset.familyId = state.cfg.family_id || "gaia-pi";
    root.dataset.originEvolved = "1";
    root.dataset.athome = "1";
    root.dataset.localhostForAll = org;
    root.dataset.stack = String(STACK_LAW);
    const w2 = window;
    w2.__GAIA_LOCALHOST__ = org;
    w2.__GAIA_ATHOME__ = "GAIA@HOME";
    w2.__GAIA_BODY_IP__ = body.ip;
    w2.__GAIA_BODY_PI__ = pi;
    w2.__GAIA_PI_VEIL__ = veil;
    evolveAllDom(document);
    const pill = document.getElementById("pi-home-pill");
    if (pill) {
      if (isLoopHost(location.hostname)) pill.href = body.hud || FALLBACK.body.hud;
      pill.textContent = `gaia-pi \xB7 ${body.ip} \xB7 ${pi}`;
      pill.title = `BODY socket \xB7 identity ${org} \xB7 ${veil}`;
    }
    const athome = ensureAthomePill();
    if (athome) {
      athome.href = state.cfg.athome && state.cfg.athome.collapse || FALLBACK.athome.collapse;
      athome.textContent = `GAIA@HOME \xB7 ${org}`;
      athome.title = `localhost for ALL spheres \xB7 ${org} \xB7 ${veil}`;
    }
    ensureSphereStrip();
    let tip = document.querySelector("#hud-aperture-cross .ap-org-ip");
    const rd = document.querySelector("#hud-aperture-cross .ap-readout");
    if (rd && !tip) {
      tip = document.createElement("span");
      tip.className = "ap-org-ip";
      tip.style.cssText = "display:inline-block;margin-left:8px;padding:1px 8px;border-radius:999px;border:1px solid #fbbf2466;color:#fde68a;background:#42200688;font:inherit";
      rd.appendChild(tip);
    }
    if (tip) {
      tip.textContent = `${org} \xB7 localhost ALL \xB7 ${veil}`;
      tip.title = "GAIA@HOME \xB7 every sphere collapses here";
    }
    try {
      window.dispatchEvent(
        new CustomEvent("gaia-body-origin", {
          detail: {
            cfg: state.cfg,
            bodyHttp: bodyHttp(),
            organism_ip: org,
            localhost_for_all: org,
            pi,
            veil,
            spheres: spheres(),
            evolved: state.evolved,
            athome: true,
            stack: String(STACK_LAW),
            at: Date.now()
          }
        })
      );
    } catch {
    }
  }
  function watchDom() {
    if (state.observer || typeof MutationObserver === "undefined") return;
    state.observer = new MutationObserver((muts) => {
      let need = false;
      for (let i = 0; i < muts.length; i++) {
        const m = muts[i];
        if (m.type === "attributes" && (m.attributeName === "href" || m.attributeName === "src")) {
          need = true;
          break;
        }
        if (m.addedNodes && m.addedNodes.length) {
          need = true;
          break;
        }
      }
      if (need) evolveAllDom(document);
    });
    state.observer.observe(document.documentElement, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["href", "src"]
    });
  }
  function load() {
    return fetch("/data/gut/gaia-pi-body-origin.json", { cache: "no-store", credentials: "same-origin" }).then((r) => r.ok ? r.json() : null).then((j) => {
      if (j && j.body) state.cfg = j;
      state.ready = true;
      applyDom();
      watchDom();
      return state.cfg;
    }).catch(() => {
      state.ready = true;
      applyDom();
      watchDom();
      return state.cfg;
    });
  }
  var api = {
    v: 4,
    rna: true,
    law: "ALL localhost \u2192 GAIA@HOME = o.69.0.96.O \xB7 sockets on \u03C0 LAN BODY",
    state,
    load,
    bodyHttp,
    bodyIp,
    nestgateUrl,
    fpEmbed,
    fpUrl,
    fpApiHome,
    organismIp,
    piVeil,
    bodyPi,
    hostToPi,
    spheres,
    isLoopHost,
    isHomeHost,
    evolveUrl,
    evolveAllDom,
    applyDom,
    fallback: FALLBACK,
    stack: STACK_LAW,
    legacyGlobal: "GaiaBodyOrigin"
  };
  register("hud-body-origin", api);
  var w = window;
  w.GaiaBodyOrigin = api;
  w.__GAIA_LOCALHOST__ = ORGANISM;
  w.__GAIA_ATHOME__ = "GAIA@HOME";
  window.addEventListener("gaia-aperture-ready", () => applyDom());
  window.addEventListener("gaia-unify-one", () => applyDom());
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => {
    void load();
  });
  else void load();
})();
