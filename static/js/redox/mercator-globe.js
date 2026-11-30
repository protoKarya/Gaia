// redox/mercator-globe.js — Map looks huge (knowledge) yet is tiny on Terra. Orrery seems small, is huge. Terra = shared object of null size. (<100L)
(function () {
  if (window.GaiaMercGlobe) return;
  const D = Math.PI / 180;
  const RING = [
    ['Luna', 0.06, '#93c5fd'], ['mercury', 0.14, '#f8fafc'], ['venus', 0.22, '#fde68a'],
    ['Sun', 0.32, '#fde047'], ['mars', 0.44, '#fb7185'], ['jupiter', 0.58, '#fdba74'],
    ['saturn', 0.70, '#fcd34d'], ['uranus', 0.82, '#67e8f9'], ['neptune', 0.94, '#60a5fa']
  ];
  function wrap(lon) { return ((lon + 540) % 360) - 180; }
  function ortho(lat, lon, cx, cy, R, lon0) {
    const φ = lat * D, λ = wrap(lon - lon0) * D;
    if (Math.cos(φ) * Math.cos(λ) < -0.02) return null;
    return { x: cx + R * Math.cos(φ) * Math.sin(λ), y: cy - R * Math.sin(φ) };
  }
  function terra(ctx, cx, cy, R, lon0, sm, state) {
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R);
    g.addColorStop(0, '#f472b6'); g.addColorStop(0.28, '#9d174d'); g.addColorStop(0.72, '#0b1c2e'); g.addColorStop(1, '#16324a');
    ctx.fillStyle = g; ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
    const noaa = window.GaiaNoaaReality && window.GaiaNoaaReality.paintGlobe(ctx, cx, cy, R);
    const land = state.earth && state.earth.land;
    if (land && !noaa) {
      ctx.fillStyle = 'rgba(22,101,52,0.92)'; ctx.strokeStyle = 'rgba(134,239,172,0.7)'; ctx.lineWidth = 0.5;
      land.forEach(function (flat) {
        ctx.beginPath(); let on = false;
        for (let i = 0; i < flat.length; i += 2) {
          const p = ortho(flat[i + 1] / 100, flat[i] / 100, cx, cy, R, lon0);
          if (!p) { on = false; continue; }
          if (!on) { ctx.moveTo(p.x, p.y); on = true; } else ctx.lineTo(p.x, p.y);
        }
        ctx.closePath(); ctx.fill();
      });
    }
    if (sm && sm.sun && !noaa) {
      const sun = ortho(sm.sun.lat, sm.sun.lon, cx, cy, R, lon0) || { x: cx - R, y: cy };
      const ng = ctx.createRadialGradient(sun.x, sun.y, R * 0.2, sun.x, sun.y, R * 1.6);
      ng.addColorStop(0, 'rgba(253,224,71,0.18)'); ng.addColorStop(1, 'rgba(2,6,14,0.5)');
      ctx.fillStyle = ng; ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
    }
    ctx.restore();
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.strokeStyle = '#f472b6'; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, Math.max(2.5, R * 0.18), 0, Math.PI * 2);
    ctx.fillStyle = '#f472b6'; ctx.fill();
  }
  function orrery(ctx, cx, cy, tR, span, lon0, state) {
    const have = {};
    (state.skyBodies || []).forEach(function (b) { have[b.id] = b; have[String(b.id).toLowerCase()] = b; });
    RING.forEach(function (row) {
      const a = tR + row[1] * (span - tR), ry = Math.max(4, a * 0.16);
      ctx.beginPath(); ctx.ellipse(cx, cy, a, ry, 0, 0, Math.PI * 2);
      ctx.strokeStyle = row[2] + '55'; ctx.lineWidth = 1; ctx.stroke();
      const b = have[row[0]] || have[row[0].toLowerCase()];
      const lon = b ? b.lon : 0;
      const ang = wrap(lon - lon0) * D;
      const x = cx + a * Math.sin(ang), y = cy - ry * Math.cos(ang);
      const rad = row[0] === 'Sun' ? 9 : row[0] === 'Luna' ? 4 : 3.2;
      ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fillStyle = row[2]; ctx.fill();
      ctx.font = 'bold 8px ui-monospace, monospace'; ctx.fillStyle = row[2];
      ctx.fillText(row[0], x + 7, y - 2);
    });
  }
  function paint(ctx, rect, sm, state) {
    if (!ctx || !rect || !state) return;
    const B = window.__GaiaOuroBase;
    const eq = B && B.projectMercator ? B.projectMercator(0, state.mercCenterLon, rect) : { y: rect.y + rect.h / 2 };
    const cx = rect.x + rect.w * 0.5, cy = eq.y, lon0 = state.mercCenterLon || 0;
    const span = Math.min(rect.w, rect.h) * 0.48;
    const tR = Math.max(10, Math.min(rect.w, rect.h) * 0.055);
    ctx.beginPath(); ctx.moveTo(rect.x, cy); ctx.lineTo(rect.x + rect.w, cy);
    ctx.strokeStyle = 'rgba(244,114,182,0.35)'; ctx.lineWidth = 1; ctx.stroke();
    orrery(ctx, cx, cy, tR, span, lon0, state);
    if (window.GaiaNestLayers) window.GaiaNestLayers.paint(ctx, cx, cy, tR, span);
    terra(ctx, cx, cy, tR, lon0, sm, state);
    ctx.font = 'bold 9px ui-monospace, monospace'; ctx.fillStyle = '#f472b6';
    ctx.fillText('MAP looks huge (knowledge) · is tiny on Terra · ORRERY seems small · is huge · Terra = shared object of NULL SIZE', rect.x + 8, rect.y + 14);
  }
  window.GaiaMercGlobe = { paint };
})();
