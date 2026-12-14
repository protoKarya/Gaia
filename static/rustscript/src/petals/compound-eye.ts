/**
 * compound-eye — flyBrain compound eye over nestgate body
 * Protein: emitted/compound-eye.js · MEITOU RNA · run-it-back 2026-12-11
 * Golgi: cellMembrane/ ≡ golgiBody
 */
// @ts-nocheck
import { register } from "../amalgam-bus";

(function () {
"use strict";

  const LAW = "Gaia=flyBrain · HUD=compound eye (L·R·3rd) · nestgate circles=nerve cluster · pull UP / push DOWN";
  const BODY = "https://nestgate.io/";
  const st = { gaze: null, facet: 15, body: BODY };

  const FACET_COLORS = [
    "#1e293b", "#334155", "#0f766e", "#155e75", "#1d4ed8",
    "#6d28d9", "#a16207", "#b45309", "#be123c", "#047857",
    "#0369a1", "#7c3aed", "#ca8a04", "#ea580c", "#db2777",
    "#f5c542", "#fb923c", "#38bdf8", "#a78bfa", "#4ade80",
    "#94a3b8", "#64748b", "#475569", "#334155", "#1e293b",
  ];

  function tabs() {
    return Array.from(document.querySelectorAll("#hud-tabs .sn-tab[data-facet], #hud-tabs .sn-tab"));
  }

  function paintOmmatidia(activeFacet) {
    const grid = document.getElementById("fly-ommatidia") || document.getElementById("fb-facets");
    if (!grid) return;
    const list = tabs();
    let html = "";
    for (let i = 0; i < 25; i++) {
      const tab = list[i];
      const on = tab && (String(tab.getAttribute("data-facet") || i) === String(activeFacet) || tab.classList.contains("active"));
      const label = tab ? (tab.textContent || "").trim().slice(0, 8) : "";
      const bg = FACET_COLORS[i % FACET_COLORS.length];
      const border = on ? "#f5c542" : "#2a3040";
      const href = tab && tab.getAttribute("data-href") ? tab.getAttribute("data-href") : tab ? `#${tab.getAttribute("data-spot") || tab.getAttribute("data-tab") || ""}` : "#";
      html += `<a class="fb-cell bc-cell" data-facet="${i}" href="${href}" title="${label || "facet " + i}" style="background:${bg};border:1px solid ${border};display:block;text-decoration:none"></a>`;
    }
    grid.innerHTML = html;
  }

  function paintGaze(g) {
    st.gaze = g;
    const el = document.getElementById("fly-gaze") || document.getElementById("fb-gaze");
    if (!el) return;
    if (!g) {
      el.textContent = "gaze: —";
      return;
    }
    const facet = Math.min(24, Math.max(0, Math.floor((g.ax || 0) * 5) * 5 + Math.floor((g.ay || 0) * 5)));
    st.facet = facet;
    el.textContent = `gaze · facet ${facet} · ax=${(g.ax || 0).toFixed(2)} ay=${(g.ay || 0).toFixed(2)} depth=${(g.depth || 0).toFixed(2)} · ${g.seed || "eye"}`;
    paintOmmatidia(facet);
    // steer body path lightly from gaze depth
    const frame = document.getElementById("fly-body-frame") || document.getElementById("fb-body");
    if (frame && g.depth != null) {
      const path = g.depth < 0.34 ? "/" : g.depth < 0.67 ? "/atlas" : "/play";
      const next = `${BODY.replace(/\/$/, "")}${path}?from=fly-eye&embed=1&gaze=1`;
      if (!frame.dataset.path || frame.dataset.path !== path) {
        frame.dataset.path = path;
        // only swap when idle to avoid thrash
        if (!frame.dataset.locked) frame.src = next;
      }
    }
  }

  function syncBodyFrame() {
    const frame = document.getElementById("fly-body-frame") || document.getElementById("fb-body");
    if (!frame) return;
    if (!frame.getAttribute("src")) frame.src = `${BODY}?from=fly-eye&embed=1`;
    document.documentElement.dataset.fly = "1";
    document.documentElement.dataset.flyPart = document.getElementById("fb-live") ? "brain" : "eye";
    document.documentElement.dataset.flyBody = BODY;
  }

  function onGaze(ev) {
    paintGaze(ev && ev.detail);
  }

  function boot() {
    const root = document.getElementById("hud-one") || document.getElementById("fb-live") || document.getElementById("fly-compound");
    if (!root && !document.getElementById("fly-ommatidia") && !document.getElementById("fb-facets")) return;
    syncBodyFrame();
    const active = document.querySelector("#hud-tabs .sn-tab.active");
    const facet = active ? parseInt(active.getAttribute("data-facet") || "15", 10) : 15;
    paintOmmatidia(facet);
    window.addEventListener("gaia-gaze", onGaze);
    try {
      const raw = sessionStorage.getItem("gaiaGaze");
      if (raw) paintGaze(JSON.parse(raw));
    } catch {
    }
    document.getElementById("hud-tabs")?.addEventListener("click", (ev) => {
      const t = ev.target && ev.target.closest && ev.target.closest(".sn-tab");
      if (!t) return;
      const f = parseInt(t.getAttribute("data-facet") || "-1", 10);
      if (f >= 0) paintOmmatidia(f);
    });
    // law line
    const law = document.getElementById("fly-law");
    if (law && !law.dataset.locked) law.title = LAW;
    // nestgate nerve cluster + aspect panes (L 9:16 · 3rd 1:1 · R 16:9)
    try { window.GaiaFlyNerve?.mount?.(); } catch { /* */ }
    try { window.GaiaFlyAspect?.mount?.(); } catch { /* */ }
  }

  const api = { boot, mount: boot, paintOmmatidia, paintGaze, law: LAW, body: BODY, state: st, v: 2, legacyGlobal: "GaiaCompoundEye" };
  register("compound-eye", api);
  window.GaiaCompoundEye = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();

})();