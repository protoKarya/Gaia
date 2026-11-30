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
  function sphereOrtho(ctx, cx, cy, R) {
    const τ = Math.PI * 2;
    ctx.save();
    ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2.1;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, τ); ctx.stroke();
    ctx.strokeStyle = '#67e8f9'; ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.ellipse(cx, cy, R * 0.22, R, 0, 0, τ); ctx.stroke();
    ctx.strokeStyle = '#4ade80'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(cx, cy, R, R * 0.22, 0, 0, τ); ctx.stroke();
    ctx.fillStyle = '#fde047'; ctx.font = 'bold 9px ui-monospace, monospace';
    ctx.fillText('circle ⟂ circle = sphere · nestgate corona is this ecliptic', cx - R * 0.62, cy + R + 14);
    ctx.restore();
  }
  function orrery(ctx, cx, cy, tR, span, lon0, state) {
    const have = {}, τ = Math.PI * 2;
    (state.skyBodies || []).forEach(function (b) { have[b.id] = b; have[String(b.id).toLowerCase()] = b; });
    sphereOrtho(ctx, cx, cy, tR);
    RING.forEach(function (row) {
      const a = tR + row[1] * (span - tR);
      ctx.beginPath(); ctx.arc(cx, cy, a, 0, τ);
      ctx.strokeStyle = row[2] + '66'; ctx.lineWidth = 1; ctx.stroke();
      const b = have[row[0]] || have[row[0].toLowerCase()];
      const ang = wrap((b ? b.lon : 0) - lon0) * D;
      const x = cx + a * Math.sin(ang), y = cy - a * Math.cos(ang);
      const rad = row[0] === 'Sun' ? 9 : row[0] === 'Luna' ? 4 : 3.2;
      ctx.beginPath(); ctx.arc(x, y, rad, 0, τ); ctx.fillStyle = row[2]; ctx.fill();
      ctx.font = 'bold 8px ui-monospace, monospace'; ctx.fillStyle = row[2];
      ctx.fillText(row[0], x + 7, y - 2);
    });
  }
  function paintWorld(ctx, cx, cy, R, sm, state) {
    if (!ctx || !state) return;
    const lon0 = (window.__GaiaOuroBase && window.__GaiaOuroBase.state && window.__GaiaOuroBase.state.mercCenterLon) || 0;
    orrery(ctx, cx, cy, R * 0.84, R * 0.98, lon0, state);
    if (window.GaiaNestLayers) window.GaiaNestLayers.paint(ctx, cx, cy, R * 0.84, R * 0.98);
  }
  function paint(ctx, rect) {
    if (!ctx || !rect) return;
    ctx.font = 'bold 8px ui-monospace, monospace'; ctx.fillStyle = '#4ade80';
    ctx.fillText('MINIMAP · image+data only', rect.x + 6, rect.y + 12);
    ctx.fillStyle = '#f87171'; ctx.fillText('N', rect.x + rect.w * 0.5 - 3, rect.y + 12);
  }
  window.GaiaMercGlobe = { paint, paintWorld };
})();
