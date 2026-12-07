/* MEITOU protein · emitted from RNA petals/as-above-so-below.ts · do not hand-edit */
"use strict";
(() => {
  // ../../../../../../Development/FORGE/sporeGarden/rustscript/src/result.ts
  function Ok(value) {
    return { ok: true, value };
  }
  function Err(error) {
    return { ok: false, error };
  }

  // ../../../../../../Development/FORGE/sporeGarden/rustscript/src/option.ts
  var NONE = Object.freeze({ some: false });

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

  // src/types/common.ts
  var STACK_LAW = "github>hud-skin>nest-body~primals";

  // src/petals/as-above-so-below.ts
  var LAW = "as above \xB7 so below \xB7 other side \u2192 HUD \xB7 HUD \u2192 US \xB7 MYOPIC \u27C2 LARGE aperture \xB7 INTRA 45\xB0 \xB7 TRUE LOCAL = FootPrint / us";
  var CAT = "/api/browse";
  var ALT = "/static/lan-wan-hud-mirror.json";
  function isElectron() {
    const w2 = window;
    return !!(w2.footprintDesktop || navigator.userAgent.indexOf("Electron") >= 0);
  }
  function isTrueLocal() {
    if (isElectron()) return true;
    const q = new URLSearchParams(location.search);
    if (q.get("trueLocal") === "1" || q.get("offline") === "1" || q.get("at") === "home") return true;
    const h = (location.hostname || "").toLowerCase();
    const bo = window.GaiaBodyOrigin;
    if (bo?.isHomeHost) return bo.isHomeHost(h);
    return h === "127.0.0.1" || h === "localhost" || h === "hud.gaia" || h === "pi.gaia" || h.startsWith("192.168.") || h === "o.69.0.96.O";
  }
  function localBase() {
    const h = (location.hostname || "").toLowerCase();
    const bo = window.GaiaBodyOrigin;
    if (h === "127.0.0.1" || h === "localhost" || h === "hud.gaia" || h === "pi.gaia" || h.startsWith("192.168.")) {
      if ((h === "127.0.0.1" || h === "localhost") && bo?.bodyHttp) {
        return bo.bodyHttp().replace(/\/$/, "");
      }
      return `${location.protocol}//${location.host}`;
    }
    if (bo?.bodyHttp) return bo.bodyHttp().replace(/\/$/, "");
    return "http://192.168.4.147:8080";
  }
  function pore(face, path) {
    let f = (face || "hud.primals.eco").replace(/^https?:\/\//, "").split("/")[0];
    let p = path || "/senses";
    if (!p.startsWith("/")) p = `/${p}`;
    if (isTrueLocal() && f.startsWith("hud.")) return localBase() + p;
    return `/as/${f}${p}`;
  }
  function mount(host, opts) {
    if (!host) return Err({ kind: "no_host" });
    const compact = !!(opts && opts.compact);
    const fp = window.GaiaBodyOrigin?.fpUrl?.() || "http://192.168.4.248:3002/";
    document.documentElement.dataset.stack = String(STACK_LAW);
    host.innerHTML = `
    <div class="sn-box aasb" data-law="as-above-so-below" data-petal="as-above-so-below" style="border-color:#facc1555">
      <h3><span>AS ABOVE \xB7 SO BELOW</span><span class="sn-pill">WAN \u27C2 LAN \u27C2 FootPrint</span></h3>
      <p class="sn-kv">${LAW} \xB7 ${STACK_LAW}</p>
      <div class="aasb-grid" style="display:grid;grid-template-columns:${compact ? "1fr" : "1fr 1fr"};gap:8px">
        <div class="aasb-above sn-box" style="border-color:#fde68a55">
          <b>ABOVE \xB7 ${isTrueLocal() ? "local HUD loopback (WAN optional)" : "hud.primals.eco"}</b>
          <div class="aasb-links" style="display:flex;flex-wrap:wrap;gap:5px;margin:6px 0">
            <a class="grx-vbtn" href="${localBase()}/senses">TRUE local</a>
            <a class="grx-vbtn" href="${pore("hud.primals.eco", "/senses")}">pore /as/hud</a>
            ${isTrueLocal() ? "" : '<a class="grx-vbtn" href="https://hud.primals.eco/senses" target="_blank" rel="noopener">WAN \u2197</a>'}
            <button type="button" class="grx-vbtn active" data-aasb="above-senses">pull ABOVE</button>
          </div>
          ${compact ? "" : '<iframe class="aasb-frame" data-pane="above" title="ABOVE local/WAN pore" style="width:100%;min-height:42vh;border:1px solid #fde68a33;border-radius:8px;background:#050302"></iframe>'}
        </div>
        <div class="aasb-below sn-box" style="border-color:#2dd4bf55">
          <b>BELOW \xB7 TRUE LOCAL FootPrint exe + HUD intra</b>
          <div class="aasb-links" style="display:flex;flex-wrap:wrap;gap:5px;margin:6px 0">
            <a class="grx-vbtn" href="/senses">local /senses</a>
            <a class="grx-vbtn" href="/senses#desk">L2 desk</a>
            <a class="grx-vbtn" href="${fp}">FootPrint \xB7 GAIA@HOME</a>
            <a class="grx-vbtn" href="${localBase()}/senses">BODY HUD \xB7 o.69</a>
            <button type="button" class="grx-vbtn active" data-aasb="below-local">pull BELOW</button>
          </div>
          ${compact ? "" : '<iframe class="aasb-frame" data-pane="below" title="BELOW TRUE local" style="width:100%;min-height:42vh;border:1px solid #2dd4bf33;border-radius:8px;background:#050302"></iframe>'}
        </div>
      </div>
      <div id="aasb-mirrors" style="margin-top:8px"></div>
      <p class="sn-kv">1=1 \xB7 INTRA az 45\xB0 \xB7 TRUE LOCAL = exe/loopback \xB7 LAN browser optional \xB7 no internet required</p>
    </div>`;
    const setPane = (which, url) => {
      const fr = host.querySelector(`.aasb-frame[data-pane="${which}"]`);
      if (fr) fr.src = url;
    };
    host.querySelectorAll("[data-aasb]").forEach((btn) => {
      btn.onclick = () => {
        const k = btn.getAttribute("data-aasb");
        const Cam = window.GaiaHudCam;
        if (k === "above-senses") {
          setPane("above", pore("hud.primals.eco", "/senses"));
          Cam?.goto("mirror");
        } else if (k === "below-local") {
          setPane("below", "/senses#desk");
          Cam?.goto("desk");
        }
      };
    });
    if (!compact) {
      setPane("above", pore("hud.primals.eco", "/senses"));
      setPane("below", "/senses#desk");
    }
    void Promise.all([
      fetch(CAT, { cache: "no-store" }).then((r) => r.ok ? r.json() : null).catch(() => null),
      fetch(ALT, { cache: "no-store" }).then((r) => r.ok ? r.json() : null).catch(() => null)
    ]).then((xs) => {
      const cat = xs[0] || xs[1] || {};
      const box = host.querySelector("#aasb-mirrors");
      if (!box) return;
      const rows = (cat.mirrors || []).map((m) => `<span class="grx-vbtn" style="margin:2px" title="${m.wan || ""}">${m.id}</span>`).join("");
      box.innerHTML = `<b>MIRROR SET</b> ${rows}${cat.as_above_so_below ? `<p class="sn-kv">${cat.as_above_so_below.law || ""}</p>` : ""}`;
    });
    return Ok(void 0);
  }
  function mountFootPrint(panel) {
    if (!panel) return;
    let box = document.getElementById("fp-hud-mirror");
    if (!box) {
      box = document.createElement("div");
      box.id = "fp-hud-mirror";
      box.className = "fp-section";
      panel.appendChild(box);
    }
    box.innerHTML = `
    <h4 style="margin:8px 0 4px;color:#fde68a">HUD DOWN \xB7 TRUE LOCAL</h4>
    <p style="font:10px/1.35 ui-monospace,monospace;color:#94a3b8;margin:0 0 6px">FootPrint exe \xB7 offline loopback \xB7 ${STACK_LAW}</p>
    <div style="display:flex;flex-wrap:wrap;gap:4px">
      <a class="grx-vbtn" href="${localBase()}/senses" target="_top">GAIA@HOME HUD</a>
      <a class="grx-vbtn" href="${localBase()}/senses#mirror" target="_top">mirror 45\xB0</a>
      <a class="grx-vbtn" href="/" target="_top">this FootPrint</a>
      <a class="grx-vbtn" href="${localBase()}/browse" target="_top">browse \xB7 o.69</a>
    </div>`;
  }
  function boot() {
    const el = document.getElementById("sn-as-above") || document.getElementById("aasb-host");
    if (el) void mount(el, { compact: el.dataset.compact === "1" });
    const lp = document.getElementById("layer-panel");
    if (lp) mountFootPrint(lp);
    if (location.pathname.replace(/\/$/, "") === "/browse" && !document.getElementById("sn-sovereign-browse")) {
      const main = document.querySelector("main.sn-wrap") || document.body;
      const host = document.createElement("div");
      host.id = "sn-as-above";
      main.insertBefore(host, main.firstChild);
      void mount(host, { compact: false });
    }
  }
  var api = {
    v: 47,
    rna: true,
    mount,
    mountFootPrint,
    pore,
    law: LAW,
    boot,
    isTrueLocal,
    localBase,
    stack: STACK_LAW,
    legacyGlobal: "GaiaAsAbove"
  };
  register("as-above-so-below", api);
  var w = window;
  w.GaiaAsAbove = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
