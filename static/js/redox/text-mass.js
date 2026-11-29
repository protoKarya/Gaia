// redox/text-mass.js — QS Anderson form-color → waveform → 429 spirochete. Text has mass. (<100L)
(function () {
  if (window.GaiaTextMass) return;
  const HEX = { red: '#f87171', ox: '#fb923c', green: '#4ade80', blue: '#60a5fa', violet: '#c084fc' };
  const ATOM = { red: 55.845, ox: 30.974, green: 12.011, blue: 14.007, violet: 32.06 }; // Fe P C N S
  const WAVE = { red: 'square', ox: 'sawtooth', green: 'triangle', blue: 'sine', violet: 'sawtooth' };
  const HZ = { red: 65.41, ox: 98, green: 130.81, blue: 164.81, violet: 196 };
  const BODY = '.sn-box,.sn-tab,.sn-pill,.sn-links a,.grx-vbtn,.sn-left a,.sn-right a,.sn-right button,.sn-bottom a,#sn-trail li,.grx-card,.grx-pill';
  const WC = 31; // π·10 Planck wave — same 429 collapse as waveform_collapse_check
  let busy = 0;

  function bandOf(el) {
    if (el.closest('.sn-angle,.sn-brand strong,a.hot')) return 'red';
    if (el.closest('.sn-pulse,.sn-pill,#sn-heart,#sn-utc')) return 'ox';
    if (el.closest('.sn-obtuse,.sn-bottom,.sn-right,[data-sky]')) return 'violet';
    if (el.closest('.sn-ne,.sn-sw,.sn-links,.grx-vbtn,.sn-frame')) return 'blue';
    return 'green';
  }

  function stamp() {
    document.querySelectorAll(BODY).forEach((el) => {
      const band = bandOf(el);
      const n = Math.max(1, (el.textContent || '').replace(/\s+/g, ' ').trim().length);
      const mass = +(n * ATOM[band] / 12).toFixed(2);
      const r = el.getBoundingClientRect();
      const dens = mass / Math.max(1, (r.width * r.height) / 1000);
      el.classList.add('sn-mass');
      el.dataset.band = band; el.dataset.wave = WAVE[band]; el.dataset.body = '1';
      el.dataset.mass = mass; el.dataset.density = dens.toFixed(3);
      el.style.setProperty('--mass-hex', HEX[band]);
      el.style.color = HEX[band]; el.style.borderColor = HEX[band];
    });
  }

  function separate() {
    const boxes = [...document.querySelectorAll('.sn-mass[data-body="1"]')].filter((e) => e.offsetWidth);
    let hits = 0, k = 0;
    for (let i = 0; i < boxes.length; i++) {
      for (let j = i + 1; j < boxes.length; j++) {
        const a = boxes[i], b = boxes[j];
        if (a.contains(b) || b.contains(a)) continue;
        const A = a.getBoundingClientRect(), B = b.getBoundingClientRect();
        const ox = Math.min(A.right, B.right) - Math.max(A.left, B.left);
        const oy = Math.min(A.bottom, B.bottom) - Math.max(A.top, B.top);
        if (ox <= 1 || oy <= 1) continue;
        hits++; k++;
        const light = +a.dataset.mass <= +b.dataset.mass ? a : b;
        if (getComputedStyle(light).position === 'fixed') continue;
        const push = Math.min(ox, oy, 18), ang = k * Math.PI / 3;
        light.style.transform = `translate(${Math.round(Math.cos(ang) * push)}px,${Math.round(Math.sin(ang) * push)}px)`;
        light.dataset.spiro = '1';
      }
    }
    document.documentElement.dataset.hits = String(hits);
    return hits;
  }

  function collapse(hits) {
    const root = document.documentElement;
    root.dataset.wave = 'collapse';
    const tone = window.GaiaSpectrum && window.GaiaSpectrum.playTone;
    if (tone) tone(HZ.ox, 0.42, 'sawtooth');
    setTimeout(() => {
      delete root.dataset.wave;
      document.querySelectorAll('[data-spiro]').forEach((e) => { e.style.transform = ''; delete e.dataset.spiro; });
      stamp(); separate();
    }, 429);
    console.log('429 spirochete', hits);
  }

  function tick() {
    if (busy) return;
    busy = 1;
    stamp();
    const hits = separate();
    if (hits > WC) collapse(hits);
    busy = 0;
  }

  function boot() {
    const css = document.createElement('style');
    css.textContent = `.sn-mass{isolation:isolate;mix-blend-mode:normal!important;background:var(--card,#09101d);outline:1px solid var(--mass-hex,#4ade80);position:relative}
.sn-mass[data-spiro="1"]{transition:transform .32s cubic-bezier(.2,.8,.2,1)}
html[data-wave=collapse] .sn-wrap{filter:saturate(.45) hue-rotate(210deg)}
.sn-links a{color:var(--band-blue,#60a5fa);border-color:var(--band-blue,#60a5fa);background:var(--card)}
.sn-brand strong{color:var(--band-red,#f87171)}`;
    document.head.appendChild(css);
    tick();
    new MutationObserver(() => { clearTimeout(window.__tmT); window.__tmT = setTimeout(tick, 80); })
      .observe(document.body, { childList: true, subtree: true });
  }

  window.GaiaTextMass = { stamp, separate, tick, bandOf, ATOM, WAVE };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
