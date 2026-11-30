// redox/nest-layers.js — Nest 8 tissue layers + clutch between Terra-null and the orrery. (<100L)
(function () {
  if (window.GaiaNestLayers) return;
  function rings() {
    const L = (window.GaiaRedoxLayers && window.GaiaRedoxLayers.LAYERS) || [];
    return L.slice().sort((a, b) => a.n - b.n);
  }
  function paint(ctx, cx, cy, tR, span) {
    if (!ctx) return;
    const outer = Math.max(tR + 8, span * 0.38);
    rings().forEach(function (layer) {
      const r = tR + (layer.n / 8) * (outer - tR);
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = layer.color; ctx.globalAlpha = 0.42; ctx.lineWidth = layer.n === 4 ? 2.4 : 1.3; ctx.stroke();
      ctx.globalAlpha = 0.85; ctx.font = 'bold 8px ui-monospace, monospace'; ctx.fillStyle = layer.color;
      ctx.fillText('L' + layer.n + ' ' + layer.id, cx + r * 0.72, cy - 4 - layer.n);
    });
    ctx.globalAlpha = 1;
    ctx.font = 'bold 9px ui-monospace, monospace'; ctx.fillStyle = '#f87171';
    ctx.fillText('clutch nested · guts L4', cx - 54, cy + outer * 0.22);
  }
  function mount(el) {
    if (!el) return;
    const rows = rings().map(function (L) {
      return `<div style="display:flex;gap:8px;align-items:center;margin:3px 0;border-left:4px solid ${L.color};padding-left:8px">
        <b style="color:${L.color}">L${L.n} ${L.id}</b><span class="sn-pill">${L.r}</span>
        <span style="font-size:11px;color:#cbd5e1">CIS ${L.cis} · TUBE ${L.tube} · TRANS ${L.trans}</span></div>`;
    }).join('');
    el.innerHTML = `<div class="sn-box" style="border-color:#4ade80">
      <h3><span>NESTED LAYERS · epitope sort · H(D|tense) &lt; H(D|epitope) &lt; H(D|alpha)</span>
        <a class="grx-vbtn" href="https://cogen.primals.eco/EPITOPE_SORT_COMPRESSION" target="_blank" rel="noopener">coGen #14 ↗</a></h3>
      <div class="sn-kv">Pass 1 alpha = position. Pass 2 epitope = conserved shape. Pass 3 tense = is / was / will-be. Map is knowledge-skin. Clutch is investigation. Never iframe nestgate.</div>
      ${rows}
      <div id="sn-nest-tube"></div>
      <div id="investigation-graph" class="sn-box" style="min-height:42vh;margin-top:10px;border-color:#f87171"></div>
    </div>`;
    if (window.GaiaTubeBoard) window.GaiaTubeBoard.renderInto(document.getElementById('sn-nest-tube'));
    if (window.GaiaClutchGraph) window.GaiaClutchGraph.boot();
  }
  window.GaiaNestLayers = { paint, mount, rings };
})();
