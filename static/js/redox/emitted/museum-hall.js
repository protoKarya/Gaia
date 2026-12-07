/* MEITOU protein · emitted from RNA petals/museum-hall.ts · do not hand-edit */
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

  // src/petals/museum-hall.ts
  var boot = () => {
  };
  (function() {
    if (window.GaiaMuseum) return;
    const COL = { "000": "#fde047", "100": "#c084fc", "200": "#4ade80", "300": "#d4a574", "400": "#67e8f9", "500": "#60a5fa", "600": "#fb923c", "700": "#f472b6", "800": "#a3e635", "900": "#94a3b8" };
    function chip(href, lab, n) {
      const c = COL[n] || "#d4a574";
      return `<a class="grx-vbtn" href="${href}" style="border-color:${c};color:${c}">${lab}<small> \xB7 ${n || ""}</small></a>`;
    }
    function box(el, title, col, body) {
      if (!el) return;
      el.innerHTML = `<div class="sn-box" style="border-color:${col}"><h3><span>${title}</span></h3>${body}</div>`;
    }
    function halls(el, d) {
      const links = (d.halls || []).map((h) => chip(h.href, h.name, h.dewey)).join("");
      box(el, "HALLS \xB7 museums open", "#fde047", `<nav class="sn-self-wide">${links}</nav><div class="sn-kv">${d.paintings || 0} paintings \xB7 ${d.organs || 0} organs \xB7 ${(d.bestiary || []).length} beasts \xB7 ${(d.campus || []).length} campus pins</div>`);
    }
    function cards(el, d) {
      const links = (d.cards || []).map((c) => chip(c.href, c.label, c.dewey)).join("");
      box(el, "CARDS \xB7 ectoderm + system + campus", "#f472b6", `<nav class="sn-self-wide">${links}<a class="grx-vbtn" href="/paintings">365 gallery \u2197</a></nav>`);
    }
    function beasts(el, d) {
      const kings2 = d.kingdoms || [];
      const all = d.bestiary || [];
      const rows = (kings2.length ? kings2 : [{ id: "archaea", org: "ecoPrimals", hold: "rust core", href: "https://github.com/ecoPrimals" }]).map(function(k) {
        const links = all.filter((b) => b.kingdom === k.id).map((b) => chip(b.href, `${b.id} \xB7 ${b.animal || b.role} @ ${b.habitat || ""} \u2014 ${b.how || b.role}`, b.dewey)).join("");
        return `<section class="sn-self-wide"><b>${k.id}</b><a class="grx-vbtn" href="${k.href}">${k.org} \u2197</a><span class="sn-pill">${k.hold}</span>${links}</section>`;
      }).join("");
      box(el, "BESTIARY \xB7 kingdoms from commit activity", "#60a5fa", rows || '<div class="sn-kv">empty</div>');
    }
    function kings(el, d) {
      const links = (d.kingdoms || []).map((k) => chip(k.href, k.org + " \xB7 " + k.hold, "500")).join("");
      box(el, "KINGDOMS \xB7 archaea \u27C2 springs \u27C2 amoeba \u27C2 gorilla \u27C2 FIRST stand", "#c084fc", `<nav class="sn-self-wide">${links}</nav>`);
    }
    function campus(el, d) {
      const links = (d.campus || []).map((p) => chip("/senses#mesh", p.label + " " + p.lat.toFixed(3) + "\xB0", p.dewey)).join("");
      box(el, "CAMPUS \xB7 MSU catalogued \xB7 not floating", "#67e8f9", `<div class="sn-kv">Inner GIS locks here. Public science only. WLAN never painted.</div><nav class="sn-self-wide">${links}<a class="grx-vbtn" href="/senses#mesh">lock inner GIS \u2197</a></nav>`);
    }
    function prints(el, d) {
      const f = d.footprint || {};
      const inn = f.inner || {};
      const out = f.outer || {};
      const gates = (window.__gaiaLocals && window.__gaiaLocals.gates || []).map(function(g) {
        return g.painted === false ? `<span class="sn-pill">${g.id} \xB7 lan</span>` : `<a class="grx-vbtn" href="/senses#mesh">${g.id} \xB7 ${g.local || g.ring}</a>`;
      }).join("");
      box(el, "FOOTPRINT \xB7 each gate is its own local", "#38bdf8", `<nav class="sn-self-wide"><a class="grx-vbtn" href="/inner">INNER \xB7 ${inn.role || "this gate"}</a><a class="grx-vbtn" href="/outer">OUTER \xB7 ${out.role || "WAN GIS"}</a><a class="grx-vbtn" href="/senses#mesh">GIS mesh \u2197</a>${gates}</nav><div class="sn-kv">inner maps LAN (private) \u27C2 WAN \xB7 footPrint maps those locals onto reality \xB7 never iframe</div>`);
    }
    function keep(id, yes, fn, d) {
      const el = document.getElementById(id);
      if (yes) fn(el, d);
      else if (el) el.remove();
    }
    function family(el, o) {
      const rows = (o.families || []).map(function(f) {
        const kids = (f.siblings || []).map((s) => chip(s.href, s.name, "300")).join("");
        return `<section class="sn-self-wide"><b>FAMILY \xB7 ${f.id}</b><a class="grx-vbtn" href="${f.href}">${f.org} \u2197</a><span class="sn-pill">${f.hold || ""}</span>${kids}</section>`;
      }).join("");
      box(el, "FAMILY \xB7 headings match siblings in orgs", "#d4a574", rows || '<div class="sn-kv">empty</div>');
    }
    async function __bootInner() {
      const d = await fetch("/api/museum", { cache: "no-store" }).then((r) => r.json()).catch(() => ({ halls: [], cards: [], bestiary: [], campus: [], footprint: {} }));
      const alex = await fetch("/api/dewey", { cache: "no-store" }).then((r) => r.json()).catch(() => ({ bestiary: [] }));
      const seen = {};
      d.bestiary = (d.bestiary || []).concat(alex.bestiary || []).filter(function(b) {
        if (seen[b.id]) return false;
        seen[b.id] = 1;
        return true;
      });
      const o = await fetch("/api/family", { cache: "no-store" }).then((r) => r.json()).catch(() => ({ families: [] }));
      const loc = await fetch("/api/gis/local", { cache: "no-store" }).then((r) => r.json()).catch(() => ({}));
      window.__gaiaLocals = loc.locals || loc;
      const focus = ((document.querySelector("main[data-hall]") || {}).dataset || {}).hall || "all";
      const all = focus === "all";
      keep("sn-family", all || focus === "family" || focus === "bestiary" || focus === "museum", function(el) {
        family(el, o);
      }, d);
      keep("sn-halls", all || focus === "museum", halls, d);
      keep("sn-kings", all || focus === "bestiary" || focus === "museum", kings, d);
      keep("sn-cards", all || focus === "cards", cards, d);
      keep("sn-bestiary", all || focus === "bestiary", beasts, d);
      keep("sn-campus", all || focus === "campus" || focus === "inner", campus, d);
      keep("sn-print", all || focus === "inner" || focus === "outer", prints, d);
    }
    window.GaiaMuseum = { boot };
    boot = __bootInner;
  })();
  var api = {
    v: 2,
    rna: true,
    boot: () => boot(),
    stack: STACK_LAW
  };
  register("museum-hall", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
