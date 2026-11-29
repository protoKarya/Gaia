// redox/membrane-earth.js — public cloud VPS GIS. LAN private. Handles only. (<100L)
(function () {
  if (window.GaiaMembraneEarth) return;
  function inner() { return /^(127\.|localhost)/i.test(location.hostname); }

  function mount(host) {
    if (!host) return;
    Promise.all([
      fetch('/api/orgs', { cache: 'no-store' }).then((r) => r.json()).catch(() => ({})),
      fetch('/api/gis/cloud', { cache: 'no-store' }).then((r) => r.json()).catch(() => ({})),
      fetch('/api/roll', { cache: 'no-store' }).then((r) => r.json()).catch(() => ({}))
    ]).then(([org, gis, roll]) => {
      const cm = org.cellMembrane || {};
      const nodes = (gis.cloud && gis.cloud.nodes) || [];
      const tri = (gis.cloud && gis.cloud.triangle) || {};
      const pubs = nodes.map((n) =>
        `<div class="sn-kv">${n.id} · ${n.provider} · ${n.status} · ${n.ip || 'awaiting IP'} · ${n.dc} · ${n.lat},${n.lon}</div>`
      ).join('');
      const cat = (roll.catalog && roll.catalog.handles) || [];
      const got = roll.admitted || [];
      const rows = cat.map((h) => {
        const a = got.find((x) => x.handle === h.id);
        return `<div class="sn-kv">${h.id} · ${h.kind} · ${a ? 'admitted fp ' + a.fp : h.state} · <i>${h.scope}</i></div>`;
      }).join('');
      host.innerHTML = `<div class="sn-box" style="border-color:var(--band-green)">
        <h3><span>🧬 public periplasm · LAN private</span><span class="sn-pill">${inner() ? 'INNER' : 'WAN · public VPS'}</span></h3>
        <div class="sn-kv">triangle ${tri.sphere_pct || '?'}% of sphere · ${tri.lon_span_deg || '?'}° longitude · ${cm.permeability || 'selective'}</div>
        ${pubs}
        ${rows}
        <div class="sn-kv">Paste golgiEntry into Vultr + Hetzner. Hand IPs to Cursor. Google Earth later. HUD never shows keys.</div>
      </div>
      <div class="sn-box">${gis.svg || ''}</div>`;
    });
  }

  window.GaiaMembraneEarth = { mount };
})();
