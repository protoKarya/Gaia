/* MEITOU protein · emitted from RNA petals/fly-aspect-eyes.ts · do not hand-edit */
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

  // src/petals/fly-aspect-eyes.ts
  (function() {
    "use strict";
    const LAW = {
      L: "9:16",
      R: "16:9",
      third: "1:1",
      aliases: ["9:9", "16:16"],
      say: "L eye = mobile 9:16 \xB7 R eye = desk 16:9 \xB7 3rd eye = Gaia square 1:1 \u2261 9:9 \u2261 16:16"
    };
    function ensureCss() {
      if (document.getElementById("fly-aspect-eyes-css")) return;
      const st = document.createElement("style");
      st.id = "fly-aspect-eyes-css";
      st.textContent = [
        /* law strip */
        "#fly-aspect-law{font:11px/1.35 ui-monospace,monospace;color:#94a3b8;margin:0 0 8px;padding:6px 8px;border:1px solid #334155;border-radius:8px;background:#080a10}",
        "#fly-aspect-law b{color:#fde68a}",
        /* triad stage — separate stacking contexts so layers stop burying each other */
        "#fly-aspect-eyes{display:grid;gap:10px;align-items:start;margin:8px 0 12px;isolation:isolate;position:relative;z-index:20}",
        "@media (min-width:980px){#fly-aspect-eyes{grid-template-columns:minmax(120px,18%) minmax(200px,1fr) minmax(220px,34%)}}",
        "@media (max-width:979px){#fly-aspect-eyes{grid-template-columns:1fr}}",
        ".fly-eye-pane{position:relative;isolation:isolate;z-index:1;border-radius:14px;background:rgba(6,8,14,.88);overflow:hidden;display:flex;flex-direction:column;min-height:0}",
        ".fly-eye-pane > .fly-eye-chrome{flex:0 0 auto;display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 8px;border-bottom:1px solid #243040;font:600 10px/1 ui-monospace,monospace;letter-spacing:.06em}",
        ".fly-eye-pane > .fly-eye-body{flex:1 1 auto;min-height:0;overflow:auto;padding:8px;position:relative;z-index:1}",
        /* L · mobile portrait */
        ".fly-eye-L{border:1px solid #a78bfa88;aspect-ratio:9/16;max-height:min(72vh,640px);justify-self:stretch}",
        ".fly-eye-L .fly-eye-chrome{color:#c4b5fd;background:rgba(88,28,135,.18)}",
        /* 3rd · Gaia square 1:1 ≡ 9:9 ≡ 16:16 */
        ".fly-eye-3{border:1px solid #f5c54299;aspect-ratio:1/1;max-height:min(78vh,720px);justify-self:center;width:100%;max-width:720px}",
        ".fly-eye-3 .fly-eye-chrome{color:#fde68a;background:rgba(120,80,10,.2)}",
        /* R · desk landscape */
        ".fly-eye-R{border:1px solid #38bdf888;aspect-ratio:16/9;max-height:min(56vh,520px);justify-self:stretch}",
        ".fly-eye-R .fly-eye-chrome{color:#7dd3fc;background:rgba(12,74,110,.22)}",
        ".fly-eye-pane.on{box-shadow:0 0 0 1px #f5c542 inset,0 0 24px rgba(245,197,66,.18)}",
        ".fly-eye-pane iframe{width:100%;height:100%;min-height:180px;border:0;border-radius:8px;background:#02060e;display:block}",
        ".fly-eye-3 .fly-eye-body{display:flex;flex-direction:column;gap:8px}",
        ".fly-eye-3 #fly-body-frame{flex:1 1 auto;min-height:220px}",
        /* tabs wrap — stop the green tag crush */
        "body[data-fly-aspect=1] #hud-tabs.sn-tabs{flex-wrap:wrap;overflow-x:visible;white-space:normal}",
        "body[data-fly-aspect=1] #hud-tabs .sn-tab{flex:0 0 auto}",
        /* keep stage children from absolute-burying the eye triad */
        "body[data-fly-aspect=1] #fly-aspect-eyes{z-index:25}",
        "body[data-fly-aspect=1] #fly-compound{position:relative;z-index:22}",
        "body[data-fly-aspect=1] #fly-nerve-cluster{position:relative;z-index:21}",
        "body[data-fly-aspect=1] #hud-stage.sn-hud-over-earth{position:relative;z-index:10;clear:both}",
        "body[data-fly-aspect=1] #hud-body-klein{position:relative;z-index:9;clear:both}",
        "body[data-fly-aspect=1] #sn-footprint-live,body[data-fly-aspect=1] .fp-live{position:relative!important;inset:auto!important;width:100%!important;height:auto!important;min-height:200px;z-index:1!important}",
        "body[data-fly-aspect=1].hud-cam-3d #fly-aspect-eyes iframe{display:block!important}",
        /* seat sync with html aspect */
        "html[data-aspect-seat=L] .fly-eye-L,html[data-aspect-seat=Gaia] .fly-eye-3,html[data-aspect-seat=R] .fly-eye-R{outline:1px solid #f5c54266}"
      ].join("");
      document.head.appendChild(st);
    }
    function seatNow() {
      return document.documentElement.getAttribute("data-aspect-seat") || window.GaiaAspectStabilize && window.GaiaAspectStabilize.detectSeat && window.GaiaAspectStabilize.detectSeat() || "R";
    }
    function paintOn() {
      const seat = seatNow();
      document.querySelectorAll(".fly-eye-pane").forEach((el) => {
        const id = el.getAttribute("data-eye");
        const on = seat === "L" && id === "L" || seat === "R" && id === "R" || (seat === "Gaia" || seat === "3") && id === "3";
        el.classList.toggle("on", !!on);
      });
    }
    function ensureHost() {
      let host = document.getElementById("fly-aspect-eyes");
      if (host) return host;
      const compound = document.getElementById("fly-compound");
      host = document.createElement("div");
      host.id = "fly-aspect-eyes";
      host.setAttribute("data-petal", "fly-aspect-eyes");
      host.setAttribute("aria-label", LAW.say);
      if (compound) {
        const law = document.createElement("p");
        law.id = "fly-aspect-law";
        law.innerHTML = `L <b>9:16</b> mobile \xB7 3rd <b>1:1</b> (<b>9:9 \u2261 16:16</b>) \xB7 R <b>16:9</b> desk`;
        compound.insertBefore(law, compound.firstChild);
        const row = compound.querySelector("div[style*='flex-wrap']") || compound;
        compound.insertBefore(host, row);
      } else {
        const main = document.getElementById("hud-one") || document.querySelector("main.sn-wrap");
        if (!main) return null;
        main.insertBefore(host, main.firstChild);
      }
      return host;
    }
    function paneHtml(id, title, sub) {
      return `<section class="fly-eye-pane fly-eye-${id}" data-eye="${id}" data-aspect="${id === "L" ? "9:16" : id === "R" ? "16:9" : "1:1"}"><div class="fly-eye-chrome"><span>${title}</span><em style="font-style:normal;opacity:.75">${sub}</em></div><div class="fly-eye-body" data-eye-body="${id}"></div></section>`;
    }
    function adopt(sel, into) {
      const el = typeof sel === "string" ? document.querySelector(sel) : sel;
      if (!el || !into) return;
      if (el.parentElement === into) return;
      into.appendChild(el);
    }
    function wirePanes(host) {
      if (!host.dataset.wired) {
        host.innerHTML = paneHtml("L", "L EYE \xB7 CIS", "9:16 mobile") + paneHtml("3", "3RD EYE \xB7 Gaia", "1:1 \xB7 9:9 \xB7 16:16") + paneHtml("R", "R EYE \xB7 TRANS", "16:9 desk");
        host.dataset.wired = "1";
        host.addEventListener("click", (ev) => {
          const pane = ev.target && ev.target.closest && ev.target.closest(".fly-eye-pane");
          if (!pane) return;
          const eye = pane.getAttribute("data-eye");
          const seat = eye === "L" ? "L" : eye === "R" ? "R" : "Gaia";
          const aspect = eye === "L" ? "9:16" : eye === "R" ? "16:9" : "1:1";
          const u = new URL(location.href);
          u.searchParams.set("aspect", aspect);
          if (eye === "L") u.searchParams.set("eye", "left");
          else if (eye === "R") u.searchParams.set("eye", "right");
          else u.searchParams.delete("eye");
          history.replaceState(null, "", u.toString());
          try {
            window.GaiaAspectStabilize?.apply?.(seat);
          } catch {
          }
          try {
            window.GaiaStereoChiasm?.aspectChiasm?.();
          } catch {
          }
          paintOn();
        });
      }
      const L = host.querySelector('[data-eye-body="L"]');
      const T = host.querySelector('[data-eye-body="3"]');
      const R = host.querySelector('[data-eye-body="R"]');
      adopt("#fly-body-frame", T);
      const nerve = document.getElementById("fly-nerve-cluster");
      if (nerve) {
        const lBank = nerve.querySelector('.fn-hemi[data-hemi="L"]');
        const rBank = nerve.querySelector('.fn-hemi[data-hemi="R"]');
        const tBank = nerve.querySelector('.fn-hemi[data-hemi="3"]');
        if (lBank) adopt(lBank, L);
        if (tBank) adopt(tBank, T);
        if (rBank) adopt(rBank, R);
      }
      adopt("#fly-ommatidia", T);
      adopt("#fly-gaze", T);
      try {
        if (R && window.GaiaSelfFootPrint?.mount) window.GaiaSelfFootPrint.mount(R);
        else {
          const sfp = document.getElementById("self-footprint");
          if (sfp) adopt(sfp, R);
        }
      } catch {
      }
      const fp = document.getElementById("sn-footprint-live");
      if (fp && R && !R.querySelector("[data-world-fp-pore]")) {
        const a = document.createElement("a");
        a.className = "grx-vbtn";
        a.dataset.worldFpPore = "1";
        a.href = "https://footprint.primals.eco/";
        a.rel = "noopener";
        a.textContent = "World Earth GIS \u2197";
        a.title = "separate organ \xB7 NOT the SELF FootPrint";
        R.appendChild(a);
      }
    }
    function mount() {
      const hash = (location.hash || "").replace(/^#/, "").toLowerCase();
      const oneFace = /hud\.primals\.eco$/i.test(location.hostname) && /\/senses\/?$/.test(location.pathname) && (hash === "" || hash === "senses" || ["vitruvian", "vitruvius", "eye", "live", "body", "full"].includes(hash));
      if (oneFace) {
        document.getElementById("fly-aspect-eyes")?.remove();
        document.getElementById("fly-aspect-law")?.remove();
        document.body.removeAttribute("data-fly-aspect");
        document.body.removeAttribute("data-trinocular");
        return;
      }
      const root = document.getElementById("hud-one") || document.getElementById("fly-compound");
      if (!root) return;
      ensureCss();
      document.body.setAttribute("data-fly-aspect", "1");
      document.body.setAttribute("data-third-eye", "open");
      document.body.setAttribute("data-trinocular", "1");
      const host = ensureHost();
      if (!host) return;
      wirePanes(host);
      paintOn();
      window.addEventListener("resize", paintOn);
      const obs = new MutationObserver(paintOn);
      obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-aspect-seat", "data-hud-aspect"] });
    }
    const api = { mount, law: LAW, paintOn, v: 1, legacyGlobal: "GaiaFlyAspect" };
    register("fly-aspect-eyes", api);
    window.GaiaFlyAspect = api;
    function boot() {
      setTimeout(mount, 180);
      setTimeout(mount, 700);
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
    else boot();
  })();
})();
