// redox/desk-p-np.js — ACTUAL DESK hangs UP TOP off P + NP corners · SW is −i only (<100L)
(function () {
  if (window.GaiaDeskPNP && window.GaiaDeskPNP.v >= 1) return;
  const CSS = `#desk-hang-p,#desk-hang-np{position:fixed;z-index:130;display:flex;flex-direction:column;gap:4px;max-width:min(220px,28vw);pointer-events:auto}
#desk-hang-p{top:calc(var(--rail-t) + 4px);left:calc(var(--rail-l) + 6px)}
#desk-hang-np{top:calc(var(--rail-t) + 4px);right:calc(var(--rail-r) + 6px);align-items:flex-end}
#desk-hang-p .cap,#desk-hang-np .cap{font:700 10px/1.2 ui-monospace,monospace;padding:4px 8px;border-radius:8px;background:#0a0c10ee}
#desk-hang-p .cap{color:#f08a24;border:1px solid #f08a24}
#desk-hang-np .cap{color:#a855f7;border:1px solid #a855f7}
#desk-hang-p a,#desk-hang-np a{font:700 10px/1.2 ui-monospace,monospace;padding:5px 8px;border-radius:8px;text-decoration:none;background:#071018;border:1px solid #5aad72;color:#86efac}
#desk-hang-p a:hover,#desk-hang-np a:hover{border-color:#fde047;color:#fde047}
.sn-angle[data-desk=p]{color:#f08a24!important;border-color:#f08a24!important;font-size:11px!important;letter-spacing:.04em}
.sn-obtuse[data-desk=np],.sn-ne[data-desk=np-hang]{box-shadow:0 0 0 1px #a855f788}
.sn-sw[data-desk=not]{opacity:.55}
#rr-cube-pill{bottom:auto!important;top:calc(var(--rail-t) + 8px)!important;left:50%!important;transform:translateX(-50%);border-color:#58a6ff}
html[data-ap=S] #desk-hang-p,html[data-ap=S] #desk-hang-np{max-width:46vw;top:auto;bottom:48px}
html[data-ap=S] #desk-hang-p{left:6px}html[data-ap=S] #desk-hang-np{right:6px}`;

  function hang(id, side) {
    let el = document.getElementById(id);
    if (!el) {
      el = document.createElement('nav');
      el.id = id;
      el.setAttribute('aria-label', side === 'P' ? 'P desk hang' : 'NP desk hang');
      document.body.appendChild(el);
    }
    if (side === 'P') {
      el.innerHTML = '<span class="cap">P · aperture desk</span>' +
        '<a href="/ide" title="LITHO DESK">⧉ litho</a>' +
        '<a href="/static/dual-ide.htm" title="Dual IDE">dual IDE</a>' +
        '<a href="/senses#desks" title="desk tab">desks</a>' +
        '<a href="/book" title="KEYLESS book">book</a>';
    } else {
      el.innerHTML = '<span class="cap">NP · info inside</span>' +
        '<a href="/senses#membrane" title="@HOME membrane">membrane</a>' +
        '<a href="/static/cf-rr-cube.json" title="outer cube · inner peace">▣ ☮ cube</a>' +
        '<a href="/senses#chipmunk" title="chipmunk">🐿️ chipmunk</a>' +
        '<a href="/nestgate" title="GUT OUT">nestgate</a>';
    }
  }

  function lockCorners() {
    const p = document.querySelector('.sn-angle');
    if (p) {
      p.setAttribute('data-desk', 'p');
      p.setAttribute('title', 'P · acute · --rad-p · DESK hangs here');
      p.textContent = 'P';
    }
    const np = document.querySelector('.sn-obtuse');
    if (np) {
      np.setAttribute('data-desk', 'np');
      np.setAttribute('title', 'NP · obtuse · --rad-np · info corner (desk hang is UP TOP)');
    }
    const ne = document.querySelector('.sn-ne');
    if (ne) {
      ne.setAttribute('data-desk', 'np-hang');
      ne.setAttribute('title', '+90 · NP hang rail · desk locks off top edge');
    }
    const sw = document.querySelector('.sn-sw');
    if (sw) {
      sw.setAttribute('data-desk', 'not');
      sw.setAttribute('title', '−90 = −i · NOT the desk · desk is UP TOP on P/NP');
    }
  }

  function boot() {
    if (!document.querySelector('.sn-angle') && !document.querySelector('.sn-wrap')) return;
    if (!document.getElementById('desk-pnp-css')) {
      const s = document.createElement('style');
      s.id = 'desk-pnp-css';
      s.textContent = CSS;
      document.head.appendChild(s);
    }
    document.documentElement.setAttribute('data-desk', 'p-np-top');
    lockCorners();
    hang('desk-hang-p', 'P');
    hang('desk-hang-np', 'NP');
  }

  const api = { boot: boot, lockCorners: lockCorners, law: 'desk-up-top-p-np', v: 1 };
  api.legacyGlobal = 'GaiaDeskPNP';
  api.v = api.v || 2;
  window.GaiaDeskPNP = api;
  if (window.GaiaAmalgam && window.GaiaAmalgam.register) window.GaiaAmalgam.register('desk-p-np', api);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
