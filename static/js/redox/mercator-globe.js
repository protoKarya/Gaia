// redox/mercator-globe.js — MAP + GLOBE + ORRERY in one space. Map plane transects the sphere. (<100L)
(function () {
  if (window.GaiaMercGlobe) return;
  const D = Math.PI / 180;
  const AU = { Sun: 1.72, Luna: 1.16, mercury: 1.34, venus: 1.52, mars: 1.92, jupiter: 2.18, saturn: 2.42, uranus: 2.64, neptune: 2.86 };
  function wrap(lon) { return ((lon + 540) % 360) - 180; }
  function ortho(lat, lon, cx, cy, R, lon0) {
    const φ = lat * D, λ = wrap(lon - lon0) * D;
    if (Math.cos(φ) * Math.cos(λ) < -0.02) return null;
    return { x: cx + R * Math.cos(φ) * Math.sin(λ), y: cy - R * Math.sin(φ) };
  }
  function orrery(ctx, cx, cy, R, lon0, state) {
    Object.keys(AU).forEach(function (id) {
      const a = R * AU[id];
      ctx.beginPath(); ctx.ellipse(cx, cy, a, Math.max(5, a * 0.18), 0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(253,224,71,0.22)'; ctx.lineWidth = 1; ctx.stroke();
    });
    (state.skyBodies || []).forEach(function (b) {
      const k = AU[b.id] || AU[String(b.id).toLowerCase()]; if (!k) return;
      const ang = wrap(b.lon - lon0) * D;
      const x = cx + R * k * Math.sin(ang), y = cy - R * k * 0.18 * Math.cos(ang);
      ctx.beginPath(); ctx.arc(x, y, b.kind === 'star' ? 8 : b.kind === 'moon' ? 5 : 3.4, 0, Math.PI * 2);
      ctx.fillStyle = b.col || '#fde047'; ctx.fill();
      ctx.font = 'bold 8px ui-monospace, monospace'; ctx.fillStyle = b.col || '#fde047';
      ctx.fillText(b.id, x + 7, y - 2);
    });
  }
  function globe(ctx, cx, cy, R, lon0, sm, state) {
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();
    const ball = ctx.createRadialGradient(cx - R * 0.28, cy - R * 0.32, R * 0.1, cx, cy, R);
    ball.addColorStop(0, '#1c4a63'); ball.addColorStop(0.55, '#0b1c2e'); ball.addColorStop(1, '#02060e');
    ctx.fillStyle = ball; ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
    const land = state.earth && state.earth.land;
    if (land) {
      ctx.fillStyle = 'rgba(22,101,52,0.96)'; ctx.strokeStyle = 'rgba(134,239,172,0.88)'; ctx.lineWidth = 0.8;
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
      const ng = ctx.createRadialGradient(sun.x, sun.y, R * 0.12, sun.x, sun.y, R * 1.55);
      ng.addColorStop(0, 'rgba(253,224,71,0.2)'); ng.addColorStop(0.4, 'rgba(0,0,0,0)'); ng.addColorStop(1, 'rgba(2,6,14,0.62)');
      ctx.fillStyle = ng; ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
    }
    ctx.restore();
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(134,239,172,0.85)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(cx, cy, R, Math.max(6, R * 0.18), 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(250,204,21,0.14)'; ctx.fill();
    ctx.strokeStyle = 'rgba(250,204,21,0.95)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, 4, 0, Math.PI * 2); ctx.fillStyle = '#f472b6'; ctx.fill();
    (state.gisPins || []).forEach(function (g) {
      const p = ortho(g.lat, g.lon, cx, cy, R, lon0); if (!p) return;
      ctx.beginPath(); ctx.arc(p.x, p.y, g.id === 'SURFACE' ? 4 : 3, 0, Math.PI * 2);
      ctx.fillStyle = g.col || '#4ade80'; ctx.fill();
    });
  }
  function paint(ctx, rect, sm, state) {
    if (!ctx || !rect || !state) return;
    const B = window.__GaiaOuroBase;
    const eq = B && B.projectMercator ? B.projectMercator(0, state.mercCenterLon, rect) : { y: rect.y + rect.h / 2 };
    const cx = rect.x + rect.w * 0.5, cy = eq.y, lon0 = state.mercCenterLon || 0;
    const R = Math.min(rect.w, rect.h) * 0.44;
    if (R < 48) return;
    ctx.beginPath(); ctx.moveTo(rect.x, cy); ctx.lineTo(rect.x + rect.w, cy);
    ctx.strokeStyle = 'rgba(250,204,21,0.45)'; ctx.lineWidth = 1.2; ctx.stroke();
    globe(ctx, cx, cy, R, lon0, sm, state);
    orrery(ctx, cx, cy, R, lon0, state);
    ctx.font = 'bold 10px ui-monospace, monospace'; ctx.fillStyle = '#fde047';
    ctx.fillText('MAP · GLOBE · ORRERY · one space · equator transects', cx - 150, Math.max(rect.y + 14, cy - R * 2.9));
  }
  window.GaiaMercGlobe = { paint };
})();
