// redox/epitope-sort.js — coGen #14. CIS HUD ↻ and TRANS nestgate ↺ share one maze. (<100L)
(function () {
  if (window.GaiaEpitope) return;
  const CIS = [
    { e: 'reality', t: 'is', href: '/senses', label: 'GIS' },
    { e: 'source', t: 'is', href: 'https://nestgate.io/', label: 'nestgate' },
    { e: 'shape', t: 'is', href: '/senses#senses', label: 'SENSES' },
    { e: 'land', t: 'is', href: '/senses#mesh', label: 'mesh' },
    { e: 'maze', t: 'is', href: '/senses#maze', label: 'maze' },
    { e: 'intake', t: 'is', href: 'https://water.primals.eco/', label: 'water' },
    { e: 'investigation', t: 'was', href: '/senses#clutch', label: 'clutch' },
    { e: 'knowledge', t: 'was', href: 'https://sporeprint.primals.eco/', label: 'spore' },
    { e: 'human', t: 'will', href: '/me', label: 'me' },
    { e: 'instrument', t: 'will', href: '/senses#hypothesis', label: 'H₁' },
    { e: 'immune', t: 'will', href: '/senses#membrane', label: 'membrane' }
  ];
  const TRANS = [
    { e: 'source', t: 'is', href: '/', label: 'tube' },
    { e: 'spine', t: 'is', href: '/rss', label: 'rss' },
    { e: 'intake', t: 'is', href: 'https://water.primals.eco/', label: 'water' },
    { e: 'compression', t: 'is', href: 'https://cogen.primals.eco/LOSSY_IS_CREATIVE', label: 'lossy' },
    { e: 'knowledge', t: 'was', href: 'https://sporeprint.primals.eco/', label: 'spore' },
    { e: 'investigation', t: 'was', href: 'https://detroit.primals.eco/', label: 'detroit' },
    { e: 'mirror', t: 'was', href: 'https://hud.primals.eco/senses', label: 'HUD' },
    { e: 'pore', t: 'will', href: '/', label: 'pore' }
  ];
  const TLAB = { is: 'IS · observable', was: 'WAS · recorded', will: 'WILL BE · null' };
  const TCOL = { is: '#4ade80', was: '#d4a574', will: '#c084fc' };

  function cols(rows) {
    const g = { is: [], was: [], will: [] };
    rows.forEach((r) => (g[r.t] || g.will).push(r));
    return ['is', 'was', 'will'].map((t) => {
      const links = (g[t] || []).map((r) => `<a class="grx-vbtn" href="${r.href}">${r.label}<small> · ${r.e}</small></a>`).join('');
      return `<section><h3 style="color:${TCOL[t]}">${TLAB[t]}</h3><div class="phi-cluster">${links}</div></section>`;
    }).join('');
  }

  function mount(el, face) {
    if (!el) return;
    const rows = face === 'trans' ? TRANS : CIS;
    const other = face === 'trans' ? 'https://hud.primals.eco/senses' : 'https://nestgate.io/';
    const otherL = face === 'trans' ? 'HUD ↻ CIS' : 'nestgate ↺ TRANS';
    el.innerHTML = `<div class="sn-box" style="border-color:#d4a574">
      <h3><span>EPITOPE SORT · ${String(face || 'cis').toUpperCase()}</span>
        <a class="grx-vbtn" href="https://cogen.primals.eco/LOSSY_IS_CREATIVE" target="_blank" rel="noopener">#12 lossy ↗</a>
        <a class="grx-vbtn" href="https://cogen.primals.eco/EPITOPE_SORT_COMPRESSION" target="_blank" rel="noopener">coGen #14 ↗</a>
        <a class="grx-vbtn" href="${other}" rel="noopener">${otherL}</a>
        <span class="sn-pill">H(D|tense)&lt;H(D|epitope)&lt;H(D|alpha)</span></h3>
      <div class="sn-grid3" style="grid-template-columns:repeat(3,minmax(0,1fr))">${cols(rows)}</div>
    </div>`;
  }

  window.GaiaEpitope = { CIS, TRANS, mount, law: 'H(D|tense)<H(D|epitope)<H(D|alpha)<H(D)' };
})();
