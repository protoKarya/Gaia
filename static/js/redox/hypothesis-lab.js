// redox/hypothesis-lab.js — coGen #14 three-pass sort. HUD is the maze. (<100L)
(function () {
  if (window.GaiaHypothesisLab) return;
  const TENSE = ['is', 'was', 'will'];
  const LOSSY = ['oral', 'written', 'i'];
  const TLAB = { is: 'IS · observable', was: 'WAS · recorded', will: 'WILL BE · null until collapsed', oral: 'ORAL · lossy · leak', written: 'WRITTEN · exact · persist', i: 'i · fill · not yet real' };
  const TCOL = { is: '#4ade80', was: '#d4a574', will: '#c084fc', oral: '#4ade80', written: '#d4a574', i: '#c084fc' };

  function card(p) {
    const ok = !!p.pass;
    return `<article class="sn-box" style="border-color:${ok ? '#4ade80' : '#f87171'}">
      <h3><span>${ok ? 'PASS' : 'FAIL'} · ${p.id || ''}</span><span class="sn-pill">${p.epitope || ''} · ${p.tense || ''}</span></h3>
      <p class="sn-kv">${p.claim || ''}</p>
      <p class="sn-kv" style="color:${ok ? '#86efac' : '#fca5a5'}">${p.observed || ''}</p>
    </article>`;
  }

  function group(probes, pass) {
    if (pass === 'alpha') return { alpha: probes.slice().sort((a, b) => String(a.id).localeCompare(b.id)) };
    if (pass === 'epitope') {
      const g = {};
      probes.forEach((p) => { (g[p.epitope || 'other'] || (g[p.epitope || 'other'] = [])).push(p); });
      return g;
    }
    if (pass === 'lossy') {
      const g = { oral: [], written: [], i: [] };
      probes.forEach((p) => { (g[p.channel] || g.i).push(p); });
      return g;
    }
    const g = { is: [], was: [], will: [] };
    probes.forEach((p) => { (g[p.tense] || g.will).push(p); });
    return g;
  }

  function paint(el, d, pass) {
    const probes = d.probes || [];
    const g = group(probes, pass);
    const keys = pass === 'tense' ? TENSE : pass === 'lossy' ? LOSSY : Object.keys(g);
    const cols = keys.map((k) => {
      const col = TCOL[k] || '#7dd3fc';
      const lab = TLAB[k] || k;
      return `<section><h3 style="color:${col}">${lab}</h3>${(g[k] || []).map(card).join('')}</section>`;
    }).join('');
    el.innerHTML = `<div class="sn-box" style="border-color:#d4a574">
      <h3><span>H₁ LAB · LOSSY ⟂ WRITTEN = i</span>
        <a class="grx-vbtn" href="https://cogen.primals.eco/LOSSY_IS_CREATIVE" target="_blank" rel="noopener">coGen #12 ↗</a>
        <a class="grx-vbtn" href="https://cogen.primals.eco/EPITOPE_SORT_COMPRESSION" target="_blank" rel="noopener">#14 ↗</a>
        <span class="sn-pill">${d.verdict || ''} · ${d.pass || 0}/${d.n || 0}</span></h3>
      <p class="sn-kv">${d.sort || ''} · ${d.law || ''}</p>
      <p class="sn-kv"><b>H₀</b> ${d.h0 || ''} · <b>H₁</b> ${d.h1 || ''}</p>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">
        <button class="grx-vbtn${pass === 'alpha' ? ' active' : ''}" data-hpass="alpha">1 · alpha</button>
        <button class="grx-vbtn${pass === 'epitope' ? ' active' : ''}" data-hpass="epitope">2 · epitope</button>
        <button class="grx-vbtn${pass === 'tense' ? ' active' : ''}" data-hpass="tense">3 · tense</button>
        <button class="grx-vbtn${pass === 'lossy' ? ' active' : ''}" data-hpass="lossy">4 · lossy</button>
      </div>
    </div>
    <div class="sn-grid3" style="grid-template-columns:repeat(${keys.length},minmax(0,1fr))">${cols}</div>`;
  }

  async function load(el) {
    if (!el || !document.body.contains(el)) return;
    const d = await fetch('/api/hypothesis', { cache: 'no-store' }).then((r) => r.json()).catch(() => ({ probes: [] }));
    el._hyp = d;
    paint(el, d, el._pass || 'lossy');
  }

  function mount(el) {
    if (!el || el.dataset.hypBound) return;
    el.dataset.hypBound = '1';
    el._pass = 'lossy';
    el.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-hpass]');
      if (!b || !el._hyp) return;
      el._pass = b.dataset.hpass;
      paint(el, el._hyp, el._pass);
    });
    load(el);
    setInterval(() => load(el), 20000);
  }

  window.GaiaHypothesisLab = { mount, load };
})();
