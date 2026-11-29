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
      const paste = inner() ? `<form id="sn-roll-form" class="sn-box" style="border-color:var(--band-ox)">
        <h3><span>🔐 inner admit · you will go blind</span></h3>
        <div class="sn-kv">handle=secret per line. Never the WAN HUD.</div>
        <textarea id="sn-roll-blob" rows="4" style="width:100%;background:#071018;color:#86efac" placeholder="cf.dns=…&#10;vps.do=…"></textarea>
        <button type="submit" class="grx-vbtn active">admit roll</button>
      </form>` : `<div class="sn-kv">First set: SSH eastGate → <code>http://127.0.0.1:8095/senses#membrane</code> · wateringHole/handoffs/FIRST_ROLL_CEREMONY.md. Do not paste keys here.</div>`;
      host.innerHTML = `<div class="sn-box" style="border-color:var(--band-green)">
        <h3><span>🧬 cellMembrane · librarian · VPS periplasm</span><span class="sn-pill">${inner() ? 'INNER' : 'WAN · handles'}</span></h3>
        <div class="sn-kv">VPS ${vps.status || 'prep'} · ${vps.role || 'periplasm'} · permeability ${cm.permeability || 'selective'}</div>
        ${rows}${paste}
      </div>
      <div class="sn-box">${gis.svg || ''}</div>`;
      const f = document.getElementById('sn-roll-form');
      if (f) f.addEventListener('submit', (ev) => {
        ev.preventDefault();
        const blob = document.getElementById('sn-roll-blob');
        const rollTxt = (blob && blob.value) || '';
        fetch('/api/roll', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ roll: rollTxt }) })
          .then((r) => r.json()).then(() => { if (blob) blob.value = ''; mount(host); });
      });
    });
  }

  window.GaiaMembraneEarth = { mount };
})();
