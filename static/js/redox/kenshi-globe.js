// redox/kenshi-globe.js — INDEX land | ASTRAL cage. Sea is blue and not the index. Far side empty. (<100L)
(function () {
  if (window.GaiaKenshiGlobe) return;
  const SEA = '#1a4a9c', GOLD = '#c4a35a', PAL = ['#3dff3d', '#ffe44a', '#ff3db8', '#ff7a1a', '#2ee6ff', '#ff2a2a', '#7b3dff', '#8b5a2b', '#c4a35a', '#4a6dff', '#ff9ec8', '#1faa4a'];
  const D = Math.PI / 180, τ = Math.PI * 2;
  function canvas() {
    let cv = document.getElementById('sn-kenshi') || document.getElementById('hud-kenshi');
    if (cv) return cv;
    if ((document.documentElement.getAttribute('data-face') || '') !== 'gis') return null;
    cv = document.createElement('canvas'); cv.id = 'hud-kenshi'; cv.width = 960; cv.height = 480;
    cv.style.cssText = 'position:fixed;left:.618rem;bottom:.618rem;z-index:40;width:28rem;height:14rem;image-rendering:pixelated;border:2px solid #c4a35a;box-shadow:0 0 18px #08090b;cursor:pointer;background:#1a4a9c';
    cv.title = 'INDEX land · ASTRAL cage · sea is not the index';
    cv.addEventListener('click', function () { if (window.GaiaPlates) window.GaiaPlates.set('kenshi'); });
    document.body.appendChild(cv);
    return cv;
  }
  function hue(i) { return PAL[(i % (PAL.length - 1)) + 1]; }
  function far(lat, lon, cx, cy, rx, ry, nadir) {
    const φ = lat * D, λ = ((lon - nadir + 540) % 360 - 180) * D, c = Math.cos(φ) * Math.cos(λ);
    if (c < -0.02) return null;
    return { x: cx + rx * Math.cos(φ) * Math.sin(λ), y: cy - ry * Math.sin(φ) };
  }
  function paint(cv, earth) {
    const ctx = cv.getContext('2d'), w = cv.width, h = cv.height, land = (earth && earth.land) || [], mid = w / 2;
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#05060a'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = SEA; ctx.fillRect(0, 0, mid - 4, h);
    land.forEach(function (flat, i) {
      ctx.beginPath();
      for (let n = 0; n + 1 < flat.length; n += 2) {
        const x = (flat[n] / 100 + 180) / 360 * (mid - 8), y = (90 - flat[n + 1] / 100) / 180 * h;
        if (n === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath(); ctx.fillStyle = hue(i); ctx.fill();
    });
    ctx.fillStyle = GOLD; ctx.font = 'bold 13px ui-monospace,monospace';
    ctx.fillText('INDEX · land · sea in blue', 10, 18);
    ctx.fillStyle = '#e2e8f0'; ctx.font = '11px ui-monospace,monospace';
    ctx.fillText('the body has not walked it', 10, h - 10);
    const cx = mid + (w - mid) / 2, cy = h / 2, rx = (w - mid) * 0.28, ry = h * 0.42;
    ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, τ); ctx.fillStyle = SEA; ctx.fill();
    land.forEach(function (flat, i) {
      ctx.beginPath(); let pen = false;
      for (let n = 0; n + 1 < flat.length; n += 2) {
        const p = far(flat[n + 1] / 100, flat[n] / 100, cx, cy, rx, ry, 200);
        if (!p) { pen = false; continue; }
        if (!pen) { ctx.moveTo(p.x, p.y); pen = true; } else ctx.lineTo(p.x, p.y);
      }
      ctx.fillStyle = hue(i); ctx.fill();
    });
    ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, τ); ctx.strokeStyle = GOLD; ctx.lineWidth = 5; ctx.stroke();
    ctx.fillStyle = GOLD; ctx.font = 'bold 13px ui-monospace,monospace'; ctx.textAlign = 'center';
    ctx.fillText('ASTRAL · far side empty sea', cx, 22);
    ctx.fillStyle = '#e2e8f0'; ctx.font = '12px ui-monospace,monospace';
    ctx.fillText('The body is in the cage.', cx, h - 12); ctx.textAlign = 'start';
  }
  function boot() {
    const cv = canvas(); if (!cv) return;
    fetch('/static/atlas-earth.json').then(function (r) { return r.json(); }).then(function (earth) { paint(cv, earth); }).catch(function () { paint(cv, { land: [] }); });
  }
  window.GaiaKenshiGlobe = { boot, SEA };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
