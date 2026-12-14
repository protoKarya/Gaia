/* MEITOU protein · aspect-stabilize · L 9:16 · Gaia 1:1 (9:9≡16:16) · R 16:9 · ALL Gaia sites */
"use strict";
(() => {
  if (window.GaiaAspectStabilize) return;
  const D = document;
  const W = window;
  const LAW = {
    L: "9:16",
    R: "16:9",
    Gaia: "1:1",
    aliases: ["9:9", "16:16", "square", "gaia", "1:1"],
    say: "L mobile 9:16 · R desk 16:9 · Gaia square 9:9≡16:16"
  };

  function isSubframe() {
    try {
      return W.self !== W.top;
    } catch (_) {
      return true;
    }
  }

  function parseSeat(q) {
    const v = (q || "").trim().toLowerCase();
    if (v === "9:16" || v === "l" || v === "mobile" || v === "phone" || v === "portrait") return "L";
    if (v === "16:9" || v === "r" || v === "desk" || v === "desktop" || v === "landscape") return "R";
    if (v === "1:1" || v === "9:9" || v === "16:16" || v === "gaia" || v === "square") return "Gaia";
    return "";
  }

  function detectSeat() {
    const params = new URLSearchParams(W.location.search);
    const forced = parseSeat(params.get("aspect"));
    if (forced) return forced;
    if (W.GaiaStereoChiasm && W.GaiaStereoChiasm.aspectLaw) {
      try {
        const law = W.GaiaStereoChiasm.aspectLaw();
        if (law && law.seat) return law.seat;
      } catch (_) {}
    }
    const w = W.innerWidth || 1024;
    const h = W.innerHeight || 768;
    return h > w ? "L" : "R";
  }

  function apply(seat) {
    const map = { L: { aspect: "9:16", mode: "portrait", shift: 90 }, R: { aspect: "16:9", mode: "landscape", shift: 0 }, Gaia: { aspect: "1:1", mode: "square", shift: 0 } };
    const m = map[seat] || map.R;
    const root = D.documentElement;
    root.dataset.hudAspect = m.mode;
    root.dataset.aspect = m.aspect;
    root.dataset.aspectShift = String(m.shift);
    root.dataset.aspectSeat = seat;
    root.style.setProperty("--hud-aspect", m.aspect);
    root.style.setProperty("--hud-aspect-shift", m.shift + "deg");
    root.style.setProperty("--hud-frame", seat === "L" ? "9/16" : seat === "Gaia" ? "1/1" : "16/9");
    root.style.setProperty("--hud-gaia-square", "1/1");
    if (D.body) {
      D.body.dataset.hudAspect = m.mode;
      D.body.dataset.aspect = m.aspect;
      D.body.dataset.aspectSeat = seat;
    }
    return m;
  }

  function ensureCss() {
    if (D.getElementById("gaia-aspect-stabilize-css")) return;
    const st = D.createElement("style");
    st.id = "gaia-aspect-stabilize-css";
    st.textContent = [
      'html[data-hud-aspect="landscape"]{--hud-frame:16/9}',
      'html[data-hud-aspect="portrait"]{--hud-frame:9/16}',
      'html[data-hud-aspect="square"]{--hud-frame:1/1}',
      "#hud-aspect-triad{display:flex;gap:6px;justify-content:center;align-items:stretch;padding:6px 8px;position:sticky;top:0;z-index:998;background:rgba(8,10,14,.92);border-bottom:1px solid #243040}",
      "#hud-aspect-triad .hat-pane{flex:1;min-height:48px;border:1px solid #334155;border-radius:10px;background:#0a0c0f;color:#9a958d;font:600 11px/1.2 ui-monospace,monospace;cursor:pointer;padding:8px 6px}",
      "#hud-aspect-triad .hat-pane em{display:block;font-style:normal;font-weight:500;color:#64748b;margin-top:4px;font-size:10px}",
      "#hud-aspect-triad .hat-L{aspect-ratio:9/16;max-width:72px}",
      "#hud-aspect-triad .hat-R{aspect-ratio:16/9;max-width:120px}",
      "#hud-aspect-triad .hat-G{aspect-ratio:1/1;max-width:72px;border-color:#fde04755;color:#fde68a}",
      "#hud-aspect-triad .hat-pane.on{border-color:#7ea6dc;color:#e0dcd6;box-shadow:0 0 0 1px #7ea6dc inset}",
      "#hud-aspect-triad .hat-G.on{border-color:#fde047;box-shadow:0 0 0 1px #fde047 inset}",
      "@media (min-width:900px){#hud-aspect-triad{justify-content:flex-end}#hud-aspect-triad .hat-pane{flex:0 0 auto}}"
    ].join("");
    (D.head || D.documentElement).appendChild(st);
  }

  function paint(seat) {
    const dock = D.getElementById("hud-aspect-triad");
    if (!dock) return;
    dock.querySelectorAll("[data-seat]").forEach((btn) => {
      btn.classList.toggle("on", btn.getAttribute("data-seat") === seat);
    });
  }

  function isFootPrintHost() {
    const h = (W.location.hostname || "").toLowerCase();
    const p = W.location.pathname || "";
    return h.startsWith("footprint.") || p.includes("/footprint");
  }

  function ensureDock(seat) {
    if (isSubframe()) return;
    // FootPrint mobile: π-budget owns chrome — skip fat triad (fp-aspect-chip + π dock)
    if (isFootPrintHost() && (seat === "L" || (W.innerHeight || 0) > (W.innerWidth || 0))) {
      const existing = D.getElementById("hud-aspect-triad");
      if (existing) existing.setAttribute("hidden", "");
      return;
    }
    ensureCss();
    let dock = D.getElementById("hud-aspect-triad");
    if (!dock) {
      dock = D.createElement("div");
      dock.id = "hud-aspect-triad";
      dock.setAttribute("role", "group");
      dock.setAttribute("aria-label", LAW.say);
      dock.innerHTML =
        '<button type="button" class="hat-pane hat-L" data-seat="L" title="L eye · mobile 9:16">L eye<br><em>9:16</em></button>' +
        '<button type="button" class="hat-pane hat-G" data-seat="Gaia" title="3rd eye · Gaia square 1:1 ≡ 9:9 ≡ 16:16">3rd eye<br><em>1:1 · 9:9 · 16:16</em></button>' +
        '<button type="button" class="hat-pane hat-R" data-seat="R" title="R eye · desk 16:9">R eye<br><em>16:9</em></button>';
      const host =
        D.getElementById("optic-chiasm") ||
        D.getElementById("hud-stage") ||
        D.getElementById("hud-display") ||
        D.querySelector(".exp-shell") ||
        D.body;
      if (host && host.parentNode && host !== D.body) host.parentNode.insertBefore(dock, host);
      else if (D.body) D.body.insertBefore(dock, D.body.firstChild);
      dock.querySelectorAll("[data-seat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const next = btn.getAttribute("data-seat") || "Gaia";
          const aspect = next === "L" ? "9:16" : next === "R" ? "16:9" : "1:1";
          const u = new URL(W.location.href);
          u.searchParams.set("aspect", aspect);
          if (next === "L") u.searchParams.set("eye", "left");
          else if (next === "R") u.searchParams.set("eye", "right");
          else u.searchParams.delete("eye");
          W.history.replaceState(null, "", u.toString());
          if (W.GaiaStereoChiasm && typeof W.GaiaStereoChiasm.aspectChiasm === "function") {
            try {
              W.GaiaStereoChiasm.aspectChiasm();
            } catch (_) {}
          }
          apply(next);
          paint(next);
        });
      });
    }
    paint(seat);
  }

  function run() {
    if (W.GaiaStereoChiasm && typeof W.GaiaStereoChiasm.aspectChiasm === "function") {
      try {
        W.GaiaStereoChiasm.aspectChiasm();
      } catch (_) {}
    }
    const seat = detectSeat();
    apply(seat);
    ensureDock(seat);
    return seat;
  }

  const api = {
    law: LAW,
    run,
    detectSeat,
    apply,
    v: 1
  };
  W.GaiaAspectStabilize = api;

  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", run);
  else run();
  W.addEventListener("resize", () => {
    if (!new URLSearchParams(W.location.search).get("aspect")) run();
  });
})();
