// redox/history-atlas.js — THEN ⟂ NOW pins on the NOAA globe. Ptolemy was the first GIS. (<100L)
(function () {
  if (window.GaiaHistory) return;
  function chip(p, col) {
    return `<a class="grx-vbtn" href="${p.href || '/senses#mesh'}" style="border-color:${col};color:${col}" id="${p.id}">${p.label}<small> · ${p.era || ''}</small></a>`;
  }
  function box(el, title, col, body) {
    if (!el) return;
    el.innerHTML = `<div class="sn-box" style="border-color:${col}"><h3><span>${title}</span></h3>${body}</div>`;
  }
  function pinsOf(d) {
    const out = [];
    (d.then || []).forEach(function (p) { if (typeof p.lat === 'number') out.push({ id: p.id, lat: p.lat, lon: p.lon, col: '#d4a574', href: p.href, kind: 'then' }); });
    (d.now || []).forEach(function (p) { if (typeof p.lat === 'number') out.push({ id: p.id, lat: p.lat, lon: p.lon, col: '#4ade80', href: p.href, kind: 'now' }); });
    return out;
  }
  function paint(d) {
    const focus = ((document.querySelector('main[data-era]') || {}).dataset || {}).era || 'all';
    const thenEl = document.getElementById('sn-then');
    const nowEl = document.getElementById('sn-now');
    const then = (d.then || []).filter(function (p) { return focus === 'all' || p.id === focus; });
    const now = d.now || [];
    if (thenEl) box(thenEl, 'THEN · history of the globe', '#d4a574', `<nav class="sn-self-wide">${then.map(function (p) { return chip(p, '#d4a574'); }).join('')}</nav><div class="sn-kv">Ptolemy Geography is the first GIS. Skellig is the Atlantic prism. Rapa Nui faces inward.</div>`);
    if (nowEl) box(nowEl, 'NOW · footPrint + NOAA reality', '#4ade80', `<nav class="sn-self-wide">${now.map(function (p) { return chip(p, '#4ade80'); }).join('')}</nav><div class="sn-kv">inner campus public. outer VPS. WLAN never painted. NOAA is Terra now.</div>`);
  }
  function boot() {
    fetch('/api/history', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (d) {
      paint(d);
      const amalgam = window.GaiaEarthAmalgam;
      if (amalgam && amalgam.merge) amalgam.merge(pinsOf(d));
      const B = window.__GaiaOuroBase;
      if (B && B.state && window.GaiaOuroborosHUD && window.GaiaOuroborosHUD.kick) window.GaiaOuroborosHUD.kick();
    }).catch(function () {});
  }
  window.GaiaHistory = { boot, pinsOf };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
