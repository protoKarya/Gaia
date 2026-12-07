/* MEITOU protein · emitted from RNA petals/resume-trace.ts · do not hand-edit */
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

  // src/petals/resume-trace.ts
  var boot = () => {
  };
  (function() {
    if (window.GaiaResumeTrace) return;
    function paint(host, d) {
      if (!host) return;
      document.documentElement.dataset.face = "human";
      const roles = (d.roles || []).map((r) => `<div class="sn-kv">${r}</div>`).join("");
      const doors = (d.doors || []).map((x) => `<a class="grx-vbtn${x.id === "anderson" ? " active" : ""}" href="${x.href}">${x.label}</a>`).join("");
      host.innerHTML = `<div class="phi-face"><div class="sn-box phi-card" style="border-color:#fde047">
      <h3><span>\u{1F4C4} ME \xB7 first human trace \xB7 \u03C6</span><span class="sn-pill">${d.who || "Kevin Mok"}</span></h3>
      <div class="sn-kv">ORCID ${d.orcid || ""} \xB7 living CV <a href="/resume">/resume</a> \xB7 click the wave to collapse into Anderson-QS</div>
      ${roles}
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px"><a class="grx-vbtn active" href="${d.mail || "mailto:gaia@primal.eco?subject=Hire%20Kevin%20Mok"}">\u2709 Hire</a>${doors}<a class="grx-vbtn" href="/resume">\u03C6 face \u2197</a></div>
    </div><aside class="phi-minor"><canvas id="sn-psi" width="618" height="382"></canvas></aside></div>`;
      if (window.GaiaResumePhi) window.GaiaResumePhi.boot();
      if (window.GaiaNest && window.GaiaNest.seedMe) window.GaiaNest.seedMe();
    }
    function mount(host) {
      if (!host) return;
      fetch("/api/resume", { cache: "no-store" }).then((r) => r.json()).then((d) => paint(host, d)).catch(() => {
        paint(host, { who: "Kevin Mok", orcid: "0009-0004-2141-0321", roles: [], doors: [
          { id: "anderson", href: "/senses#anderson", label: "Anderson-QS experiments" },
          { id: "spore", href: "/sporeprint", label: "sporePrint" }
        ] });
      });
    }
    window.GaiaResumeTrace = { mount };
    boot = function() {
    };
  })();
  var api = {
    v: 2,
    rna: true,
    boot: () => boot(),
    stack: STACK_LAW
  };
  register("resume-trace", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
