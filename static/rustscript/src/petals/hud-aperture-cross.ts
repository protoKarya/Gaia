/**
 * hud-aperture-cross — Steam Frame · INVERT · quarter○ rotated 180° (RNA).
 * L = FRAME · IMAGE = GIS clipped · hinge at center · ) arc against L.
 * Protein: emitted/hud-aperture-cross.js
 */
// @ts-nocheck — large Steam Frame petal; typed surface on api export
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

// coGen braid: bang · equals · accum · time · membranes · declaration-protocol

  let LAW = 'DECLARE · act≫content · handshake≠gate · 3 MEMBRANES · KEY= · f(null)=!';

  let BANG = 'https://protokarya.github.io/sporePrint/cogen/null-is-bang/';

  let EQUALS = 'https://protokarya.github.io/sporePrint/cogen/the-key-is-the-equals/';

  let ACCUM = 'https://protokarya.github.io/sporePrint/cogen/accumulation-not-growth/';

  let TIME = 'https://protokarya.github.io/sporePrint/cogen/time-is-local/';

  let MEMBRANES = 'https://protokarya.github.io/sporePrint/cogen/three-nested-membranes/';

  let DECLARE = 'https://protokarya.github.io/sporePrint/cogen/declaration-protocol/';

  let TIERS = {

    beacon:    { id: 'beacon',    sig: '0xEC', label: 'BEACON',    W: 'high', seat: 'void',  note: 'stranger · localized' },

    family:    { id: 'family',    sig: '0xED', label: 'FAMILY',    W: 'mid',  seat: 'image', note: 'known · weak loc' },

    sovereign: { id: 'sovereign', sig: '0xEE', label: 'SOVEREIGN', W: 'low',  seat: 'hinge', note: 'operator · extended' }

  };

  let state = {

    aperture: 0.7,

    focusX: 0.5,

    focusY: 0.5,

    dragging: false,

    layers: 0,

    tier: 'family',

    declared: false, // ACT of declaring · F≫ content

    declaration: null,

    fpUrl: (window.GaiaBodyOrigin && window.GaiaBodyOrigin.fpEmbed)

      ? window.GaiaBodyOrigin.fpEmbed()

      : 'http://192.168.4.248:3002/?eye=center&pane=1&suppressGuide=1&trueLocal=1&agent=1'

  };

  try {

    let saved = parseInt(localStorage.getItem('gaia-aperture-layers') || '0', 10);

    if (saved > 0) state.layers = saved;

  } catch (_) {}



  function ensureCss() {

    let old = document.getElementById('hud-aperture-cross-css');

    if (old) old.remove();

    let s = document.createElement('style');

    s.id = 'hud-aperture-cross-css';

    s.textContent = [

      '#hud-aperture-cross{position:relative;z-index:60;flex:1;min-height:0;height:100%;width:100%;overflow:hidden;',

      'background:#02040a;isolation:isolate;',

      '--frame:rgba(248,250,252,.95);--frame-glow:rgba(250,204,21,.4);--ap-r:55%;--mold:#0a1628}',

      /* unified-front (z:50) was eating aperture chrome clicks — keep Steam Frame above spots */

      /* rgb-planes sits at z:8 under unified-front z:50 — lift whole host so chrome is clickable */

      'html[data-aperture-cross="1"] #hud-unified-front{z-index:25}',

      'html[data-aperture-cross="1"] #pi-compose.mode-rgb #hud-rgb-planes{z-index:60;top:var(--ap-toolbar-bottom,0px)!important;height:auto!important;bottom:0!important}',
      '#hud-aperture-cross:is([data-unify="body"],[data-unify="colony"],[data-unify="steam"]) .ap-klein{pointer-events:none!important}',
      '#hud-aperture-cross:is([data-unify="body"],[data-unify="colony"],[data-unify="steam"]) .ap-klein *{pointer-events:none!important}',

      'html[data-aperture-cross="1"] #hud-rgb-host.aperture-mode{position:relative;z-index:60}',

      '#hud-aperture-cross .ap-layer{position:absolute;inset:0}',

      '#hud-aperture-cross .ap-void{z-index:0;background:radial-gradient(90% 90% at 50% 50%,#0b1220 0%,#02040a 62%)}',

      /* MOLD behind = loam / accumulated seasons · not fab growth */

      '#hud-aperture-cross .ap-mold{z-index:1;pointer-events:none;',

      'background:',

      'repeating-radial-gradient(circle at 50% 50%,',

      'rgba(56,189,248,.07) 0, rgba(56,189,248,.07) 2px,transparent 2px,transparent calc(4px + let(--ap-layer,0) * 0.15px)),',

      'radial-gradient(circle at 50% 50%,#1e3a5f 0%,let(--mold) 55%,#020617 100%)}',

      '#hud-aperture-cross .ap-mold .loam-count{position:absolute;left:8%;top:12%;z-index:2;',

      'font:9px ui-monospace,monospace;color:#86efac;background:rgba(5,8,15,.75);padding:2px 7px;border-radius:999px;',

      'border:1px solid #86efac55;pointer-events:none}',

      /* KLEIN FACE folded UP into FOREGROUND (was buried in mold) */

      '#hud-aperture-cross .ap-klein{z-index:55;pointer-events:auto;display:flex;align-items:center;justify-content:center;',

      'background:radial-gradient(60% 55% at 50% 48%,rgba(8,14,28,.28),transparent 72%)}',

      '#hud-aperture-cross .ap-klein #hud-shared-sphere{position:absolute;inset:3% 5%;opacity:1;mix-blend-mode:normal;',

      'border-radius:50%;box-shadow:0 0 0 1px rgba(125,211,252,.4),0 0 56px rgba(45,212,191,.28);overflow:hidden}',

      '#hud-aperture-cross .ap-klein #hud-shared-sphere .sphere-hint,',

      '#hud-aperture-cross .ap-klein #hud-shared-sphere .sphere-meta{display:block}',

      '#hud-aperture-cross .ap-klein .klein-lab{position:absolute;top:10px;left:50%;transform:translateX(-50%);z-index:6;',

      'font:10px ui-monospace,monospace;letter-spacing:.1em;color:#7dd3fc;background:rgba(5,8,15,.9);',

      'padding:3px 10px;border-radius:999px;border:1px solid #38bdf855;pointer-events:none}',

      '#hud-aperture-cross[data-klein="down"] .ap-klein{z-index:1;opacity:.32;pointer-events:none}',

      '#hud-aperture-cross[data-klein="down"] .ap-klein #hud-shared-sphere{opacity:.4;mix-blend-mode:screen}',

      '#hud-aperture-cross .ap-chrome button[data-ap="klein"].on{border-color:#7dd3fc;color:#7dd3fc}',

      '#hud-aperture-cross .ap-image{z-index:2}',

      '#hud-aperture-cross .ap-image iframe{border:0;width:100%;height:100%;background:transparent;',

      'filter:saturate(1.08) contrast(1.06)}',

      /* SVG arc rim: ) against L */

      '#hud-aperture-cross .ap-arc{position:absolute;inset:0;z-index:3;pointer-events:none;overflow:visible}',

      '#hud-aperture-cross .ap-arc path{fill:none;stroke:rgba(56,189,248,.9);stroke-width:1.2;',

      'filter:drop-shadow(0 0 8px rgba(56,189,248,.55))}',

      '#hud-aperture-cross .ap-arc .hinge{fill:#fde047;stroke:#000;stroke-width:.4}',

      '#hud-aperture-cross .ap-arc .bang{fill:#fde047;font:700 3.2px ui-monospace,monospace;text-anchor:middle;dominant-baseline:central}',

      '#hud-aperture-cross .ap-arc .bang-sub{fill:#7dd3fc;font:1.8px ui-monospace,monospace;text-anchor:middle}',

      /* L = FRAME nestling the ) arc */

      '#hud-aperture-cross .ap-frame{position:absolute;inset:0;z-index:5;pointer-events:none}',

      '#hud-aperture-cross .ap-frame .arm-h{position:absolute;top:0;left:0;width:calc(50% + let(--ap-r) * 0.15);',

      'height:clamp(16px,3.4vh,30px);background:linear-gradient(180deg,let(--frame),rgba(248,250,252,.5));',

      'box-shadow:0 0 28px let(--frame-glow);border-radius:0 0 6px 0}',

      '#hud-aperture-cross .ap-frame .arm-v{position:absolute;top:0;left:0;height:calc(50% + let(--ap-r) * 0.15);',

      'width:clamp(16px,2.6vw,30px);background:linear-gradient(90deg,let(--frame),rgba(248,250,252,.5));',

      'box-shadow:0 0 28px let(--frame-glow);border-radius:0 6px 0 0}',

      '#hud-aperture-cross .ap-frame .corner{position:absolute;top:0;left:0;width:clamp(24px,3.6vw,42px);height:clamp(24px,3.6vw,42px);',

      'border-top:3px solid #fde047;border-left:3px solid #fde047;box-shadow:0 0 18px rgba(250,204,21,.55);',

      'display:flex;align-items:center;justify-content:center}',

      '#hud-aperture-cross .ap-frame .corner .eq{font:700 14px ui-monospace,monospace;color:#fde047;text-shadow:0 0 8px rgba(250,204,21,.8);line-height:1}',

      '#hud-aperture-cross .ap-frame .frame-lab{position:absolute;top:7px;left:clamp(36px,5vw,58px);',

      'font:10px ui-monospace,monospace;color:#0f172a;font-weight:700;letter-spacing:.08em;text-transform:uppercase}',

      '#hud-aperture-cross .ap-frame .image-lab{position:absolute;left:12%;top:18%;',

      'font:10px ui-monospace,monospace;color:#38bdf8;letter-spacing:.06em;text-transform:uppercase;',

      'background:rgba(5,8,15,.8);padding:3px 8px;border-radius:999px;border:1px solid #38bdf866}',

      '#hud-aperture-cross .ap-focus{position:absolute;z-index:6;width:26px;height:26px;margin:-13px 0 0 -13px;',

      'border:2px solid #fde047;border-radius:50%;box-shadow:0 0 0 1px #000,0 0 16px rgba(250,204,21,.55);',

      'pointer-events:none;left:let(--ap-fx,50%);top:let(--ap-fy,50%)}',

      '#hud-aperture-cross .ap-focus::after{content:"";position:absolute;inset:5px;border:1px solid rgba(56,189,248,.9);border-radius:50%}',

      '#hud-aperture-cross .ap-hit{position:absolute;inset:0;z-index:4;cursor:crosshair;background:transparent}',

      '#hud-aperture-cross .ap-chrome{position:absolute;z-index:70;left:clamp(38px,5vw,60px);top:clamp(24px,4.2vh,42px);',

      'display:flex;flex-wrap:wrap;gap:5px;align-items:center;font:9.5px/1.2 ui-monospace,monospace;color:#e2e8f0;',

      'background:rgba(5,8,15,.92);padding:4px 8px;border-radius:10px;border:1px solid #334155;pointer-events:auto}',

      '#hud-aperture-cross .ap-chrome b{color:#fde047}',

      '#hud-aperture-cross .ap-chrome .law{color:#7dd3fc}',

      '#hud-aperture-cross .ap-chrome button{border:1px solid #334155;background:transparent;color:#94a3b8;border-radius:999px;padding:2px 8px;font:inherit;cursor:pointer}',

      '#hud-aperture-cross .ap-chrome button.on,#hud-aperture-cross .ap-chrome button:hover{border-color:#fde047;color:#fde047}',

      '#hud-aperture-cross .ap-slider{accent-color:#38bdf8;width:110px;vertical-align:middle}',

      '#hud-aperture-cross .ap-readout{color:#86efac;font-variant-numeric:tabular-nums}',

      '#hud-aperture-cross .ap-clocks{display:flex;flex-wrap:wrap;gap:4px;align-items:center;width:100%;margin-top:2px}',

      '#hud-aperture-cross .ap-clocks span{border:1px solid #334155;border-radius:999px;padding:1px 7px;font-variant-numeric:tabular-nums}',

      '#hud-aperture-cross .ap-clocks .c0{color:#94a3b8;border-color:#475569}',

      '#hud-aperture-cross .ap-clocks .c1{color:#7dd3fc;border-color:#0ea5e9}',

      '#hud-aperture-cross .ap-clocks .cnull{color:#fde047;border-color:#ca8a04}',

      '#hud-aperture-cross .ap-tiers{display:flex;flex-wrap:wrap;gap:4px;align-items:center;width:100%;margin-top:2px}',

      '#hud-aperture-cross .ap-tiers button{border:1px solid #334155;background:transparent;color:#94a3b8;border-radius:999px;padding:2px 8px;font:inherit;cursor:pointer}',

      '#hud-aperture-cross .ap-tiers button.on{color:#fde047;border-color:#fde047}',

      '#hud-aperture-cross .ap-tiers button[data-tier="beacon"].on{color:#94a3b8;border-color:#64748b}',

      '#hud-aperture-cross .ap-tiers button[data-tier="family"].on{color:#7dd3fc;border-color:#0ea5e9}',

      '#hud-aperture-cross .ap-tiers button[data-tier="sovereign"].on{color:#86efac;border-color:#22c55e}',

      '#hud-aperture-cross .ap-declare{border:1px solid #334155;background:transparent;color:#94a3b8;border-radius:999px;padding:2px 8px;font:inherit;cursor:pointer}',

      '#hud-aperture-cross .ap-declare.on{color:#86efac;border-color:#22c55e;box-shadow:0 0 12px rgba(34,197,94,.35)}',

      '#hud-aperture-cross .ap-declare.silent{color:#f87171;border-color:#7f1d1d}',

      '#hud-aperture-cross .ap-decl-meta{color:#64748b;font-size:9px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',

      '#hud-aperture-cross[data-declared="0"] .ap-image{outline:1px dashed rgba(248,113,113,.35)}',

      '#hud-aperture-cross[data-declared="1"] .ap-image{outline:1px solid rgba(134,239,172,.45)}',

      '#hud-aperture-cross[data-tier="beacon"] .ap-image{opacity:.35;filter:saturate(.4)}',

      '#hud-aperture-cross[data-tier="beacon"] .ap-arc{opacity:.35}',

      '#hud-aperture-cross[data-tier="beacon"] .ap-mold .loam-count,#hud-aperture-cross[data-tier="beacon"] .bang-sub{visibility:hidden}',

      '#hud-aperture-cross[data-tier="family"] .ap-frame .eq{opacity:.55}',

      '#hud-aperture-cross[data-tier="sovereign"] .ap-void{background:radial-gradient(90% 90% at 50% 50%,#0f1a2e 0%,#02040a 62%)}',

      '#hud-aperture-cross .ap-hint{position:absolute;z-index:7;left:clamp(38px,5vw,60px);bottom:14px;',

      'font:9px ui-monospace,monospace;color:#94a3b8;background:rgba(5,8,15,.85);padding:3px 8px;border-radius:999px;max-width:70%}',

      '#hud-rgb-host.aperture-mode{display:flex;flex-direction:column;padding:0;perspective:none}',

      '#pi-compose.mode-rgb #hud-aperture-cross{flex:1;min-height:0}'

    ].join('');

    document.head.appendChild(s);

  }



  /** radius from GIS center toward L — % of box */

  function radiusPct() {

    let a = Math.max(0.14, Math.min(0.95, state.aperture));

    return 34 + a * 36; // ~39% .. ~68% (68% ≈ reaches L corner)

  }



  /**

   * NW quarter-disk (180° from old SW hinge):

   *   `<` = right-angle hinge at CENTER (50%,50%)

   *   `)` = arc pressed into L corner (top-left)

   * mask = circle@center ∩ left-half ∩ top-half

   */

  function quarterMask(r) {

    let rr = r.toFixed(2) + '%';

    return [

      'radial-gradient(circle at 50% 50%, #000 0, #000 ' + rr + ', transparent calc(' + rr + ' + 0.8px))',

      'linear-gradient(to right, #000 0, #000 50%, transparent 50%)',

      'linear-gradient(to bottom, #000 0, #000 50%, transparent 50%)'

    ].join(',');

  }



  function applyQuarterClip(el, r) {

    if (!el) return;

    let m = quarterMask(r);

    el.style.clipPath = 'none';

    el.style.webkitClipPath = 'none';

    el.style.maskImage = m;

    el.style.webkitMaskImage = m;

    el.style.maskMode = 'alpha';

    el.style.maskComposite = 'intersect';

    el.style.webkitMaskComposite = 'source-in, source-in';

    el.style.maskRepeat = 'no-repeat';

    el.style.webkitMaskRepeat = 'no-repeat';

    el.style.maskSize = '100% 100%';

    el.style.webkitMaskSize = '100% 100%';

  }



  function updateArcSvg(root, r) {

    let svg = root.querySelector('.ap-arc');

    if (!svg) return;

    let top = 50 - r;

    let left = 50 - r;

    // viewBox 0..100 · hinge + two radii + arc against L

    svg.innerHTML =

      '<path d="M 50 50 L 50 ' + top.toFixed(2) +

      ' A ' + r.toFixed(2) + ' ' + r.toFixed(2) + ' 0 0 1 ' + left.toFixed(2) + ' 50 Z" ' +

      'fill="rgba(56,189,248,.06)" stroke="rgba(56,189,248,.95)" stroke-width="1.1" />' +

      '<path d="M 50 50 L 50 ' + top.toFixed(2) + ' M 50 50 L ' + left.toFixed(2) + ' 50" ' +

      'stroke="rgba(253,224,71,.75)" stroke-width="0.7" />' +

      '<circle class="hinge" cx="50" cy="50" r="2.2" />' +

      '<text class="bang" x="50" y="50">!</text>' +

      '<text class="bang-sub" x="50" y="54.2">f(null)</text>';

  }



  function depositLayer(n) {

    state.layers = Math.max(0, (state.layers || 0) + (typeof n === 'number' ? n : 1));

    try { localStorage.setItem('gaia-aperture-layers', String(state.layers)); } catch (_) {}

  }



  /** three clocks — time-is-local · 0 user · 1 Zulu · null human (unlogged) */

  function clockFaces() {

    let now = new Date();

    let zulu = now.toISOString().replace(/\.\d+Z$/, 'Z');

    let user;

    try {

      user = new Intl.DateTimeFormat(undefined, {

        hour: '2-digit', minute: '2-digit', second: '2-digit', timeZoneName: 'short'

      }).format(now);

    } catch (_) {

      user = now.toLocaleTimeString();

    }

    // human/null: no timestamp — only that a reaction happened (season count)

    return {

      user: user,   // 0 · wave · local private

      zulu: zulu,   // 1 · photon · Artisan UTC

      human: '∅ walk' // null · hyper-local · not in any log

    };

  }



  function setTier(root, id) {

    if (!TIERS[id]) return;

    state.tier = id;

    if (root) root.setAttribute('data-tier', id);

    document.documentElement.dataset.membraneTier = id;

    if (root) {

      root.querySelectorAll('.ap-tiers [data-tier]').forEach(function (b) {

        b.classList.toggle('on', b.getAttribute('data-tier') === id);

      });

    }

  }



  /** reciprocal declaration · I declared · will you? · act ≫ content */

  function senseDeclaration() {

    let lang = (navigator.language || (navigator as any).userLanguage || '').trim();

    let langs = (navigator.languages && navigator.languages.length)

      ? Array.prototype.slice.call(navigator.languages, 0, 4).join(',')

      : '';

    let plat = navigator.platform || '';

    let ua = navigator.userAgent || '';

    let hasSec = /Chrome|Firefox|Safari|Edg|Brave/i.test(ua);

    let declared = !!(lang || langs || plat);

    return {

      declared: declared,

      lang: lang || '*',

      langs: langs,

      plat: plat || 'undeclared',

      hasSec: hasSec,

      // content is noise relative to act — keep short

      summary: declared

        ? (lang || '*') + (plat ? ' · ' + plat : '')

        : 'silent · no handshake'

    };

  }



  function applyDeclaration(root, force) {

    let d = force || senseDeclaration();

    state.declared = !!d.declared;

    state.declaration = d;

    if (!root) return d;

    root.setAttribute('data-declared', state.declared ? '1' : '0');

    let btn = root.querySelector('.ap-declare');

    if (btn) {

      btn.classList.toggle('on', state.declared);

      btn.classList.toggle('silent', !state.declared);

      btn.textContent = state.declared ? 'DECLARED' : 'SILENT · declare?';

      btn.title = state.declared

        ? 'act of declaring noted · content accepted as-is'

        : 'I declared myself. Will you? · handshake≠gate';

    }

    let meta = root.querySelector('.ap-decl-meta');

    if (meta) meta.textContent = 'act≫content · ' + d.summary;

    return d;

  }



  function applyVars(root) {

    if (!root) return;

    let r = radiusPct();

    let tier = TIERS[state.tier] || TIERS.family;

    root.style.setProperty('--ap-r', r.toFixed(1) + '%');

    root.style.setProperty('--ap-layer', String(state.layers));

    root.style.setProperty('--ap-fx', (state.focusX * 100).toFixed(2) + '%');

    root.style.setProperty('--ap-fy', (state.focusY * 100).toFixed(2) + '%');

    root.setAttribute('data-tier', state.tier);

    root.setAttribute('data-declared', state.declared ? '1' : '0');

    applyQuarterClip(root.querySelector('.ap-mold'), r);

    applyQuarterClip(root.querySelector('.ap-image'), r);

    updateArcSvg(root, r);

    applyDeclaration(root, state.declaration || senseDeclaration());

    let lc = root.querySelector('.loam-count');

    if (lc) {

      lc.textContent = state.tier === 'beacon'

        ? 'beacon · surface only'

        : 'loam · ' + state.layers + ' seasons · ' + tier.sig;

    }

    let clocks = clockFaces();

    let c0 = root.querySelector('.ap-clocks .c0');

    let c1 = root.querySelector('.ap-clocks .c1');

    let cn = root.querySelector('.ap-clocks .cnull');

    if (c0) c0.textContent = '0 local ' + clocks.user;

    if (c1) c1.textContent = state.tier === 'beacon' ? '1 —' : '1 Zulu ' + clocks.zulu;

    if (cn) cn.textContent = state.tier === 'sovereign'

      ? 'null ' + clocks.human + ' · ' + state.layers

      : (state.tier === 'family' ? 'null · sealed' : 'null · —');

    let rd = root.querySelector('.ap-readout');

    if (rd) {

      rd.textContent = tier.sig + ' ' + tier.label + ' · W=' + tier.W + ' · accum ' + state.layers +

        ' · IMAGE ' + Math.round(state.aperture * 100) + '%';

    }

    let il = root.querySelector('.image-lab');

    if (il) il.textContent = tier.sig + ' · ' + tier.label.toLowerCase();

  }



  function broadcastFocus() {

    let detail = {

      aperture: state.aperture,

      x: state.focusX,

      y: state.focusY,

      frame: 'L',

      hinge: 'null',

      bang: '!',

      mold: 0,

      image: 1,

      arc: 'gamma-half-pi',

      rotate: 180,

      law: LAW,

      paper: BANG,

      equals: EQUALS,

      accum: ACCUM,

      time: TIME,

      membranes: MEMBRANES,

      declare: DECLARE,

      key: '=',

      layers: state.layers,

      tier: state.tier,

      signal: (TIERS[state.tier] || {}).sig,

      declared: state.declared,

      declaration: state.declaration,

      mode: 'accumulate',

      clocks: clockFaces(),

      tense: { is: 0, was: 1, will: null },

      at: Date.now()

    };

    try { window.dispatchEvent(new CustomEvent('gaia-aperture-focus', { detail: detail })); } catch (_) {}

    try {

      if (window.GaiaChiasmCore && window.GaiaChiasmCore.setFocus) {

        window.GaiaChiasmCore.setFocus({ x: state.focusX, y: state.focusY, view: 'steam-frame-180', organ: 'hud-plane' });

      }

    } catch (_) {}

    try {

      if (typeof BroadcastChannel !== 'undefined') {

        let bc = new BroadcastChannel('gaia-ide-focus');

        bc.postMessage({ type: 'focus', x: state.focusX, y: state.focusY, aperture: state.aperture, rotate: 180, source: 'hud-aperture' });

      }

    } catch (_) {}

    try {

      let st = window.GaiaSharedSphere && window.GaiaSharedSphere.state;

      if (st) {

        st.rotY += (state.focusX - 0.5) * 0.012;

        st.rotX = Math.max(-1, Math.min(1, 0.1 + (state.focusY - 0.5) * 0.3));

        st.spinning = false;

      }

    } catch (_) {}

  }



  function fpSrc() {

    let n = window.GaiaNull && window.GaiaNull.get && window.GaiaNull.get();

    let q = '';

    if (n) q = '&lat=' + n.lat + '&lon=' + n.lon;

    return state.fpUrl + q + '&embed=1&_v=steam11';

  }



  function mount(host) {

    if (!host) return null;

    ensureCss();

    host.classList.add('aperture-mode');

    document.documentElement.dataset.steamFrame = 'invert-180';



    let box = document.getElementById('hud-aperture-cross');

    // already live — do NOT wipe IMAGE (preserves Earth/feel/FootPrint unify stack)

    if (box && box.getAttribute('data-mounted') === '1' && box.querySelector('#ap-image')) {

      applyVars(box);

      try {

        if (window.GaiaUnifyOne && window.GaiaUnifyOne.mountIntoAperture) {

          window.GaiaUnifyOne.mountIntoAperture(box);

        }

      } catch (_) {}

      return box;

    }



    // park Earth/feel/sphere BEFORE innerHTML wipe — unify will rehome into IMAGE

    let hold = document.getElementById('gaia-unify-hold');

    if (!hold) {

      hold = document.createElement('div');

      hold.id = 'gaia-unify-hold';

      hold.setAttribute('hidden', '');

      document.body.appendChild(hold);

    }

    ['pi-viz', 'pi-feel', 'hud-shared-sphere'].forEach(function (id) {

      let el = document.getElementById(id);

      if (el) hold.appendChild(el);

    });

    let existingSphere = document.getElementById('hud-shared-sphere');



    if (!box) {

      box = document.createElement('div');

      box.id = 'hud-aperture-cross';

      host.insertBefore(box, host.firstChild);

    }



    box.setAttribute('data-mounted', '1');

    box.setAttribute('data-law', LAW);

    box.setAttribute('data-invert', '1');

    box.setAttribute('data-rotate', '180');

    box.setAttribute('data-bang', 'f(null)=!');

    box.setAttribute('data-key', '=');

    box.setAttribute('data-accum', '1');

    box.setAttribute('data-time', 'local');

    box.setAttribute('data-tier', state.tier);

    box.setAttribute('data-declared', '0');

    box.setAttribute('aria-label', 'Steam Frame · declaration protocol · 3 membranes · KEY= · f(null)=!');

    box.innerHTML =

      '<div class="ap-layer ap-void" aria-label="0xEC BEACON · outer membrane"></div>' +

      '<div class="ap-layer ap-mold" id="ap-mold" aria-label="0xED FAMILY · loam middle">' +

      '<span class="loam-count">loam · ' + state.layers + ' seasons</span></div>' +

      '<div class="ap-layer ap-image" id="ap-image" aria-label="0xED FAMILY IMAGE · GIS">' +

      '<iframe id="ap-fp-frame" title="FootPrint IMAGE" allow="fullscreen"></iframe></div>' +

      '<div class="ap-layer ap-klein" id="ap-klein" data-face="cis" aria-label="KLEIN FACE · folded UP · foreground">' +

      '<span class="klein-lab">KLEIN FACE · //\\\\ · FOREGROUND · spin</span></div>' +

      '<svg class="ap-arc" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"></svg>' +

      '<div class="ap-frame" aria-label="0xEE SOVEREIGN · L KEY =">' +

      '<div class="arm-h"></div><div class="arm-v"></div>' +

      '<div class="corner" title="SOVEREIGN · KEY IS the EQUALS"><span class="eq">=</span></div>' +

      '<span class="frame-lab">L · KEY · =</span>' +

      '<span class="image-lab">0xED · family</span>' +

      '</div>' +

      '<div class="ap-hit" title="drag focus · nesting seats"></div>' +

      '<div class="ap-focus" aria-hidden="true"></div>' +

      '<div class="ap-chrome">' +

      '<b>UNIFY ONE</b><span class="law">fill the rest · Earth‚FP‚feel · declare · nest · KEY= · f(null)=!</span>' +

      '<button type="button" class="ap-declare silent" data-ap="declare" title="I declared myself. Will you?">SILENT · declare?</button>' +

      '<span class="ap-decl-meta">sensing…</span>' +

      '<div class="ap-tiers">' +

      '<button type="button" data-tier="beacon" title="0xEC · stranger · high W">0xEC BEACON</button>' +

      '<button type="button" data-tier="family" class="on" title="0xED · family seed">0xED FAMILY</button>' +

      '<button type="button" data-tier="sovereign" title="0xEE · operator lineage">0xEE SOVEREIGN</button>' +

      '</div>' +

      '<button type="button" data-ap="klein" class="on" title="KLEIN FACE · fold UP into FOREGROUND">KLEIN ↑</button>' +

      '<button type="button" data-ap="myopic" title="more IMAGE">IMAGE+</button>' +

      '<button type="button" data-ap="cross" class="on">cross</button>' +

      '<button type="button" data-ap="large" title="less IMAGE">IMAGE−</button>' +

      '<button type="button" data-ap="season" title="null-time deposit">+season</button>' +

      '<input class="ap-slider" type="range" min="0" max="100" value="70" aria-label="IMAGE size">' +

      '<span class="ap-readout">IMAGE 70%</span>' +

      '<div class="ap-clocks">' +

      '<span class="c0" title="user · 0 · is">0 local —</span>' +

      '<span class="c1" title="Artisan · 1 · was">1 Zulu —</span>' +

      '<span class="cnull" title="human · null · walk">null ∅</span>' +

      '</div>' +

      '<a href="' + DECLARE + '" target="_blank" rel="noopener" style="color:#86efac">declare</a>' +

      '<a href="' + MEMBRANES + '" target="_blank" rel="noopener" style="color:#a3e635">3-membranes</a>' +

      '<a href="' + TIME + '" target="_blank" rel="noopener" style="color:#fde047">time</a>' +

      '<a href="' + ACCUM + '" target="_blank" rel="noopener" style="color:#86efac">accum</a>' +

      '<a href="' + EQUALS + '" target="_blank" rel="noopener" style="color:#fbbf24">key=</a>' +

      '<a href="' + BANG + '" target="_blank" rel="noopener" style="color:#7dd3fc">null=!</a>' +

      '<a href="' + ((window.GaiaBodyOrigin && window.GaiaBodyOrigin.fpUrl && window.GaiaBodyOrigin.fpUrl()) || 'http://192.168.4.248:3002/') + '" style="color:#94a3b8">FootPrint</a>' +

      '</div>' +

      '<div class="ap-hint">UNIFY ONE · fill Steam Frame with Earth + FootPrint + feel · declare handshake · 3 membranes · time local</div>';



    // KLEIN FACE → FOREGROUND (fold UP). Never bury the spinner in mold again.

    let klein = box.querySelector('#ap-klein');

    box.setAttribute('data-klein', 'up');

    document.documentElement.dataset.kleinFace = 'up';

    function mountKlein(host) {

      if (!host) return;

      if (existingSphere) host.appendChild(existingSphere);

      else if (window.GaiaSharedSphere && window.GaiaSharedSphere.mount) window.GaiaSharedSphere.mount(host);

      else {

        let sc = document.createElement('script');

        sc.src = '/static/js/redox/emitted/hud-shared-sphere.js?v=5';

        sc.onload = function () {

          if (window.GaiaSharedSphere) window.GaiaSharedSphere.mount(host);

        };

        document.head.appendChild(sc);

      }

    }

    mountKlein(klein);

    // Reserve space for the dual IDE toolbar above the RGB plane.
    const stage = box.closest('#pi-compose');
    const front = stage?.querySelector('#hud-unified-front');
    if (front && typeof ResizeObserver !== 'undefined') {
      const fit = () => {
        const y = front.getBoundingClientRect().bottom - stage.getBoundingClientRect().top;
        stage.style.setProperty('--ap-toolbar-bottom', Math.max(0, Math.ceil(y)) + 'px');
      };
      const observer = new ResizeObserver(fit);
      observer.observe(front);
      observer.observe(stage);
      fit();
    }



    let fr = box.querySelector('#ap-fp-frame');

    if (fr) fr.removeAttribute("src");

    applyVars(box);



    // fill IMAGE with ALL HUD views (Earth + FootPrint + feel)

    try {

      if (window.GaiaUnifyOne && window.GaiaUnifyOne.mountIntoAperture) {

        window.GaiaUnifyOne.mountIntoAperture(box);

      }

    } catch (_) {}



    let slider = box.querySelector('.ap-slider');

    slider.addEventListener('input', function () {

      state.aperture = (+this.value) / 100;

      box.querySelectorAll('[data-ap]').forEach(function (b) { b.classList.remove('on'); });

      if (state.aperture > 0.75) box.querySelector('[data-ap="myopic"]').classList.add('on');

      else if (state.aperture < 0.35) box.querySelector('[data-ap="large"]').classList.add('on');

      else box.querySelector('[data-ap="cross"]').classList.add('on');

      applyVars(box);

      broadcastFocus();

    });



    box.querySelector('.ap-chrome').addEventListener('click', function (ev) {

      let tierBtn = ev.target.closest('button[data-tier]');

      if (tierBtn) {

        setTier(box, tierBtn.getAttribute('data-tier'));

        applyVars(box);

        broadcastFocus();

        return;

      }

      let t = ev.target.closest('[data-ap]');

      if (!t) return;

      let mode = t.getAttribute('data-ap');

      if (mode === 'declare') {

        // reciprocal handshake · explicit act (content optional)

        let d = senseDeclaration();

        if (!state.declared) {

          d.declared = true;

          if (d.summary.indexOf('silent') === 0) d.summary = 'explicit · aperture handshake';

          d.explicit = true;

        }

        applyDeclaration(box, d);

        try {

          window.dispatchEvent(new CustomEvent('gaia-declaration', {

            detail: { declared: state.declared, declaration: state.declaration, ethic: 'accept any · notice silence', at: Date.now() }

          }));

        } catch (_) {}

        applyVars(box);

        broadcastFocus();

        return;

      }

      if (mode === 'season') {

        if (state.tier === 'beacon') return;

        depositLayer(1);

        applyVars(box);

        broadcastFocus();

        return;

      }

      if (mode === 'klein') {

        let up = box.getAttribute('data-klein') !== 'up';

        box.setAttribute('data-klein', up ? 'up' : 'down');

        document.documentElement.dataset.kleinFace = up ? 'up' : 'down';

        t.classList.toggle('on', up);

        t.textContent = up ? 'KLEIN ↑' : 'KLEIN ↓';

        try {

          window.dispatchEvent(new CustomEvent('gaia-klein-fold', {

            detail: { face: up ? 'up' : 'down', foreground: up, at: Date.now() }

          }));

        } catch (_) {}

        return;

      }

      if (mode === 'myopic') state.aperture = 0.88;

      if (mode === 'cross') state.aperture = 0.7;

      if (mode === 'large') state.aperture = 0.28;

      slider.value = String(Math.round(state.aperture * 100));

      box.querySelectorAll('[data-ap]').forEach(function (b) {

        let ap = b.getAttribute('data-ap');

        if (ap === 'season' || ap === 'klein' || ap === 'declare') return;

        b.classList.toggle('on', b === t);

      });

      applyVars(box);

      broadcastFocus();

    });



    let hit = box.querySelector('.ap-hit');

    hit.addEventListener('pointerdown', function (e) {

      state.dragging = true;

      hit.setPointerCapture(e.pointerId);

      moveFocus(e, box, false);

    });

    hit.addEventListener('pointermove', function (e) {

      if (!state.dragging) return;

      moveFocus(e, box, false);

    });

    hit.addEventListener('pointerup', function (e) {

      if (state.dragging) moveFocus(e, box, true); // season deposits at stop

      state.dragging = false;

    });

    hit.addEventListener('dblclick', function () {

      state.aperture = state.aperture >= 0.55 ? 0.28 : 0.88;

      depositLayer(1);

      slider.value = String(Math.round(state.aperture * 100));

      applyVars(box);

      broadcastFocus();

    });



    window.addEventListener('gaia-null', function (ev) {

      if (!ev.detail || !fr || !fr.contentWindow) return;

      try {

        fr.contentWindow.postMessage({

          type: 'origin', lat: ev.detail.lat, lon: ev.detail.lon, source: 'hud-aperture', at: Date.now()

        }, '*');

      } catch (_) {}

    });



    window.addEventListener('message', function (ev) {

      let d = ev.data;

      if (!d || d.type !== 'focus') return;

      if (typeof d.x === 'number') state.focusX = d.x;

      if (typeof d.y === 'number') state.focusY = d.y;

      if (typeof d.aperture === 'number') state.aperture = d.aperture;

      applyVars(box);

    });



    window.addEventListener('resize', function () { applyVars(box); });



    document.documentElement.dataset.apertureCross = '1';

    document.documentElement.dataset.trueLocal = '1';

    // HUD declares first · reciprocal ask

    applyDeclaration(box, senseDeclaration());

    try {

      document.documentElement.dataset.hudDeclared = '1';

      document.documentElement.setAttribute('data-accept-ch', 'Sec-CH-UA-Platform, Sec-CH-UA');

    } catch (_) {}

    broadcastFocus();

    if (!(box as any)._clockTimer) {

      (box as any)._clockTimer = setInterval(function () {

        if (!document.getElementById('hud-aperture-cross')) {

          clearInterval((box as any)._clockTimer);

          return;

        }

        applyVars(box);

      }, 1000);

    }

    return box;

  }



  function moveFocus(e, box, deposit) {

    let r = box.getBoundingClientRect();

    state.focusX = Math.max(0.05, Math.min(0.95, (e.clientX - r.left) / r.width));

    state.focusY = Math.max(0.05, Math.min(0.95, (e.clientY - r.top) / r.height));

    // reef deposit at focus *stop* — seasons accumulate, fab does not spray

    if (deposit) depositLayer(1);

    applyVars(box);

    broadcastFocus();

  }



  function mountIntoRgbHost() {

    let host = document.getElementById('hud-rgb-host');

    if (!host) return null;

    if (!document.getElementById('hud-shared-sphere') && window.GaiaSharedSphere) {

      window.GaiaSharedSphere.mountIntoRgbHost();

    }

    return mount(host);

  }



  function boot() {

    let q = new URLSearchParams(location.search);

    let want = q.get('aperture') === '1' || q.get('cross') === '1' || q.get('steam') === '1' ||

      q.get('mode') === 'rgb' || document.getElementById('pi-compose') ||

      document.documentElement.dataset.sharedSphere === '1';

    if (!want) return;

    let n = 0, t = setInterval(function () {

      if (document.getElementById('hud-rgb-host')) {

        clearInterval(t);

        mountIntoRgbHost();

      } else if (++n > 40) clearInterval(t);

    }, 100);

    window.addEventListener('gaia-rgb-planes', function (ev) {

      if (ev.detail && ev.detail.on) setTimeout(mountIntoRgbHost, 80);

    });

  }



  window.addEventListener('gaia-body-origin', function () {

    try {

      if (window.GaiaBodyOrigin && window.GaiaBodyOrigin.fpEmbed) state.fpUrl = window.GaiaBodyOrigin.fpEmbed();

      let fp = document.getElementById('ap-fp-frame');

      if (fp && /127\.0\.0\.1|localhost/i.test(fp.src||'')) fp.src = state.fpUrl + (state.fpUrl.indexOf('?')>=0?'&':'?') + '_unify=2';

    } catch (_) {}

  });

const api = {
  v: 12,
  rna: true,
  law: LAW,
  bang: BANG,
  equals: EQUALS,
  accum: ACCUM,
  time: TIME,
  membranes: MEMBRANES,
  declare: DECLARE,
  tiers: TIERS,
  state,
  mount,
  mountIntoRgbHost,
  boot,
  depositLayer,
  clockFaces,
  setTier,
  senseDeclaration,
  applyDeclaration,
  frame: "L",
  key: "=",
  image: 1,
  mold: "loam",
  invert: true,
  rotate: 180,
  hinge: "null",
  operator: "!",
  arc: "gamma-half-pi",
  mode: "accumulate",
  clocks: { user: 0, artisan: 1, human: null as null },
  nesting: "Tier N cannot observe N+1",
  ethic: "accept any declaration · notice silence · handshake≠gate",
  stack: STACK_LAW,
  legacyGlobal: "GaiaApertureCross",
};
register("hud-aperture-cross", api);
(window as unknown as Record<string, unknown>).GaiaApertureCross = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();
export { api as hudApertureCross };
