// redox/mercator-globe.js — Inflated Dual Totality sphere. Interior = iron core → ionosphere. Orrery is the thin halo. Nestgate is the face-on ecliptic. (<100L)
(function () {
  if (window.GaiaMercGlobe) return;
  const D = Math.PI / 180, INC = 0.58, τ = Math.PI * 2;
  const RING = [
    ['Luna', 0.10, '#93c5fd'], ['mercury', 0.22, '#f8fafc'], ['venus', 0.34, '#fde68a'],
    ['Sun', 0.46, '#fde047'], ['mars', 0.58, '#fb7185'], ['jupiter', 0.70, '#fdba74'],
    ['saturn', 0.80, '#fcd34d'], ['uranus', 0.90, '#67e8f9'], ['neptune', 0.98, '#60a5fa']
  ];
  function wrap(lon) { return ((lon + 540) % 360) - 180; }
  function pos(a, ang) { return { x: a * Math.sin(ang), y: -a * Math.cos(ang) * INC, z: a * Math.cos(ang) }; }
  function sunLight(ctx, cx, cy, R, sm) {
    if (!sm || !sm.sun) return;
    const G = window.__GaiaOuroBase && window.__GaiaOuroBase.projectGlobe;
    const p = G && G(sm.sun.lat, sm.sun.lon, cx, cy, R);
    const x = p ? p.x : cx + R * 0.62, y = p ? p.y : cy - R * 0.08;
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, τ); ctx.clip();
    ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createRadialGradient(x, y, R * 0.03, x, y, R * 1.2);
    g.addColorStop(0, 'rgba(253,224,71,0.34)');
    g.addColorStop(0.22, 'rgba(253,224,71,0.10)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
    ctx.restore();
  }
  function orbit(ctx, cx, cy, a, col, back) {
    ctx.beginPath();
    let pen = false;
    for (let i = 0; i <= 64; i++) {
      const p = pos(a, (i / 64) * τ), on = back ? p.z <= 0 : p.z >= 0;
      if (!on) { pen = false; continue; }
      if (!pen) { ctx.moveTo(cx + p.x, cy + p.y); pen = true; } else ctx.lineTo(cx + p.x, cy + p.y);
    }
    ctx.strokeStyle = col + (back ? '36' : 'bb'); ctx.lineWidth = back ? 0.9 : 1.4; ctx.stroke();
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
      const rad = (row[0] === 'Sun' ? 9 : row[0] === 'Luna' ? 4 : 3) * (p.z < 0 ? 0.7 : 1);
      ctx.globalAlpha = p.z < 0 ? 0.45 : 1;
      ctx.beginPath(); ctx.arc(cx + p.x, cy + p.y, rad, 0, τ); ctx.fillStyle = row[2]; ctx.fill();
      ctx.font = 'bold 8px ui-monospace, monospace'; ctx.fillStyle = row[2];
      ctx.fillText(row[0], cx + p.x + 6, cy + p.y - 2); ctx.globalAlpha = 1;
    });
  }
  function paintWorld(ctx, cx, cy, R, sm, state) {
    if (!ctx || !state) return;
    const lon0 = (window.__GaiaOuroBase && window.__GaiaOuroBase.state && window.__GaiaOuroBase.state.mercCenterLon) || 0;
    const tR = R * 0.92, span = R * 0.995;
    if (window.GaiaNestLayers) window.GaiaNestLayers.paint(ctx, cx, cy, tR, span);
    sunLight(ctx, cx, cy, tR, sm);
    ctx.save(); ctx.globalCompositeOperation = 'destination-over';
    orrery(ctx, cx, cy, tR, span, lon0, state, true); ctx.restore();
    orrery(ctx, cx, cy, tR, span, lon0, state, false);
    const G = window.__GaiaOuroBase && window.__GaiaOuroBase.projectGlobe;
    (state.gisPins || []).forEach(function (g) {
      const p = G && G(g.lat, g.lon, cx, cy, tR); if (!p) return;
      ctx.beginPath(); ctx.arc(p.x, p.y, g.id === 'SURFACE' || g.you ? 5 : 3.4, 0, τ);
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
