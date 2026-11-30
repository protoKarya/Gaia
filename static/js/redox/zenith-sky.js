// redox/zenith-sky.js — primal.eco looks UP. Stand where the ancients stood. Moon · Hubble · Milky Way. (<100L)
(function () {
  if (window.GaiaZenith) return;
  const SITES = {
    one: { lat: 42.7249, lon: -84.4815, name: 'one human · land-sign' },
    stonehenge: { lat: 51.1789, lon: -1.8262, name: 'Stonehenge · midsummer sunrise · midwinter sunset' },
    rapanui: { lat: -27.1127, lon: -109.3497, name: 'Rapa Nui · moai inward · looking up at the same sky' },
    moon: { lat: 0, lon: 0, name: 'from the Moon · past the Oort cloud · Milky Way', far: 1 },
    hubble: { lat: 28.47, lon: 0, name: 'from Hubble · looking out AND in', far: 1 }
  };
  function site() {
    const h = (location.hash || '').replace('#', '').toLowerCase();
    const o = (document.documentElement.dataset.origin || 'one').toLowerCase();
    const p = (location.pathname || '/').split('/').filter(Boolean)[0] || '';
    return SITES[h] || SITES[p] || SITES[o] || SITES.one;
  }
  function milky(ctx, size, far) {
    const c = size / 2, Rd = size * 0.44;
    ctx.save(); ctx.translate(c, c); ctx.rotate(1.1);
    const g = ctx.createLinearGradient(0, -Rd, 0, Rd);
    g.addColorStop(0.28, 'rgba(0,0,0,0)'); g.addColorStop(0.5, far ? 'rgba(226,232,240,0.38)' : 'rgba(226,232,240,0.16)'); g.addColorStop(0.72, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(-Rd, -Rd, Rd * 2, Rd * 2);
    ctx.restore();
    ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 11px ui-monospace,monospace'; ctx.textAlign = 'center';
    ctx.fillText(far ? 'MILKY WAY · past Oort' : 'Milky Way', c, c - Rd + 14);
  }
  function paintSeti(el, sky, at) {
    if (!el) return;
    const s = sky || {}, origin = document.documentElement.dataset.origin || 'one';
    const ecl = s.eclipse ? (' · ' + s.eclipse + ' eclipse') : '';
    el.innerHTML = '<b>LOOKING UP</b><p class="sn-kv">' + at.name + '</p><p class="sn-kv">this novel is <b>' + origin + '</b>. SETI@home listens. Gaia@home hosts.</p>'
      + '<p class="sn-kv">sun ' + (s.sunAlt || '—') + ' · moon ' + (s.moonAlt || '—') + ' · ' + (s.phase || '') + ecl + '</p>'
      + '<p class="sn-kv">stand: <a href="https://primal.eco/stonehenge">Stonehenge</a> · <a href="https://primal.eco/rapanui">Rapa Nui</a> · <a href="https://primal.eco/moon">Moon</a> · <a href="https://primal.eco/hubble">Hubble</a></p>'
      + '<a class="grx-vbtn" href="https://setiathome.berkeley.edu/" rel="noopener">SETI@home ↗</a>'
      + '<a class="grx-vbtn" href="https://hud.primals.eco/senses">look in · HUD</a>';
  }
  function look() {
    const cv = document.getElementById('sn-zenith');
    if (!cv || !window.gaiaSky) return;
    const ctx = cv.getContext('2d'), ms = Date.now(), size = Math.min(cv.width, cv.height), at = site();
    const skyAt = at.far ? { lat: at.lat, lon: (window.gaiaSky(ms).sun || { lon: 0 }).lon + 180 } : at;
    if (typeof window.gaiaSky.dome === 'function') window.gaiaSky.dome(ctx, size, skyAt, ms, null);
    milky(ctx, size, at.far);
    const L = window.gaiaSky.look(skyAt, ms) || {}, H = window.gaiaSky.helio && window.gaiaSky.helio(ms);
    const phase = window.gaiaSky.moonName && L.elong != null ? window.gaiaSky.moonName(L.elong) : '';
    paintSeti(document.getElementById('sn-seti'), {
      sunAlt: L.sun && L.sun.up != null ? Number(L.sun.up).toFixed(1) + '°' : '—',
      moonAlt: L.moon && L.moon.up != null ? Number(L.moon.up).toFixed(1) + '°' : '—',
      phase: phase, eclipse: H && H.eclipse
    }, at);
  }
  function boot() {
    document.documentElement.dataset.gaze = 'zenith';
    look(); setInterval(look, 12000);
  }
  window.GaiaZenith = { boot, look, site };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
