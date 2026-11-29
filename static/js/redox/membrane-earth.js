// redox/membrane-earth.js — cellMembrane + librarian roll. WAN = handles. Loopback = admit. (<100L)
(function () {
  if (window.GaiaMembraneEarth) return;
  function inner() { return /^(127\.|localhost)/i.test(location.hostname); }

  function mount(host) {
    if (!host) return;
    Promise.all([
      fetch('/api/orgs', { cache: 'no-store' }).then((r) => r.json()).catch(() => ({})),
      fetch('/api/gis/anchor', { cache: 'no-store' }).then((r) => r.json()).catch(() => ({})),
      fetch('/api/roll', { cache: 'no-store' }).then((r) => r.json()).catch(() => ({}))
    ]).then(([org, gis, roll]) => {
      const cm = org.cellMembrane || {};
      const vps = cm.vps || {};
      const cat = (roll.catalog && roll.catalog.handles) || [];
      const got = roll.admitted || [];
      const rows = cat.map((h) => {
        const a = got.find((x) => x.handle === h.id);
        return `<div class="sn-kv">${h.id} · ${h.kind} · ${a ? 'admitted fp ' + a.fp : h.state} · <i>${h.scope}</i></div>`;
      }).join('');
      const paste = `<div class="sn-kv">Agentic TRANS: hand Cursor/Berry a paste or screenshot. <code>gaia_admit_roll</code> extracts. HUD shows fp only. You go blind.</div>`;
      host.innerHTML = `<div class="sn-box" style="border-color:var(--band-green)">
        <h3><span>🧬 cellMembrane · librarian · VPS periplasm</span><span class="sn-pill">${inner() ? 'INNER' : 'WAN · handles'}</span></h3>
        <div class="sn-kv">VPS ${vps.status || 'prep'} · ${vps.role || 'periplasm'} · permeability ${cm.permeability || 'selective'}</div>
        ${rows}${paste}
      </div>
      <div class="sn-box">${gis.svg || ''}</div>`;
    });
  }

  window.GaiaMembraneEarth = { mount };
})();
