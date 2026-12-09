/* MEITOU protein · emitted from RNA petals/campfire-stories.ts · do not hand-edit */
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

  // src/petals/campfire-stories.ts
  function card(t) {
    const trail = (t.paths || []).slice(0, 4).join(" \u2192 ") || "the path";
    const ret = t.returns ? ` \xB7 return ${t.returns}` : "";
    return `<div class="sn-box"><b>${t.archetype || "traveler"}</b> \xB7 ${t.veil || "\u03C0"} \xB7 ${t.where || "WAN"}${ret}<div class="text-muted">${trail}</div></div>`;
  }
  function mount(el) {
    if (!el) return;
    el.innerHTML = "<b>CAMPFIRE</b><p>who sits here now\u2026</p>";
    const here = location.pathname || "/";
    let hud = (location.hostname || "").indexOf("github.io") >= 0 ? "https://hud.primals.eco" : "";
    Promise.all([
      fetch(hud + "/api/campfire", { cache: "no-store", mode: "cors" }).then((r) => r.json()).catch(() => ({})),
      fetch(hud + "/api/shadow", { cache: "no-store", mode: "cors" }).then((r) => r.json()).catch(() => ({}))
    ]).then(([c, sh]) => {
      const now = c.now && c.now.humans || 0;
      const then = c.then && c.then.humans || 98412;
      const you = ((sh.pins || []).find((p) => p.you) || {}).cc || "";
      const near = (c.nearby || []).map((n) => {
        const mine = you && n.where === you;
        return `<span class="sn-pill"${mine ? ' style="border-color:#4ade80"' : ""}>${mine ? "you \xB7 " : ""}${n.where} \xB7 ${n.n}</span>`;
      }).join(" ");
      const walked = (c.paths || []).find((p) => p.why === here) || (c.paths || [])[0] || {};
      const nPath = walked.humans || 0;
      const why = walked.why || here;
      const em = c.ember || {};
      const coal = em.heat ? ` \xB7 ember <b>${em.heat}</b>${em.ready ? " \xB7 ready" : ""}` : "";
      el.innerHTML = `<b>CAMPFIRE \xB7 NOW ${now} travelers${coal}</b><p>${nPath} humans have walked <code>${why}</code>${c.now && c.now.returning ? ` \xB7 ${c.now.returning} returning` : ""}</p><div>${near || '<span class="sn-pill">NEARBY waiting WAN country</span>'}</div>` + (c.stories || []).map((s) => `<p>${s.story || ""}</p>`).join("") + (c.travelers || []).map(card).join("") + `<p class="text-muted">then ${then} sat here \xB7 golgiBody \xB7 archetypes kept for return \xB7 never IPs \xB7 leave a hot coal</p><p><a class="grx-vbtn" href="https://hud.primals.eco/senses#rain">rain \u2197</a> <a class="grx-vbtn" href="https://hud.primals.eco/senses#skunky">skunky \u2197</a> <a class="grx-vbtn" href="https://protokarya.github.io/sporePrint/cogen/p-np-modalities/">P\u2260NP \u2197</a></p>`;
    });
  }
  function boot() {
    const h = (location.hostname || "").toLowerCase();
    const hash = (location.hash || "").replace("#", "");
    let el = document.getElementById("sn-campfire");
    const physics = h.startsWith("spore") || h.startsWith("cogen") || h.startsWith("hypothesis") || h.startsWith("hud.");
    if (!el && physics) {
      const host = document.getElementById("sn-clutch-pane") || document.getElementById("sn-bottom") || document.querySelector("main.sn-wrap");
      if (host) {
        el = document.createElement("div");
        el.id = "sn-campfire";
        host.appendChild(el);
      }
    }
    if (!el && (hash === "skunky" || hash === "rain" || hash === "thymus")) {
      const stage = document.querySelector("main.sn-wrap") || document.body;
      el = document.createElement("div");
      el.id = "sn-campfire";
      stage.insertBefore(el, stage.firstChild);
    }
    if (el) mount(el);
  }
  var api = {
    v: 2,
    rna: true,
    mount,
    boot,
    stack: STACK_LAW,
    legacyGlobal: "GaiaCampfire"
  };
  register("campfire-stories", api);
  window.GaiaCampfire = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
