// redox/phi-panels.js — data-phi='1'|'12'|'123'|'12345'. φ cascade · π budget. (<100L)
(function () {
  if (window.GaiaPhiPanels) return;
  const PHI = 1.6180339887, PI = 3.1415926535;
  function cols(spec) {
    const digits = String(spec || '1').replace(/\D/g, '') || '1';
    const n = Math.min(9, digits.length);
    const w = [];
    for (let i = 0; i < n; i++) {
      const d = Math.abs(i - (n - 1) / 2);
      w.push(Math.pow(PHI, 1 - d));
    }
    const sum = w.reduce(function (a, b) { return a + b; }, 0);
    const budget = PI / Math.max(sum, PI * 0.1);
    return w.map(function (x) { return 'minmax(0,' + (x * budget).toFixed(4) + 'fr)'; }).join(' ');
  }
  function apply(el) {
    if (!el) return;
    const spec = el.getAttribute('data-phi') || document.documentElement.getAttribute('data-phi') || '1';
    el.style.gridTemplateColumns = cols(spec);
    el.style.setProperty('--phi', String(PHI));
    el.style.setProperty('--pi', String(PI));
  }
  function boot() {
    document.documentElement.style.setProperty('--phi', String(PHI));
    document.documentElement.style.setProperty('--pi', String(PI));
    document.querySelectorAll('.phi-face[data-phi]').forEach(apply);
  }
  window.GaiaPhiPanels = { cols, apply, boot, phi: PHI, pi: PI };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
