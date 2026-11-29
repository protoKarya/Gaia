// redox/membrane-earth.js — cellMembrane diderm in HUD CIS. VPS periplasm. Full Earth. Pocketbook. (<100L)
(function () {
  if (window.GaiaMembraneEarth) return;

  function mount(host) {
    if (!host) return;
    Promise.all([
      fetch('/api/orgs', { cache: 'no-store' }).then((r) => r.json()).catch(() => ({})),
      fetch('/api/gis/anchor', { cache: 'no-store' }).then((r) => r.json()).catch(() => ({})),
      fetch('/api/pi', { cache: 'no-store' }).then((r) => r.json()).catch(() => ({}))
    ]).then(([org, gis, pi]) => {
      const cm = org.cellMembrane || {};
      const pb = org.pocketbook || {};
      const vps = cm.vps || {};
      host.innerHTML = `<div class="sn-box" style="border-color:var(--band-green)">
        <h3><span>🧬 cellMembrane · diderm · inner membrane holds TRANS HTML</span>
          <span class="sn-pill">${cm.topology || 'diderm'}</span></h3>
        <div class="sn-kv">channels: <b>${(cm.channels || ['signal', 'relay', 'surface']).join(' · ')}</b>
          · HTML raw = agentic TRANS (${cm.html_raw || 'not HUD'})
          · VPS ${vps.status || 'prep'} · ${vps.role || 'periplasm'}</div>
        <div class="sn-kv" style="margin-top:6px">pocketbook: ${(pb.next || []).join(' → ')} · handoff <code>${pb.handoff || ''}</code></div>
      </div>
      <div class="sn-box">${gis.svg || ''}<div class="sn-kv">full Earth · GIS/GPS inner⇄outer · globes ${(pi.globes || []).join(' · ')}</div></div>`;
    });
  }

  window.GaiaMembraneEarth = { mount };
})();
