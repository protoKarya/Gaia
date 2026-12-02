// redox/biomegate-heart.js — biomeGate = POWERHOUSE heart · Node Atomic full render (<100L)
(function () {
  if (window.GaiaBiomeHeart && window.GaiaBiomeHeart.v >= 1) return;
  // NOTE: 192.168.4.2 / .3 are MikroTik RouterOS (Tik) — NOT the compute heart
  const SEATS = [
    { id: 'LAN8095', url: 'http://192.168.4.111:8095/api/senses' },
    { id: 'LAN132', url: 'http://192.168.4.132:8095/api/senses' },
    { id: 'WG', url: 'http://10.13.37.3:8095/api/senses' },
    { id: 'east', url: 'http://192.168.4.248:8095/api/senses' },
    { id: 'proxy', url: '/api/senses?vantage=biomegate' }
  ];
  const CSS = `#biome-heart{margin:8px 0;padding:10px;border:1px solid #f08a2466;border-radius:12px;background:#0a0c10;color:#e0dcd6;font:11px/1.35 ui-monospace,monospace}
#biome-heart b{color:#f08a24}#biome-heart .law{color:#5aad72;margin:0 0 6px}
#biome-heart .row{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}
#biome-heart .pill{padding:3px 8px;border-radius:999px;border:1px solid #f08a2455;background:#071018}
#biome-heart .pill.on{border-color:#4ade80;color:#86efac}
#biome-heart .pill.off{opacity:.5;border-style:dashed}
#biome-heart .atom{margin-top:6px;padding:8px;border:1px solid #58a6ff55;border-radius:8px;background:#05080e}
#biome-heart .atom .q{color:#fde047;font-weight:700}`;

  const st = { seat: null, senses: null, atom: null };

  function paint(host) {
    if (!host) return;
    const tw = (st.senses && st.senses.tower_atomic) || st.atom || {};
    const q = tw.quorum || (st.seat ? 'probing' : 'offline');
    const live = !!(st.seat && st.senses);
    host.innerHTML =
      '<div class="law"><b>biomeGate · POWERHOUSE HEART</b> · Node Atomic full render</div>' +
      '<div class="row">' +
      '<span class="pill ' + (live ? 'on' : 'off') + '">' + (live ? 'LIVE · ' + st.seat : 'seeking LAN/WG') + '</span>' +
      '<span class="pill">Threadripper crankshaft</span>' +
      '<span class="pill">1 &gt; .000 &lt; 0</span>' +
      '<a class="pill" href="/static/cf-biomegate.json" target="_blank" rel="noopener">pulse ↗</a>' +
      '</div>' +
      '<div class="atom"><div class="q">NODE ATOMIC · quorum ' + q + '</div>' +
      '<div>bearDog ' + (tw.beardog ? '🟢' : '⚪') + ' · songBird ' + (tw.songbird ? '🟢' : '⚪') +
      ' · skunkBat ' + (tw.skunkbat ? '🟢' : '⚪') + ' · ingested ' + (tw.atomic_ingested || 0) + '</div>' +
      '<div style="color:#8a857e;margin-top:4px">HUD full render rides Node Atomic when biomeGate heart is LIVE · else CF RR square faces</div></div>';
  }

  async function probe() {
    for (let i = 0; i < SEATS.length; i++) {
      const s = SEATS[i];
      try {
        const r = await fetch(s.url, { cache: 'no-store', mode: 'cors', signal: AbortSignal.timeout ? AbortSignal.timeout(1800) : undefined });
        if (!r.ok) continue;
        const j = await r.json();
        if (j && (j.tower_atomic || j.ok || j.heart)) {
          st.seat = s.id; st.senses = j; st.atom = j.tower_atomic || null;
          if (window.GaiaAmalgam && window.GaiaAmalgam.register) {
            try { window.GaiaAmalgam.register('biomegate-heart', window.GaiaBiomeHeart); } catch (_) {}
          }
          document.documentElement.setAttribute('data-heart', 'biomegate');
          document.documentElement.setAttribute('data-node-atomic', st.atom && st.atom.quorum ? '1' : '0');
          return true;
        }
      } catch (_) {}
    }
    // WAN HUD senses still carry tower_atomic — mark as echo, not powerhouse
    try {
      const r = await fetch('/api/senses', { cache: 'no-store' });
      const j = await r.json();
      st.seat = 'WAN-echo'; st.senses = j; st.atom = j.tower_atomic || null;
    } catch (_) { st.seat = null; }
    return false;
  }

  async function mount(el) {
    let host = el || document.getElementById('biome-heart');
    if (!host) {
      host = document.createElement('div');
      host.id = 'biome-heart';
      const stage = document.getElementById('hud-stage') || document.getElementById('sn-campfire') || document.querySelector('main.sn-wrap') || document.body;
      stage.insertBefore(host, stage.firstChild);
    }
    if (!document.getElementById('biome-heart-css')) {
      const s = document.createElement('style'); s.id = 'biome-heart-css'; s.textContent = CSS; document.head.appendChild(s);
    }
    paint(host);
    await probe();
    paint(host);
  }

  function boot() {
    const host = document.getElementById('biome-heart');
    if (host || document.getElementById('hud-stage') || document.querySelector('main.sn-wrap')) mount(host);
  }

  window.GaiaBiomeHeart = { mount: mount, probe: probe, state: st, seats: SEATS, v: 1 };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
