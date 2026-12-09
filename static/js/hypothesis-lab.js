/* MEITOU protein · emitted from RNA petals/hypothesis-lab.ts · do not hand-edit */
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

  // src/petals/hypothesis-lab.ts
  var boot = () => {
  };
  (function() {
    if (window.GaiaHypothesisLab) return;
    const TENSE = ["is", "was", "will"];
    const LOSSY = ["oral", "written", "i"];
    const TLAB = { is: "IS \xB7 observable", was: "WAS \xB7 recorded", will: "WILL BE \xB7 null until collapsed", oral: "ORAL \xB7 lossy \xB7 leak", written: "WRITTEN \xB7 exact \xB7 persist", i: "i \xB7 fill \xB7 not yet real" };
    const TCOL = { is: "#4ade80", was: "#d4a574", will: "#c084fc", oral: "#4ade80", written: "#d4a574", i: "#c084fc" };
    function card(p) {
      const ok = !!p.pass;
      const c = TCOL[p.channel] || TCOL[p.tense] || "#7dd3fc";
      return `<a class="grx-vbtn" style="border-color:${ok ? "#4ade80" : "#f87171"};color:${c}" title="${p.claim || ""} \xB7 ${p.observed || ""}">${ok ? "PASS" : "FAIL"} \xB7 ${p.id}<small> \xB7 ${p.channel || p.tense}</small></a>`;
    }
    function group(probes, pass) {
      if (pass === "alpha") return { alpha: probes.slice().sort((a, b) => String(a.id).localeCompare(b.id)) };
      if (pass === "epitope") {
        const g2 = {};
        probes.forEach((p) => {
          (g2[p.epitope || "other"] || (g2[p.epitope || "other"] = [])).push(p);
        });
        return g2;
      }
      if (pass === "lossy") {
        const g2 = { oral: [], written: [], i: [] };
        probes.forEach((p) => {
          (g2[p.channel] || g2.i).push(p);
        });
        return g2;
      }
      const g = { is: [], was: [], will: [] };
      probes.forEach((p) => {
        (g[p.tense] || g.will).push(p);
      });
      return g;
    }
    function paint(el, d, pass) {
      const probes = d.probes || [];
      const g = group(probes, pass);
      const keys = pass === "tense" ? TENSE : pass === "lossy" ? LOSSY : Object.keys(g);
      const cols = keys.map((k) => `<b style="color:${TCOL[k] || "#7dd3fc"}">${TLAB[k] || k}</b>${(g[k] || []).map(card).join("")}`).join("");
      el.innerHTML = `<div class="sn-box" style="border-color:#d4a574">
      <h3><span>H\u2081 LAB \xB7 LOSSY \u27C2 WRITTEN = i</span>
        <a class="grx-vbtn" href="https://sporeprint.primals.eco/cogen/LOSSY_IS_CREATIVE" target="_blank" rel="noopener">coGen #12 \u2197</a>
        <a class="grx-vbtn" href="https://protokarya.github.io/sporePrint/cogen/epitope-sort-compression/" target="_blank" rel="noopener">#14 \u2197</a>
        <span class="sn-pill">${d.verdict || ""} \xB7 ${d.pass || 0}/${d.n || 0}</span></h3>
      <p class="sn-kv">${d.sort || ""} \xB7 ${d.law || ""}</p>
      <p class="sn-kv"><b>H\u2080</b> ${d.h0 || ""} \xB7 <b>H\u2081</b> ${d.h1 || ""}</p>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">
        <button class="grx-vbtn${pass === "alpha" ? " active" : ""}" data-hpass="alpha">1 \xB7 alpha</button>
        <button class="grx-vbtn${pass === "epitope" ? " active" : ""}" data-hpass="epitope">2 \xB7 epitope</button>
        <button class="grx-vbtn${pass === "tense" ? " active" : ""}" data-hpass="tense">3 \xB7 tense</button>
        <button class="grx-vbtn${pass === "lossy" ? " active" : ""}" data-hpass="lossy">4 \xB7 lossy</button>
      </div>
    </div>
    <nav class="sn-self-wide">${cols}</nav>`;
    }
    async function load(el) {
      if (!el || !document.body.contains(el)) return;
      const d = await fetch("/api/hypothesis", { cache: "no-store" }).then((r) => r.json()).catch(() => ({ probes: [] }));
      el._hyp = d;
      paint(el, d, el._pass || "lossy");
    }
    function mount(el) {
      if (!el || el.dataset.hypBound) return;
      el.dataset.hypBound = "1";
      el._pass = "lossy";
      el.addEventListener("click", (ev) => {
        const b = ev.target.closest("[data-hpass]");
        if (!b || !el._hyp) return;
        el._pass = b.dataset.hpass;
        paint(el, el._hyp, el._pass);
      });
      load(el);
      setInterval(() => load(el), 2e4);
    }
    window.GaiaHypothesisLab = { mount, load };
    boot = function() {
    };
  })();
  var api = {
    v: 2,
    rna: true,
    boot: () => boot(),
    stack: STACK_LAW
  };
  register("hypothesis-lab", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
