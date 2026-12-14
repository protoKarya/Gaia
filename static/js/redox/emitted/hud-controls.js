/* MEITOU protein · emitted from RNA petals/hud-controls.ts · do not hand-edit */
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

  // src/petals/hud-controls.ts
  (function() {
    "use strict";
    const LAW = "HUD CONTROLS \xB7 click/touch \xB7 bag Alt+B \xB7 membrane Alt+M \xB7 Site \xB7 Table(Mendeleev) \xB7 L1\u2013L3 \xB7 SELF FP";
    const D = document;
    const W = window;
    const CSS = `
#hud-control-pad{
  position:fixed;left:50%;bottom:max(10px,env(safe-area-inset-bottom,0px));
  transform:translateX(-50%);z-index:10045;
  display:flex;flex-wrap:wrap;gap:6px;justify-content:center;align-items:center;
  max-width:min(96vw,560px);padding:6px 8px;
  background:rgba(8,10,16,.92);border:1px solid #334155;border-radius:12px;
  box-shadow:0 10px 32px rgba(0,0,0,.55);
  font:700 11px/1 ui-monospace,monospace;
  touch-action:manipulation;-webkit-tap-highlight-color:transparent;
}
.sn-bottom #hud-control-pad{
  position:static;transform:none;left:auto;bottom:auto;
  order:-6;flex:1 1 auto;max-width:none;align-self:stretch;
  background:transparent;border:0;box-shadow:none;padding:0;gap:4px;justify-content:flex-start;
}
#hud-control-pad button,#hud-control-pad a{
  appearance:none;display:inline-flex;align-items:center;justify-content:center;
  min-height:44px;min-width:44px;padding:0 10px;margin:0;
  border:1px solid #475569;border-radius:10px;background:#0c1220;color:#e2e8f0;
  cursor:pointer;text-decoration:none;user-select:none;
  font:700 11px/1 ui-monospace,monospace;letter-spacing:.02em;
}
#hud-control-pad button:hover,#hud-control-pad a:hover,
#hud-control-pad button:focus-visible,#hud-control-pad a:focus-visible{
  border-color:#2dd4bf;color:#ecfeff;outline:none;
}
#hud-control-pad button:active,#hud-control-pad a:active{transform:scale(.97)}
#hud-control-pad button.on{border-color:#38bdf8;background:color-mix(in srgb,#38bdf8 22%,#0c1220);color:#e0f2fe}
#hud-control-pad button[data-act="bag"]{border-color:#a78bfa88;color:#e9d5ff}
#hud-control-pad a[data-act="site"]{border-color:#38bdf866;color:#7dd3fc}
#hud-control-pad a[data-act="self"]{border-color:#2dd4bf66;color:#99f6e4}
#hud-control-pad .hc-label{
  flex:0 0 100%;text-align:center;font:700 9px/1 ui-monospace,monospace;
  color:#64748b;letter-spacing:.1em;padding:0 0 2px;
}
.sn-bottom #hud-control-pad .hc-label{display:none}
@media(max-width:520px){
  #hud-control-pad{bottom:max(8px,env(safe-area-inset-bottom,0px));gap:5px}
  #hud-control-pad button,#hud-control-pad a{min-height:48px;min-width:48px;padding:0 8px;font-size:10px}
}
html[data-hud-view="1"] #hud-control-pad{opacity:.95}
`;
    function ensureCss() {
      if (D.getElementById("hud-controls-css")) return;
      const s = D.createElement("style");
      s.id = "hud-controls-css";
      s.textContent = CSS;
      D.head.appendChild(s);
    }
    function fire(act) {
      if (act === "bag") {
        if (W.GaiaBingoBag && typeof W.GaiaBingoBag.toggleModal === "function") {
          W.GaiaBingoBag.toggleModal(true);
        } else {
          const chip = D.getElementById("bingo-bag-chip");
          if (chip) chip.click();
        }
        return;
      }
      if (act === "membrane") {
        const chip = D.getElementById("object-membrane-chip");
        if (chip) chip.click();
        return;
      }
      if (act === "mendel" || act === "table" || act === "keys") {
        if (W.GaiaMendeleevKeyboard && typeof W.GaiaMendeleevKeyboard.toggle === "function") {
          W.GaiaMendeleevKeyboard.toggle();
        } else {
          const chip = D.getElementById("mendel-kb-chip");
          if (chip) chip.click();
          else W.location.href = "/mendeleev";
        }
        return;
      }
      if (act === "L1" || act === "L2" || act === "L3") {
        const L = Number(act.slice(1));
        if (W.GaiaHudView && typeof W.GaiaHudView.apply === "function") W.GaiaHudView.apply(L);
        else {
          const b = D.querySelector(`#hud-layer-dock button[data-layer="${L}"]`);
          if (b) b.click();
        }
        paintOn();
        return;
      }
    }
    function paintOn() {
      const pad = D.getElementById("hud-control-pad");
      if (!pad) return;
      const layer = Number(D.documentElement.dataset.hudView || W.GaiaHudView && W.GaiaHudView.layer && W.GaiaHudView.layer() || 1) || 1;
      pad.querySelectorAll("button[data-act^='L']").forEach((b) => {
        b.classList.toggle("on", b.getAttribute("data-act") === "L" + layer);
      });
    }
    function knitPad(pad) {
      const bottom = D.querySelector(".sn-bottom");
      if (bottom) {
        if (pad.parentElement !== bottom) {
          const site = D.getElementById("site-index-chip");
          if (site && site.parentElement === bottom) bottom.insertBefore(pad, site);
          else bottom.insertBefore(pad, bottom.firstChild);
        }
        pad.dataset.seat = "sn-bottom";
      } else if (pad.parentElement !== D.body) {
        D.body.appendChild(pad);
        pad.dataset.seat = "fixed";
      }
    }
    function mount() {
      ensureCss();
      let pad = D.getElementById("hud-control-pad");
      if (!pad) {
        pad = D.createElement("nav");
        pad.id = "hud-control-pad";
        pad.setAttribute("role", "toolbar");
        pad.setAttribute("aria-label", "HUD click and touch controls");
        pad.innerHTML = '<span class="hc-label">CONTROLS \xB7 tap / click</span><button type="button" data-act="bag" title="Bag of holding \xB7 Alt+B" aria-label="Open bag of holding">Bag</button><a data-act="site" href="/static/site/index.html" title="Site Tree index" aria-label="Open Site Tree">Site</a><button type="button" data-act="L1" title="L1 content \xB7 GIS / \u03C0 BODY" aria-label="Layer 1 content">L1</button><button type="button" data-act="L2" title="L2 chrome" aria-label="Layer 2 chrome">L2</button><button type="button" data-act="L3" title="L3 buried \xB7 all tabs" aria-label="Layer 3 buried">L3</button><button type="button" data-act="membrane" title="Object membranes \xB7 Alt+M" aria-label="Toggle object membranes">OM</button><button type="button" data-act="mendel" title="Keyboard of Mendeleev \xB7 unified epitope table" aria-label="Open Mendeleev keyboard">Table</button><a data-act="self" href="/senses#self-fp" title="SELF FootPrint \xB7 not Earth" aria-label="SELF FootPrint">SELF</a>';
        pad.addEventListener(
          "click",
          (ev) => {
            const t = ev.target.closest("[data-act]");
            if (!t || !pad.contains(t)) return;
            const act = t.getAttribute("data-act");
            if (act === "site" || act === "self") return;
            ev.preventDefault();
            fire(act);
          },
          { passive: false }
        );
        pad.addEventListener(
          "pointerup",
          (ev) => {
            if (ev.pointerType === "touch" && ev.target.closest("button[data-act]")) {
            }
          },
          { passive: true }
        );
      }
      knitPad(pad);
      paintOn();
      W.addEventListener("gaia-hud-view", paintOn);
      return { ok: true, law: LAW };
    }
    const api = {
      law: LAW,
      mount,
      fire,
      paintOn,
      v: 1,
      legacyGlobal: "GaiaHudControls"
    };
    register("hud-controls", api);
    W.GaiaHudControls = api;
    if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", () => mount());
    else mount();
  })();
})();
