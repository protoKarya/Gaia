/* MEITOU protein · emitted from RNA petals/earth-goggles.ts · do not hand-edit */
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

  // src/petals/earth-goggles.ts
  var LAW = "FULL GOGGLES OF EARTH \xB7 view of Gaia from ABOVE \xB7 FootPrint BELOW \xB7 NUCLEUS dogfood \xB7 nestgate.io BODY";
  function ensureCss() {
    if (document.getElementById("earth-goggles-css")) return;
    const s = document.createElement("style");
    s.id = "earth-goggles-css";
    s.textContent = [
      "html[data-goggles='1'] #hud-ouroboros,body.sn-earth-focus #hud-ouroboros{",
      "min-height:72vh;background:radial-gradient(ellipse at 50% 35%,#0b1a2e 0%,#050912 55%,#020408 100%)}",
      "#earth-goggles-chrome{position:relative;z-index:35;display:flex;flex-wrap:wrap;gap:6px;",
      "align-items:center;margin:10px 12px;padding:8px 10px;border-radius:12px;",
      "background:rgba(5,9,18,.88);border:1px solid #38bdf855;color:#e0f2fe;",
      "font:11px/1.35 ui-monospace,monospace}",
      "#earth-goggles-chrome b{color:#7dd3fc;letter-spacing:.06em}",
      "#earth-goggles-chrome .sn-pill{border:1px solid #38bdf844;border-radius:999px;padding:2px 8px;color:#a5f3fc}",
      "#earth-goggles-chrome a{color:#86efac;text-decoration:none;border:1px solid #86efac44;border-radius:999px;padding:3px 10px}",
      "#earth-goggles-frame{position:relative;z-index:28;width:min(96vw,1100px);height:min(58vh,640px);",
      "margin:0 auto 12px;border:1px solid #2dd4bf44;border-radius:14px;overflow:hidden;background:#000;",
      "box-shadow:0 0 60px #0ea5e933}",
      "#earth-goggles-frame iframe{width:100%;height:100%;border:0}"
    ].join("");
    document.head.appendChild(s);
  }
  function nestHref() {
    const B = window.GaiaBodyOrigin;
    const n = B?.nestgateUrl?.() || "https://nestgate.io/";
    return /nestgate\.io/i.test(n) ? n : "https://nestgate.io/";
  }
  function wantMsu() {
    const h = (location.hash || "").replace(/^#/, "").toLowerCase();
    const q = new URLSearchParams(location.search);
    return q.get("msu") === "1" || ["university", "forehead", "gaiau", "msu"].includes(h);
  }
  function fpEmbed() {
    const B = window.GaiaBodyOrigin;
    const q = {
      eye: "center",
      goggles: "1",
      trueLocal: "1",
      embed: "1",
      suppressGuide: "1"
    };
    if (wantMsu()) {
      q.lat = "42.7010";
      q.lon = "-84.4822";
      q.zoom = "15";
      q.anchor = "msu";
      q.forehead = "1";
    }
    return B?.fpEmbed?.(q) || `http://192.168.4.248:3002/?${Object.entries(q).map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`).join("&")}`;
  }
  function chrome(host) {
    let row = document.getElementById("earth-goggles-chrome");
    if (!row) {
      row = document.createElement("div");
      row.id = "earth-goggles-chrome";
      host.insertBefore(row, host.firstChild);
    }
    const org = window.GaiaBodyOrigin?.organismIp?.() || "o.69.0.96.O";
    row.innerHTML = `
    <b>GOGGLES \xB7 EARTH FROM ABOVE</b>
    <span class="sn-pill">GAIA@HOME \xB7 ${org}</span>
    <span class="sn-pill">\u03C0.house</span>
    <a href="${nestHref()}" rel="noopener">nestgate.io BODY</a>
    <a href="https://gaia.primals.eco/" rel="noopener">FOREHEAD \xB7 gaia</a>
    <a href="/senses#university">university</a>
    <a href="/senses#earth">EARTH</a>
    <a href="/senses?unify=earth#ouroboros">unify EARTH</a>
    <a href="/senses?unify=fp&msu=1#earth">FootPrint \xB7 MSU</a>
    <span class="sn-pill">${wantMsu() ? "MSU 42.7010\xB0N" : "\u03C0.house"}</span>
    <span class="sn-pill" id="eg-nucleus">NUCLEUS \u2026</span>`;
    return row;
  }
  function frame(host) {
    let wrap = document.getElementById("earth-goggles-frame");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.id = "earth-goggles-frame";
      host.appendChild(wrap);
    }
    let ifr = wrap.querySelector("iframe");
    if (!ifr) {
      ifr = document.createElement("iframe");
      ifr.title = "FootPrint \xB7 Gaia from above";
      ifr.allow = "autoplay";
      wrap.appendChild(ifr);
    }
    if (!ifr.dataset.gogglesSrc) {
      ifr.dataset.gogglesSrc = "1";
      ifr.src = fpEmbed();
    }
    return ifr;
  }
  async function tagNucleus() {
    const el = document.getElementById("eg-nucleus");
    if (!el) return;
    try {
      const r = await fetch("/api/senses", { cache: "no-store" });
      const j = await r.json();
      el.textContent = `NUCLEUS ${j.primals_alive || 0} \xB7 ${j.gate || "GAIA@HOME"}`;
    } catch {
      el.textContent = "NUCLEUS \xB7 \u2014";
    }
  }
  function mount(host) {
    if (!host) return;
    ensureCss();
    document.documentElement.dataset.goggles = "1";
    document.body.classList.add("sn-earth-focus", "sn-earth-public");
    host.dataset.petal = "earth-goggles";
    host.dataset.law = LAW;
    chrome(host);
    frame(host);
    const Unify = window.GaiaUnifyOne;
    Unify?.setView?.("earth");
    const Litho = window.GaiaLithosphere;
    void Litho?.reloadHome?.();
    const Foot = window.GaiaFootLive;
    Foot?.mount?.(document.getElementById("sn-footprint-live"));
    const Willis = window.GaiaWillisChorus;
    Willis?.mount?.(document.getElementById("sn-willis-chorus"));
    void tagNucleus();
  }
  function wantGoggles() {
    const h = (location.hash || "").replace(/^#/, "").toLowerCase();
    const q = new URLSearchParams(location.search);
    if (q.get("goggles") === "1" || q.get("unify") === "earth" || q.get("unify") === "fp") return true;
    return ["earth", "goggles", "ouroboros", "globe", "fp"].includes(h);
  }
  function boot() {
    ensureCss();
    const ouro = document.getElementById("hud-ouroboros");
    if (!ouro) return;
    if (!wantGoggles() && !document.body.classList.contains("sn-earth-focus")) return;
    mount(ouro);
  }
  var api = {
    v: 1,
    rna: true,
    mount,
    boot,
    law: LAW,
    stack: STACK_LAW,
    legacyGlobal: "GaiaEarthGoggles"
  };
  register("earth-goggles", api);
  window["GaiaEarthGoggles"] = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
