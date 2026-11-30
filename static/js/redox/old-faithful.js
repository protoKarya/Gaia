// redox/old-faithful.js — water.* geyser. Bounce UP the RSS spine, rain down, settle to a likely hook. (<100L)
(function () {
  if (window.GaiaOldFaithful) return;
  const PHI = 1.6180339887, G = 0.42, DAMP = 0.78, SETTLE = 1.15;
  const drops = [], hooks = {};
  let erupt = 0;
  function hookOf(path) {
    const p = String(path || '/').split('?')[0];
    if (p === '/' || p === '/rss') return '/rss';
    return p;
  }
  function add(path, kind) {
    drops.push({ x: 0, y: 0.92, vx: (Math.random() - 0.5) * 0.008, vy: -0.018 - Math.random() * 0.01, damp: DAMP, path: hookOf(path), kind: kind || 'rain', settled: false });
    if (drops.length > 80) drops.shift();
  }
  function paintHooks() {
    const el = document.getElementById('sn-hooks');
    if (!el) return;
    const keys = Object.keys(hooks).sort(function (a, b) { return hooks[b] - hooks[a]; }).slice(0, 8);
    el.innerHTML = '<b>HOOKS</b><p class="sn-kv">bounce settled · likely redox later</p>' + keys.map(function (k) {
      return '<span class="grx-vbtn" data-hook="' + k + '">' + k + ' · ' + hooks[k] + '</span>';
    }).join('');
  }
  function step(cv) {
    const ctx = cv.getContext('2d'), w = cv.width, h = cv.height, cx = w / 2, pool = h * 0.86;
    ctx.fillStyle = 'rgba(2,6,14,0.28)'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#0c4a6e'; ctx.fillRect(0, pool, w, h - pool);
    ctx.strokeStyle = '#38bdf8'; ctx.globalAlpha = 0.35;
    ctx.beginPath(); ctx.moveTo(cx, 24); ctx.lineTo(cx, pool); ctx.stroke(); ctx.globalAlpha = 1;
    ctx.fillStyle = '#7dd3fc'; ctx.font = '11px monospace'; ctx.textAlign = 'center';
    ctx.fillText('RSS SPINE · Old Faithful', cx, 18);
    drops.forEach(function (d) {
      if (d.settled) {
        d.y = pool / h; d.vy = 0;
      } else {
        d.vy += G / 120; d.x += d.vx; d.y += d.vy;
        if (d.y >= 0.86 && d.vy > 0) {
          d.vy = -Math.abs(d.vy) * d.damp;
          d.damp *= 0.88;
          if (Math.abs(d.vy) < SETTLE / 80) {
            d.settled = true;
            hooks[d.path] = (hooks[d.path] || 0) + 1;
            paintHooks();
          }
        }
        if (d.y < 0.04) d.vy = Math.abs(d.vy) * 0.4;
      }
      const px = cx + d.x * w * 0.42, py = d.y * h;
      ctx.fillStyle = d.settled ? '#4ade80' : '#7dd3fc';
      ctx.beginPath(); ctx.arc(px, py, d.settled ? 3 : 4, 0, Math.PI * 2); ctx.fill();
    });
    erupt += 1;
    if (erupt % Math.round(90 * PHI) === 0) {
      for (let i = 0; i < 6; i++) add('/rss', 'geyser');
    }
    requestAnimationFrame(function () { step(cv); });
  }
  function boot() {
    const cv = document.getElementById('sn-faithful');
    if (!cv) return;
    const q = new URLSearchParams(location.search).get('drop');
    if (q) add(q, 'catch');
    fetch('/api/rain?since=0', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (d) {
      (d.drops || d.why || d.top_paths || []).slice(0, 16).forEach(function (x) { add(x.path || x.why || x.k || '/', x.kind || 'rain'); });
    }).catch(function () {});
    fetch('/rss', { cache: 'no-store' }).then(function (r) { return r.text(); }).then(function (xml) {
      [...new DOMParser().parseFromString(xml, 'text/xml').querySelectorAll('item link')].slice(0, 8).forEach(function (n) { add((n.textContent || '/rss').trim(), 'spine'); });
    }).catch(function () { add('/rss', 'spine'); });
    step(cv);
  }
  window.GaiaOldFaithful = { boot, add, phi: PHI };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
