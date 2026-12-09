/* MEITOU protein · emitted from RNA petals/hud-nestgate-body.ts · do not hand-edit */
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

  // src/petals/hud-nestgate-body.ts
  var LAW = "NESTGATE BODY \xB7 IN=nestgate.io \xB7 OUT=primals.eco/primal.eco \xB7 click HUD \u2192 body area";
  var BODY_SRC = "https://nestgate.io/?from=hud-body&organism=o.69.0.96.O&_v=4";
  if (window.GaiaBodyOrigin && window.GaiaBodyOrigin.nestgateUrl) {
    const n = String(window.GaiaBodyOrigin.nestgateUrl() || "");
    if (/nestgate\.io/i.test(n)) BODY_SRC = n.replace(/\?.*$/, "") + "?from=hud-body&organism=o.69.0.96.O&_v=4";
  }
  if (/nestgate\.io/i.test(location.hostname)) {
    BODY_SRC = "/?from=hud-body&organism=o.69.0.96.O&_v=4";
  }
  var MAP_URL = "/data/gut/nestgate-hud-body.json";
  var LAYERS = [
    { id: "skin", color: "#5aad72", unify: "feel", label: "skin" },
    { id: "head", color: "#ff8c6b", unify: "earth", label: "head" },
    { id: "brain", color: "#9b7ed4", unify: "neural", label: "brain" },
    { id: "heart", color: "#e056fd", unify: "steam", label: "heart" },
    { id: "guts", color: "#ffd93d", unify: "body", label: "guts" },
    { id: "metabolism", color: "#f0883e", unify: "all", label: "metabolism" },
    { id: "muscle", color: "#d45b5b", unify: "colony", label: "muscle" },
    { id: "ground", color: "#58a6ff", unify: "fp", label: "ground" }
  ];
  var state = { map: null, focus: null };
  function cw() {
    return window.GaiaCrossWire || null;
  }
  function ensureCss() {
    if (document.getElementById("hud-nest-body-css")) return;
    let s = document.createElement("style");
    s.id = "hud-nest-body-css";
    s.textContent = [
      '#hud-aperture-cross[data-klein="up"] .ap-body{z-index:40}',
      "#hud-aperture-cross .ap-body{position:absolute;z-index:65;inset:auto 2% 2% 2%;max-height:58%;",
      "display:none;flex-direction:column;gap:6px;padding:8px 10px;border-radius:14px;",
      "background:rgba(6,8,10,.94);border:1px solid #2a3040;box-shadow:0 0 0 1px rgba(90,173,114,.28),0 12px 40px rgba(0,0,0,.55);",
      "font:10px/1.3 ui-monospace,monospace;color:#e0dcd6;pointer-events:auto;overflow:hidden}",
      '#hud-aperture-cross[data-unify="body"] .ap-body,',
      '#hud-aperture-cross[data-unify="guts"] .ap-body,',
      '#hud-aperture-cross[data-unify="all"] .ap-body.show-all{display:flex}',
      '#hud-aperture-cross[data-unify="body"] .ap-body,',
      '#hud-aperture-cross[data-unify="guts"] .ap-body{inset:4% 3% 4% 3%;max-height:none}',
      "#hud-aperture-cross .ap-body .nb-head{display:flex;flex-wrap:wrap;gap:6px;align-items:center}",
      "#hud-aperture-cross .ap-body .nb-head b{color:#5aad72;letter-spacing:.08em}",
      "#hud-aperture-cross .ap-body .nb-law{color:#8a857e;font-size:9px}",
      "#hud-aperture-cross .ap-body .nb-faces{display:grid;grid-template-columns:1fr 1fr;gap:6px;font-size:9px}",
      "#hud-aperture-cross .ap-body .nb-face{border:1px solid #1e2228;border-radius:8px;padding:6px 8px}",
      "#hud-aperture-cross .ap-body .nb-face.in{border-color:#5aad7255}",
      "#hud-aperture-cross .ap-body .nb-face.out{border-color:#ff8c6b55}",
      "#hud-aperture-cross .ap-body .nb-face strong{display:block;margin-bottom:2px}",
      "#hud-aperture-cross .ap-body .nb-face.in strong{color:#5aad72}",
      "#hud-aperture-cross .ap-body .nb-face.out strong{color:#ff8c6b}",
      "#hud-aperture-cross .ap-body .nb-frame-wrap{flex:1;min-height:130px;border-radius:10px;overflow:hidden;",
      "border:1px solid #1e2228;background:#000;position:relative}",
      "#hud-aperture-cross .ap-body .nb-frame-wrap iframe{position:absolute;inset:0;width:100%;height:100%;border:0}",
      "#hud-aperture-cross .ap-body .nb-x{display:grid;grid-template-columns:72px 1fr 1fr;gap:3px;max-height:11rem;overflow:auto}",
      "#hud-aperture-cross .ap-body .nb-x .hd{color:#8a857e;font-size:8px;letter-spacing:.06em;text-transform:uppercase;padding:2px 4px}",
      "#hud-aperture-cross .ap-body .nb-x .ly{color:let(--lc,#5aad72);padding:4px 6px;border-radius:6px;border:1px solid #1e2228;cursor:pointer}",
      "#hud-aperture-cross .ap-body .nb-x .ly.on{box-shadow:inset 0 0 0 1px let(--lc,#5aad72)}",
      "#hud-aperture-cross .ap-body .nb-x .cell{border:1px solid #1e2228;border-radius:6px;padding:4px 6px;cursor:pointer;background:rgba(15,17,20,.65);color:#94a3b8}",
      "#hud-aperture-cross .ap-body .nb-x .cell:hover{border-color:#5aad72;color:#e0dcd6}",
      "#hud-aperture-cross .ap-body .nb-x .cell.out:hover{border-color:#ff8c6b}",
      "#hud-aperture-cross .ap-body .nb-actions{display:flex;flex-wrap:wrap;gap:5px}",
      "#hud-aperture-cross .ap-body .nb-actions button{border:1px solid #2a3040;background:transparent;color:#94a3b8;",
      "border-radius:999px;padding:3px 10px;font:inherit;cursor:pointer}",
      "#hud-aperture-cross .ap-body .nb-actions .hot{border-color:#5aad72;color:#5aad72}",
      "#hud-aperture-cross .ap-body .nb-thru{color:#94a3b8;font-size:9px}"
    ].join("");
    document.head.appendChild(s);
  }
  function setUnify(view) {
    try {
      if (window.GaiaUnifyOne && window.GaiaUnifyOne.setView) {
        window.GaiaUnifyOne.setView(document.getElementById("hud-aperture-cross"), view);
      }
    } catch (_) {
    }
  }
  function focusLayer(id, opts) {
    opts = opts || {};
    state.focus = id;
    let L = LAYERS.filter(function(x) {
      return x.id === id;
    })[0];
    if (L && !opts.silentUnify) setUnify(L.unify === "body" ? "body" : L.unify);
    try {
      window.dispatchEvent(new CustomEvent("gaia-nest-body", {
        detail: { layer: id, unify: L && L.unify, at: Date.now() }
      }));
    } catch (_) {
    }
    let panel = document.querySelector("#hud-aperture-cross .ap-body");
    if (panel) paintFocus(panel);
  }
  function paintFocus(panel) {
    panel.querySelectorAll(".nb-x .ly").forEach(function(el) {
      el.classList.toggle("on", el.getAttribute("data-layer") === state.focus);
    });
    let thru = panel.querySelector(".nb-thru");
    let C = cw();
    let face = C && C.state ? C.state.face : "in";
    if (thru) {
      thru.textContent = state.focus ? "focus " + state.focus + " \xB7 face " + face.toUpperCase() + (C && C.wireForLayer(state.focus) ? " \xB7 " + C.wireForLayer(state.focus).label : "") : LAW;
    }
  }
  function crossClick(layer, face) {
    let C = cw();
    focusLayer(layer, { silentUnify: true });
    if (C) {
      C.cross({
        layer,
        face,
        open: true,
        target: face === "in" ? "iframe" : "_blank",
        keepUnify: true
      });
    } else if (face === "in") {
      let ifr = document.querySelector("#hud-aperture-cross .ap-body iframe");
      if (ifr) ifr.src = BODY_SRC + "&layer=" + encodeURIComponent(layer) + "&face=cis&t=" + Date.now();
    } else {
      window.open("https://primals.eco/", "_blank", "noopener");
    }
    paintFocus(document.querySelector("#hud-aperture-cross .ap-body"));
  }
  function wireRows() {
    let C = cw();
    return LAYERS.map(function(L) {
      let w = C && C.wireForLayer(L.id);
      let inLabel = w ? w.inPath || "/" : "/";
      let outLabel = w ? String(w.outPath).replace(/^https?:\/\//, "").slice(0, 28) : "primals.eco";
      return '<div class="ly" data-layer="' + L.id + '" style="--lc:' + L.color + '">' + L.label + '</div><div class="cell" data-x-layer="' + L.id + '" data-x-face="in" title="IN nestgate.io">' + inLabel + '</div><div class="cell out" data-x-layer="' + L.id + '" data-x-face="out" title="OUT primals.eco / primal.eco">' + outLabel + "</div>";
    }).join("");
  }
  function render(panel) {
    if (!panel) return;
    panel.innerHTML = '<div class="nb-head"><b>BODY \xB7 CROSSWIRE</b><span class="nb-law">click HUD / cells \u2192 body area</span></div><div class="nb-faces"><div class="nb-face in"><strong>IN \xB7 cis \xB7 nestgate.io</strong>what comes in \xB7 body chassis</div><div class="nb-face out"><strong>OUT \xB7 trans \xB7 primals.eco / primal.eco</strong>what goes out \xB7 public face</div></div><div class="nb-frame-wrap"><iframe title="nestgate BODY IN" src="' + BODY_SRC + '" allow="autoplay"></iframe></div><div class="nb-x"><div class="hd">layer</div><div class="hd">IN \xB7 nestgate.io</div><div class="hd">OUT \xB7 primals.eco</div>' + wireRows() + '</div><div class="nb-actions"><button type="button" class="hot" data-nb="in">face IN</button><button type="button" data-nb="out">face OUT</button><button type="button" data-nb="brain">brain</button><button type="button" data-nb="guts">guts</button><button type="button" data-nb="muscle">muscle</button></div><div class="nb-thru">' + LAW + "</div>";
    panel.onclick = function(ev) {
      let cell = ev.target.closest("[data-x-layer]");
      if (cell) {
        crossClick(cell.getAttribute("data-x-layer"), cell.getAttribute("data-x-face"));
        return;
      }
      let ly = ev.target.closest("[data-layer]");
      if (ly) {
        let C = cw();
        let face = C && C.state ? C.state.face : "in";
        crossClick(ly.getAttribute("data-layer"), face);
        return;
      }
      let btn = ev.target.closest("[data-nb]");
      if (!btn) return;
      let act = btn.getAttribute("data-nb");
      let X = cw();
      if (act === "in" || act === "out") {
        if (X) X.setFace(act);
        let faceRow = document.querySelector("#hud-aperture-cross .ap-io");
        if (faceRow) {
          faceRow.querySelectorAll("[data-io]").forEach(function(b) {
            b.classList.toggle("on-in", act === "in" && b.getAttribute("data-io") === "in");
            b.classList.toggle("on-out", act === "out" && b.getAttribute("data-io") === "out");
          });
        }
        paintFocus(panel);
      } else {
        crossClick(act, X && X.state && X.state.face || "in");
      }
    };
  }
  function ensurePanel(box) {
    ensureCss();
    document.documentElement.dataset.body = "nestgate";
    if (!box) box = document.getElementById("hud-aperture-cross");
    if (!box) return null;
    let image = box.querySelector("#ap-image") || box;
    let panel = image.querySelector(".ap-body");
    if (!panel) {
      panel = document.createElement("div");
      panel.className = "ap-body";
      panel.setAttribute("data-law", LAW);
      image.appendChild(panel);
    }
    if (box.getAttribute("data-unify") === "all") panel.classList.add("show-all");
    render(panel);
    fetch(MAP_URL, { cache: "no-store", credentials: "same-origin" }).then(function(r) {
      return r.ok ? r.json() : null;
    }).then(function(j) {
      if (j) state.map = j;
    }).catch(function() {
    });
    try {
      if (cw() && cw().mount) cw().mount(box);
    } catch (_) {
    }
    return panel;
  }
  function boot() {
    let n = 0;
    let t = setInterval(function() {
      let box = document.getElementById("hud-aperture-cross");
      if (box && box.querySelector("#ap-image")) {
        clearInterval(t);
        ensurePanel(box);
      } else if (++n > 80) clearInterval(t);
    }, 200);
  }
  var mountIntoAperture = ensurePanel;
  var api = {
    v: 3,
    rna: true,
    law: LAW,
    layers: LAYERS,
    state,
    focusLayer,
    crossClick,
    mountIntoAperture,
    boot,
    stack: STACK_LAW,
    legacyGlobal: "GaiaNestBody"
  };
  register("hud-nestgate-body", api);
  window.GaiaNestBody = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
