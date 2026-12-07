/* MEITOU protein · emitted from RNA petals/gaia-eyes.ts · do not hand-edit */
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

  // ../../../../../../Development/FORGE/sporeGarden/rustscript/src/option.ts
  var NONE = Object.freeze({ some: false });

  // src/types/common.ts
  var STACK_LAW = "github>hud-skin>nest-body~primals";

  // src/petals/gaia-eyes.ts
  var guard = { v: 3, lastPtr: Date.now(), rna: true };
  function thirdSvg(w2) {
    const ww = w2 || 28;
    const h = Math.round(ww * 0.72);
    return `<svg class="sc-third-eye-svg ge-eye" data-eye="third" width="${ww}" height="${h}" viewBox="0 0 24 18" aria-hidden="true">
    <line x1="12" y1="0.5" x2="12" y2="2.8" stroke="#fde68a" stroke-width="1.2" stroke-linecap="round"/>
    <line x1="12" y1="15.2" x2="12" y2="17.5" stroke="#fde68a" stroke-width="1.2" stroke-linecap="round"/>
    <path d="M1.8 9 Q12 1.4 22.2 9 Q12 16.6 1.8 9 Z" fill="rgba(28,16,46,.95)" stroke="#facc15" stroke-width="1.6"/>
    <circle class="sc-iris" cx="12" cy="9" r="4.1" fill="#c084fc"/>
    <circle class="sc-pupil" cx="12" cy="9" r="1.8" fill="#fef08a"/>
  </svg>`;
  }
  function latSvg(side, w2) {
    const ww = w2 || 26;
    const h = Math.round(ww * 0.7);
    const stroke = side === "left" ? "#facc15" : "#fde68a";
    const iris = side === "left" ? "#eab308" : "#fbbf24";
    return `<svg class="sc-mini-eye ge-eye" data-eye="${side}" width="${ww}" height="${h}" viewBox="0 0 20 14" aria-hidden="true">
    <path d="M1.5 7 Q10 1 18.5 7 Q10 13 1.5 7 Z" fill="rgba(8,11,18,.9)" stroke="${stroke}" stroke-width="1.5"/>
    <circle class="sc-iris" cx="10" cy="7" r="3.2" fill="${iris}"/>
    <circle class="sc-pupil" cx="10" cy="7" r="1.4" fill="#05070c"/>
  </svg>`;
  }
  function triadHtml(big) {
    const lw = big ? 30 : 18;
    const tw = big ? 34 : 20;
    const rw = big ? 30 : 18;
    return latSvg("left", lw) + thirdSvg(tw) + latSvg("right", rw);
  }
  function ensureCss() {
    if (document.getElementById("gaia-eyes-guard-css")) return;
    const st = document.createElement("style");
    st.id = "gaia-eyes-guard-css";
    st.textContent = [
      "#stereo-hud-pill{display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:999px;",
      "font:600 10px/1.3 ui-monospace,monospace;cursor:pointer;border:1px solid rgba(250,204,21,.52);",
      "background:linear-gradient(90deg,rgba(163,113,247,.14),rgba(250,204,21,.14),rgba(88,166,255,.14));",
      "color:#fde68a;z-index:10050}",
      "body>#stereo-hud-pill{position:fixed;top:10px;left:50%;transform:translateX(-50%)}",
      "#chiasm-focus-reticle{position:fixed;left:50%;top:50%;width:38px;height:28px;margin:-14px 0 0 -19px;",
      "pointer-events:none;z-index:995;opacity:.72;filter:drop-shadow(0 0 10px rgba(250,204,21,.35))}",
      "#gaia-eyes-slot,.gaia-eyes-slot{display:flex!important;justify-content:center;align-items:center;gap:12px;",
      "min-height:32px;margin:6px 0;padding:4px 8px;border-radius:999px;",
      "border:1px solid rgba(250,204,21,.35);background:rgba(12,8,20,.55);",
      "box-shadow:0 0 16px rgba(250,204,21,.18)}",
      "#gaia-eyes-slot .ge-eye,.gaia-eyes-slot .ge-eye{filter:drop-shadow(0 0 6px rgba(250,204,21,.55));flex-shrink:0}",
      ".gaia-eye-nudge{outline:2px solid rgba(250,204,21,.85)!important;outline-offset:3px!important}",
      "#gaia-nudge-tip{position:fixed;bottom:56px;left:50%;transform:translateX(-50%) translateY(8px);z-index:10060;",
      "padding:6px 12px;border-radius:999px;font:600 11px/1.3 ui-monospace,monospace;",
      "background:rgba(12,16,24,.94);border:1px solid rgba(250,204,21,.55);color:#fde68a;",
      "opacity:0;pointer-events:none;transition:opacity .25s,transform .25s}",
      "#gaia-nudge-tip.show{opacity:1;transform:translateX(-50%) translateY(0)}"
    ].join("");
    document.head.appendChild(st);
  }
  function fillSlot() {
    let slot = document.getElementById("gaia-eyes-slot");
    if (!slot) {
      const send = document.getElementById("\u03BD-send") || document.getElementById("\u03BD-send");
      if (send && send.parentElement) {
        slot = document.createElement("div");
        slot.id = "gaia-eyes-slot";
        slot.className = "gaia-eyes-slot";
        slot.title = "L \xB7 3rd \xB7 R \u2014 three eyes of Gaia";
        send.parentElement.insertBefore(slot, send);
      }
    }
    if (slot && !slot.querySelector(".ge-eye")) slot.innerHTML = triadHtml(true);
    return slot;
  }
  function mountTriad() {
    ensureCss();
    document.documentElement.dataset.stack = String(STACK_LAW);
    document.body.setAttribute("data-third-eye", "open");
    document.body.setAttribute("data-trinocular", "1");
    fillSlot();
    if (!document.getElementById("stereo-hud-pill")) {
      const pill = document.createElement("button");
      pill.type = "button";
      pill.id = "stereo-hud-pill";
      pill.title = "L \xB7 3rd \xB7 R \u2014 three eyes of Gaia";
      pill.innerHTML = `${triadHtml(false)}<span id="sc-pill-txt" style="margin-left:4px">3RD EYE \xB7 HUD</span>`;
      const host = document.getElementById("hud-one") || document.body;
      host.appendChild(pill);
    } else {
      const p = document.getElementById("stereo-hud-pill");
      if (p && !p.querySelector(".ge-eye, .sc-mini-eye, .sc-third-eye-svg")) {
        p.innerHTML = `${triadHtml(false)}<span id="sc-pill-txt" style="margin-left:4px">3RD EYE \xB7 HUD</span>`;
      }
    }
    if (!document.getElementById("chiasm-focus-reticle")) {
      const ret = document.createElement("div");
      ret.id = "chiasm-focus-reticle";
      ret.setAttribute("aria-hidden", "true");
      ret.innerHTML = thirdSvg(28);
      document.body.appendChild(ret);
    }
  }
  function followPointer(e) {
    guard.lastPtr = Date.now();
    const gx = e.clientX / Math.max(1, window.innerWidth);
    const gy = e.clientY / Math.max(1, window.innerHeight);
    const dx = (gx - 0.5) * 2.6;
    const dy = (gy - 0.5) * 2;
    document.querySelectorAll(".ge-eye .sc-pupil, .ge-eye .sc-iris, .sc-mini-eye .sc-pupil, .sc-mini-eye .sc-iris").forEach((c) => {
      const svg = c.ownerSVGElement;
      const third = svg && svg.getAttribute("data-eye") === "third";
      const bx = third ? 12 : 10;
      const by = third ? 9 : 7;
      const r = parseFloat(c.getAttribute("r") || "2");
      const scale = r > 3 ? 1.35 : 1;
      c.setAttribute("cx", (bx + dx * scale).toFixed(2));
      c.setAttribute("cy", (by + dy * scale).toFixed(2));
    });
    document.querySelectorAll(".sc-third-eye-svg .sc-pupil, .sc-third-eye-svg .sc-iris").forEach((c) => {
      if (c.closest(".ge-eye")) return;
      const r = parseFloat(c.getAttribute("r") || "2");
      const scale = r > 3 ? 1.35 : 1;
      c.setAttribute("cx", (12 + dx * scale).toFixed(2));
      c.setAttribute("cy", (9 + dy * scale).toFixed(2));
    });
    const ret = document.getElementById("chiasm-focus-reticle");
    if (ret) {
      ret.style.left = `${(gx * 100).toFixed(1)}%`;
      ret.style.top = `${(gy * 100).toFixed(1)}%`;
    }
  }
  function nudge() {
    if (Date.now() - guard.lastPtr < 3e3) return;
    const sels = [
      "#hud-tabs [data-tab]",
      'a[href*="browse"]',
      'a[href*="/ide"]',
      ".grx-vbtn",
      '[data-tab="mesh"]',
      '[data-tab="membrane"]'
    ];
    let el = null;
    for (let i = 0; i < sels.length; i++) {
      const nodes = document.querySelectorAll(sels[i]);
      if (nodes.length) {
        el = nodes[Math.floor(Math.random() * Math.min(4, nodes.length))];
        break;
      }
    }
    if (!el) return;
    const r = el.getBoundingClientRect();
    followPointer({ clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 });
    guard.lastPtr = Date.now() - 3500;
    el.classList.add("gaia-eye-nudge");
    window.setTimeout(() => {
      try {
        el.classList.remove("gaia-eye-nudge");
      } catch {
      }
    }, 1500);
    let tip = document.getElementById("gaia-nudge-tip");
    if (!tip) {
      tip = document.createElement("div");
      tip.id = "gaia-nudge-tip";
      document.body.appendChild(tip);
    }
    tip.textContent = `\u{1F9FF} Gaia nudges \u2192 ${(el.textContent || "").trim().slice(0, 40) || "explore"}`;
    tip.classList.add("show");
    window.setTimeout(() => tip.classList.remove("show"), 1700);
  }
  function boot() {
    mountTriad();
    document.addEventListener("gaia-eyes-remount", () => mountTriad());
    let tries = 0;
    const iv = window.setInterval(() => {
      mountTriad();
      tries++;
      if (tries > 12) window.clearInterval(iv);
    }, 400);
    window.addEventListener("pointermove", followPointer, { passive: true });
    window.setInterval(nudge, 4500);
  }
  var api = { mountTriad, followPointer, nudge, boot, v: 3, rna: true, stack: STACK_LAW, legacyGlobal: "GaiaEyes" };
  register("gaia-eyes", api);
  var w = window;
  w.GaiaEyesGuard = guard;
  w.GaiaEyes = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
