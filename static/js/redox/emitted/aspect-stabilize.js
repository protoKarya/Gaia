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

  function thirdEyeFace() {
    const host = W.location.hostname || "";
    if (!/hud\.primals\.eco$/i.test(host)) return false;
    const path = W.location.pathname || "";
    if (path !== "/" && !/\/senses\/?$/.test(path)) return false;
    const hash = (W.location.hash || "").replace(/^#/, "").toLowerCase();
    return hash === "" || hash === "senses" || ["vitruvian", "vitruvius", "eye", "live", "body", "full"].indexOf(hash) >= 0;
  }

  function detectSeat() {
    if (thirdEyeFace()) return "Gaia";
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
      "@media (min-width:900px){#hud-aspect-triad{justify-content:flex-end}#hud-aspect-triad .hat-pane{flex:0 0 auto}}",
      'html[data-aspect-seat="Gaia"] #hud-aspect-triad .hat-L{aspect-ratio:9/16;max-width:54px;color:transparent}',
      'html[data-aspect-seat="Gaia"] #hud-aspect-triad .hat-L em{color:transparent}',
      'html[data-aspect-seat="Gaia"] #hud-aspect-triad .hat-L::before{content:"16:9";position:absolute;left:50%;top:50%;width:178%;height:56%;transform:translate(-50%,-50%) rotate(90deg);border:1px solid #a78bfa;color:#c4b5fd;font:600 9px/1 ui-monospace,monospace;display:flex;align-items:center;justify-content:center}',
      'html[data-aspect-seat="Gaia"] #hud-aspect-triad .hat-L{position:relative;overflow:hidden}',
      'html[data-aspect-seat="Gaia"] .fly-eye-L{display:none!important}',
      'html[data-aspect-seat="Gaia"] .vl-left-cant{position:relative;display:inline-block;aspect-ratio:9/16;width:min(22vh,140px);overflow:hidden;vertical-align:top}',
      'html[data-aspect-seat="Gaia"] .vl-left-cant>*{position:absolute;left:50%;top:50%;width:178%;height:56.25%;max-width:none;transform:translate(-50%,-50%) rotate(90deg);transform-origin:center}'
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

  function seatCampfire() {
    const path = W.location.pathname || "";
    if (/\/experiments\/?$/.test(path)) return;
    const host = (W.location.hostname || "").toLowerCase();
    if (!/primals\.eco$|nestgate\.io$|github\.io$/.test(host)) return;
    if (D.querySelector('script[src*="campfire-stories.js"]') || W.GaiaCampfireStories) return;
    const skin = D.createElement("script");
    skin.src = "/static/js/redox/emitted/campfire-skin.js";
    skin.onload = () => {
      const s = D.createElement("script");
      s.src = "/static/js/redox/emitted/campfire-stories.js";
      (D.head || D.documentElement).appendChild(s);
    };
    (D.head || D.documentElement).appendChild(skin);
  }

  function seatRightFoot() {
    if (!thirdEyeFace()) return;
    if (D.querySelector('script[src*="hud-vitruvian-live.js"]') || W.GaiaVitruvianLive) return;
    const s = D.createElement("script");
    s.src = "/static/js/redox/emitted/hud-vitruvian-live.js?v=o1";
    s.async = false;
    (D.head || D.documentElement).appendChild(s);
  }

  function peaceHold() {
    if (!thirdEyeFace()) return;
    const stage = D.getElementById("hud-stage");
    if (!stage || D.getElementById("hud-vitruvian-live") || D.getElementById("vl-peace-hold")) return;
    stage.style.position = "relative";
    if (stage.clientHeight < 240) {
      stage.style.minHeight = "calc(100dvh - 88px)";
      stage.style.height = "calc(100dvh - 88px)";
    }
    const hold = D.createElement("div");
    hold.id = "vl-peace-hold";
    hold.setAttribute("aria-hidden", "true");
    hold.style.cssText = "position:fixed;z-index:74;right:calc(23.6vw + 12px);bottom:12px;width:min(28vh,18vw);height:min(28vh,18vw);border-radius:50%;overflow:hidden;pointer-events:none";
    hold.innerHTML = '<svg viewBox="0 0 100 100" aria-label="eye, look through the pupil" style="width:100%;height:100%;display:block"><circle cx="50" cy="50" r="48" fill="#070b10"/><circle cx="50" cy="50" r="44" fill="none" stroke="#c4a574" stroke-width="0.6"/><circle cx="50" cy="50" r="38" fill="none" stroke="#8a7344" stroke-width="0.35"/><circle cx="50" cy="50" r="33" fill="none" stroke="#c4a574" stroke-width="0.45"/><circle cx="50" cy="50" r="28" fill="#070b10" stroke="#fde68a" stroke-width="0.8"/></svg>';
    stage.appendChild(hold);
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
    peaceHold();
    seatRightFoot();
    seatCampfire();
    meltLeftEyes();
    return seat;
  }

  function near(q, target) {
    return Math.abs(q - target) < 0.08;
  }

  // A leftover left mobile eye is not a second picture. It is the 16:9 frame canted 90° into 9:16, inside the shared view.
  function meltLeftEyes() {
    if (D.documentElement.dataset.aspectSeat !== "Gaia") return;
    const pics = [...D.querySelectorAll("img, svg, canvas")].filter((n) => {
      if (n.id === "vl-strings" || n.closest("#hud-vitruvian-live, .vl-left-cant")) return false;
      const r = n.getBoundingClientRect();
      return r.width > 64 && r.height > 64;
    });
    pics.forEach((pic) => {
      if (pic.dataset.cant === "left" || pic.dataset.melted === "1") return;
      const box = pic.getBoundingClientRect();
      const ratio = box.width / box.height;
      const marked = pic.getAttribute("data-eye") === "L" || !!pic.closest(".fly-eye-L");
      if (!marked && !near(ratio, 9 / 16)) return;
      const land = pics.find((other) => {
        if (other === pic) return false;
        const o = other.getBoundingClientRect();
        return near(o.width / o.height, 16 / 9);
      });
      if (!land || land.tagName !== "IMG" || !land.getAttribute("src")) return;
      const host = pic.parentElement;
      if (!host || host.querySelector(":scope > .vl-left-cant")) {
        pic.dataset.melted = "1";
        pic.setAttribute("hidden", "");
        return;
      }
      const cant = D.createElement("div");
      cant.className = "vl-left-cant";
      cant.title = "left · 90° cant · 16:9 → 9:16";
      const img = D.createElement("img");
      img.alt = "left eye · 90° cant of 16:9";
      img.src = land.getAttribute("src");
      cant.appendChild(img);
      host.insertBefore(cant, pic);
      pic.dataset.melted = "1";
      pic.setAttribute("hidden", "");
    });
    const leftBtn = D.querySelector("#hud-aspect-triad .hat-L");
    if (leftBtn) leftBtn.title = "left · 90° cant · 16:9 → 9:16";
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
  let meltLock = 0;
  const meltWatch = new MutationObserver(() => {
    if (meltLock) return;
    meltLock = 1;
    meltLeftEyes();
    W.setTimeout(() => { meltLock = 0; }, 400);
  });
  if (D.body) meltWatch.observe(D.body, { childList: true, subtree: true });
  W.addEventListener("resize", () => {
    if (!new URLSearchParams(W.location.search).get("aspect")) run();
  });
})();
