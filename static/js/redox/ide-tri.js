// redox/ide-tri.js — IDE triptych = trefoil knot. i⁰ desktop · i¹ browser · i² mobile. (<100L)
(function () {
  if (window.GaiaIdeTri) return;
  const bc = (() => { try { return new BroadcastChannel('gaia-ide-focus'); } catch (_) { return null; } })();

  function mobile() { return /Android|Pixel|iPhone|iPad|Mobile/i.test(navigator.userAgent || ''); }
  function lan() {
    const h = location.hostname;
    return h === 'localhost' || /^127\.|^192\.168\.|^10\.|^172\.(1[6-9]|2\d|3[01])\./.test(h);
  }
  async function probeI0() {
    try {
      const c = new AbortController();
      setTimeout(() => c.abort(), 280);
      await fetch('http://127.0.0.1:3142/', { mode: 'no-cors', signal: c.signal, cache: 'no-store' });
      return true;
    } catch (_) { return false; }
  }
  function you() {
    if (mobile()) return { id: 'i2', name: 'mobile', rank: 2 };
    if (lan()) return { id: 'i0', name: 'desktop', rank: 0 };
    return { id: 'i1', name: 'browser', rank: 1 };
  }
  function focus(id) {
    const Core = window.GaiaChiasmCore;
    const eye = id === 'i0' ? 'right' : id === 'i2' ? 'left' : 'third';
    if (Core) Core.setRole(eye);
    const Bus = window.GaiaRedoxBus;
    if (Bus) Bus.setVantage(id === 'i0' ? 'in' : id === 'i2' ? 'out' : 'local');
    document.documentElement.dataset.ide = id;
    if (bc) try { bc.postMessage({ ide: id, eye, ts: Date.now() }); } catch (_) {}
  }
  function transHost() {
    const h = (location.hostname || '').toLowerCase();
    return h.endsWith('nestgate.io') && h.indexOf('hud.') !== 0 && h.indexOf('in.') !== 0;
  }
  function mag(cx, cy, lab, cw, flip) {
    const to = cw ? 360 : -360, n = flip ? '#60a5fa' : '#f87171', s = flip ? '#f87171' : '#60a5fa';
    return `<g transform="translate(${cx},${cy})"><circle r="16" fill="#050b16" stroke="#4ade80" stroke-width="1.4"/>
      <g><animateTransform attributeName="transform" type="rotate" from="0" to="${to}" dur="5s" repeatCount="indefinite"/>
      <rect x="-13" y="-3" width="13" height="6" rx="1" fill="${n}"/><rect x="0" y="-3" width="13" height="6" rx="1" fill="${s}"/></g>
      <text y="4" text-anchor="middle" fill="#4ade80" font-size="10" font-family="monospace">${lab}</text></g>`;
  }
  function knot() {
    const t = transHost(), y0 = t ? 148 : 46, y12 = t ? 46 : 148, x1 = t ? 92 : 268, x2 = t ? 268 : 92;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 200" style="width:100%;height:auto">
      <text x="8" y="16" fill="#86efac" font-size="11" font-family="monospace">TREFOIL · same green i · ${t ? 'TRANS ↺ S–N' : 'CIS ↻ N–S'} · O = pole magnets</text>
      <path d="M180,100 C180,28 292,28 292,100 C292,172 180,172 180,100 C180,28 68,28 68,100 C68,172 180,172 180,100" fill="none" stroke="#4ade80" stroke-width="3"/>
      ${mag(180, y0, 'i⁰', !t, t)}${mag(x1, y12, 'i¹', !t, t)}${mag(x2, y12, 'i²', !t, t)}
      <text x="180" y="194" text-anchor="middle" fill="#94a3b8" font-size="9" font-family="monospace">i stays green · O spins · poles reverse</text>
    </svg>`;
  }
  function paint(host, d, i0) {
    const me = you();
    const ν = (d && d.neutrino) || {};
    const foci = [
      { id: 'i0', title: 'desktop', sub: 'MOST local · gaia-ide metal', href: i0 ? 'http://127.0.0.1:3142/' : (lan() ? 'http://192.168.4.147:3142/' : '/ide'), live: i0 || (d && d.ide_3142), note: 'lobe · passed notes persist' },
      { id: 'i1', title: 'browser', sub: 'WAN + LAN face · this HUD', href: '/ide', live: true, note: 'lobe · live chat' },
      { id: 'i2', title: 'mobile', sub: 'third anchor · left eye', href: '/anchor', live: true, note: 'lobe · pony-express' }
    ];
    host.innerHTML = `<div class="sn-box" style="border-color:var(--band-green)">
      <h3><span>⚡ IDE TRIPTYCH · trefoil knot</span><span class="sn-pill">you are ${me.id} ${me.name}</span></h3>
      ${knot()}
      <div class="sn-grid3">${foci.map((f) => `
        <button class="sn-box sn-mass" data-ide="${f.id}" style="cursor:pointer;text-align:left;border-color:${f.live ? '#4ade80' : '#64748b'}">
          <div style="color:${f.id === me.id ? '#fde047' : '#86efac'};font-weight:700">${f.live ? '●' : '○'} ${f.id} · ${f.title}</div>
          <div class="sn-kv">${f.sub}<br/><em>${f.note}</em></div>
          <a class="grx-vbtn ${f.id === me.id ? 'active' : ''}" href="${f.href}" ${f.id === 'i0' && !i0 && !lan() ? 'hidden' : ''}>open ↗</a>
        </button>`).join('')}</div>
      <div class="sn-kv" style="margin-top:8px">neutrino ν · notes ${ν.notes || 'pass'} · chat ${ν.chat || 'live'} · pony ${ν.pony || 'mail'} · eastGate beads eaten</div>
    </div>`;
  }
  function mount(host) {
    if (!host) return;
    if (!host.dataset.ideBound) {
      host.dataset.ideBound = '1';
      host.addEventListener('click', (e) => { const b = e.target.closest('[data-ide]'); if (b) focus(b.dataset.ide); });
      if (bc) bc.addEventListener('message', (e) => { if (e.data && e.data.ide) document.documentElement.dataset.ide = e.data.ide; });
    }
    Promise.all([
      fetch('/api/desks', { cache: 'no-store' }).then((r) => r.json()).catch(() => ({})),
      probeI0()
    ]).then(([d, i0]) => paint(host, d, i0));
  }
  window.GaiaIdeTri = { mount, you, focus, probeI0 };
})();
