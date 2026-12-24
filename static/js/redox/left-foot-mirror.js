/* Left foot mirror on the Earth FootPrint. Static overlay. Does not rebuild the globe. */
(function () {
  "use strict";
  if (window.GaiaLeftFootMirror) return;
  window.GaiaLeftFootMirror = { v: 1 };

  const LEFT = (location.hostname === "127.0.0.1" || location.hostname === "localhost")
    ? "/left-foot/"
    : "https://hud.primals.eco/right-foot/";
  const MYTH = "https://hud.primals.eco/data/gut/left-foot-myth.json?v=myth4";

  function qs(name) {
    try { return new URLSearchParams(location.search).get(name); } catch (_) { return null; }
  }

  function leftHref(lat, lon, id) {
    let href = LEFT;
    const q = [];
    if (lat) q.push("lat=" + encodeURIComponent(lat));
    if (lon) q.push("lon=" + encodeURIComponent(lon));
    if (id) q.push("id=" + encodeURIComponent(id));
    return q.length ? href + "?" + q.join("&") : href;
  }

  function stamp(pins) {
    if (document.getElementById("gf-left-mirror")) return;
    const bar = document.createElement("div");
    bar.id = "gf-left-mirror";
    bar.setAttribute("data-law", "Left foot and right foot share Earth");
    bar.style.cssText = "position:fixed;right:10px;bottom:28px;z-index:9998;font:11px/1.35 ui-monospace,monospace;color:#d7e4ea;background:rgba(7,9,14,.88);border:1px solid #345;border-radius:10px;padding:8px 10px;max-width:min(360px,78vw);max-height:42vh;overflow:auto";
    const lat = qs("lat");
    const lon = qs("lon");
    const anchor = qs("anchor") || qs("id") || "";
    let html = "<b style='color:#f5c16c'>Left foot · Globe of Gaia</b> · <a href='" + leftHref(lat, lon, anchor) + "' style='color:#7dd3fc'>mirror ↗</a>";
    html += "<div style='color:#94a3b8;margin:4px 0 6px'>Same seats. Select a seat to stand on Earth. Open the left foot at that lat/lon.</div>";
    (pins || []).slice(0, 239).forEach(function (pin) {
      const earth = "https://footprint.primals.eco/footprint/?lat=" + Number(pin.lat).toFixed(4) + "&lon=" + Number(pin.lon).toFixed(4) + "&zoom=" + (pin.kind === "country" ? 6 : 11) + "&anchor=" + encodeURIComponent(pin.id);
      html += "<div style='margin:0 0 3px'><a href='" + earth + "' style='color:#f8fafc;text-decoration:none'>" + String(pin.label || pin.id).replace(/[<>&]/g, "") + "</a> · <a href='" + leftHref(pin.lat, pin.lon, pin.id) + "' style='color:#7dcdc0'>left</a></div>";
    });
    bar.innerHTML = html;
    document.body.appendChild(bar);
  }

  function boot() {
    fetch(MYTH, { cache: "no-store", credentials: "omit" })
      .then(function (r) { return r.ok ? r.json() : { pins: [] }; })
      .then(function (data) { stamp((data && data.pins) || []); })
      .catch(function () { stamp([]); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
