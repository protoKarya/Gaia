/* MEITOU protein · emitted from RNA petals/tube-feet.ts · do not hand-edit */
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

  // src/petals/tube-feet.ts
  var CSS = `#sn-tube-feet{display:flex;flex-wrap:wrap;gap:.35rem;align-items:flex-start;padding:.35rem .55rem;background:#071018ee;border-top:1px solid #fde04766;color:#e6d7c3;font:11px/1.35 ui-monospace,monospace}html[data-paint] #sn-tube-feet{border:0;background:transparent;padding:.2rem 0;max-height:7.2rem;overflow:auto}#sn-tube-feet .eat{flex:1 1 12rem}#sn-tube-feet .eat b{color:#fde047;letter-spacing:.06em;font-size:10px}#sn-tube-feet .cnt{color:#86efac;margin-left:.35rem}#sn-tube-feet a{display:inline-block;margin:.1rem .15rem 0 0;padding:.15rem .4rem;border:1px solid #3dff3d55;color:#86efac;border-radius:7px;text-decoration:none}#sn-tube-feet a.on{background:#fde047;color:#041008;border-color:#fde047}#sn-tube-catch{margin:.25rem 0 0;padding:.3rem .45rem;border:1px dashed #f8717166;border-radius:8px;font:11px/1.35 ui-monospace,monospace;color:#fca5a5}#sn-tube-catch b{color:#f87171;margin-right:.35rem}#sn-tube-catch a{color:#86efac;margin-right:.35rem}`;
  function canon(h) {
    try {
      const u = new URL(h, location.href);
      return u.origin + u.pathname.replace(/\/$/, "");
    } catch {
      return (h || "").split("#")[0].replace(/\/$/, "");
    }
  }
  function paint(data) {
    let el = document.getElementById("sn-tube-feet");
    if (!el) {
      el = document.createElement("nav");
      el.id = "sn-tube-feet";
      el.setAttribute("aria-label", "thymus tube feet");
      const bottom = document.getElementById("sn-bottom");
      if (bottom) bottom.appendChild(el);
      else document.body.appendChild(el);
    }
    const here = location.pathname.replace(/\/$/, "") || "/";
    const host = location.hostname;
    const seen = {};
    const feet = (data.feet || []).filter((f) => {
      const k = canon(f.href);
      if (seen[k]) return false;
      seen[k] = 1;
      return true;
    }).slice(0, 16);
    const meal = feet.find((f) => canon(f.href).indexOf(here) >= 0 || (f.href || "").indexOf(host) >= 0) || feet[0] || {};
    const pods = feet.map((f) => `<a href="${f.href}">${f.title}</a>`).join("");
    const catchRows = data.catch || [];
    const hit = catchRows.find((c) => canon(c.fail || "") === canon(location.href) || (c.fail || "").indexOf(host) >= 0);
    const catchHtml = catchRows.length ? `<div id="sn-tube-catch"><b>CATCH</b>` + (hit ? `fail\u2192 <a href="${hit.live}">UPPER live</a> \xB7 <a href="${hit.hud}">HUD mesh</a>` : catchRows.slice(0, 3).map((c) => `<a href="${c.live}">${(c.live || "").replace(/^https?:\/\//, "").slice(0, 28)}</a>`).join(" ") + ` \xB7 <a href="https://hud.primals.eco/senses#mesh">HUD mesh</a>`) + `</div>` : "";
    el.innerHTML = `<div class="eat"><b>FEET</b><span class="cnt">${feet.length}</span><div>${meal.title || here}</div></div><div>${pods}</div>${catchHtml}`;
    el.querySelectorAll("a").forEach((a) => a.classList.toggle("on", canon(a.href) === canon(meal.href || here)));
  }
  function boot() {
    if (!document.getElementById("sn-feet-css")) {
      const s = document.createElement("style");
      s.id = "sn-feet-css";
      s.textContent = CSS;
      document.head.appendChild(s);
    }
    const tryFeet = (path) => fetch(path, { cache: "no-store" }).then((r) => r.ok ? r.json() : Promise.reject(r.status));
    tryFeet("/api/feet").catch(() => tryFeet("/api/thymus/feet")).then((d) => paint(d)).catch(
      () => paint({
        feet: [],
        catch: [
          {
            fail: location.href,
            live: "https://protokarya.github.io/sporePrint/",
            hud: "https://hud.primals.eco/senses#mesh"
          }
        ]
      })
    );
  }
  var api = { boot, paint, mount: (_h) => boot(), legacyGlobal: "GaiaTubeFeet", v: 4, rna: true };
  register("tube-feet", api);
  var w = window;
  if (!w.GaiaTubeFeet) w.GaiaTubeFeet = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
