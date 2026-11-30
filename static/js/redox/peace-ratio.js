// redox/peace-ratio.js — HUD ratio is ☮. π circle · i vertical · hands at π/4. (<100L)
(function () {
  if (window.GaiaPeaceRatio) return;
  const PHI = 1.6180339887, PI = 3.1415926535, Q = PI / 4;
  function peace(cv) {
    if (!cv) return;
    const ctx = cv.getContext('2d'), w = cv.width, h = cv.height, cx = w / 2, cy = h / 2;
    const R = Math.min(w, h) * 0.38, S = R;
    ctx.fillStyle = '#02060e'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#4ade80'; ctx.lineWidth = 1.2;
    ctx.strokeRect(cx - S, cy - S, S * 2, S * 2);
    ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, PI * 2); ctx.stroke();
    ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, cy - R); ctx.lineTo(cx, cy + R);
    ctx.moveTo(cx, cy); ctx.lineTo(cx - R * Math.sin(Q), cy + R * Math.cos(Q));
    ctx.moveTo(cx, cy); ctx.lineTo(cx + R * Math.sin(Q), cy + R * Math.cos(Q));
    ctx.stroke();
    ctx.fillStyle = '#94a3b8'; ctx.font = '11px monospace'; ctx.textAlign = 'center';
    ctx.fillText('LEFT', cx - R * 0.72, cy + R * 0.92);
    ctx.fillText('RIGHT', cx + R * 0.72, cy + R * 0.92);
    ctx.fillText('φ square · π circle · i down · hands π/4', cx, h - 12);
  }
  function boot() {
    document.documentElement.dataset.ratio = 'peace';
    peace(document.getElementById('sn-peace'));
  }
  window.GaiaPeaceRatio = { boot, peace, phi: PHI, pi: PI, q: Q };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
