/* Right foot eye · Earth FootPrint sits R 16:9 · ?aspect= still wins · no globe rebuild */
(function () {
  "use strict";
  if (window.GaiaRightFootEye) return;

  function parseSeat(q) {
    var v = String(q || "").trim().toLowerCase();
    if (v === "9:16" || v === "l" || v === "mobile" || v === "phone" || v === "portrait") return "L";
    if (v === "16:9" || v === "r" || v === "desk" || v === "desktop" || v === "landscape") return "R";
    if (v === "1:1" || v === "9:9" || v === "16:16" || v === "gaia" || v === "square") return "Gaia";
    return "";
  }

  function detectSeat() {
    var forced = parseSeat(new URLSearchParams(location.search).get("aspect"));
    if (forced) return forced;
    return "R";
  }

  function apply(seat) {
    var map = {
      L: { aspect: "9:16", mode: "portrait" },
      R: { aspect: "16:9", mode: "landscape" },
      Gaia: { aspect: "1:1", mode: "square" }
    };
    var m = map[seat] || map.R;
    var root = document.documentElement;
    root.dataset.aspectSeat = seat;
    root.dataset.aspect = m.aspect;
    root.dataset.hudAspect = m.mode;
    root.dataset.foot = "right";
    root.style.setProperty("--hud-aspect", m.aspect);
    if (document.body) {
      document.body.dataset.aspectSeat = seat;
      document.body.dataset.aspect = m.aspect;
      document.body.dataset.foot = "right";
    }
    if (!document.getElementById("gaia-right-foot-eye-css")) {
      var st = document.createElement("style");
      st.id = "gaia-right-foot-eye-css";
      st.textContent = [
        "html[data-foot='right'][data-aspect-seat='L'] #toolbar{flex-wrap:wrap;height:auto;min-height:48px}",
        "html[data-foot='right'][data-aspect-seat='L'] #layer-panel{max-width:100%}",
        "html[data-foot='right'] #gf-left-mirror{max-width:min(360px,78vw)}"
      ].join("");
      (document.head || root).appendChild(st);
    }
    window.dispatchEvent(new Event("footprint:aspect-changed"));
    return seat;
  }

  function run() {
    return apply(detectSeat());
  }

  window.GaiaRightFootEye = { detectSeat: detectSeat, apply: apply, run: run, v: 1 };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
  window.addEventListener("resize", function () {
    if (!new URLSearchParams(location.search).get("aspect")) run();
  });
})();
