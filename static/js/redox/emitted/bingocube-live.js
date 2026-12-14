/* MEITOU protein · emitted from RNA petals/bingocube-live.ts · gaia-gaze v2 */
"use strict";
(() => {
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

  var st = {
    seed: new URLSearchParams(location.search).get("seed") || "msu",
    x: parseFloat(new URLSearchParams(location.search).get("x") || "0.50") || 0.5,
    mode: "spotlight"
  };
  function apiUrl() {
    return `/api/bingocube/veil/${encodeURIComponent(st.seed)}/${st.x.toFixed(3)}/${st.mode}`;
  }
  function paintCube(cells) {
    const grid = document.getElementById("bc-cube-grid") || document.getElementById("anc-cube-grid") || document.getElementById("fb-facets");
    if (!grid) return;
    const map = {};
    (cells || []).forEach((c) => {
      map[`${c.r},${c.c}`] = c;
    });
    let html = "";
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        const hit = map[`${r},${c}`];
        html += `<div class="bc-cell fb-cell" style="background:${hit?.glow || "#12141a"}"></div>`;
      }
    }
    grid.innerHTML = html;
  }
  function emitGaze(d) {
    const m = d.modalities || {};
    const loc = d.locate || {};
    const ax = Math.max(0, Math.min(1, (Number(m.attention?.pct) || st.x * 100) / 100));
    const ay = Math.max(0, Math.min(1, (Number(m.curiosity?.cells) || 0) / 25));
    const gaze = {
      ax,
      ay,
      depth: st.x,
      seed: st.seed,
      x: st.x,
      lat: loc.lat,
      lon: loc.lon,
      note: loc.note,
      cells: d.cells,
      at: new Date().toISOString(),
      law: "Attention×Curiosity×Interaction = saccade · Gaia flyBrain steers HUD eyeball"
    };
    try {
      sessionStorage.setItem("gaiaGaze", JSON.stringify(gaze));
    } catch {
    }
    try {
      window.dispatchEvent(new CustomEvent("gaia-gaze", { detail: gaze }));
    } catch {
    }
    try {
      window.GaiaAmalgam?.emit?.("gaia-gaze", gaze);
    } catch {
    }
    return gaze;
  }
  async function refresh() {
    try {
      const d = await (await fetch(apiUrl(), { cache: "no-store" })).json();
      paintCube(d.cells);
      const mod = document.getElementById("bc-mod");
      const m = d.modalities;
      if (mod && m) {
        mod.innerHTML = `<div class="sn-box"><b style="color:#38bdf8">Wave \xB7 Attention</b><div class="sn-kv">${m.attention?.ask}<br><b>${m.attention?.pct}%</b></div></div>
        <div class="sn-box"><b style="color:#fbbf24">Photon \xB7 Curiosity</b><div class="sn-kv">${m.curiosity?.ask}<br><b>${m.curiosity?.cells}</b>/25</div></div>
        <div class="sn-box"><b style="color:#a78bfa">Reaction \xB7 Interaction</b><div class="sn-kv">${m.interaction?.ask}<br><b>${m.interaction?.state}</b></div></div>`;
      }
      const fp = d.footprint?.mouth;
      const frame = document.getElementById("bc-fp");
      const open = document.getElementById("bc-fp-open");
      if (open && fp) open.href = fp;
      if (frame && fp) frame.src = fp.includes("embed=1") ? fp : `${fp}&embed=1&eye=center&pane=1`;
      const pill = document.getElementById("bc-pill");
      if (pill) pill.textContent = `${d.primal_live ? "primal LIVE" : "veil"} \xB7 ${st.seed} \xB7 x=${st.x.toFixed(2)}`;
      const meta = document.getElementById("bc-meta") || document.getElementById("anc-meta");
      const loc = d.locate || {};
      if (meta) meta.textContent = `${loc.id || "?"} \xB7 ${loc.lat}, ${loc.lon} \xB7 ${loc.note || ""}`;
      try {
        sessionStorage.setItem(
          "gaiaGisPin",
          JSON.stringify({ id: "bingoCube", lat: loc.lat, lon: loc.lon, col: "#a78bfa", href: `/bingo?seed=${st.seed}` })
        );
      } catch {
      }
      emitGaze(d);
      return d;
    } catch {
      return null;
    }
  }
  function boot() {
    if (!document.getElementById("bc-live") && !document.getElementById("anc-cube-grid") && !document.getElementById("fb-live")) return;
    document.addEventListener("click", (ev) => {
      const t = ev.target;
      const bx = t?.closest?.("[data-bc-x]");
      if (bx) {
        st.x = parseFloat(bx.getAttribute("data-bc-x") || "0.5") || 0.5;
        void refresh();
      }
      const bs = t?.closest?.("[data-bc-seed]");
      if (bs) {
        st.seed = bs.getAttribute("data-bc-seed") || "msu";
        void refresh();
      }
    });
    void refresh();
    setInterval(() => void refresh(), 12e3);
  }
  var api = { mount: boot, boot, refresh, emitGaze, state: st, v: 2, legacyGlobal: "GaiaBingoLive" };
  register("bingocube-live", api);
  window.GaiaBingoLive = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
