// redox/gaia-vitruvius.js — gaia.* Dual Totality: Vitruvian self ⟂ Terra sphere. (<100L)
(function () {
  if (window.GaiaVitruvius) return;
  const PHI = 1.6180339887, PI = 3.1415926535;
  function vitruvius(cv) {
    const ctx = cv.getContext('2d'), w = cv.width, h = cv.height, cx = w / 2, cy = h * 0.52;
    const R = Math.min(w, h) * 0.38, S = R * PHI / (1 + 1 / PHI);
    ctx.fillStyle = '#02060e'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#fde047'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(cx, cy - R * 0.08, R, 0, PI * 2); ctx.stroke();
    ctx.strokeStyle = '#4ade80';
    ctx.strokeRect(cx - S, cy - S * 0.92, S * 2, S * 2);
    const head = R / (PHI * PHI), torso = R / PHI, hip = cy + torso * 0.12;
    ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, cy - R * 0.62, head, 0, PI * 2);
    ctx.moveTo(cx, cy - R * 0.62 + head); ctx.lineTo(cx, hip);
    ctx.moveTo(cx - R * 0.72, cy - R * 0.18); ctx.lineTo(cx + R * 0.72, cy - R * 0.18);
    ctx.moveTo(cx, hip); ctx.lineTo(cx - R * 0.55, cy + R * 0.82);
    ctx.moveTo(cx, hip); ctx.lineTo(cx + R * 0.55, cy + R * 0.82);
    ctx.stroke();
    ctx.fillStyle = '#94a3b8'; ctx.font = '11px monospace'; ctx.textAlign = 'center';
    ctx.fillText('φ body · π circle · Dual Totality', cx, h - 14);
  }
  function terra(cv, sunLon) {
    const ctx = cv.getContext('2d'), w = cv.width, h = cv.height, cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.4;
    ctx.fillStyle = '#02060e'; ctx.fillRect(0, 0, w, h);
    const g = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.3, R * 0.1, cx, cy, R);
    g.addColorStop(0, '#1d4ed8'); g.addColorStop(0.55, '#14532d'); g.addColorStop(1, '#022c22');
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, PI * 2); ctx.fillStyle = g; ctx.fill();
    ctx.strokeStyle = 'rgba(226,232,240,.28)'; ctx.lineWidth = 0.8;
    for (let i = -2; i <= 2; i++) {
      const y = cy + R * Math.sin(i * 0.35);
      const rx = R * Math.cos(i * 0.35);
      ctx.beginPath(); ctx.ellipse(cx, y, Math.max(8, rx), 10, 0, 0, PI * 2); ctx.stroke();
    }
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * PI + (sunLon || 0) * PI / 180;
      ctx.beginPath(); ctx.ellipse(cx, cy, R * Math.abs(Math.cos(a)), R, 0, 0, PI * 2); ctx.stroke();
    }
    ctx.strokeStyle = '#fde047'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, PI * 2); ctx.stroke();
    ctx.fillStyle = '#fde047'; ctx.beginPath();
    ctx.arc(cx + R * Math.cos((sunLon || 0) * PI / 180) * 0.82, cy, 5, 0, PI * 2); ctx.fill();
    ctx.fillStyle = '#94a3b8'; ctx.font = '11px monospace'; ctx.textAlign = 'center';
    ctx.fillText('Terra · NOAA is reality · sphere not a map', cx, h - 14);
  }
  function boot() {
    vitruvius(document.getElementById('sn-vitruvius'));
    terra(document.getElementById('sn-terra'), 0);
    fetch('/api/hubble', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (d) {
      const slot = document.getElementById('sn-hubble');
      if (slot) slot.innerHTML = d.svg || '';
      terra(document.getElementById('sn-terra'), 0);
    }).catch(function () {});
  }
  window.GaiaVitruvius = { boot, vitruvius, terra, phi: PHI, pi: PI };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
