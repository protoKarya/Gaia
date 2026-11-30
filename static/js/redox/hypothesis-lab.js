// redox/hypothesis-lab.js — H₀/H₁ live probes. HUD is the instrument. (<100L)
(function () {
  if (window.GaiaHypothesisLab) return;

  function card(p) {
    const ok = !!p.pass;
    return `<article class="sn-box" style="border-color:${ok ? '#4ade80' : '#f87171'}">
      <h3><span>${ok ? 'PASS' : 'FAIL'} · ${p.id || ''}</span><span class="sn-pill">${p.via || ''}</span></h3>
      <p class="sn-kv">${p.claim || ''}</p>
      <p class="sn-kv" style="color:${ok ? '#86efac' : '#fca5a5'}">${p.observed || ''}</p>
    </article>`;
  }

  function paint(el, d) {
    const probes = d.probes || [];
    const v = d.verdict || 'unresolved';
    const pass = d.pass || 0, n = d.n || probes.length;
    el.innerHTML = `<div class="sn-box" style="border-color:#d4a574">
      <h3><span>H₁ LAB · HUD IS THE INSTRUMENT</span>
        <a class="grx-vbtn" href="https://hypothesis.primals.eco/" target="_blank" rel="noopener">claim ↗</a>
        <span class="sn-pill">${v} · ${pass}/${n}</span></h3>
      <p class="sn-kv"><b>H₀</b> ${d.h0 || ''}</p>
      <p class="sn-kv"><b>H₁</b> ${d.h1 || ''}</p>
      <p class="sn-kv">${d.law || ''}</p>
    </div>
    <div class="sn-grid2">${probes.map(card).join('')}</div>`;
  }

  async function load(el) {
    if (!el || !document.body.contains(el)) return;
    const d = await fetch('/api/hypothesis', { cache: 'no-store' }).then((r) => r.json()).catch(() => ({ ok: false, probes: [] }));
    paint(el, d);
  }

  function mount(el) {
    if (!el || el.dataset.hypBound) return;
    el.dataset.hypBound = '1';
    load(el);
    setInterval(() => load(el), 20000);
  }

  window.GaiaHypothesisLab = { mount, load };
})();
