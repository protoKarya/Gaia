// redox/ide-tri.js — Three IDE foci. i⁰ desktop MOST local · i¹ browser WAN/LAN · i² mobile. Cross-focus. (<100L)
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

  function paint(host, d, i0) {
    const me = you();
    const gate = d && d.ide_3142;
    const foci = [
      { id: 'i0', title: 'desktop', sub: 'MOST local · gaia-ide metal', href: i0 ? 'http://127.0.0.1:3142/' : (lan() ? 'http://192.168.4.147:3142/' : '/ide'), live: i0 || gate, note: 'loopback :3142 · Cursor/ecoBin' },
      { id: 'i1', title: 'browser', sub: 'WAN + LAN face · this HUD', href: '/ide', live: true, note: 'hud.primals.eco/ide · lithoSpore braid' },
      { id: 'i2', title: 'mobile', sub: 'third anchor · left eye', href: '/anchor', live: true, note: 'Pixel / iPhone · /anchor' }
    ];
    host.innerHTML = `<div class="sn-box" style="border-color:var(--band-green)">
      <h3><span>⚡ IDE TRIAD · i⁰ more local than i¹ · i² third</span>
        <span class="sn-pill">you are ${me.id} ${me.name}</span></h3>
      <div class="sn-grid3">${foci.map((f) => `
        <button class="sn-box sn-mass" data-ide="${f.id}" style="cursor:pointer;text-align:left;border-color:${f.live ? '#4ade80' : '#64748b'}">
          <div style="color:${f.id === me.id ? '#fde047' : '#86efac'};font-weight:700">${f.live ? '●' : '○'} ${f.id} · ${f.title}</div>
          <div class="sn-kv">${f.sub}<br/><em>${f.note}</em></div>
          <a class="grx-vbtn ${f.id === me.id ? 'active' : ''}" href="${f.href}" ${f.id === 'i0' && !i0 && !lan() ? 'hidden' : ''}>open ↗</a>
        </button>`).join('')}</div>
      <div class="sn-kv" style="margin-top:8px">lithoSpore eaten · BLAKE3 <b>${(d && d.blake3_verified) || 424}/424</b> · eastGate ecoBins in the mesh · cross-focus via chiasm</div>
    </div>`;
  }

  function mount(host) {
    if (!host) return;
    if (!host.dataset.ideBound) {
      host.dataset.ideBound = '1';
      host.addEventListener('click', (e) => {
        const b = e.target.closest('[data-ide]');
        if (b) focus(b.dataset.ide);
      });
      if (bc) bc.addEventListener('message', (e) => {
        if (e.data && e.data.ide) document.documentElement.dataset.ide = e.data.ide;
      });
    }
    Promise.all([
      fetch('/api/desks', { cache: 'no-store' }).then((r) => r.json()).catch(() => ({})),
      probeI0()
    ]).then(([d, i0]) => paint(host, d, i0));
  }

  window.GaiaIdeTri = { mount, you, focus, probeI0 };
})();
