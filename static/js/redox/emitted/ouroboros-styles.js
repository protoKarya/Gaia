/* MEITOU protein · emitted from RNA petals/ouroboros-styles.ts · do not hand-edit */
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

  // src/petals/ouroboros-styles.ts
  var boot = () => {
  };
  (function() {
    let W = window;
    W.__GaiaOuroInjectStyles = function(D) {
      if (D.getElementById("ouroboros-orthogonal-css")) return;
      let s = D.createElement("style");
      s.id = "ouroboros-orthogonal-css";
      s.textContent = [
        /* ── HUD COMPRESSION & GEOMETRIC ALIGNMENT ── */
        "#hud-one, #ng-hook-chain, #hud-stage {",
        "  width: min(1280px, calc(100vw - 24px)) !important;",
        "  max-width: 1280px !important;",
        "  margin-left: auto !important;",
        "  margin-right: auto !important;",
        "  box-sizing: border-box !important;",
        "}",
        "#hud-one {",
        "  padding: 10px 14px !important;",
        "  border-radius: 12px 12px 0 0 !important;",
        "  border-bottom: 1px solid rgba(88,166,255,0.22) !important;",
        "  background: linear-gradient(180deg, rgba(13,18,26,0.96), rgba(9,13,19,0.96)) !important;",
        "}",
        "#ng-hook-chain {",
        "  margin-top: 0 !important;",
        "  margin-bottom: 10px !important;",
        "  border-radius: 0 0 12px 12px !important;",
        "  border-top: none !important;",
        "}",
        "#hud-tabs {",
        "  gap: 4px !important;",
        "  align-items: center !important;",
        "}",
        "#hud-tabs button {",
        "  padding: 3px 9px !important;",
        "  font-size: 11px !important;",
        "  letter-spacing: 0.01em !important;",
        "}",
        '#hud-tabs button[data-ortho-primary="1"] {',
        "  border-color: rgba(250,204,21,0.55) !important;",
        "  color: #fde68a !important;",
        "  background: rgba(250,204,21,0.10) !important;",
        "  font-weight: 600 !important;",
        "}",
        '#hud-tabs button[data-ortho-primary="1"][aria-selected="true"] {',
        "  border-color: #4ade80 !important;",
        "  color: #ecfdf5 !important;",
        "  background: rgba(34,197,94,0.20) !important;",
        "  box-shadow: 0 0 14px rgba(74,222,128,0.25) !important;",
        "}",
        /* ── OUROBOROS ORTHOGONAL TOTALITY PANEL ── */
        /* ── PREVENT #hud-centre GLOBE BLEED-THROUGH UNDER FULL-STAGE TABS ── */
        'body:not([data-hud-view="centre"]):not([data-hud-view="eyes"]) #hud-centre { display: none !important; }',
        /* ── ETERNAL OUTER CRON HALO ON #hud-centre GLOBE ── */
        "#hud-centre::after {",
        '  content: ""; position: absolute; inset: -14px; border-radius: 50%; pointer-events: none;',
        "  border: 1.5px dashed rgba(250,204,21,0.42);",
        "  box-shadow: 0 0 0 6px rgba(88,166,255,0.12), inset 0 0 22px rgba(250,204,21,0.10);",
        "}",
        /* ── INNER 3-WORDS + GOOGLE EARTH + OSINT BEACON BAR ── */
        ".ob-geolock-bar {",
        "  display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 9px;",
        "  padding: 7px 10px; background: #070b12; border: 1px solid rgba(74, 222, 128, 0.35); border-radius: 10px;",
        "}",
        ".ob-tri-input {",
        "  background: #0d1420; color: #4ade80; border: 1px solid #2b4438; border-radius: 7px;",
        "  padding: 4px 9px; font: 700 11px ui-monospace, monospace; width: 220px;",
        "}",
        ".ob-beacon-sel {",
        "  background: #0d1420; color: #fde68a; border: 1px solid #3f3a24; border-radius: 7px;",
        "  padding: 4px 8px; font: 10.5px ui-monospace, monospace; max-width: 280px;",
        "}",
        ".ob-earth-link {",
        "  display: inline-flex; align-items: center; gap: 4px; text-decoration: none;",
        "  background: rgba(37, 99, 235, 0.2); color: #93c5fd; border: 1px solid rgba(96, 165, 250, 0.55);",
        "  border-radius: 7px; padding: 4px 9px; font: 600 10.5px ui-monospace, monospace;",
        "}",
        ".ob-earth-link:hover { background: rgba(37, 99, 235, 0.35); color: #fff; }",
        ".ob-earth-link.sv { background: rgba(234, 179, 8, 0.16); color: #fde047; border-color: rgba(250, 204, 21, 0.5); }",
        "#hud-ouroboros {",
        "  background: radial-gradient(ellipse at 50% 0%, rgba(18,26,38,0.96), rgba(7,10,15,0.98));",
        "  border: 1px solid rgba(88,166,255,0.28);",
        "  border-radius: 14px;",
        "  padding: 12px 14px 14px;",
        "  color: #e6edf3;",
        "  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;",
        "  box-shadow: 0 16px 48px rgba(0,0,0,0.65);",
        "}",
        ".ob-topbar {",
        "  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;",
        "  gap: 8px; padding-bottom: 10px; border-bottom: 1px solid rgba(48,54,61,0.85);",
        "}",
        ".ob-title-group { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }",
        ".ob-badge {",
        "  font-size: 10.5px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;",
        "  color: #fde047; background: rgba(250,204,21,0.12); border: 1px solid rgba(250,204,21,0.45);",
        "  padding: 3px 9px; border-radius: 999px;",
        "}",
        ".ob-sub { font-size: 11px; color: #8b949e; }",
        ".ob-controls { display: flex; flex-wrap: wrap; gap: 5px; align-items: center; }",
        ".ob-btn {",
        "  background: rgba(22,27,34,0.92); color: #9ca3af; border: 1px solid rgba(63,72,84,0.8);",
        "  border-radius: 7px; padding: 4px 9px; font: 11px/1.2 inherit; cursor: pointer; transition: all 0.15s;",
        "}",
        ".ob-btn:hover { color: #f3f4f6; border-color: #60a5fa; }",
        ".ob-btn.active { color: #ecfdf5; border-color: #4ade80; background: rgba(34,197,94,0.16); font-weight: 600; }",
        ".ob-btn.amber.active { color: #fef3c7; border-color: #facc15; background: rgba(250,204,21,0.16); }",
        ".ob-btn.sound { color: #c4b5fd; border-color: rgba(167,139,250,0.55); }",
        ".ob-btn.sound.active { color: #fff; background: rgba(139,92,246,0.28); border-color: #a78bfa; }",
        /* ── MAIN ORTHOGONAL WORKSPACE GRID ── */
        ".ob-grid {",
        "  display: grid; gap: 12px; margin-top: 12px; align-items: stretch;",
        "  grid-template-columns: minmax(360px, 470px) minmax(0, 1fr);",
        "}",
        '#hud-ouroboros[data-ob-mode="ouroboros"] .ob-grid { grid-template-columns: minmax(0, 1fr) !important; }',
        '#hud-ouroboros[data-ob-mode="ouroboros"] .ob-right-col { display: none !important; }',
        '#hud-ouroboros[data-ob-mode="mercator"] .ob-grid { grid-template-columns: minmax(0, 1fr) !important; }',
        '#hud-ouroboros[data-ob-mode="mercator"] .ob-left-col { display: none !important; }',
        '#hud-ouroboros[data-ob-mode="matrix"] .ob-merc-card { display: none !important; }',
        "@media (max-width: 980px) { .ob-grid { grid-template-columns: minmax(0, 1fr); } }",
        ".ob-card {",
        "  background: #090d13; border: 1px solid #1f2937; border-radius: 11px;",
        "  padding: 9px 10px; display: flex; flex-direction: column; gap: 6px; position: relative; overflow: hidden;",
        "}",
        ".ob-card-head {",
        "  display: flex; align-items: center; justify-content: space-between; gap: 8px;",
        "  font-size: 10.5px; color: #9ca3af; letter-spacing: 0.04em;",
        "}",
        ".ob-card-head strong { color: #e5e7eb; font-size: 11px; letter-spacing: 0.06em; text-transform: uppercase; }",
        ".ob-canvas-wrap { position: relative; width: 100%; display: flex; justify-content: center; align-items: center; }",
        "#ob-circle-cv {",
        "  width: 100%; max-width: 460px; aspect-ratio: 1 / 1; display: block; cursor: crosshair;",
        "  border-radius: 10px; background: radial-gradient(circle at 50% 50%, #0b1320 0%, #05070b 74%, #030407 100%);",
        "}",
        '#hud-ouroboros[data-ob-mode="ouroboros"] #ob-circle-cv { max-width: 680px; }',
        "#ob-merc-cv {",
        "  width: 100%; aspect-ratio: 2.05 / 1; display: block; cursor: grab;",
        "  border-radius: 8px; background: #07101c; border: 1px solid #1e293b;",
        "}",
        '#hud-ouroboros[data-ob-mode="mercator"] #ob-merc-cv { aspect-ratio: 2.15 / 1; }',
        "#ob-merc-cv:active { cursor: grabbing; }",
        /* ── DOT ⟂ GRID MATRIX (8×8 ORTHOGONAL EIGEN-LATTICE) ── */
        ".ob-matrix-wrap { overflow-x: auto; }",
        ".ob-matrix {",
        "  width: 100%; border-collapse: separate; border-spacing: 2px; font-size: 9.5px;",
        "}",
        ".ob-matrix th {",
        "  color: #6b7280; font-weight: 600; padding: 2px 4px; text-align: center; white-space: nowrap;",
        "}",
        ".ob-matrix th.row-hdr { text-align: left; width: 78px; }",
        ".ob-matrix td {",
        "  height: 22px; border-radius: 4px; background: #0f1622; border: 1px solid #1b2432;",
        "  text-align: center; cursor: pointer; color: #9ca3af; transition: all 0.12s; padding: 0 3px; white-space: nowrap;",
        "}",
        ".ob-matrix td:hover { border-color: #60a5fa; color: #fff; }",
        ".ob-matrix td.ortho-axis {",
        "  background: rgba(56,189,248,0.11); border-color: rgba(56,189,248,0.38);",
        "}",
        ".ob-matrix td.ortho-dot {",
        "  background: rgba(74,222,128,0.26) !important; border-color: #4ade80 !important;",
        "  color: #fff !important; font-weight: 700; box-shadow: 0 0 10px rgba(74,222,128,0.4);",
        "}",
        /* ── SOLAR SPECTRUM ↔ SOUND BAR ── */
        ".ob-spectrum-strip {",
        "  display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 3px; margin-top: 8px;",
        "}",
        ".ob-spec-band {",
        "  border: 1px solid rgba(255,255,255,0.14); border-radius: 6px; padding: 4px 2px;",
        "  text-align: center; cursor: pointer; background: rgba(13,17,23,0.9); transition: transform 0.12s, border-color 0.12s;",
        "}",
        ".ob-spec-band:hover, .ob-spec-band.lit {",
        "  transform: translateY(-2px); border-color: #fff; box-shadow: 0 4px 12px rgba(0,0,0,0.5);",
        "}",
        ".ob-spec-swatch { height: 5px; border-radius: 3px; margin: 0 3px 3px; }",
        ".ob-spec-nm { font-size: 9px; color: #e5e7eb; font-weight: 700; display: block; }",
        ".ob-spec-hz { font-size: 8.5px; color: #9ca3af; display: block; }",
        /* ── TELEMETRY READOUT FOOTER ── */
        ".ob-readout {",
        "  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;",
        "  gap: 8px; margin-top: 8px; padding-top: 8px; border-top: 1px solid #1f2937; font-size: 10.5px; color: #9ca3af;",
        "}",
        ".ob-readout b { color: #f3f4f6; }",
        ".ob-pill-stat { padding: 2px 8px; border-radius: 999px; background: #111827; border: 1px solid #283548; }"
      ].join("\n");
      D.head.appendChild(s);
    };
    boot = function() {
    };
  })();
  var api = {
    v: 2,
    rna: true,
    boot: () => boot(),
    stack: STACK_LAW
  };
  register("ouroboros-styles", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
