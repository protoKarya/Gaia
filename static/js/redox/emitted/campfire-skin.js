/* MEITOU protein · emitted from RNA petals/campfire-skin.ts · do not hand-edit */
"use strict";
(() => {
  // shim:amalgam-shim
  function register(id, api2) {
    const w2 = window;
    if (!w2.GaiaAmalgam || !w2.GaiaAmalgam.register) {
      console.warn("[emit] GaiaAmalgam missing for", id);
      return { ok: false, err: "no-bus" };
    }
    api2.rna = true;
    api2.emit = true;
    return w2.GaiaAmalgam.register(id, api2);
  }

  // src/petals/campfire-skin.ts
  var CSS = `#sn-campfire{width:100%;max-width:none;margin:8px 0 12px;padding:10px;border:1px solid #5aad7266;border-radius:12px;background:#071018;color:#e0dcd6;font:12px/1.35 ui-monospace,monospace}#sn-campfire .cf-head{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 8px}#sn-campfire .cf-head b{color:#d4a574;font-size:13px}#sn-campfire .cf-tools{display:flex;flex-wrap:wrap;gap:5px;margin:0 0 8px}#sn-campfire .cf-tools button{padding:4px 8px;border:1px solid #2dd4bf66;border-radius:999px;background:#0a0c10;color:#99f6e4;font:700 10px ui-monospace,monospace;cursor:pointer}#sn-campfire .cf-tools button.on{border-color:#4ade80;color:#86efac;background:#052e1a}#sn-campfire .cf-law{color:#8a857e;font-size:11px;margin:0 0 10px}#sn-campfire .cf-bars{display:flex;flex-direction:column;gap:6px;width:100%}#sn-campfire .cf-bar{display:grid;grid-template-columns:minmax(7rem,12%) minmax(9rem,22%) minmax(3rem,8%) minmax(0,1fr) auto;gap:8px;align-items:center;width:100%;padding:8px 10px;border:1px solid #5aad72;border-radius:8px;background:linear-gradient(90deg,#0a1410 0%,#071018 55%,#05080e 100%);box-sizing:border-box}#sn-campfire .cf-bar .arch{color:#4ade80;font-weight:700;text-transform:uppercase;letter-spacing:.04em}#sn-campfire .cf-bar .veil{color:#58a6ff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#sn-campfire .cf-bar .where{color:#fde047}#sn-campfire .cf-bar .path{color:#e0dcd6;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#sn-campfire .cf-bar .meta{color:#8a857e;font-size:10px;justify-self:end}#sn-campfire .cf-bar .tri{font-weight:700;letter-spacing:.06em}#sn-campfire .cf-bar .tri-true{color:#4ade80}#sn-campfire .cf-bar .tri-pi{color:#58a6ff}#sn-campfire .cf-bar .tri-false{color:#64748b;opacity:.45}#sn-campfire .cf-bar.path-bar{grid-template-columns:minmax(0,1fr) auto}#sn-campfire .cf-tern{border:1px solid #58a6ff55;border-radius:8px;padding:6px 8px;margin:0 0 8px;color:#99f6e4;font-size:11px}#sn-campfire .cf-tern b{color:#fde047}@media(max-width:720px){#sn-campfire .cf-bar{grid-template-columns:1fr 1fr;grid-auto-rows:auto}#sn-campfire .cf-bar .path,#sn-campfire .cf-bar .meta{grid-column:1/-1}}`;
  function ensure() {
    if (document.getElementById("cf-wide-css")) return;
    const s = document.createElement("style");
    s.id = "cf-wide-css";
    s.textContent = CSS;
    document.head.appendChild(s);
  }
  var api = { ensure, CSS, legacyGlobal: "GaiaCampfireSkin", v: 2, rna: true };
  register("campfire-skin", api);
  var w = window;
  if (!w.GaiaCampfireSkin) w.GaiaCampfireSkin = api;
  ensure();
  function seatCross() {
    const host = (location.hostname || "").toLowerCase();
    if (host !== "hud.primals.eco") return;
    const path = location.pathname || "";
    if (path !== "/" && !/^\/senses\/?$/.test(path)) return;
    if (document.querySelector('script[src*="hud-vitruvian-live.js?v=foot12"]')) return;
    const s = document.createElement("script");
    s.src = "/static/js/redox/emitted/hud-vitruvian-live.js?v=foot12";
    s.onload = () => {
      const live = window.GaiaVitruvianLive;
      try {
        live?.mount?.();
      } catch {
      }
    };
    (document.head || document.documentElement).appendChild(s);
  }
  seatCross();
})();
