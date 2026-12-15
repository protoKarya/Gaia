/* MEITOU protein · emitted from RNA petals/footprint-live.ts · do not hand-edit */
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

  // src/types/common.ts
  var STACK_LAW = "crown:github.io>HEAD:hud+footprint+numinous>BODY:nestgate~primals";

  // src/petals/footprint-live.ts
  var LAW = "CIS mesh \xB7 FootPrint one continuum \xB7 biomegate true \xB7 Willis WAN \xB7 nestgate SITE \xB7 HUD shared view";
  function body() {
    return window.GaiaBodyOrigin || {};
  }
  function fpBase() {
    return body().fpUrl?.() || "https://footprint.primals.eco/footprint/";
  }
  function wantMsu() {
    const h = (location.hash || "").replace(/^#/, "").toLowerCase();
    return ["university", "forehead", "gaiau", "gaia", "msu"].includes(h);
  }
  function wantAlexandria() {
    const h = (location.hash || "").replace(/^#/, "").toLowerCase();
    if (["alexandria", "library", "alex", "museion", "eratosthenes"].includes(h)) return true;
    const host = (location.hostname || "").toLowerCase();
    if (host.startsWith("library.")) return true;
    if (document.body?.dataset?.anchor === "alexandria") return true;
    if (document.documentElement?.dataset?.fpAnchor === "alexandria") return true;
    if (document.querySelector("[data-mount='footprint-live'][data-anchor='alexandria']")) return true;
    return false;
  }
  function fpEmbed() {
    const msu = wantMsu();
    const alex = !msu && wantAlexandria();
    const q = {
      view: "globe",
      keepView: "1",
      suppressGuide: "1",
      trueLocal: "1",
      embed: "1",
      goggles: "1",
      cis: "1"
    };
    if (msu) {
      q.lat = "42.7010";
      q.lon = "-84.4822";
      q.zoom = "15";
      q.anchor = "msu";
      q.forehead = "1";
    } else if (alex) {
      q.lat = "31.2008";
      q.lon = "29.9100";
      q.zoom = "16";
      q.anchor = "alexandria";
      q.above = "1";
      q.library = "1";
    }
    return body().fpEmbed?.(q) || `${fpBase()}?${Object.entries(q).map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`).join("&")}`;
  }
  function nestHref() {
    const n = body().nestgateUrl?.() || "https://nestgate.io/";
    return /nestgate\.io/i.test(n) ? n : "https://nestgate.io/";
  }
  async function probe(url) {
    try {
      const r = await fetch(url, { method: "GET", cache: "no-store", mode: "cors" });
      return { ok: r.ok, status: r.status };
    } catch {
      return { ok: false, status: 0 };
    }
  }
  async function nucleusPulse() {
    try {
      const r = await fetch("/api/senses", { cache: "no-store" });
      if (!r.ok) return { alive: 0, gate: "\u2014" };
      const j = await r.json();
      return { alive: Number(j.primals_alive) || 0, gate: String(j.gate || "GAIA@HOME") };
    } catch {
      return { alive: 0, gate: "\u2014" };
    }
  }
  function mount(host) {
    if (!host) return;
    host.dataset.petal = "footprint-live";
    host.dataset.law = "pi-ip-only";
    const org = body().organismIp?.() || "o.69.0.96.O";
    host.innerHTML = `
    <div class="sn-box fp-live" style="border-color:#2dd4bf55">
      <h3><span>FOOTPRINT \xB7 LIVE</span><span class="sn-pill">\u03C0.house \xB7 GAIA@HOME</span>${wantMsu() ? '<span class="sn-pill">MSU ANCHOR</span>' : ""}${wantAlexandria() ? '<span class="sn-pill">ALEXANDRIA ABOVE</span>' : ""}</h3>
      <h3><span>FOOTPRINT \xB7 IDE</span><span class="sn-pill">GLOBE</span><span class="sn-pill">TS/rustscript</span><span class="sn-pill">eastGate</span>${wantMsu() ? '<span class="sn-pill">MSU ANCHOR</span>' : ""}${wantAlexandria() ? '<span class="sn-pill">ALEXANDRIA ABOVE</span>' : ""}</h3>
      <p class="sn-kv">${LAW} \xB7 ${STACK_LAW}${wantMsu() ? " \xB7 FOREHEAD pin 42.7010\xB0N 84.4822\xB0W \xB7 over MSU" : ""}${wantAlexandria() ? " \xB7 library.primals.eco ABOVE ancient Library \xB7 31.2008\xB0N 29.9100\xB0E" : ""}</p>
      <div class="fp-live-chrome" style="display:flex;flex-wrap:wrap;gap:6px;margin:8px 0">
        <a class="grx-vbtn" href="${nestHref()}" rel="noopener">BODY \xB7 nestgate.io</a>
        <a class="grx-vbtn" href="/senses#earth">EARTH goggles</a>
        <a class="grx-vbtn hot" href="https://footprint.primals.eco/?view=globe&suppressGuide=1" rel="noopener">FootPrint \xB7 GLOBE IDE</a>
        <a class="grx-vbtn" href="/senses#university">FOREHEAD \xB7 university</a>
        <a class="grx-vbtn" href="https://library.primals.eco/">library.primals.eco</a>
        <a class="grx-vbtn" href="/senses#alexandria">Alexandria pin</a>
        <a class="grx-vbtn" href="/senses#willis">Willis chorus</a>
        <a class="grx-vbtn" href="/api/willis">/api/willis</a>
        <a class="grx-vbtn" href="/api/gis/mesh">mesh weave</a>
        <a class="grx-vbtn" href="/senses?unify=fp#earth">FootPrint unify</a>
        <a class="grx-vbtn" href="https://footprint.primals.eco/footprint/" rel="noopener">embed \xB7 ${wantAlexandria() ? "ABOVE ancient" : wantMsu() ? "over MSU" : "globe"}</a>
        <button type="button" class="grx-vbtn" id="fp-live-open">open globe here</button>
        <span class="sn-pill" id="fp-live-health">pore \u2026</span>
      </div>
      <iframe class="fp-live-frame" title="FootPrint \xB7 GAIA@HOME"
        style="width:100%;min-height:52vh;border:1px solid #2dd4bf33;border-radius:10px;background:#050302"></iframe>
      <p class="sn-kv" style="margin-top:6px">organism ${org} \xB7 water \u03C0 IP \xB7 no raw octets in chrome</p>
    </div>`;
    const open = host.querySelector("#fp-live-open");
    const frame = host.querySelector("iframe.fp-live-frame");
    if (open && frame) open.addEventListener("click", () => {
      if (!frame.getAttribute("src")) {
        frame.setAttribute("src", "https://footprint.primals.eco/footprint/?view=globe&embed=1&keepView=1");
      }
    });
    void (async () => {
      const pulse = await nucleusPulse();
      const el = host.querySelector("#fp-live-pulse");
      if (el) el.textContent = `NUCLEUS ${pulse.alive} \xB7 ${pulse.gate}`;
      const health = await probe(fpBase());
      const h = host.querySelector("#fp-live-health");
      if (h) h.textContent = health.ok ? `pore \xB7 \u03C0.house \xB7 ${health.status}` : "pore \xB7 offline \xB7 use nestgate.io";
    })();
  }
  function boot() {
    const host = document.getElementById("sn-footprint-live") || document.getElementById("fp-live-host") || document.querySelector("[data-mount='footprint-live']");
    if (host instanceof HTMLElement) mount(host);
    const stage = document.getElementById("hud-stage");
    const onHud = /hud\.primals\.eco/i.test(location.hostname) || location.pathname.includes("/senses") || document.documentElement.dataset.face === "trans";
    const want = onHud || ["#earth", "#goggles", "#fp", "#footprint", "#alexandria", "#library", "#center"].includes(
      location.hash
    );
    if (want && (stage || document.getElementById("hud-ouroboros"))) {
      let box = document.getElementById("sn-footprint-live");
      if (!box) {
        box = document.createElement("div");
        box.id = "sn-footprint-live";
        box.setAttribute("data-mount", "footprint-live");
        box.style.cssText = "position:relative;z-index:36;margin:0 auto;max-width:1100px;width:100%";
        (stage || document.getElementById("hud-ouroboros") || document.body).prepend(box);
      }
      if (stage) {
        stage.dataset.center = "footprint";
        document.documentElement.dataset.hudCenter = "inverted";
        document.documentElement.classList.add("gaia-klein-inverted");
      }
      document.body.classList.add("fp-cis-live");
      document.body.classList.remove("sn-earth-focus");
      mount(box);
      try {
        window.GaiaSensesBoot?.paint?.();
      } catch {
      }
    }
  }
  var api = {
    v: 4,
    rna: true,
    mount,
    boot,
    fpBase,
    fpEmbed,
    nestHref,
    legacyGlobal: "GaiaFootLive",
    stack: STACK_LAW,
    law: LAW
  };
  register("footprint-live", api);
  var w = window;
  if (!w["GaiaFootLive"]) w["GaiaFootLive"] = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
