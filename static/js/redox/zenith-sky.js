// redox/zenith-sky.js — hud.primals.eco looks UP from land-sign. SETI@home teammate. (<100L)
(function () {
  if (window.GaiaZenith) return;
  const PLACE = { lat: 42.7249, lon: -84.4815, name: 'MSU Campus · public land-sign' };
  function paintSeti(el, sky) {
    if (!el) return;
    const s = sky || {};
    const origin = document.documentElement.dataset.origin || 'one';
    el.innerHTML = '<b>GAIA@HOME</b><p class="sn-kv">SETI@home listens. Gaia@home hosts. This origin novel is <b>' + origin + '</b>.</p>'
      + '<p class="sn-kv">' + PLACE.name + '</p>'
      + '<p class="sn-kv">sun alt ' + (s.sunAlt || '—') + ' · moon alt ' + (s.moonAlt || '—') + '</p>'
      + (s.bodies ? '<p class="sn-kv">wanderers ' + s.bodies + '</p>' : '')
      + '<a class="grx-vbtn" href="https://setiathome.berkeley.edu/" rel="noopener">SETI@home ↗</a>'
      + '<a class="grx-vbtn" href="https://hud.primals.eco/senses">look in · HUD</a>';
  }
  function look() {
    const cv = document.getElementById('sn-zenith');
    if (!cv || !window.gaiaSky) return;
    const ctx = cv.getContext('2d');
    const ms = Date.now();
    const size = Math.min(cv.width, cv.height);
    if (typeof window.gaiaSky.dome === 'function') window.gaiaSky.dome(ctx, size, PLACE, ms, null);
    let sunAlt = '—', moonAlt = '—', bodies = '';
    if (typeof window.gaiaSky.look === 'function') {
      const L = window.gaiaSky.look(PLACE, ms) || {};
      if (L.sun && L.sun.up != null) sunAlt = Number(L.sun.up).toFixed(1) + '°';
      if (L.moon && L.moon.up != null) moonAlt = Number(L.moon.up).toFixed(1) + '°';
    }
    if (typeof window.gaiaSky.wander === 'function') {
      const w = window.gaiaSky.wander(ms, PLACE.lon) || {};
      bodies = ['mercury', 'venus', 'mars', 'jupiter', 'saturn'].filter(function (n) { return w[n] != null; }).join(' · ');
    }
    paintSeti(document.getElementById('sn-seti'), { sunAlt: sunAlt, moonAlt: moonAlt, bodies: bodies });
  }
  function boot() {
    document.documentElement.dataset.gaze = 'zenith';
    look();
    setInterval(look, 20000);
  }
  window.GaiaZenith = { boot, look, place: PLACE };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
