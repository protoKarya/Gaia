/* MEITOU protein · emitted from RNA petals/hud-trefoil-outer.ts · do not hand-edit */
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
  var STACK_LAW = "crown:github.io>HEAD:hud+footprint+numinous>BODY:nestgate~primals";

  // RNA: static/rustscript/src/petals/hud-trefoil-outer.ts
  var LAW = "CROWN=github.io mask \xB7 HEAD=HUD+FootPrint+Numinous/CANS atop nestgate \xB7 BODY=nestgate THROUGH \xB7 keep the mesh";
  var NEST = "https://nestgate.io/";
  var HUD_SKIN = "https://hud.primals.eco/senses?sovereign=1&up=1#desks";
  var HUD_DUAL = "/static/dual-ide.htm?klein=up&at=home&sovereign=1";
  var PRIMALS = "https://primals.eco/";
  var GITHUB = "https://github.com/ecoPrimals";
  var CROWN = "https://protokarya.github.io/sporePrint/";
  var FOOT = "https://footprint.primals.eco/";
  var PLAY = "https://nestgate.io/play";
  var HEAD_GUT = "/data/gut/head-totality.json";
  var ORG = "o.69.0.96.O";
  var THROUGH_HOME = "/nestgate";
  var state = {
    face: "skin",
    pore: "nest",
    lastNest: THROUGH_HOME
  };
  function isEyeChild() {
    try {
      const q = new URLSearchParams(location.search);
      const rgb = String(q.get("rgb") || "").toUpperCase();
      if (rgb === "R" || rgb === "G" || rgb === "B") return true;
      if (q.get("pane") === "1" || q.get("suppressGuide") === "1") return true;
      if (window !== window.top) return true;
    } catch {
    }
    return false;
  }
  function isOuterPublic() {
    const h = (location.hostname || "").toLowerCase();
    if (h === "hud.primals.eco" || h === "www.hud.primals.eco") return true;
    if (document.body?.classList.contains("sn-trefoil")) return true;
    if (document.documentElement.dataset.knot === "trefoil") return true;
    if (document.querySelector('.sn-trefoil, body[data-knot="trefoil"]')) return true;
    return false;
  }
  function nestUrl(path) {
    const p = path || "/";
    if (/^https?:/i.test(p)) return p;
    const u = new URL(p, NEST);
    u.searchParams.set("from", "hud-skin");
    u.searchParams.set("up", HUD_SKIN);
    u.searchParams.set("organism", ORG);
    u.searchParams.set("stack", String(STACK_LAW));
    return u.toString();
  }
  function throughNestUrl(path) {
    const raw = (path || "/").trim() || "/";
    if (/^https?:/i.test(raw)) {
      try {
        const u2 = new URL(raw);
        if (/nestgate\.io$/i.test(u2.hostname)) return throughNestUrl(u2.pathname || "/");
      } catch {
      }
      return raw;
    }
    let p = raw.startsWith("/") ? raw : `/${raw}`;
    if (p === "/" || p === "/nest" || p === "/body") p = THROUGH_HOME;
    else if (p === "/nestgate/" || p.startsWith("/nestgate?")) p = THROUGH_HOME;
    const u = new URL(p, location.origin);
    u.searchParams.set("from", "hud-skin");
    u.searchParams.set("through", "1");
    u.searchParams.set("organism", ORG);
    u.searchParams.set("stack", String(STACK_LAW));
    return u.pathname + u.search + u.hash;
  }
  function ensureCss() {
    if (document.getElementById("hud-trefoil-outer-css")) return;
    const s = document.createElement("style");
    s.id = "hud-trefoil-outer-css";
    s.textContent = [
      'html[data-trefoil-outer="1"]{--tf-outer:#fde047;--tf-nest:#5aad72;--tf-up:#7dd3fc;--tf-skin:#fb923c}',
      'html[data-trefoil-outer="1"] body.sn-trefoil .sn-top .sn-brand strong{color:var(--tf-skin)}',
      "#hud-trefoil-sovereign{position:relative;z-index:35;display:flex;flex-direction:column;gap:6px;",
      "min-height:62vh;margin:6px 8px 12px;padding:8px;border:1px solid #fb923c55;border-radius:12px;",
      "background:linear-gradient(180deg,rgba(12,8,2,.92),rgba(5,8,14,.94))}",
      "#hud-trefoil-sovereign .tf-bar{display:flex;flex-wrap:wrap;gap:6px;align-items:center;",
      "font:10px/1.2 ui-monospace,monospace;color:#cbd5e1}",
      "#hud-trefoil-sovereign .tf-bar b{color:#fb923c}",
      "#hud-trefoil-sovereign .tf-bar .law{color:#94a3b8;flex:1;min-width:12rem}",
      "#hud-trefoil-sovereign .tf-bar button,#hud-trefoil-sovereign .tf-bar a{",
      "border:1px solid #334155;background:transparent;color:#94a3b8;border-radius:999px;",
      "padding:3px 10px;font:inherit;cursor:pointer;text-decoration:none}",
      "#hud-trefoil-sovereign .tf-bar button.on,#hud-trefoil-sovereign .tf-bar a.on,",
      "#hud-trefoil-sovereign .tf-bar button:hover,#hud-trefoil-sovereign .tf-bar a:hover{",
      "border-color:#fde047;color:#fde047}",
      '#hud-trefoil-sovereign .tf-bar [data-tf="nest"].on{border-color:#5aad72;color:#86efac}',
      '#hud-trefoil-sovereign .tf-bar [data-tf="hud"].on{border-color:#fb923c;color:#fdba74}',
      '#hud-trefoil-sovereign .tf-bar [data-tf="up"].on{border-color:#7dd3fc;color:#7dd3fc}',
      "#hud-trefoil-sovereign .tf-addr{width:100%;box-sizing:border-box;border:1px solid #1e293b;",
      "background:#020617;color:#86efac;border-radius:8px;padding:5px 8px;font:10px ui-monospace,monospace}",
      "#hud-trefoil-sovereign iframe#tf-pore{flex:1;width:100%;min-height:54vh;border:1px solid #1e293b;",
      "border-radius:10px;background:#03050a}",
      'html[data-trefoil-outer="1"] #gaia-athome-collapse{display:none!important}',
      'html[data-trefoil-outer="1"] .sn-left a[data-strand="gut"]{color:#86efac;border-color:#5aad7266}',
      'html[data-trefoil-outer="1"] .sn-left a[data-organ="skin"],html[data-trefoil-outer="1"] .sn-links a[data-organ="skin"]{color:#fdba74;border-color:#fb923c66}',
      'html[data-trefoil-outer="1"] .sn-tri.body{outline:1px solid #5aad7255}',
      'html[data-trefoil-outer="1"] .sn-pulse .sn-pill.tf-outer{border-color:#fb923c;color:#fdba74}'
    ].join("");
    document.head.appendChild(s);
  }
  function rearrangeChrome() {
    const root = document.documentElement;
    root.dataset.trefoilOuter = "1";
    root.dataset.sovereignBrowser = "1";
    root.dataset.knot = "trefoil";
    root.dataset.stack = String(STACK_LAW);
    root.dataset.organSkin = "hud";
    root.dataset.organBody = "nestgate";
    root.dataset.faceIo = root.dataset.faceIo || "in";
    if (document.body) {
      document.body.dataset.outerFace = "trefoil";
      document.body.dataset.sovereign = "1";
      document.body.dataset.organSkin = "hud";
      document.body.dataset.organBody = "nestgate";
    }
    const brand = document.querySelector(".sn-top .sn-brand strong, .sn-brand strong");
    if (brand) brand.textContent = "\u2083\u2081 HUD \xB7 SKIN \xB7 PUBLIC";
    const pulse = document.querySelector(".sn-pulse");
    if (pulse && !pulse.querySelector(".tf-outer")) {
      const pill = document.createElement("span");
      pill.className = "sn-pill tf-outer";
      pill.textContent = "GitHub \u2191 \xB7 SKIN \xB7 BODY nest \u2248 primals";
      pill.title = LAW;
      pulse.insertBefore(pill, pulse.firstChild);
    }
    document.querySelectorAll(".sn-left a[data-strand], .sn-links a[data-strand], .sn-tri").forEach((a) => {
      const el = a;
      let strand = el.getAttribute("data-strand") || (el.classList.contains("gut") ? "gut" : el.classList.contains("brain") ? "brain" : el.classList.contains("body") ? "body" : "");
      if (!strand && el.textContent) {
        const t = el.textContent.toUpperCase();
        if (t.includes("GUT")) strand = "gut";
        else if (t.includes("BRAIN")) strand = "brain";
        else if (t.includes("BODY")) strand = "body";
      }
      if (strand === "gut") {
        el.setAttribute("data-tf-dive", "nest");
        el.setAttribute("data-nest-path", "/");
        el.title = "TO nestgate BODY";
      } else if (strand === "brain") {
        el.setAttribute("data-tf-dive", "nest");
        el.setAttribute("data-nest-path", "/reedit");
        el.title = "THROUGH nest \xB7 brain \xB7 BODY tube";
      } else if (strand === "body") {
        el.setAttribute("data-tf-dive", "nest");
        el.setAttribute("data-nest-path", "/");
        el.setAttribute("data-organ", "body");
        el.title = "nestgate = BODY \xB7 near primals.eco";
      }
    });
    const skin = document.querySelector(
      '.sn-left a[data-organ="skin"], .sn-links a[data-organ="skin"], .sn-left a.hot'
    );
    if (skin) {
      skin.setAttribute("data-tf-dive", "up");
      skin.setAttribute("data-organ", "skin");
      skin.title = "HEAD organ \xB7 HUD senses \xB7 totality with FootPrint + Numinous atop nestgate \xB7 below github.io crown";
    }
  }
  function setPore(url, mode) {
    state.pore = mode || state.pore;
    if (mode === "nest") state.lastNest = url;
    const ifr = document.getElementById("tf-pore");
    const addr = document.getElementById("tf-addr");
    if (addr) addr.value = url;
    if (ifr) ifr.src = url;
    document.querySelectorAll("#hud-trefoil-sovereign [data-tf]").forEach((b) => {
      b.classList.toggle("on", b.getAttribute("data-tf") === state.pore);
    });
    try {
      window.dispatchEvent(
        new CustomEvent("gaia-trefoil-pore", {
          detail: { url, mode: state.pore, law: LAW, stack: String(STACK_LAW), at: Date.now() }
        })
      );
    } catch {
    }
  }
  function diveNest(path) {
    setPore(throughNestUrl(path || "/"), "nest");
  }
  function pullUp() {
    const up = /hud\.primals\.eco/i.test(location.hostname) ? HUD_DUAL : HUD_SKIN;
    setPore(up, "up");
    try {
      const u = window.GaiaUnifyOne;
      if (u?.setView) u.setView(document.getElementById("hud-aperture-cross"), "all");
    } catch {
    }
  }
  function showSkinHome() {
    setPore(HUD_DUAL, "hud");
  }
  function showBodyHome() {
    diveNest("/");
  }
  function mountSovereign(host) {
    ensureCss();
    rearrangeChrome();
    const h = host || document.getElementById("hud-stage") || document.getElementById("hud-one");
    if (!h) return null;
    let box = document.getElementById("hud-trefoil-sovereign");
    if (!box) {
      box = document.createElement("div");
      box.id = "hud-trefoil-sovereign";
      box.setAttribute("data-law", LAW);
      box.setAttribute("aria-label", "HUD SKIN \xB7 nestgate BODY pore");
      const stage = document.getElementById("hud-stage");
      if (stage) {
        stage.innerHTML = "";
        stage.appendChild(box);
      } else {
        h.appendChild(box);
      }
    }
    const w2 = window;
    const org = w2.__GAIA_LOCALHOST__ || w2.GaiaBodyOrigin?.organismIp?.() || ORG;
    box.innerHTML = `
    <div class="tf-bar">
      <b>SKIN</b>
      <span class="law">${LAW}</span>
      <a href="${GITHUB}" target="_blank" rel="noopener" title="ABOVE HUD">GitHub \u2191</a>
      <button type="button" data-tf="hud" title="HUD dual in SKIN pore">SKIN \xB7 HUD</button>
      <button type="button" data-tf="nest" class="on" title="BODY \xB7 nestgate.io \xB7 near primals">BODY \xB7 nest</button>
      <button type="button" data-tf="up" title="pull dual-ide into SKIN">\u2191 dual</button>
      <a href="${nestUrl("/")}" target="_blank" rel="noopener" title="open BODY tab">nest \u2197</a>
      <a href="${PRIMALS}" target="_blank" rel="noopener" title="NEAR nestgate">\u2248 primals</a>
      <span style="color:#fdba74;border:1px solid #fb923c66;border-radius:999px;padding:2px 8px">${org}</span>
    </div>
    <input class="tf-addr" id="tf-addr" readonly title="pore address" />
    <iframe id="tf-pore" title="SKIN pore \xB7 THROUGH BODY = /nestgate" allow="autoplay; fullscreen"></iframe>`;
    box.querySelector(".tf-bar")?.addEventListener("click", (ev) => {
      const t = ev.target?.closest("[data-tf]");
      if (!t) return;
      const m = t.getAttribute("data-tf");
      if (m === "nest") showBodyHome();
      else if (m === "up") pullUp();
      else showSkinHome();
    });
    showBodyHome();
    return box;
  }
  function bindTrefoilClicks() {
    if (document.documentElement.dataset.tfBound === "1") return;
    document.documentElement.dataset.tfBound = "1";
    document.addEventListener(
      "click",
      (ev) => {
        const a = ev.target?.closest(
          "[data-tf-dive], .sn-tri, .sn-left a[data-strand], .sn-tab[data-tf-dive]"
        );
        if (!a || isEyeChild()) return;
        let dive = a.getAttribute("data-tf-dive");
        if (!dive) {
          const strand = a.getAttribute("data-strand") || (a.classList.contains("gut") ? "gut" : a.classList.contains("brain") ? "brain" : a.classList.contains("body") ? "body" : "");
          if (strand === "gut" || strand === "brain" || strand === "body") dive = "nest";
          else return;
        }
        if (dive === "up") {
          ev.preventDefault();
          if (!document.getElementById("hud-trefoil-sovereign")) mountSovereign();
          pullUp();
          return;
        }
        if (dive === "nest") {
          ev.preventDefault();
          if (!document.getElementById("hud-trefoil-sovereign")) mountSovereign();
          diveNest(a.getAttribute("data-nest-path") || "/");
        }
      },
      true
    );
  }
  function boot() {
    if (isEyeChild()) return Err({ kind: "eye_child" });
    if (!isOuterPublic() && !document.getElementById("hud-stage")) return Err({ kind: "no_host" });
    ensureCss();
    rearrangeChrome();
    bindTrefoilClicks();
    const stage = document.getElementById("hud-stage");
    const empty = !!(stage && !document.getElementById("pi-compose") && stage.children.length < 2);
    const force = /sovereign=1|trefoil=1|outer=1/i.test(location.search) || /hud\.primals\.eco/i.test(location.hostname);
    if (force || empty) mountSovereign(stage || document.getElementById("hud-one"));
    try {
      window.dispatchEvent(
        new CustomEvent("gaia-trefoil-outer", {
          detail: {
            law: LAW,
            face: "skin",
            body: "nestgate",
            stack: String(STACK_LAW),
            organism: ORG,
            at: Date.now()
          }
        })
      );
    } catch {
    }
    return Ok(void 0);
  }
  var api = {
    v: 3,
    rna: true,
    law: LAW,
    state,
    nestUrl,
    throughNestUrl,
    diveNest,
    pullUp,
    showHudHome: showSkinHome,
    showBodyHome,
    mountSovereign,
    rearrangeChrome,
    boot,
    legacyGlobal: "GaiaTrefoilOuter"
  };
  register("hud-trefoil-outer", api);
  var w = window;
  w.GaiaTrefoilOuter = api;
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      window.setTimeout(() => {
        void boot();
      }, 200);
      window.setTimeout(() => {
        void boot();
      }, 1200);
    });
  } else {
    window.setTimeout(() => {
      void boot();
    }, 200);
    window.setTimeout(() => {
      void boot();
    }, 1200);
  }
})();
