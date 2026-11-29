// redox/mercator-globe.js — Globe INSIDE Mercator. Map plane transects the sphere. (<100L)
(function () {
  if (window.GaiaMercGlobe) return;
  const D = Math.PI / 180;
  function wrap(lon) { return ((lon + 540) % 360) - 180; }
  function ortho(lat, lon, cx, cy, R, lon0) {
    const φ = lat * D, λ = wrap(lon - lon0) * D;
    const c = Math.cos(φ) * Math.cos(λ);
    if (c < -0.02) return null;
    return { x: cx + R * Math.cos(φ) * Math.sin(λ), y: cy - R * Math.sin(φ) };
  }
  function paint(ctx, rect, sm, state) {
    if (!ctx || !rect || !state || (state.mercZoom || 1) > 2.6) return;
    const B = window.__GaiaOuroBase;
    const eq = B && B.projectMercator ? B.projectMercator(0, state.mercCenterLon, rect) : { x: rect.x + rect.w / 2, y: rect.y + rect.h / 2 };
    const cx = eq.x, cy = eq.y, lon0 = state.mercCenterLon || 0;
    const R = Math.min(rect.w * 0.22, rect.h * 0.42) / Math.max(1, state.mercZoom || 1);
    if (R < 36 || cy < rect.y - R || cy > rect.y + rect.h + R) return;
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();
    const ball = ctx.createRadialGradient(cx - R * 0.28, cy - R * 0.32, R * 0.08, cx, cy, R);
    ball.addColorStop(0, '#1c4a63'); ball.addColorStop(0.55, '#0b1c2e'); ball.addColorStop(1, '#02060e');
    ctx.fillStyle = ball; ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
    const land = state.earth && state.earth.land;
    if (land) {
      ctx.fillStyle = 'rgba(22,101,52,0.96)'; ctx.strokeStyle = 'rgba(134,239,172,0.85)'; ctx.lineWidth = 0.7;
      land.forEach(function (flat) {
        ctx.beginPath(); let on = false;
        for (let i = 0; i < flat.length; i += 2) {
          const p = ortho(flat[i + 1] / 100, flat[i] / 100, cx, cy, R, lon0);
          if (!p) { on = false; continue; }
          if (!on) { ctx.moveTo(p.x, p.y); on = true; } else ctx.lineTo(p.x, p.y);
        }
        ctx.closePath(); ctx.fill(); ctx.stroke();
      });
    }
    if (sm && sm.sun) {
      const sun = ortho(sm.sun.lat, sm.sun.lon, cx, cy, R, lon0) || { x: cx - R, y: cy };
      const ng = ctx.createRadialGradient(sun.x, sun.y, R * 0.15, sun.x, sun.y, R * 1.55);
      ng.addColorStop(0, 'rgba(253,224,71,0.16)'); ng.addColorStop(0.42, 'rgba(0,0,0,0)'); ng.addColorStop(1, 'rgba(2,6,14,0.58)');
      ctx.fillStyle = ng; ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
    }
    ctx.restore();
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(134,239,172,0.7)'; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(cx, cy, R, Math.max(4, R * 0.13), 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(250,204,21,0.16)'; ctx.fill();
    ctx.strokeStyle = 'rgba(250,204,21,0.95)'; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(rect.x, cy); ctx.lineTo(rect.x + rect.w, cy);
    ctx.strokeStyle = 'rgba(250,204,21,0.55)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = '#f472b6'; ctx.fill();
    (state.gisPins || []).forEach(function (g) {
      const p = ortho(g.lat, g.lon, cx, cy, R, lon0); if (!p) return;
      ctx.beginPath(); ctx.arc(p.x, p.y, g.id === 'SURFACE' ? 3.4 : 2.4, 0, Math.PI * 2);
      ctx.fillStyle = g.col || '#4ade80'; ctx.fill();
    });
    ctx.font = 'bold 9px ui-monospace, monospace'; ctx.fillStyle = '#fde047';
    ctx.fillText('GLOBE INSIDE · MAP TRANSECTS', cx - 78, cy - R - 7);
  }
  window.GaiaMercGlobe = { paint };
})();
