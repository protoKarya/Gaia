/* MEITOU protein · emitted from RNA petals/sovereign-browse.ts · do not hand-edit */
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

  // src/petals/sovereign-browse.ts
  var LAW = "eat the role of the browser for Gaia faces \xB7 Chromium/Firefox/Edge become optional render pods";
  var CAT = "/lan-wan-hud-mirror.json";
  var ALT = "/static/lan-wan-hud-mirror.json";
  function $(id) {
    return document.getElementById(id);
  }
  function poreUrl(face, path) {
    let f = (face || "hud.primals.eco").replace(/^https?:\/\//, "").split("/")[0];
    let p = path || "/";
    if (!p.startsWith("/")) p = `/${p}`;
    return `/as/${f}${p}`;
  }
  function chip(m) {
    const lan = m.lan ? `<a class="grx-vbtn" href="${m.lan}" data-mirror="lan">${m.id} \xB7 LAN</a>` : "";
    const wan = m.wan ? `<a class="grx-vbtn" href="${m.wan}" data-mirror="wan" target="_blank" rel="noopener">${m.id} \xB7 WAN</a>` : "";
    const loc = m.local ? `<button type="button" class="grx-vbtn" data-local="${m.local}">${m.id} \xB7 local</button>` : "";
    return `<div class="sn-box" style="margin:6px 0"><b>${m.id}</b> ${lan} ${wan} ${loc}${m.note ? `<p class="text-muted">${m.note}</p>` : ""}</div>`;
  }
  function go(url) {
    const pore = $("sn-pore");
    const addr = $("sn-browse-addr");
    if (addr) addr.value = url;
    if (pore) pore.src = url;
  }
  function mount(host) {
    if (!host) return Err({ kind: "no_host" });
    document.documentElement.dataset.stack = String(STACK_LAW);
    host.innerHTML = `
    <div class="sn-box" data-petal="sovereign-browse" style="border-color:#e0b45a55">
      <h3><span>SOVEREIGN BROWSE</span><span class="sn-pill">LAN \u27C2 WAN \u27C2 local</span></h3>
      <p class="text-muted">${LAW} \xB7 ${STACK_LAW}</p>
      <form id="sn-browse-form" style="display:flex;gap:8px;flex-wrap:wrap;margin:8px 0">
        <input id="sn-browse-face" placeholder="hud.primals.eco" value="hud.primals.eco" style="min-width:12rem;flex:1"/>
        <input id="sn-browse-path" placeholder="/senses" value="/senses" style="min-width:8rem;flex:1"/>
        <button class="grx-vbtn active">Walk /as/</button>
      </form>
      <input id="sn-browse-addr" readonly style="width:100%;margin:4px 0;opacity:.8"/>
      <iframe id="sn-pore" class="sn-frame" style="width:100%;min-height:70vh;border:1px solid #e0b45a55;border-radius:8px;background:#050302" title="Gaia pore"></iframe>
      <div id="sn-browse-mirrors"></div>
      <div class="sn-box" style="margin-top:8px"><b>RENDER PODS \xB7 compare</b>
        <p class="text-muted">Chromium + Mozilla as scaffolds under the membrane \u2014 not DRM jailbreaks.</p>
        <button type="button" class="grx-vbtn" id="sn-pod-membrane">membrane pore</button>
        <button type="button" class="grx-vbtn" id="sn-pod-chromium">open Chromium/WebView</button>
        <button type="button" class="grx-vbtn" id="sn-pod-mozilla">open Firefox/Mozilla</button>
        <a class="grx-vbtn" href="/browse/compare">compare desk \u2197</a>
      </div>
      <p><a class="grx-vbtn" href="/senses">HUD</a> <a class="grx-vbtn" href="/api/browse">/api/browse</a>
        <a class="grx-vbtn" href="https://hud.primals.eco/senses">WAN mirror \u2197</a>
        <a class="grx-vbtn" href="https://nestgate.io/?from=browse">BODY nest \u2197</a></p>
    </div>`;
    const form = $("sn-browse-form");
    if (form) {
      form.onsubmit = (e) => {
        e.preventDefault();
        const face = $("sn-browse-face")?.value;
        const path = $("sn-browse-path")?.value;
        go(poreUrl(face, path));
        return false;
      };
    }
    const absNow = () => {
      const a = $("sn-browse-addr");
      const u = a && a.value || poreUrl("hud.primals.eco", "/senses");
      if (u.indexOf("http") === 0) return u;
      return location.origin + u;
    };
    const openPod = (which) => {
      const u = absNow();
      if (which === "membrane") {
        go(u.replace(location.origin, "") || u);
        return;
      }
      window.open(u, `gaia-pod-${which}`);
    };
    const membrane = $("sn-pod-membrane");
    const chrom = $("sn-pod-chromium");
    const moz = $("sn-pod-mozilla");
    if (membrane) membrane.onclick = () => openPod("membrane");
    if (chrom) chrom.onclick = () => openPod("chromium");
    if (moz) moz.onclick = () => openPod("mozilla");
    void Promise.all([
      fetch(CAT, { cache: "no-store" }).then((r) => r.ok ? r.json() : null).catch(() => null),
      fetch(ALT, { cache: "no-store" }).then((r) => r.ok ? r.json() : null).catch(() => null),
      fetch("/api/browse", { cache: "no-store" }).then((r) => r.ok ? r.json() : null).catch(() => null)
    ]).then((xs) => {
      const cat = xs[2] || xs[0] || xs[1] || { mirrors: [] };
      const box = $("sn-browse-mirrors");
      if (box) {
        box.innerHTML = `<b>MIRRORS</b>${(cat.mirrors || []).map(chip).join("")}`;
        box.querySelectorAll("[data-local]").forEach((btn) => {
          btn.onclick = () => go(btn.getAttribute("data-local") || "");
        });
      }
      go(poreUrl("hud.primals.eco", "/senses"));
    });
    return Ok(void 0);
  }
  function boot() {
    if ($("sn-sovereign-browse")) {
      void mount($("sn-sovereign-browse"));
    } else if (location.pathname.replace(/\/$/, "") === "/browse") {
      const main = document.querySelector("main.sn-wrap") || document.body;
      const host = document.createElement("div");
      host.id = "sn-sovereign-browse";
      main.appendChild(host);
      void mount(host);
    }
  }
  var api = {
    mount,
    poreUrl,
    law: LAW,
    boot,
    v: 3,
    rna: true,
    stack: STACK_LAW,
    legacyGlobal: "GaiaSovereignBrowse"
  };
  register("sovereign-browse", api);
  var w = window;
  w.GaiaSovereignBrowse = api;
  w.GaiaNestBrowser = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
