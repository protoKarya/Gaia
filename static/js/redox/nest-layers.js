// redox/nest-layers.js — Fill the inflated sphere: iron core → mantle → NOAA crust → ionosphere. No extra outer ellipses. (<100L)
(function () {
  if (window.GaiaNestLayers) return;
  function rings() {
    const L = (window.GaiaRedoxLayers && window.GaiaRedoxLayers.LAYERS) || [];
    return L.slice().sort((a, b) => a.n - b.n);
  }
  function paint(ctx, cx, cy, tR) {
    if (!ctx || !tR) return;
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, tR, 0, Math.PI * 2); ctx.clip();
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, tR);
    g.addColorStop(0, 'rgba(255,220,90,0.92)');
    g.addColorStop(0.16, 'rgba(245,158,11,0.88)');
    g.addColorStop(0.22, 'rgba(194,65,12,0.70)');
    g.addColorStop(0.38, 'rgba(180,50,10,0.42)');
    g.addColorStop(0.55, 'rgba(120,30,20,0.22)');
    g.addColorStop(0.72, 'rgba(0,0,0,0)');
    g.addColorStop(0.90, 'rgba(56,189,248,0.10)');
    g.addColorStop(1, 'rgba(165,243,252,0.42)');
    ctx.fillStyle = g; ctx.fill();
    rings().forEach(function (layer) {
      const r = tR * (0.14 + (layer.n / 8) * 0.84);
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = layer.color; ctx.globalAlpha = layer.n === 1 || layer.n === 7 ? 0.55 : 0.22;
      ctx.lineWidth = layer.n === 1 || layer.n === 7 ? 2 : 0.8; ctx.stroke();
    });
    ctx.globalAlpha = 1;
    ctx.font = 'bold 9px ui-monospace, monospace';
    ctx.fillStyle = '#fbbf24'; ctx.fillText('IRON CORE', cx - 28, cy + 3);
    ctx.fillStyle = '#67e8f9'; ctx.fillText('IONOSPHERE', cx - 34, cy - tR + 12);
    ctx.restore();
  }
  function mount(el) {
    if (!el) return;
    const rows = rings().map(function (L) {
      return `<div style="display:flex;gap:8px;align-items:center;margin:3px 0;border-left:4px solid ${L.color};padding-left:8px">
        <b style="color:${L.color}">L${L.n} ${L.id}</b><span class="sn-pill">${L.r}</span>
        <span style="font-size:11px;color:#cbd5e1">CIS ${L.cis} · TUBE ${L.tube} · TRANS ${L.trans}</span></div>`;
    }).join('');
    el.innerHTML = `<div class="sn-box" style="border-color:#4ade80">
      <h3><span>NESTED LAYERS · iron core → ionosphere fill the sphere</span>
        <a class="grx-vbtn" href="https://cogen.primals.eco/EPITOPE_SORT_COMPRESSION" target="_blank" rel="noopener">coGen #14 ↗</a></h3>
      <div class="sn-kv">L1 iron core. L7 ionosphere. NOAA is crust. Orrery is the halo. Never iframe nestgate.</div>
      ${rows}
      <div id="sn-nest-tube"></div>
      <div id="investigation-graph" class="sn-box" style="min-height:42vh;margin-top:10px;border-color:#f87171"></div>
    </div>`;
    if (window.GaiaTubeBoard) window.GaiaTubeBoard.renderInto(document.getElementById('sn-nest-tube'));
    if (window.GaiaClutchGraph) window.GaiaClutchGraph.boot();
  }
  window.GaiaNestLayers = { paint, mount, rings };
})();
