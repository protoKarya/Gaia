// redox/round-term.js — Pairs POSITION-locked to the rim, size in vmin. TR-49 round CRT. (<100L)
(function () {
  if (window.GaiaRoundTerm) return;
  const KEY = 'gaia.term';
  const PTS = [['.sn-angle', 135], ['.sn-ne', 45], ['.sn-obtuse', 315], ['.sn-sw', 225]]; // P +90 NP −90

  function want() {
    const h = (location.hash || '').toLowerCase();
    if (/term|tr-?49|crt|round/.test(h)) return 'round';
    try { return localStorage.getItem(KEY) || 'rect'; } catch (_) { return 'rect'; }
  }

  function setTerm(mode) {
    const m = mode === 'round' ? 'round' : 'rect';
    document.documentElement.dataset.term = m;
    try { localStorage.setItem(KEY, m); } catch (_) {}
    place();
  }

  function place() {
    const round = document.documentElement.dataset.term === 'round';
    const cx = innerWidth / 2, cy = innerHeight / 2;
    const R = Math.min(innerWidth, innerHeight) * 0.46;
    PTS.forEach(([sel, deg]) => {
      const el = document.querySelector(sel); if (!el) return;
      if (!round) {
        el.style.cssText = '';
        return;
      }
      const a = deg * Math.PI / 180;
      el.style.position = 'fixed';
      el.style.left = (cx + R * Math.cos(a)) + 'px';
      el.style.top = (cy - R * Math.sin(a)) + 'px';
      el.style.right = 'auto'; el.style.bottom = 'auto';
      el.style.width = el.style.height = '8vmin';
      el.style.borderRadius = '50%';
      el.style.transform = 'translate(-50%,-50%)';
      el.style.zIndex = '120';
    });
  }

  function boot() {
    const css = document.createElement('style');
    css.textContent = `html[data-term=round] body.sn-pane{position:fixed;left:50%;top:50%;width:100vmin;height:100vmin;transform:translate(-50%,-50%);border-radius:50%;overflow:hidden;box-shadow:0 0 0 100vmax #010308,inset 0 0 48px rgba(74,222,128,.28)}
html[data-term=round] .sn-top{top:4vmin;left:18vmin;right:18vmin;min-height:0;height:auto;background:transparent;border:none}
html[data-term=round] .sn-bottom{bottom:4vmin;left:18vmin;right:18vmin;height:auto;background:transparent;border:none}
html[data-term=round] .sn-left{left:3vmin;top:18vmin;bottom:18vmin;width:8vmin;background:transparent;border:none}
html[data-term=round] .sn-right{right:3vmin;top:18vmin;bottom:18vmin;width:8vmin;background:transparent;border:none}
html[data-term=round] .sn-wrap,html[data-term=round] .grx-shell{margin:10vmin;border-radius:50%;padding:12vmin 10vmin}
html[data-term=round] .sn-horizon{left:18%;right:18%}
html[data-term=round] .sn-iris{width:12vmin;height:12vmin;margin:-6vmin}
#sn-crt{display:none;position:fixed;inset:0;z-index:180;pointer-events:none;background:repeating-linear-gradient(180deg,transparent 0 2px,rgba(0,255,70,.045) 2px 3px);mix-blend-mode:screen}
html[data-term=round] #sn-crt{display:block}`;
    document.head.appendChild(css);
    if (!document.getElementById('sn-crt')) {
      const crt = document.createElement('div'); crt.id = 'sn-crt'; document.body.appendChild(crt);
    }
    const ne = document.querySelector('.sn-ne');
    const sw = document.querySelector('.sn-sw');
    if (ne) ne.title = '+90 = +i · TR-49 round terminal';
    if (sw) sw.title = '−90 = −i · rect browser';
    document.addEventListener('click', (e) => {
      if (e.target.closest('.sn-ne')) setTerm('round');
      if (e.target.closest('.sn-sw')) setTerm('rect');
    });
    window.addEventListener('resize', place);
    setTerm(want());
  }

  window.GaiaRoundTerm = { setTerm, place };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
