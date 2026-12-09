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
  var LAW = "CIS mesh \xB7 shared view \xB7 hud.primals.eco/senses \u21C4 nestgate \u21C4 FootPrint one continuum \xB7 TRANS vertical = UP Willis/outer \xB7 DOWN LAN/biomegate";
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
    const bo = window.GaiaBodyOrigin;
    const fp = (bo?.fpUrl?.() || "https://footprint.primals.eco/footprint/").replace(/\/?$/, "/");
    const fpEmbed = bo?.fpEmbed?.({ view: "globe", keepView: "1", cis: "1", embed: "1" }) || `${fp}?view=globe&keepView=1&cis=1&embed=1`;
    document.documentElement.dataset.stack = String(STACK_LAW);
    host.innerHTML = `
    <div class="sn-box aasb" data-law="as-above-so-below" data-petal="as-above-so-below" data-fold="cis-mesh" style="border-color:#facc1555">
      <h3><span>CIS MESH \xB7 SHARED VIEW</span><span class="sn-pill">HUD \u21C4 nest \u21C4 FootPrint</span></h3>
      <p class="sn-kv">${LAW} \xB7 ${STACK_LAW}</p>
      <div class="aasb-grid" style="display:grid;grid-template-columns:${compact ? "1fr" : "1fr 1fr"};gap:8px">
        <div class="aasb-above sn-box" style="border-color:#86efac55">
          <b>CIS \xB7 ${isTrueLocal() ? "local HUD senses" : "hud.primals.eco/senses"}</b>
          <div class="aasb-links" style="display:flex;flex-wrap:wrap;gap:5px;margin:6px 0">
            <a class="grx-vbtn" href="${localBase()}/senses">TRUE local</a>
            <a class="grx-vbtn" href="${pore("hud.primals.eco", "/senses")}">pore /as/hud</a>
            ${isTrueLocal() ? "" : '<a class="grx-vbtn" href="https://hud.primals.eco/senses" target="_blank" rel="noopener">WAN CIS \u2197</a>'}
            <a class="grx-vbtn" href="https://nestgate.io/atlas" target="_blank" rel="noopener">nestgate atlas</a>
            <button type="button" class="grx-vbtn active" data-aasb="above-senses">pull CIS</button>
          </div>
          ${compact ? "" : '<iframe class="aasb-frame" data-pane="above" title="CIS HUD senses" style="width:100%;min-height:42vh;border:1px solid #86efac33;border-radius:8px;background:#050302"></iframe>'}
        </div>
        <div class="aasb-below sn-box" style="border-color:#2dd4bf55">
          <b>CIS \xB7 FootPrint stage (one object continuum)</b>
          <div class="aasb-links" style="display:flex;flex-wrap:wrap;gap:5px;margin:6px 0">
            <a class="grx-vbtn" href="${fp}?view=local&keepView=1">Local zoom</a>
            <a class="grx-vbtn" href="${fp}?view=globe&keepView=1">Globe zoom</a>
            <a class="grx-vbtn" href="${fp}?view=orrery">Orrery member</a>
            <a class="grx-vbtn" href="https://nestgate.io/atlas" target="_blank" rel="noopener">SITE atlas</a>
            <button type="button" class="grx-vbtn active" data-aasb="below-local">pull FootPrint</button>
          </div>
          ${compact ? "" : `<iframe class="aasb-frame" data-pane="below" title="CIS FootPrint continuum" style="width:100%;min-height:42vh;border:1px solid #2dd4bf33;border-radius:8px;background:#050302"></iframe>`}
        </div>
      </div>
      <div id="aasb-mirrors" style="margin-top:8px"></div>
      <p class="sn-kv">CIS mesh shared \xB7 TRANS vertical lives at outer /trans \xB7 agent JSON = /api/outer/*</p>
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
          setPane("below", fpEmbed);
          Cam?.goto("desk");
        }
      };
    });
    if (!compact) {
      setPane("above", pore("hud.primals.eco", "/senses"));
      setPane("below", fpEmbed);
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
    const fp = window.GaiaBodyOrigin?.fpUrl?.() || "https://footprint.primals.eco/footprint/";
    box.innerHTML = `
    <h4 style="margin:8px 0 4px;color:#86efac">CIS MESH \xB7 FootPrint stage</h4>
    <p style="font:10px/1.35 ui-monospace,monospace;color:#94a3b8;margin:0 0 6px">Shared view onto one continuum \xB7 ${STACK_LAW}</p>
    <div style="display:flex;flex-wrap:wrap;gap:4px">
      <a class="grx-vbtn" href="${fp}?view=local&keepView=1" target="_blank" rel="noopener">Local</a>
      <a class="grx-vbtn" href="${fp}?view=globe&keepView=1" target="_blank" rel="noopener">Globe</a>
      <a class="grx-vbtn" href="${fp}?view=orrery" target="_blank" rel="noopener">Orrery</a>
      <a class="grx-vbtn" href="https://nestgate.io/atlas" target="_blank" rel="noopener">nest atlas</a>
      <a class="grx-vbtn" href="${localBase()}/senses" target="_top">HUD senses</a>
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
