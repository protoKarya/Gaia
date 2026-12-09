/* MEITOU protein · emitted from RNA petals/hud-crosswire-faces.ts · do not hand-edit */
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

  // src/petals/hud-crosswire-faces.ts
  var LAW = "CROSSWIRE \xB7 nestgate.io = IN (cis) \xB7 primals.eco + primal.eco = OUT (trans)";
  var FACES = {
    in: {
      id: "in",
      face: "cis",
      label: "IN",
      host: "https://nestgate.io",
      alts: ["https://www.nestgate.io", "https://in.nestgate.io", "https://ecoprimals.github.io/nestgate.io"]
    },
    out: {
      id: "out",
      face: "trans",
      label: "OUT",
      host: "https://primals.eco",
      alts: ["https://primal.eco", "https://hud.primals.eco", "https://www.primals.eco", "https://ecoprimals.github.io"]
    }
  };
  var WIRES = [
    { unify: "feel", layer: "skin", inPath: "/chipmunk", outPath: "https://hud.primals.eco/", label: "FEEL \u2192 skin" },
    { unify: "earth", layer: "head", inPath: "/senses", outPath: "https://hud.primals.eco/", label: "EARTH \u2192 head" },
    { unify: "neural", layer: "brain", inPath: "/neural", outPath: "https://primals.eco/", label: "NUCLEUS \u2192 brain" },
    { unify: "steam", layer: "heart", inPath: "/polaris", outPath: "https://primal.eco/", label: "STEAM \u2192 heart" },
    { unify: "body", layer: "guts", inPath: "/", outPath: "https://primals.eco/", label: "BODY \u2192 guts tract" },
    { unify: "guts", layer: "guts", inPath: "/reedit", outPath: "https://primals.eco/", label: "GUTS \u2192 guts" },
    { unify: "colony", layer: "muscle", inPath: "/spacedock", outPath: "https://hud.primals.eco/static/dual-ide.htm", label: "COLONY \u2192 muscle" },
    { unify: "fp", layer: "ground", inPath: "/atlas", outPath: "https://primals.eco/", label: "FootPrint \u2192 ground" },
    { unify: "all", layer: "metabolism", inPath: "/#layers", outPath: "https://hud.primals.eco/static/dual-ide.htm", label: "ONE \u2192 metabolism" }
  ];
  var state = { face: "in", last: null };
  function absIn(path) {
    if (!path) return FACES.in.host + "/";
    if (/^https?:/i.test(path)) return path;
    return FACES.in.host + (path.charAt(0) === "/" ? path : "/" + path);
  }
  function absOut(path) {
    if (!path) return FACES.out.host + "/";
    if (/^https?:/i.test(path)) return path;
    return FACES.out.host + (path.charAt(0) === "/" ? path : "/" + path);
  }
  function wireForUnify(unify) {
    for (let i = 0; i < WIRES.length; i++) {
      if (WIRES[i].unify === unify) return WIRES[i];
    }
    return WIRES[WIRES.length - 1];
  }
  function wireForLayer(layer) {
    for (let i = 0; i < WIRES.length; i++) {
      if (WIRES[i].layer === layer) return WIRES[i];
    }
    return null;
  }
  function setFace(face) {
    face = face === "out" || face === "trans" ? "out" : "in";
    state.face = face;
    document.documentElement.dataset.faceIo = face;
    document.documentElement.dataset.kleinFace = FACES[face].face;
    try {
      window.dispatchEvent(new CustomEvent("gaia-crosswire-face", {
        detail: { face, cis: face === "in", host: FACES[face].host, law: LAW, at: Date.now() }
      }));
    } catch (_) {
    }
    return face;
  }
  function cross(opts) {
    opts = opts || {};
    let face = setFace(opts.face || state.face);
    let wire = opts.wire || opts.layer && wireForLayer(opts.layer) || wireForUnify(opts.unify || "body");
    if (!wire) return null;
    let url = face === "in" ? absIn(wire.inPath) : absOut(wire.outPath);
    state.last = { wire, face, url, at: Date.now() };
    try {
      if (window.GaiaNestBody && window.GaiaNestBody.focusLayer) {
        window.GaiaNestBody.focusLayer(wire.layer, { silentUnify: !!opts.keepUnify });
      }
    } catch (_) {
    }
    try {
      if (!opts.keepUnify && window.GaiaUnifyOne && window.GaiaUnifyOne.setView && opts.unify) {
        window.GaiaUnifyOne.setView(document.getElementById("hud-aperture-cross"), opts.unify);
      }
    } catch (_) {
    }
    try {
      window.dispatchEvent(new CustomEvent("gaia-crosswire", {
        detail: { layer: wire.layer, unify: wire.unify, face, url, label: wire.label, law: LAW, at: Date.now() }
      }));
    } catch (_) {
    }
    if (opts.open !== false) {
      if (opts.target === "iframe") {
        let ifr = document.querySelector("#hud-aperture-cross .ap-body iframe");
        if (face === "in" && ifr) {
          ifr.src = "/static/nestgate.html?in=hud-body&layer=" + encodeURIComponent(wire.layer) + "&face=cis&_v=" + Date.now();
        } else {
          window.open(url, "_blank", "noopener");
        }
      } else if (opts.target === "same") {
        location.href = url;
      } else {
        window.open(url, "_blank", "noopener");
      }
    }
    return state.last;
  }
  function ensureCss() {
    if (document.getElementById("hud-crosswire-css")) return;
    let s = document.createElement("style");
    s.id = "hud-crosswire-css";
    s.textContent = [
      "#hud-aperture-cross .ap-io{display:flex;gap:4px;flex-wrap:wrap;width:100%;margin-top:2px;position:relative;z-index:71}",
      "#hud-aperture-cross .ap-io button{border:1px solid #334155;background:transparent;color:#94a3b8;",
      "border-radius:999px;padding:2px 10px;font:inherit;cursor:pointer}",
      "#hud-aperture-cross .ap-io button.on-in{color:#5aad72;border-color:#5aad72}",
      "#hud-aperture-cross .ap-io button.on-out{color:#ff8c6b;border-color:#ff8c6b}",
      'html[data-face-io="in"] #hud-aperture-cross .ap-unify-btns button.on{box-shadow:0 0 0 1px #5aad7255}',
      'html[data-face-io="out"] #hud-aperture-cross .ap-unify-btns button.on{box-shadow:0 0 0 1px #ff8c6b55}',
      "#hud-aperture-cross .ap-cross-hint{font:9px/1.2 ui-monospace,monospace;color:#8a857e;width:100%}",
      "#hud-aperture-cross .ap-org{display:flex;gap:6px;flex-wrap:wrap;align-items:center;width:100%;margin-top:2px;position:relative;z-index:71}",
      "#hud-aperture-cross .ap-org .org-ip{border:1px solid #fbbf2466;background:#422006aa;color:#fde68a;border-radius:999px;padding:2px 10px}",
      "#hud-aperture-cross .ap-org .org-pi{border:1px solid #38bdf866;background:#0c4a6e88;color:#7dd3fc;border-radius:999px;padding:2px 10px}",
      "#hud-aperture-cross .ap-org .org-veil{color:#94a3b8}"
    ].join("");
    document.head.appendChild(s);
  }
  function orgBits() {
    let G = window.GaiaBodyOrigin;
    return {
      ip: G && G.organismIp && G.organismIp() || "o.69.0.96.O",
      pi: G && G.bodyPi && G.bodyPi() || "\u03C0.43.38.32",
      veil: G && G.piVeil && G.piVeil() || "3.14~~~~~~~",
      home: G && G.state && G.state.cfg && G.state.cfg.athome && G.state.cfg.athome.collapse || "http://192.168.4.248:8080/?at=home"
    };
  }
  function ensureOrgChrome(box) {
    if (!box) box = document.getElementById("hud-aperture-cross");
    if (!box) return;
    let chrome = box.querySelector(".ap-chrome") || box;
    let row = chrome.querySelector(".ap-org");
    let bits = orgBits();
    if (!row) {
      row = document.createElement("div");
      row.className = "ap-org";
      row.setAttribute("aria-label", "GAIA@HOME organism IP \xB7 \u03C0 veil");
      let io = chrome.querySelector(".ap-io");
      if (io && io.nextSibling) chrome.insertBefore(row, io.nextSibling);
      else if (io) chrome.appendChild(row);
      else chrome.appendChild(row);
    }
    row.innerHTML = '<a class="org-ip" href="' + bits.home + '" title="GAIA@HOME \xB7 shared \u03C0-body localhost">GAIA@HOME \xB7 ' + bits.ip + '</a><span class="org-pi" title="BODY northGate \u03C0 IP">' + bits.pi + '</span><span class="org-veil" title="\u03C0 veil">' + bits.veil + "</span>";
  }
  function ensureIoChrome(box) {
    ensureCss();
    if (!box) box = document.getElementById("hud-aperture-cross");
    if (!box) return;
    let chrome = box.querySelector(".ap-chrome") || box;
    let row = chrome.querySelector(".ap-io");
    if (!row) {
      row = document.createElement("div");
      row.className = "ap-io";
      row.setAttribute("aria-label", "IN nestgate.io \xB7 OUT primals.eco");
      row.innerHTML = '<button type="button" data-io="in" class="on-in" title="nestgate.io = IN (cis)">IN \xB7 nestgate.io</button><button type="button" data-io="out" title="primals.eco / primal.eco = OUT (trans)">OUT \xB7 primals.eco</button><span class="ap-cross-hint">' + LAW + "</span>";
      let unify = chrome.querySelector(".ap-unify-btns");
      if (unify && unify.nextSibling) chrome.insertBefore(row, unify.nextSibling);
      else chrome.appendChild(row);
      row.addEventListener("click", function(ev) {
        let t = ev.target.closest("[data-io]");
        if (!t) return;
        setFace(t.getAttribute("data-io"));
        row.querySelectorAll("[data-io]").forEach(function(b) {
          b.classList.toggle("on-in", b.getAttribute("data-io") === "in" && state.face === "in");
          b.classList.toggle("on-out", b.getAttribute("data-io") === "out" && state.face === "out");
        });
        let hint = row.querySelector(".ap-cross-hint");
        if (hint) {
          hint.textContent = state.face === "in" ? "IN \xB7 clicks open nestgate.io body areas (cis)" : "OUT \xB7 clicks open primals.eco / primal.eco (trans)";
        }
      });
    }
    setFace(state.face);
    ensureOrgChrome(box);
  }
  function bindUnifyClicks(box) {
    if (!box) box = document.getElementById("hud-aperture-cross");
    if (!box || box.dataset.crosswireBound === "1") return;
    box.dataset.crosswireBound = "1";
    box.addEventListener("click", function(ev) {
      let btn = ev.target.closest(".ap-unify-btns [data-unify]");
      if (!btn) return;
      let unify = btn.getAttribute("data-unify");
      if (!unify || unify === "arm") return;
      setTimeout(function() {
        cross({
          unify,
          face: state.face,
          open: true,
          target: state.face === "in" ? "iframe" : "_blank",
          keepUnify: true
        });
      }, 0);
    }, true);
  }
  function mount(box) {
    box = box || document.getElementById("hud-aperture-cross");
    ensureIoChrome(box);
    ensureOrgChrome(box);
    bindUnifyClicks(box);
    return box;
  }
  window.addEventListener("gaia-body-origin", function() {
    ensureOrgChrome(document.getElementById("hud-aperture-cross"));
  });
  function boot() {
    let n = 0;
    let t = setInterval(function() {
      let box = document.getElementById("hud-aperture-cross");
      if (box) {
        clearInterval(t);
        mount(box);
      } else if (++n > 80) clearInterval(t);
    }, 150);
  }
  var api = {
    v: 3,
    rna: true,
    law: LAW,
    faces: FACES,
    wires: WIRES,
    state,
    setFace,
    cross,
    wireForUnify,
    wireForLayer,
    absIn,
    absOut,
    mount,
    ensureOrgChrome,
    boot,
    stack: STACK_LAW,
    legacyGlobal: "GaiaCrossWire"
  };
  register("hud-crosswire-faces", api);
  window.GaiaCrossWire = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
