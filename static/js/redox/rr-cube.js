// redox/rr-cube.js — OUTER = CUBE (RR square) · INNER = ☮ PEACE = TESSERACT (<100L)
(function () {
  if (window.GaiaRrCube && window.GaiaRrCube.v >= 2) return;
  const CORNERS = [
    { id: 'Willis', ip: '170.64.190.68', seat: 'NW', lit: true },
    { id: 'SYD', ip: '2.28.141.35', seat: 'NE', lit: true },
    { id: 'FSN', ip: '155.138.203.137', seat: 'SW', lit: true },
    { id: 'ATL', ip: '40.160.96.29', seat: 'SE', lit: true }
  ];
  const DARK = { id: 'NRT', ip: '108.160.128.29', seat: 'hold', lit: false };
  // ☮ = circle + stem + fork — the INNER tesseract shadow (4-space folded into the eye)
  const PEACE = '<svg class="peace-tess" viewBox="0 0 100 100" aria-label="inner peace tesseract">' +
    '<circle cx="50" cy="50" r="38" fill="none" stroke="#58a6ff" stroke-width="2.2"/>' +
    '<circle cx="50" cy="50" r="26" fill="none" stroke="#5aad7244" stroke-width="1"/>' +
    '<line x1="50" y1="12" x2="50" y2="88" stroke="#fde047" stroke-width="2.4"/>' +
    '<line x1="50" y1="50" x2="22" y2="82" stroke="#fde047" stroke-width="2.2"/>' +
    '<line x1="50" y1="50" x2="78" y2="82" stroke="#fde047" stroke-width="2.2"/>' +
    '<rect x="34" y="34" width="32" height="32" fill="none" stroke="#d4a57455" stroke-width="1" transform="rotate(12 50 50)"/>' +
    '<rect x="38" y="38" width="24" height="24" fill="none" stroke="#d4a57488" stroke-width="1"/>' +
    '<text x="50" y="8" text-anchor="middle" fill="#58a6ff" font-size="4.5" font-family="ui-monospace,monospace">INNER · ☮ · TESSERACT</text>' +
    '</svg>';
  const CSS = `#rr-cube{margin:8px 0;padding:8px 10px;border:1px solid #d4a57466;border-radius:10px;background:#0a0c10;color:#e0dcd6;font:11px/1.35 ui-monospace,monospace}
#rr-cube b{color:#d4a574}#rr-cube .law{color:#5aad72;margin:0 0 6px}
#rr-cube .geom{display:grid;grid-template-columns:minmax(120px,.42fr) 1fr;gap:10px;align-items:center;max-width:640px}
#rr-cube .peace-tess{width:100%;max-width:160px;height:auto;display:block;background:#05080e;border-radius:50%;border:1px solid #58a6ff55}
#rr-cube .sq{display:grid;grid-template-columns:1fr 1fr;gap:6px}
#rr-cube .c{padding:6px 8px;border:1px solid #5aad72;border-radius:8px;background:#071018}
#rr-cube .c.off{border-color:#334155;border-style:dashed;opacity:.55;color:#8a857e}
#rr-cube .c em{display:block;font-style:normal;color:#58a6ff;font-size:10px}
#rr-cube .dark{margin-top:6px;color:#8a857e;font-size:10px}
#rr-cube-pill{position:fixed;bottom:10px;left:10px;z-index:1002;font:10px ui-monospace,monospace;padding:4px 8px;border-radius:8px;border:1px solid #d4a574;background:#0a0c10;color:#d4a574}
@media(max-width:560px){#rr-cube .geom{grid-template-columns:1fr}}`;

  function paint(host) {
    if (!host) return;
    host.setAttribute('data-geom', 'outer-cube-inner-peace');
    const lit = CORNERS.filter(function (c) { return c.lit; }).length;
    host.innerHTML =
      '<div class="law"><b>OUTER = CUBE</b> · side-on SQUARE ' + lit + '/4 · <b>INNER = ☮ TESSERACT</b></div>' +
      '<div class="geom"><div>' + PEACE + '</div><div class="sq">' + CORNERS.map(function (c) {
        return '<div class="c' + (c.lit ? '' : ' off') + '"><b>' + c.seat + ' · ' + c.id + '</b><em>' + c.ip + '</em><em>outer face</em></div>';
      }).join('') + '</div></div>' +
      '<div class="dark">outer cube seat dark · ' + DARK.id + ' · hold · miss a corner = Catch&Release · peace is the inner 4-fold</div>';
  }

  function mount(el) {
    let host = el || document.getElementById('rr-cube');
    if (!host) {
      host = document.createElement('div');
      host.id = 'rr-cube';
      const stage = document.getElementById('hud-stage') || document.getElementById('sn-athome') || document.querySelector('.bar') || document.body;
      if (stage && stage.classList && stage.classList.contains('bar')) stage.insertAdjacentElement('afterend', host);
      else stage.appendChild(host);
    }
    paint(host);
  }

  function pill() {
    let p = document.getElementById('rr-cube-pill');
    if (!p) {
      p = document.createElement('div');
      p.id = 'rr-cube-pill';
      p.title = 'OUTER cube · INNER peace tesseract';
      document.body.appendChild(p);
    }
    p.textContent = '▣ OUTER CUBE · ☮ INNER TESSERACT';
  }

  function boot() {
    document.documentElement.setAttribute('data-geom', 'outer-cube-inner-peace');
    if (!document.getElementById('rr-cube-css')) {
      const s = document.createElement('style');
      s.id = 'rr-cube-css';
      s.textContent = CSS;
      document.head.appendChild(s);
    }
    const dedicated = document.getElementById('rr-cube');
    if (dedicated) paint(dedicated);
    pill();
  }

  window.GaiaRrCube = { mount: mount, paint: paint, corners: CORNERS, dark: DARK, law: 'outer-cube-inner-peace', legacyGlobal: 'GaiaRrCube', v: 2 };
  if (window.GaiaAmalgam && window.GaiaAmalgam.register) window.GaiaAmalgam.register('rr-cube', window.GaiaRrCube);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
