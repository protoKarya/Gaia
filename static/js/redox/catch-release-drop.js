// redox/catch-release-drop.js — Uncollapsed Anderson AlphaFold Lattice + Drop Falling to water.primals.eco (<100 lines).
(function () {
  const c = document.getElementById('bg-super');
  if (!c) return;
  const ctx = c.getContext('2d');
  const rawPath = location.pathname === '/encounter' ? (new URLSearchParams(location.search).get('from') || '/uncollapsed-wave') : location.pathname;
  const waterTarget = `https://water.primals.eco/?drop=${encodeURIComponent(rawPath)}&ts=${Date.now()}`;
  const splashBtn = document.getElementById('cr-splash-now');
  if (splashBtn) splashBtn.href = waterTarget;
  const title = document.getElementById('cr-title');
  if (title) title.textContent = `ψ(${rawPath}) → Condensing Drop`;

  let W = (c.width = window.innerWidth), H = (c.height = window.innerHeight);
  window.addEventListener('resize', () => { W = c.width = window.innerWidth; H = c.height = window.innerHeight; });

  const chars = rawPath.replace(/[^a-zA-Z0-9]/g, '') || 'ANDERSONWATERDROP';
  const nodes = Array.from({ length: 68 }, (_, i) => ({
    x: Math.random() * W, y: Math.random() * H,
    vx: (Math.random() - 0.5) * 0.45, vy: (Math.random() - 0.5) * 0.45 + 0.08,
    r: i < chars.length ? 3.2 : 1.7,
    aa: i < chars.length ? chars[i].toUpperCase() : '',
    hue: i % 3 === 0 ? '45,212,191' : (i % 3 === 1 ? '42,170,102' : '56,189,248')
  }));
  const ripples = [];
  let dropY = H * 0.16, hold = new URLSearchParams(location.search).get('hold') === '1', secs = 9;

  function draw() {
    ctx.fillStyle = 'rgba(5, 8, 15, 0.20)';
    ctx.fillRect(0, 0, W, H);
    // 1) AlphaFold-esque uncollapsed torsion bonds + superposition nodes
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x = (a.x + a.vx + W) % W; a.y = (a.y + a.vy + H) % H;
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j], dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy);
        if (d < 132) {
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(${a.hue},${(0.22 * (1 - d / 132)).toFixed(3)})`;
          ctx.lineWidth = i + 1 === j && i < chars.length ? 1.5 : 0.8;
          ctx.stroke();
        }
      }
      ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${a.hue},0.78)`; ctx.fill();
      if (a.aa) { ctx.fillStyle = '#a7f3d0'; ctx.font = '10px monospace'; ctx.fillText(a.aa, a.x + 5, a.y - 4); }
    }
    // 2) Condensing drop falling into bottom water horizon + concentric ripples
    const waterY = H * 0.86;
    dropY += 2.6;
    if (dropY >= waterY) { ripples.push({ x: W * 0.5, y: waterY, r: 4, a: 0.75 }); dropY = H * 0.14; }
    ctx.beginPath(); ctx.arc(W * 0.5, dropY, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(103,232,249,0.85)'; ctx.fill();
    for (let k = ripples.length - 1; k >= 0; k--) {
      const rp = ripples[k]; rp.r += 2.2; rp.a -= 0.012;
      if (rp.a <= 0) { ripples.splice(k, 1); continue; }
      ctx.beginPath(); ctx.ellipse(rp.x, rp.y, rp.r * 2.2, rp.r * 0.55, 0, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(45,212,191,${rp.a.toFixed(2)})`; ctx.stroke();
    }
    requestAnimationFrame(draw);
  }
  draw();

  Promise.all([
    fetch('/api/anderson', { headers: { 'Accept': 'application/json' } }).then(r => r.json()).catch(() => ({})),
    fetch('/api/renvois?code=GAIA', { headers: { 'Accept': 'application/json' } }).then(r => r.json()).catch(() => ({}))
  ]).then(([an, rv]) => {
    const m = document.getElementById('cr-metrics');
    const qs = an.anderson_qs || {};
    if (m) m.textContent = `Pielou J=${qs.pielou_j || 0.91} · Disorder W=${qs.disorder_w || 1.8} · Localization ξ=${qs.xi_loc || 4.2} · Permeability P=${qs.permeability_p || 0.74}`;
    const box = document.getElementById('cr-renvois');
    if (box && rv.nodes) {
      box.innerHTML = rv.nodes.slice(0, 5).map(n => `<a class="grx-vbtn" href="${n.route || '/senses'}"> Collapse → ${n.code}</a>`).join('');
    }
  });

  const holdBtn = document.getElementById('cr-hold-btn');
  if (holdBtn) holdBtn.onclick = () => { hold = !hold; holdBtn.textContent = hold ? '▶ Resume Drop to water.primals.eco' : '🔬 Hold Superposition Here'; };

  setInterval(() => {
    if (hold) return;
    secs = Math.max(0, secs - 1);
    const el = document.getElementById('cr-sec');
    if (el) el.textContent = String(secs);
    if (secs === 0) location.href = waterTarget;
  }, 1000);
})();
