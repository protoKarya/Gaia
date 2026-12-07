/* MEITOU protein · emitted from RNA petals/hud-rimworld-colony.ts · do not hand-edit */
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

  // src/petals/hud-rimworld-colony.ts
  var LAW = "RIMWORLD \u2192 HUD \xB7 colony chrome teaches NUCLEUS";
  var APPID = "294100";
  var TARGET_URL = "/data/gut/rimworld-hud-target.json";
  var PLAY_URL = "/runtime/membrane/rimworld-play.json";
  var PLAY_FALLBACK = "/data/gut/rimworld-play.json";
  var NEURAL = "/api/neural/status";
  var state = { target: null, play: null, neural: null, tip: 0 };
  function ensureCss() {
    if (document.getElementById("hud-rim-colony-css")) return;
    let s = document.createElement("style");
    s.id = "hud-rim-colony-css";
    s.textContent = [
      '#hud-aperture-cross[data-klein="up"] .ap-rim{z-index:40}',
      "#hud-aperture-cross .ap-rim{position:absolute;z-index:5;inset:auto 2% 2% 2%;max-height:52%;",
      "display:none;flex-direction:column;gap:6px;padding:8px 10px;border-radius:14px;",
      "background:rgba(12,10,8,.94);border:1px solid #5c4a32;box-shadow:0 0 0 1px rgba(212,165,116,.28),0 12px 40px rgba(0,0,0,.55);",
      "font:10px/1.3 ui-monospace,monospace;color:#e8e0d4;pointer-events:auto;overflow:hidden}",
      '#hud-aperture-cross[data-unify="colony"] .ap-rim,',
      '#hud-aperture-cross[data-unify="all"] .ap-rim.show-all{display:flex}',
      '#hud-aperture-cross[data-unify="colony"] .ap-rim{inset:6% 5% 6% 5%;max-height:none}',
      '#hud-aperture-cross[data-unify="colony"] .ap-unify .ap-fp{opacity:.18}',
      '#hud-aperture-cross[data-unify="colony"] .ap-unify #pi-viz.in-aperture{opacity:.12;pointer-events:none}',
      '#hud-aperture-cross[data-unify="colony"] .ap-unify #pi-feel.in-aperture{opacity:.12;pointer-events:none}',
      "#hud-aperture-cross .ap-rim .rm-head{display:flex;flex-wrap:wrap;gap:6px;align-items:center}",
      "#hud-aperture-cross .ap-rim .rm-head b{color:#d4a574;letter-spacing:.08em}",
      "#hud-aperture-cross .ap-rim .rm-live{color:#86efac}",
      "#hud-aperture-cross .ap-rim .rm-off{color:#f87171}",
      "#hud-aperture-cross .ap-rim .rm-res{display:flex;flex-wrap:wrap;gap:5px}",
      "#hud-aperture-cross .ap-rim .rm-chip{border:1px solid #3f3428;border-radius:8px;padding:3px 8px;background:rgba(20,16,12,.7)}",
      "#hud-aperture-cross .ap-rim .rm-chip em{color:#8a857e;font-style:normal;font-size:9px;display:block}",
      "#hud-aperture-cross .ap-rim .rm-alerts{display:flex;flex-direction:column;gap:3px;max-height:7rem;overflow:auto}",
      "#hud-aperture-cross .ap-rim .rm-alert{border-left:3px solid #d4a574;padding:3px 8px;background:rgba(40,28,12,.55);border-radius:0 6px 6px 0}",
      "#hud-aperture-cross .ap-rim .rm-alert.warn{border-left-color:#fbbf24}",
      "#hud-aperture-cross .ap-rim .rm-alert.bad{border-left-color:#f87171}",
      "#hud-aperture-cross .ap-rim .rm-pawns{display:flex;flex-wrap:wrap;gap:4px;max-height:5.5rem;overflow:auto}",
      "#hud-aperture-cross .ap-rim .rm-pawn{min-width:72px;padding:4px 6px;border-radius:8px;border:1px solid #3f3428;background:#14110e;text-align:center}",
      "#hud-aperture-cross .ap-rim .rm-pawn.on{border-color:#5aad72;color:#86efac}",
      "#hud-aperture-cross .ap-rim .rm-pawn.off{border-color:#334155;color:#64748b}",
      "#hud-aperture-cross .ap-rim .rm-map{flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:3px}",
      "#hud-aperture-cross .ap-rim .rm-row{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:4px 6px;border-radius:6px;background:rgba(15,12,10,.55);border:1px solid #2a241c}",
      "#hud-aperture-cross .ap-rim .rm-row .rim{color:#d4a574}",
      "#hud-aperture-cross .ap-rim .rm-row .gaia{color:#7dd3fc}",
      "#hud-aperture-cross .ap-rim .rm-actions{display:flex;flex-wrap:wrap;gap:5px}",
      "#hud-aperture-cross .ap-rim .rm-actions button{border:1px solid #5c4a32;background:transparent;color:#d4a574;",
      "border-radius:999px;padding:3px 10px;font:inherit;cursor:pointer}",
      "#hud-aperture-cross .ap-rim .rm-actions button.hot{border-color:#86efac;color:#86efac}",
      "#hud-aperture-cross .ap-rim .rm-tip{color:#8a857e;font-size:9px}"
    ].join("");
    document.head.appendChild(s);
  }
  function getJson(url) {
    return fetch(url, { credentials: "same-origin", cache: "no-store" }).then(function(r) {
      return r.ok ? r.json() : null;
    }).catch(function() {
      return null;
    });
  }
  function playing() {
    if (state.play && state.play.playing) return true;
    if (state.play && state.play.process === "RimWorldWin64") return true;
    return false;
  }
  function alertsFromNeural(n) {
    let out = [];
    if (!n) {
      out.push({ cls: "warn", text: "Neural status quiet \u2014 colony still teaches chrome" });
      return out;
    }
    let mode = String(n.mode || n.health && n.health.mode || "");
    if (mode && mode.toLowerCase().indexOf("coord") < 0) {
      out.push({ cls: "warn", text: "Tower not COORDINATED \xB7 mode=" + mode });
    } else {
      out.push({ cls: "", text: "Tower Atomic \xB7 COORDINATED (colony calm)" });
    }
    let healthy = n.primals_healthy != null ? n.primals_healthy : n.lifecycle && n.lifecycle.healthy;
    let count = n.primals_count != null ? n.primals_count : n.lifecycle && n.lifecycle.count;
    if (healthy != null && count != null && healthy < count) {
      out.push({ cls: "bad", text: "Colonists down \xB7 primals " + healthy + "/" + count });
    } else if (count != null) {
      out.push({ cls: "", text: "Colonist bar full \xB7 primals " + (healthy != null ? healthy : count) + "/" + count });
    }
    let caps = n.registered_capabilities != null ? n.registered_capabilities : n.capabilities && n.capabilities.count;
    if (caps != null) out.push({ cls: "", text: "Stockpile \xB7 " + caps + " capabilities" });
    return out;
  }
  function resourceChips(n) {
    let healthy = n && (n.primals_healthy != null ? n.primals_healthy : n.lifecycle && n.lifecycle.healthy);
    let count = n && (n.primals_count != null ? n.primals_count : n.lifecycle && n.lifecycle.count);
    let caps = n && (n.registered_capabilities != null ? n.registered_capabilities : n.capabilities && n.capabilities.count);
    let pids = n && (n.pids_alive != null ? n.pids_alive : null);
    return [
      { k: "FOOD", v: healthy != null ? healthy + " healthy" : "\u2014" },
      { k: "STEEL", v: caps != null ? caps + " caps" : "\u2014" },
      { k: "PAWNS", v: count != null ? healthy != null ? healthy + "/" + count : String(count) : pids != null ? String(pids) : "\u2014" },
      { k: "SILVER", v: playing() ? "IN GAME" : "docked" }
    ];
  }
  function pawns(n) {
    let life = n && n.lifecycle && n.lifecycle.primals || [];
    let pids = n && n.pids || [];
    let rows = life.length ? life : pids;
    if (!rows.length) {
      return '<div class="rm-pawn off">no scan</div>';
    }
    return rows.slice(0, 16).map(function(p) {
      let alive = !!(p && (p.alive || p.state === "active" || p.pid));
      let name = p && (p.primal || p.name || p.id) || p && p.pid || "?";
      return '<div class="rm-pawn ' + (alive ? "on" : "off") + '" title="' + String(name) + '">' + String(name).slice(0, 10) + "</div>";
    }).join("");
  }
  function mapRows(target) {
    let map2 = target && target.map || [];
    if (!map2.length) return '<div class="rm-tip">loading rim\u2192gaia map\u2026</div>';
    return map2.map(function(m) {
      return '<div class="rm-row"><div class="rim">RIM \xB7 ' + esc(m.rim) + '</div><div class="gaia">GAIA \xB7 ' + esc(m.gaia) + "</div></div>";
    }).join("");
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function(c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function launchRim() {
    let a = document.createElement("a");
    a.href = "steam://rungameid/" + APPID;
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }
  function render(panel) {
    if (!panel) return;
    let live = playing();
    let alerts = alertsFromNeural(state.neural);
    let chips = resourceChips(state.neural);
    panel.innerHTML = '<div class="rm-head"><b>COLONY \xB7 RIMWORLD</b><span class="' + (live ? "rm-live" : "rm-off") + '">' + (live ? "\xE2\u2014\x8F PLAYING NOW" : "\u25CB docked") + '</span><span style="margin-left:auto;color:#8a857e">appid ' + APPID + '</span></div><div class="rm-res">' + chips.map(function(c) {
      return '<div class="rm-chip"><em>' + esc(c.k) + "</em>" + esc(c.v) + "</div>";
    }).join("") + '</div><div class="rm-alerts">' + alerts.map(function(a) {
      return '<div class="rm-alert ' + (a.cls || "") + '">' + esc(a.text) + "</div>";
    }).join("") + '</div><div class="rm-pawns" title="colonist bar = primals">' + pawns(state.neural) + '</div><div class="rm-map">' + mapRows(state.target) + '</div><div class="rm-actions"><button type="button" data-rm="launch" class="hot">steam:// RimWorld</button><button type="button" data-rm="board">design board</button><button type="button" data-rm="refresh">rescan</button><button type="button" data-rm="tip">next tip</button></div><div class="rm-tip">' + tipText() + "</div>";
    panel.onclick = function(ev) {
      let t = ev.target.closest("[data-rm]");
      if (!t) return;
      let act = t.getAttribute("data-rm");
      if (act === "launch") launchRim();
      else if (act === "board") window.open("/static/rimworld-colony.html", "_blank");
      else if (act === "refresh") refresh(panel);
      else if (act === "tip") {
        state.tip++;
        render(panel);
      }
    };
  }
  function tipText() {
    let tips = [
      "Watch the RimWorld alert stack \u2014 that is how Gaia WARNs should stack + click-inspect.",
      "Colonist bar at bottom = primal rail. One glance = who is ACTIVE.",
      "Resource strip = capability / membrane meters. Always visible, never modal.",
      "Work tab priorities = unify modes. Assign attention, do not micromanage every tick.",
      "Pause / 1\xC3\u2014 / 3\xC3\u2014 = redox tempo. Colony thinks in speeds; so should the HUD.",
      "Inspect pane = Neural detail for the selected primal. Select \u2192 know.",
      LAW
    ];
    let map2 = state.target && state.target.map || [];
    map2.forEach(function(m) {
      tips.push("RIM " + m.rim + " \u2192 HUD " + (m.hud || m.gaia));
    });
    return tips[state.tip % tips.length];
  }
  function refresh(panel) {
    return Promise.all([
      getJson(TARGET_URL),
      getJson(PLAY_URL).then(function(j) {
        return j || getJson(PLAY_FALLBACK);
      }),
      getJson(NEURAL)
    ]).then(function(arr) {
      state.target = arr[0] || state.target;
      state.play = arr[1] || state.play;
      state.neural = arr[2] || state.neural;
      render(panel);
    });
  }
  function ensurePanel(box) {
    ensureCss();
    if (!box) box = document.getElementById("hud-aperture-cross");
    if (!box) return null;
    let image = box.querySelector("#ap-image") || box;
    let panel = image.querySelector(".ap-rim");
    if (!panel) {
      panel = document.createElement("div");
      panel.className = "ap-rim";
      panel.setAttribute("data-law", LAW);
      image.appendChild(panel);
    }
    if (box.getAttribute("data-unify") === "all") panel.classList.add("show-all");
    refresh(panel);
    return panel;
  }
  function mountIntoAperture(box) {
    return ensurePanel(box || document.getElementById("hud-aperture-cross"));
  }
  function boot() {
    let n = 0;
    let t = setInterval(function() {
      let box = document.getElementById("hud-aperture-cross");
      if (box && box.querySelector("#ap-image")) {
        clearInterval(t);
        mountIntoAperture(box);
      } else if (++n > 80) clearInterval(t);
    }, 200);
  }
  var api = {
    v: 3,
    rna: true,
    law: LAW,
    state,
    mountIntoAperture,
    ensurePanel,
    refresh,
    boot,
    stack: STACK_LAW,
    legacyGlobal: "GaiaRimColony"
  };
  register("hud-rimworld-colony", api);
  window.GaiaRimColony = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
