/* MEITOU protein · emitted from RNA petals/site-index.ts · do not hand-edit */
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

  // src/petals/site-index.ts
  (function() {
    "use strict";
    const LAW = "SITE INDEX \xB7 Taxus Site Tree \xB7 LAND/HEAD/BODY/CROWN/OTHER \xB7 SELF FootPrint \u2260 Earth";
    const HREF = "/static/site/index.html";
    const INV = "/data/gut/site-tree-inventory.json";
    const D = document;
    const W = window;
    const CSS = `
.sn-bottom #site-index-chip{
  order:-5;flex:0 0 auto;align-self:stretch;
  display:inline-flex;align-items:center;justify-content:center;gap:4px;
  border:1px solid #38bdf866;border-radius:6px;background:var(--card,#0c0a08);
  color:#7dd3fc;font:700 var(--hud-fs-chrome,10px)/1 ui-monospace,monospace;
  padding:calc(var(--hud-pad,8px)*.5) calc(var(--hud-pad,8px)*.85);cursor:pointer;
  text-decoration:none;min-height:44px;min-width:44px;touch-action:manipulation;
  -webkit-tap-highlight-color:transparent;
}
.sn-bottom #site-index-chip:hover{border-color:#38bdf8;color:#e0f2fe}
html[data-hud-view="1"] #site-index-chip{opacity:.92}
`;
    function ensureCss() {
      if (D.getElementById("site-index-css")) return;
      const s = D.createElement("style");
      s.id = "site-index-css";
      s.textContent = CSS;
      D.head.appendChild(s);
    }
    function knitChip() {
      let chip = D.getElementById("site-index-chip");
      if (!chip) {
        chip = D.createElement("a");
        chip.id = "site-index-chip";
        chip.href = HREF;
        chip.textContent = "Site";
        chip.title = LAW + " \xB7 " + HREF;
        chip.setAttribute("data-strand", "site");
        chip.setAttribute("data-hud-bury", "2");
        chip.setAttribute("aria-label", "Open Gaia Mesh Site Tree index");
      }
      const bottom = D.querySelector(".sn-bottom");
      if (bottom) {
        if (chip.parentElement !== bottom) {
          const dock = D.getElementById("hud-layer-dock");
          if (dock && dock.parentElement === bottom) bottom.insertBefore(chip, dock);
          else bottom.insertBefore(chip, bottom.firstChild);
        }
      } else if (chip.parentElement !== D.body) {
        chip.style.position = "fixed";
        chip.style.left = "8px";
        chip.style.bottom = "8px";
        chip.style.zIndex = "130";
        D.body.appendChild(chip);
      }
      return chip;
    }
    function mount() {
      ensureCss();
      knitChip();
      return { ok: true, href: HREF, inventory: INV, law: LAW };
    }
    const api = {
      law: LAW,
      href: HREF,
      inventory: INV,
      mount,
      open: () => {
        W.location.href = HREF;
      },
      v: 1,
      legacyGlobal: "GaiaSiteIndex"
    };
    register("site-index", api);
    W.GaiaSiteIndex = api;
    if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", () => mount());
    else mount();
  })();
})();
