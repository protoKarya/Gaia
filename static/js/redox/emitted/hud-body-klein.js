/* MEITOU protein · emitted from RNA petals/hud-body-klein.ts · do not hand-edit */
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

  // src/petals/hud-body-klein.ts
  (() => {
    function register2(id, api2) {
      const w = window;
      if (!w.GaiaAmalgam || !w.GaiaAmalgam.register) {
        console.warn("[emit] GaiaAmalgam missing for", id);
        return { ok: false, err: "no-bus" };
      }
      api2.rna = true;
      api2.emit = true;
      return w.GaiaAmalgam.register(id, api2);
    }
    const LAW = "nestgate.io = BODY \xB7 HUD = SKIN \xB7 Klein fold BODY over self into HUD";
    const STACK = "github>hud-skin>nest-body~primals";
    const V = "body-klein-1";
    function onHud() {
      const h = (location.hostname || "").toLowerCase();
      return h.includes("hud.") || location.pathname.includes("/senses") || document.documentElement.dataset.face === "trans";
    }
    function wantBody() {
      const h = (location.hash || "").replace(/^#/, "").toLowerCase();
      return ["body", "corona", "klein", "klein-fold", "kinin-fold", "nestgate", "orrery", "desk-body", "pi-body", "vitruvian"].includes(h);
    }
    function ensureScript(src) {
      const bare = src.split("?")[0];
      if (document.querySelector(`script[src^="${bare}"]`)) return;
      const s = document.createElement("script");
      s.src = src.includes("?") ? src : `${src}?v=${V}`;
      s.defer = true;
      document.head.appendChild(s);
    }
    function ensureHosts() {
      const stage = document.getElementById("hud-stage") || document.querySelector("main.sn-wrap") || document.body;
      let fold = document.getElementById("hud-body-klein");
      if (!fold) {
        fold = document.createElement("div");
        fold.id = "hud-body-klein";
        fold.setAttribute("data-petal", "hud-body-klein");
        fold.setAttribute("data-law", LAW);
        fold.style.cssText = "position:relative;z-index:42;margin:8px auto;max-width:1100px;width:100%;pointer-events:auto";
        if (stage && stage.parentElement) stage.parentElement.insertBefore(fold, stage);
        else (stage || document.body).prepend(fold);
      }
      fold.innerHTML = `

      <div class="sn-box" style="border-color:#c084fc66;pointer-events:auto">

        <h3 style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">

          <span>KLEIN \xB7 BODY INTO HUD</span>

          <span class="sn-pill">SHAPE=TOTALITY</span>

          <span class="sn-pill">nestgate BODY</span>

          <button type="button" class="grx-vbtn" data-hbk="klein" title="flip CIS\u21C4TRANS">Klein flip</button>

          <a class="grx-vbtn" href="https://nestgate.io/#shape-1" rel="noopener">BODY nest \u2197</a>

          <a class="grx-vbtn" href="#corona">orrery</a>

          <a class="grx-vbtn" href="#desk-body">\u03C0 desk</a>

        </h3>

        <p class="sn-kv">${LAW} \xB7 ${STACK}</p>

        <div id="ng-pi-globe" data-mount="pi-senses" style="pointer-events:auto"></div>

        <div id="ng-corona-stage" data-mount="nestgate-corona" style="pointer-events:auto;margin-top:8px"></div>

      </div>`;
      document.body.classList.add("fp-cis-live", "hud-body-klein");
      document.body.classList.remove("sn-earth-focus");
      document.documentElement.dataset.organBody = "nestgate";
      document.documentElement.dataset.kleinBody = "1";
      return fold;
    }
    function mountBody() {
      ensureHosts();
      ensureScript("/static/js/redox/emitted/pi-senses.js");
      ensureScript("/static/js/redox/emitted/nestgate-corona.js");
      ensureScript("/static/js/redox/emitted/primals-dogfood.js");
      const tryMount = (n) => {
        const pi = window.GaiaPiSenses;
        const corona = window.GaiaNestGateCorona;
        const piHost = document.getElementById("ng-pi-globe");
        const coHost = document.getElementById("ng-corona-stage");
        let ok = 0;
        if (pi && piHost) {
          pi.mount(piHost);
          ok++;
        }
        if (corona) {
          if (corona.mount && coHost) corona.mount(coHost);
          else if (corona.load) corona.load();
          ok++;
        }
        if (ok < 2 && n < 40) window.setTimeout(() => tryMount(n + 1), 80);
      };
      tryMount(0);
    }
    function boot() {
      if (!onHud()) return;
      if (document.documentElement.dataset.hudBodyKleinBound === "1") {
        if (wantBody()) mountBody();
        return;
      }
      document.documentElement.dataset.hudBodyKleinBound = "1";
      document.addEventListener("click", (ev) => {
        const t = ev.target;
        if (!(t instanceof Element)) return;
        if (t.closest("[data-hbk='klein']")) {
          const bus = window.GaiaRedoxBus;
          const next = !(document.documentElement.dataset.klein === "1" || location.hash.includes("klein"));
          document.documentElement.dataset.klein = next ? "1" : "0";
          if (bus && bus.setKlein) bus.setKlein(next);
          try {
            history.replaceState(null, "", next ? "#klein" : "#body");
          } catch (_) {
          }
          mountBody();
          const corona = window.GaiaNestGateCorona;
          if (corona && corona.load) {
            const btn = document.querySelector("[data-ng-klein]");
            if (btn) btn.dispatchEvent(new MouseEvent("click", { bubbles: true }));
          }
        }
        if (t.closest("[data-spot='body'],[data-tab='body'],[data-spot='corona'],a[href='#body'],a[href='#corona'],a[href='#klein']")) {
          window.setTimeout(mountBody, 30);
        }
      });
      mountBody();
      if (wantBody()) {
        try {
          document.getElementById("hud-body-klein")?.scrollIntoView({ block: "nearest", behavior: "smooth" });
        } catch (_) {
        }
      }
    }
    const api = {
      v: 1,
      rna: true,
      boot,
      mountBody,
      ensureHosts,
      law: LAW,
      stack: STACK,
      legacyGlobal: "GaiaHudBodyKlein"
    };
    register2("hud-body-klein", api);
    window.GaiaHudBodyKlein = api;
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => void boot());
    else void boot();
  })();
  try {
    register("hud-body-klein", { rna: true, v: 1, kind: "petal" });
  } catch (e) {
  }
})();
