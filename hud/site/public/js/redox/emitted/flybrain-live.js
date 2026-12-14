/* MEITOU protein · emitted from RNA petals/flybrain-live.ts · do not hand-edit */
"use strict";
(() => {
  // shim:amalgam-shim
  function register(id, api) {
    const w = window;
    if (!w.GaiaAmalgam || !w.GaiaAmalgam.register) {
      console.warn("[emit] GaiaAmalgam missing for", id);
      return { ok: false, err: "no-bus" };
    }
    api.rna = true;
    api.emit = true;
    return w.GaiaAmalgam.register(id, api);
  }

  // src/petals/flybrain-live.ts
  (function() {
    "use strict";
    const st = { gaze: null, gut: null, npu: null, esn: null };
    function paintFacets(cells) {
      const grid = document.getElementById("fb-facets");
      if (!grid) return;
      if (!cells || !cells.length) {
        let html2 = "";
        for (let i = 0; i < 25; i++) html2 += '<div class="fb-cell"></div>';
        grid.innerHTML = html2;
        return;
      }
      const map = {};
      cells.forEach((c) => {
        map[`${c.r},${c.c}`] = c;
      });
      let html = "";
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 5; c++) {
          const hit = map[`${r},${c}`];
          html += `<div class="fb-cell" style="background:${hit && hit.glow ? hit.glow : "#12141a"}"></div>`;
        }
      }
      grid.innerHTML = html;
    }
    function paintGaze(g) {
      st.gaze = g;
      const el = document.getElementById("fb-gaze");
      if (!el || !g) return;
      el.textContent = `gaze \xB7 ax=${(g.ax || 0).toFixed(2)} ay=${(g.ay || 0).toFixed(2)} depth=${(g.depth || 0).toFixed(2)} \xB7 seed=${g.seed || "?"} \xB7 ${g.lat ?? "?"},${g.lon ?? "?"} \xB7 ${g.at || ""}`;
    }
    function paintNpu() {
      const box = document.getElementById("fb-npu");
      if (!box) return;
      const seats = st.gut && st.gut.npu_seats || st.npu && st.npu.npu_seats || [];
      const seatsHtml = seats.map((s) => `<span class="seat">${s}</span>`).join("");
      const pred = st.esn && st.esn.tiny_predict;
      const esnOk = st.esn && st.esn.ok;
      const body = st.gut && st.gut.organism && st.gut.organism.body && st.gut.organism.body.home || "https://nestgate.io/";
      box.innerHTML = `<div class="sn-kv"><b>law</b> ${st.gut && st.gut.law || "Gaia IS flyBrain \xB7 HUD=eye \xB7 nestgate=body"}</div>
      <div class="sn-kv" style="margin-top:6px"><b>BODY</b> <a class="grx-vbtn" href="${body}">nestgate.io</a></div>
      <div class="sn-kv" style="margin-top:6px"><b>NPU seats</b> ${seatsHtml || "\u2014"}</div>
      <div class="sn-kv" style="margin-top:6px"><b>ESN smoke</b> ${esnOk ? "LIVE" : "pending"} ${pred != null ? "\xB7 pred " + JSON.stringify(pred) : ""}</div>
      <div class="sn-kv" style="margin-top:6px"><b>Animat Steve</b> <span id="fb-animat">neuromod bridge\u2026</span> \xB7 <a class="grx-vbtn" href="https://gitlab.com/singularityedge/animat-steve" rel="noopener">SNN \u2197</a></div>
      <div class="sn-kv" style="margin-top:6px"><b>CR3BP</b> <a class="grx-vbtn" href="/npu-threebody.html">three-body plate</a> \xB7 <a class="grx-vbtn" href="/data/reality/cr3bp-connectome.geojson">geojson</a></div>`;
    }
    async function loadGut() {
      const pill = document.getElementById("fb-pill");
      try {
        const [g, n, e] = await Promise.all([
          fetch("/data/gut/flybrain-hud-eyeball.json", { cache: "no-store" }).then((r) => r.json()).catch(() => null),
          fetch("/data/gut/npu-threebody-connectome-pivot.json", { cache: "no-store" }).then((r) => r.json()).catch(() => null),
          fetch("/data/gut/flybrain-esn-smoke.json", { cache: "no-store" }).then((r) => r.json()).catch(() => null)
        ]);
        st.gut = g;
        st.npu = n;
        st.esn = e;
        if (pill) pill.textContent = g ? `phase ${g.phase != null ? g.phase : "?"} \xB7 flyBrain` : "gut missing";
        const meta = document.getElementById("fb-meta");
        if (meta && g) {
          meta.textContent = `${g.identity && g.identity.brain} \u2192 ${g.identity && g.identity.eyeball} \u2192 body ${g.identity && g.identity.body || "nestgate.io"} \xB7 locator ${g.identity && g.identity.locator}`;
        }
        paintNpu();
        paintFacets(null);
      } catch (err) {
        if (pill) pill.textContent = "gut error";
      }
    }
    function onGaze(ev) {
      const g = ev && ev.detail;
      if (!g) return;
      paintGaze(g);
      if (g.cells) paintFacets(g.cells);
      if (g.source === "animat-bridge") {
        const el = document.getElementById("fb-animat");
        if (el && g.neuromod) {
          el.textContent = (g.affect || "snn") + " \xB7 L" + (document.documentElement.dataset.animatLayer || "?") + " \xB7 ACh " + Number(g.neuromod.ACh || 0).toFixed(2) + " \xB7 Fear " + Number(g.neuromod.Fear || 0).toFixed(2);
        }
      }
    }
    function onAnimat(ev) {
      const d = ev && ev.detail;
      const el = document.getElementById("fb-animat");
      if (!el || !d) return;
      el.textContent = (d.affect || "snn") + " \xB7 L" + (d.layer || "?") + " \xB7 bridge LIVE";
    }
    function boot() {
      if (!document.getElementById("fb-live")) return;
      window.addEventListener("gaia-gaze", onGaze);
      window.addEventListener("gaia-animat", onAnimat);
      void loadGut();
      try {
        window.GaiaBingoLive && window.GaiaBingoLive.refresh && window.GaiaBingoLive.refresh();
      } catch {
      }
    }
    const api = { boot, mount: boot, loadGut, paintGaze, state: st, v: 1, legacyGlobal: "GaiaFlyBrain" };
    register("flybrain-live", api);
    window.GaiaFlyBrain = api;
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
    else boot();
  })();
})();
