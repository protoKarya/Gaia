// redox/mercator-globe.js — Dual Totality = globe of Earth + solar system. Nestgate corona is the face-on ecliptic. ⟂ overlay = sphere. Terra = null size. (<100L)
(function () {
  if (window.GaiaMercGlobe) return;
  const D = Math.PI / 180, INC = 0.58, τ = Math.PI * 2;
  const RING = [
    ['Luna', 0.08, '#93c5fd'], ['mercury', 0.16, '#f8fafc'], ['venus', 0.24, '#fde68a'],
    ['Sun', 0.34, '#fde047'], ['mars', 0.46, '#fb7185'], ['jupiter', 0.60, '#fdba74'],
    ['saturn', 0.72, '#fcd34d'], ['uranus', 0.84, '#67e8f9'], ['neptune', 0.96, '#60a5fa']
  ];
  function wrap(lon) { return ((lon + 540) % 360) - 180; }
  function pos(a, ang) { return { x: a * Math.sin(ang), y: -a * Math.cos(ang) * INC, z: a * Math.cos(ang) }; }
  function sphereGrid(ctx, cx, cy, R) {
    ctx.save();
    ctx.strokeStyle = 'rgba(250,204,21,0.55)'; ctx.lineWidth = 1.2; ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.moveTo(cx - R, cy); ctx.lineTo(cx + R, cy); ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = 'rgba(103,232,249,0.7)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(cx, cy, R * INC, R, 0, 0, τ); ctx.stroke();
    ctx.strokeStyle = 'rgba(74,222,128,0.85)'; ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.ellipse(cx, cy, R, R * INC, 0, 0, τ); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, τ); ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2.2; ctx.stroke();
    ctx.fillStyle = '#fde047'; ctx.font = 'bold 9px ui-monospace, monospace';
    ctx.fillText('globe + orrery · nestgate is this ecliptic face-on', cx - R * 0.62, cy + R + 14);
    ctx.restore();
  }
  function orbit(ctx, cx, cy, a, col, back) {
    ctx.beginPath();
    let pen = false;
    for (let i = 0; i <= 72; i++) {
      const p = pos(a, (i / 72) * τ), on = back ? p.z <= 0 : p.z >= 0;
      if (!on) { pen = false; continue; }
      if (!pen) { ctx.moveTo(cx + p.x, cy + p.y); pen = true; } else ctx.lineTo(cx + p.x, cy + p.y);
    }
    ctx.strokeStyle = col + (back ? '40' : 'cc'); ctx.lineWidth = back ? 1 : 1.7; ctx.stroke();
  }
  function orrery(ctx, cx, cy, tR, span, lon0, state, back) {
    const have = {};
    (state.skyBodies || []).forEach(function (b) { have[b.id] = b; have[String(b.id).toLowerCase()] = b; });
    RING.forEach(function (row) {
      const a = tR + row[1] * (span - tR);
      orbit(ctx, cx, cy, a, row[2], back);
      const b = have[row[0]] || have[row[0].toLowerCase()];
      const p = pos(a, wrap((b ? b.lon : 0) - lon0) * D);
      if (back ? p.z > 0 : p.z <= 0) return;
      const rad = (row[0] === 'Sun' ? 10 : row[0] === 'Luna' ? 4.2 : 3.4) * (p.z < 0 ? 0.72 : 1);
      ctx.globalAlpha = p.z < 0 ? 0.5 : 1;
      ctx.beginPath(); ctx.arc(cx + p.x, cy + p.y, rad, 0, τ); ctx.fillStyle = row[2]; ctx.fill();
      ctx.font = 'bold 8px ui-monospace, monospace'; ctx.fillStyle = row[2];
      ctx.fillText(row[0], cx + p.x + 7, cy + p.y - 2); ctx.globalAlpha = 1;
    });
  }
  function paintWorld(ctx, cx, cy, R, sm, state) {
    if (!ctx || !state) return;
    const lon0 = (window.__GaiaOuroBase && window.__GaiaOuroBase.state && window.__GaiaOuroBase.state.mercCenterLon) || 0;
    const tR = R * 0.81, span = R * 0.98;
    ctx.save(); ctx.globalCompositeOperation = 'destination-over';
    orrery(ctx, cx, cy, tR, span, lon0, state, true); ctx.restore();
    sphereGrid(ctx, cx, cy, tR);
    orrery(ctx, cx, cy, tR, span, lon0, state, false);
    if (window.GaiaNestLayers) window.GaiaNestLayers.paint(ctx, cx, cy, tR, span);
    const G = window.__GaiaOuroBase && window.__GaiaOuroBase.projectGlobe;
    (state.gisPins || []).forEach(function (g) {
      const p = G && G(g.lat, g.lon, cx, cy, tR); if (!p) return;
      ctx.beginPath(); ctx.arc(p.x, p.y, g.id === 'SURFACE' || g.you ? 6 : 4, 0, τ);
      ctx.fillStyle = g.col || '#67e8f9'; ctx.fill();
      ctx.font = 'bold 8px ui-monospace, monospace'; ctx.fillStyle = g.col || '#67e8f9';
      ctx.fillText(g.id, p.x + 6, p.y - 2);
    });
  }
  function paint(ctx, rect) {
    if (!ctx || !rect) return;
    ctx.font = 'bold 8px ui-monospace, monospace'; ctx.fillStyle = '#4ade80';
    ctx.fillText('MINIMAP · image+data only', rect.x + 6, rect.y + 12);
    ctx.fillStyle = '#f87171'; ctx.fillText('N', rect.x + rect.w * 0.5 - 3, rect.y + 12);
  }
  window.GaiaMercGlobe = { paint, paintWorld };
})();
