/**
 * nestgate-hud-bridge.js
 * Unifies https://nestgate.io, https://nestgate.io/chipmunk, and https://hud.primals.eco
 *
 * 1. Tries all 8 NestGate Body Layers (skin, head, brain, heart, guts, metabolism, muscle, ground)
 *    with cis (inward) + trans (outward) faces, live corona rings, and nestgate.io/chipmunk into hud.primals.eco.
 * 2. Implements the ? / ?? / ??? Hook Grammar for buttons and toggles:
 *      ?   = 1D Button / Single-Action / Pulse-Wake Hook (pulls hook-keys.js, wakes organ disc)
 *      ??  = 2D Bi-State Toggle / Cis↔Trans Klein Fold Hook (toggles sort, panel, or Klein inversion)
 *      ??? = 3D Deep 3-State Cycle Hook (asleep → see [round bubble] → touch [φ 38.2% pane] + GA evolve)
 * 3. Implements the O (O / ○ / ◉ / ◯) Circle Hook:
 *      Hooks active Cron Rings (temporal.active_cron_rings + base-12 + Beat/Breath epoch)
 *      AND expanding circular bubbles (.ng-bubble --z:1→2.75, #irreducible, #guess-bubble, bubble-pop.js).
 */
(function (global) {
  'use strict';

  var LAYER_META = [
    { id: 'skin',       idx: 1, color: '#5aad72', cisLabel: 'chipmunk · signal',  transLabel: 'outer · ghost · painting' },
    { id: 'head',       idx: 2, color: '#ff8c6b', cisLabel: 'senses · eyes · ear', transLabel: 'space deck · mouth' },
    { id: 'brain',      idx: 3, color: '#9b7ed4', cisLabel: 'neurons · cortex',    transLabel: 'klein triad · fold' },
    { id: 'heart',      idx: 4, color: '#e056fd', cisLabel: 'pulse · big band',    transLabel: 'polaris · north star' },
    { id: 'guts',       idx: 5, color: '#ffd93d', cisLabel: 'reedit · intake',     transLabel: 'cis◉trans hub · tract' },
    { id: 'metabolism', idx: 6, color: '#f0883e', cisLabel: 'cron rings · O',      transLabel: 'beats+breaths HOTP' },
    { id: 'muscle',     idx: 7, color: '#d45b5b', cisLabel: 'neural APU · 17 rust', transLabel: 'spacedock · models' },
    { id: 'ground',     idx: 8, color: '#58a6ff', cisLabel: 'earth · seismic',     transLabel: 'terra 1.00 · mesh' }
  ];

  // Every NestGate organ + chipmunk + Big Band + biomeOS Neural APU sorted onto the 8 rings
  var ORGANS = [
    { id: 'chipmunk', label: 'chipmunk',   say: 'membrane sorter & entity deck (nestgate.io/chipmunk)', layer: 'skin',       face: 'cis',   url: '/chipmunk',           hook: '??' },
    { id: 'signal',   label: 'signal',     say: 'observatory: what touches the membrane',              layer: 'skin',       face: 'cis',   url: '/signal',             hook: '?' },
    { id: 'outer',    label: 'outer face', say: 'the face the houses show (out.nestgate.io)',          layer: 'skin',       face: 'trans', url: '/outer-face',         hook: '??' },
    { id: 'ghost',    label: 'ghost',      say: 'the thin veil over any face',                         layer: 'skin',       face: 'trans', url: '/ghost',              hook: '?' },
    { id: 'senses',   label: 'all senses', say: 'every sense at once (in.nestgate.io / hud)',          layer: 'head',       face: 'cis',   url: '/senses',             hook: '???' },
    { id: 'windows',  label: 'windows',    say: 'observation windows: the eyes',                       layer: 'head',       face: 'cis',   url: '/spacedeck',          hook: '?' },
    { id: 'room',     label: 'room face',  say: 'the ear in the room',                                 layer: 'head',       face: 'cis',   url: '/static/tv-face.html', hook: '?' },
    { id: 'deck',     label: 'space deck', say: 'the mouth & command bridge',                          layer: 'head',       face: 'trans', url: '/static/deck.html',   hook: '??' },
    { id: 'neurons',  label: 'neurons',    say: 'inbox · boot · notes · synapse wire',                 layer: 'brain',      face: 'cis',   url: '/neural',             hook: '?' },
    { id: 'klein',    label: 'klein',      say: 'sensation: the klein triad //\\\\ fold',              layer: 'brain',      face: 'trans', url: '/static/klein.html',  hook: '??' },
    { id: 'bigband',  label: 'big band',   say: 'rapping chipmunk · 6-VPS GA sorter · beat/breath OTP', layer: 'heart',     face: 'cis',   url: '/chipmunk-song-live.html', hook: '???' },
    { id: 'polaris',  label: 'polaris',    say: 'north star: heartbeat, compute, tissues',             layer: 'heart',      face: 'trans', url: '/polaris',            hook: '?' },
    { id: 'reedit',   label: 'reedit',     say: 'fermented RSS/science/code/legal bolus',              layer: 'guts',       face: 'cis',   url: '/reedit',             hook: '?' },
    { id: 'hub',      label: 'cis◉trans',  say: 'the tract: what came in, where it goes',              layer: 'guts',       face: 'trans', url: '/static/hub.html',    hook: '???' },
    { id: 'crons',    label: 'cron · O',   say: 'active cron rings, base-12 sexagesimal & φ phase',    layer: 'metabolism', face: 'cis',   url: '/nestgate#layers',    hook: 'O' },
    { id: 'hotp',     label: 'beat·breath', say: 'RFC 4226 Beat+Breath OsRng-whitened OTP gate',       layer: 'metabolism', face: 'trans', url: '/chipmunk-song-live.html', hook: 'O' },
    { id: 'apu',      label: 'neural APU', say: 'biomeOS Neural APU → 17 Rust primals (quorum 13)',    layer: 'muscle',     face: 'cis',   url: '/neural',             hook: '???' },
    { id: 'dock',     label: 'space dock', say: 'the gallery: models & what the hands made',           layer: 'muscle',     face: 'trans', url: '/spacedock',          hook: '??' },
    { id: 'earth',    label: 'earth',      say: 'seismic quakes, ISS orbit & solar wind',              layer: 'ground',     face: 'cis',   url: '/static/atlas.html',  hook: 'O' },
    { id: 'terra',    label: 'terra 1.00', say: 'core 1.00 / .55 / .19 & MERCATOR house mesh',         layer: 'ground',     face: 'trans', url: '/nestgate',           hook: 'O' }
  ];

  // Canonical 7 Cron Rings hooked by `O`
  var CRON_RING_DEFS = [
    { id: 'r0-pulse',   ring: 0, period: '1s',    label: 'lub-DUB heartbeat', color: '#e056fd' },
    { id: 'r1-breath',  ring: 1, period: '4b',    label: 'lung breath step',  color: '#f778ba' },
    { id: 'r2-pi',      ring: 2, period: 'π min', label: 'squirrel π scan',   color: '#5aad72' },
    { id: 'r3-phi',     ring: 3, period: 'φ hr',  label: 'golden phase',      color: '#ffd93d' },
    { id: 'r4-reedit',  ring: 4, period: '15m',   label: 'reedit bolus',      color: '#f0883e' },
    { id: 'r5-braid',   ring: 5, period: '1h',    label: 'sweetGrass braid',  color: '#9b7ed4' },
    { id: 'r6-sidereal',ring: 6, period: '23h56m',label: 'sidereal sky',      color: '#58a6ff' }
  ];

  var state = {
    klein: false,
    unrolled: false,
    organState: {}, // id -> 0 (asleep), 1 (see: live expanding circle), 2 (touch: φ minor pane)
    foldedLayers: {},
    activeCronRings: [0, 1, 2],
    sexagesimal: '—',
    goldenPhase: '0.618',
    beats: 0,
    breaths: 0,
    bpm: 102,
    toggleMap: {},
    circleDrawerOpen: false
  };

  ORGANS.forEach(function (o) { state.organState[o.id] = 0; });
  state.organState.chipmunk = 1; // chipmunk awake on the membrane by default

  function byId(id) { return document.getElementById(id); }

  function resolveOrganUrl(url) {
    var host = global.location.hostname || '';
    var folded = /^hud\./.test(host) || host === 'in.nestgate.io';
    if (folded && url.charAt(0) === '/' && url.indexOf('/static/') !== 0 && url.indexOf('/js/') !== 0) {
      return '//primals.eco' + url;
    }
    return url;
  }

  function syncOutToGaiaOne(hookEvt) {
    if (!global.gaiaOne || !global.gaiaOne.set) return;
    var woken = ORGANS.filter(function (o) { return state.organState[o.id] > 0; }).map(function (o) { return o.id; });
    var front = null;
    ORGANS.forEach(function (o) { if (state.organState[o.id] === 2) front = o.id; });
    var payload = {
      klein: state.klein,
      woken: woken,
      front: front,
      crons: state.activeCronRings.map(String)
    };
    if (hookEvt) payload.hook = hookEvt;
    global.gaiaOne.set(payload);
  }

  // =========================================================================
  // THE ? / ?? / ??? / O HOOK ENGINE
  // =========================================================================
  function pullHook(mark, target, opts) {
    opts = opts || {};
    var norm = String(mark || '?').trim();
    if (norm === '○' || norm === '◉' || norm === '◯' || norm === '0') norm = 'O';
    var organ = ORGANS.find(function (o) { return o.id === target || o.layer === target; }) || ORGANS[0];
    var ts = Date.now();

    // Forward into hook-keys.js if loaded on hud.primals.eco
    if (global._hooks && typeof global._hooks.call === 'function' && norm.charAt(0) === '?') {
      try {
        global._hooks.call({ hooks: norm.split(''), body: target || organ.id, raw: norm + ' ' + (target || organ.id) }, 'human');
      } catch (_) {}
    }

    if (norm === '?') {
      // 1-MARK HOOK: Button / 1D immediate pulse + wake organ circle on corona
      if (state.organState[organ.id] === 0) state.organState[organ.id] = 1;
      announceHook('? button hook → woke ' + organ.label + ' on ' + organ.layer + ' (' + organ.face + ')', '#58a6ff');
    } else if (norm === '??') {
      // 2-MARK HOOK: Bi-state toggle + Cis↔Trans Klein fold
      var key = target || 'klein';
      state.toggleMap[key] = !state.toggleMap[key];
      if (key === 'klein' || opts.foldKlein) {
        state.klein = !state.klein;
      } else {
        state.organState[organ.id] = state.organState[organ.id] ? 0 : 1;
      }
      if (opts.buttonEl) {
        opts.buttonEl.setAttribute('aria-pressed', state.toggleMap[key] ? 'true' : 'false');
        opts.buttonEl.classList.toggle('ng-hook-on', !!state.toggleMap[key]);
      }
      announceHook('?? toggle hook → ' + key + ' ' + (state.toggleMap[key] ? 'ON (folded)' : 'OFF (upright)'), '#bc8cff');
    } else if (norm === '???') {
      // 3-MARK HOOK: Deep 3-state cycle (0 asleep → 1 round bubble → 2 φ 38.2% minor pane) + Big Band GA sort
      var nextState = ((state.organState[organ.id] || 0) + 1) % 3;
      if (nextState === 2) {
        ORGANS.forEach(function (o) { if (o.id !== organ.id && state.organState[o.id] === 2) state.organState[o.id] = 1; });
      }
      state.organState[organ.id] = nextState;
      if (global.ChipmunkBigBandHUD && global._ngBigBandSynth) {
        try { global._ngBigBandSynth.evolveNow(); } catch (_) {}
      }
      var modeNames = ['asleep', 'see (live bubble)', 'touch (φ 38.2% pane)'];
      announceHook('??? deep hook → ' + organ.label + ' → ' + modeNames[nextState], '#3fb950');
    } else if (norm === 'O') {
      // O CIRCLE HOOK: Hooks active Cron Rings + Expanding Bubbles (nestgate.io discs / bubble-pop / irreducible)
      if (target === 'pop' && global._bubblePop && typeof global._bubblePop.activate === 'function') {
        global._bubblePop.activate();
      } else if (target === 'irreducible') {
        var irr = byId('irreducible');
        if (irr) irr.style.display = irr.style.display === 'none' ? 'block' : 'none';
      } else {
        state.circleDrawerOpen = !state.circleDrawerOpen;
        var drawer = byId('ng-circle-drawer');
        if (drawer) drawer.classList.toggle('open', state.circleDrawerOpen);
      }
      announceHook('O circle hook → cron rings [' + state.activeCronRings.join(',') + '] · bubbles ' + (state.circleDrawerOpen ? 'EXPANDED' : 'DOCKED'), '#ffd93d');
    }

    renderAll();
    syncOutToGaiaOne({ mark: norm, target: target || organ.id, layer: organ.layer, mode: String(state.organState[organ.id] || 0), ts: ts });
    return state;
  }

  function announceHook(text, color) {
    var toast = byId('ng-hook-toast');
    if (toast) {
      toast.textContent = text;
      toast.style.borderColor = color || '#5aad72';
      toast.style.color = color || '#e6edf3';
      toast.classList.add('show');
      clearTimeout(toast._t);
      toast._t = setTimeout(function () { toast.classList.remove('show'); }, 3200);
    }
    var log = byId('log');
    if (log) {
      var d = document.createElement('div');
      d.className = 'entry';
      d.innerHTML = '<div class="who chipmunk">hook</div><div class="msg" style="color:' + (color || '#5aad72') + '">' + text + '</div>';
      log.prepend(d);
    }
  }

  // =========================================================================
  // LIVE AMOEBA / PULSE / CRON RING POLLER
  // =========================================================================
  function pollOrganism() {
    fetch('/amoeba')
      .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
      .then(function (d) {
        var t = d.temporal || {};
        var p = d.pulse || {};
        var h = p.heart || {};
        var l = p.lung || {};
        if (Array.isArray(t.active_cron_rings) && t.active_cron_rings.length) {
          state.activeCronRings = t.active_cron_rings;
        }
        if (t.sexagesimal) state.sexagesimal = t.sexagesimal;
        if (t.golden_phase != null) state.goldenPhase = String(t.golden_phase);
        state.beats = h.total_beats || p.total_beats || state.beats + 4;
        state.breaths = l.total_breaths || p.total_breaths || Math.floor(state.beats / 4);
        state.bpm = +(h.bpm || p.bpm || state.bpm).toFixed(1);
        renderCronDrawer();
        syncOutToGaiaOne();
      })
      .catch(function () {
        // Organic local fallback when offline/static: rotate cron phase with beats & breaths
        state.beats += 4;
        state.breaths += 1;
        var step = Math.floor(state.beats / 4) % 7;
        state.activeCronRings = [0, 1, step];
        renderCronDrawer();
      });
  }

  // =========================================================================
  // STYLES & UI SURFACES (8-Layer Corona + Unrolled Board + O Cron Bubble Drawer + φ Minor Pane)
  // =========================================================================
  function injectStyles() {
    if (byId('ng-bridge-styles')) return;
    var st = document.createElement('style');
    st.id = 'ng-bridge-styles';
    st.textContent = [
      '.ng-hook-strip{display:inline-flex;align-items:center;gap:4px;margin-left:4px;flex-wrap:wrap}',
      '.ng-hk-btn{font:700 10px "JetBrains Mono",ui-monospace,monospace;padding:2px 8px;border-radius:999px;border:1px solid #2a3444;background:#0e131b;color:#c9d1d9;cursor:pointer;transition:all .16s;line-height:1.4}',
      '.ng-hk-btn:hover{transform:translateY(-1px);border-color:#58a6ff;color:#fff}',
      '.ng-hk-btn[data-hk="?"]{border-color:rgba(88,166,255,.45);color:#58a6ff}',
      '.ng-hk-btn[data-hk="??"]{border-color:rgba(188,140,255,.45);color:#bc8cff}',
      '.ng-hk-btn[data-hk="???"]{border-color:rgba(63,185,80,.45);color:#3fb950}',
      '.ng-hk-btn[data-hk="O"]{border-color:rgba(255,217,61,.55);color:#ffd93d}',
      '.ng-hk-btn.active,.ng-hook-on{background:rgba(90,173,114,.24)!important;box-shadow:0 0 12px rgba(90,173,114,.35)}',
      '#ng-hook-toast{position:fixed;top:58px;right:14px;z-index:9600;background:rgba(10,14,20,.94);border:1px solid #5aad72;border-radius:999px;padding:5px 13px;font:11px "JetBrains Mono",monospace;color:#e6edf3;pointer-events:none;opacity:0;transform:translateY(-6px);transition:all .2s}',
      '#ng-hook-toast.show{opacity:1;transform:translateY(0)}',
      /* O Circle Cron & Expanding Bubble Drawer */
      '#ng-circle-drawer{position:fixed;right:14px;bottom:52px;z-index:9300;width:min(420px,94vw);background:rgba(10,13,19,.96);border:1px solid rgba(255,217,61,.4);border-radius:16px;padding:12px 14px;color:#e6edf3;font:11px "JetBrains Mono",monospace;box-shadow:0 18px 50px rgba(0,0,0,.7);display:none;backdrop-filter:blur(12px)}',
      '#ng-circle-drawer.open{display:block}',
      '.ng-cron-rings{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}',
      '.ng-cron-pill{display:inline-flex;align-items:center;gap:5px;padding:3px 9px;border-radius:999px;border:1px solid #222a36;background:#0d1117;font-size:9.5px;color:#8b949e;cursor:pointer;transition:all .2s}',
      '.ng-cron-pill.lit{color:#fff;border-color:var(--cc,#ffd93d);box-shadow:0 0 12px color-mix(in srgb,var(--cc,#ffd93d) 40%,transparent);transform:scale(1.05)}',
      '.ng-bubble-strip{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;align-items:center}',
      '.ng-mini-bubble{width:46px;height:46px;border-radius:50%;border:1.5px solid var(--lc,#5aad72);background:#0b0f16;color:var(--lc,#5aad72);display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:8px;cursor:pointer;transition:transform .28s cubic-bezier(.2,.9,.3,1),box-shadow .25s;text-align:center;padding:2px}',
      '.ng-mini-bubble:hover,.ng-mini-bubble.awake{transform:scale(1.26);z-index:4;box-shadow:0 0 18px color-mix(in srgb,var(--lc,#5aad72) 45%,transparent);background:#111923}',
      /* Full NestGate 8-Layer Viewpoint inside hud.primals.eco */
      '#hud-nestgate-layers{padding:12px;color:#e0dcd6;font-family:"JetBrains Mono","Courier New",monospace}',
      '.ng-toolbar{display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:space-between;margin-bottom:10px;padding:8px 10px;background:#0d1117;border:1px solid #1e2633;border-radius:8px}',
      '.ng-corona-wrap{display:grid;grid-template-columns:minmax(290px,460px) 1fr;gap:14px;align-items:start}',
      '@media(max-width:900px){.ng-corona-wrap{grid-template-columns:1fr}}',
      '.ng-stage{position:relative;width:100%;aspect-ratio:1;max-width:460px;margin:0 auto}',
      '.ng-stage svg{width:100%;height:100%;display:block;overflow:visible}',
      '.ng-discs{position:absolute;inset:0;pointer-events:none}',
      '.ng-bubble{--z:1;position:absolute;left:calc(var(--x) - var(--d)*var(--z)/2);top:calc(var(--y) - var(--d)*var(--z)/2);width:calc(var(--d)*var(--z));aspect-ratio:1;border-radius:50%;overflow:hidden;pointer-events:auto;cursor:pointer;background:#0d1117;border:1.5px solid var(--lc,#5aad72);color:var(--lc,#5aad72);font:8.5px/1.15 "JetBrains Mono",monospace;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;transition:left .45s ease,top .45s ease,width .45s cubic-bezier(.2,.9,.3,1),box-shadow .3s}',
      '.ng-bubble:hover,.ng-bubble:focus-visible{--z:2.35;z-index:20;box-shadow:0 0 24px rgba(90,173,114,.4)}',
      '.ng-bubble.see{background:#05070c;box-shadow:0 0 14px color-mix(in srgb,var(--lc) 45%,transparent)}',
      '.ng-bubble.touch{--z:2.6;z-index:25;border-width:2.5px}',
      '.ng-bubble iframe{position:absolute;left:0;top:0;width:1280px;height:800px;border:0;transform-origin:0 0;transform:scale(.055);pointer-events:none;opacity:.92}',
      '.ng-bubble .hk-tag{font-size:7px;opacity:.75;color:#e6edf3}',
      '.ng-board{display:grid;grid-template-columns:1fr 1fr;gap:6px}',
      '@media(max-width:560px){.ng-board{grid-template-columns:1fr}}',
      '.ng-face-card{background:#0d1117;border:1px solid #1e2430;border-left:3px solid var(--lc,#5aad72);border-radius:6px;padding:7px 9px}',
      '.ng-face-card.trans{border-left:1px solid #1e2430;border-right:3px solid var(--lc,#5aad72)}',
      '.ng-face-head{display:flex;justify-content:space-between;font-size:9.5px;text-transform:uppercase;letter-spacing:.1em;color:#8b949e;margin-bottom:5px}',
      '.ng-organ-chip{display:inline-flex;align-items:center;gap:4px;margin:2px 3px 2px 0;padding:2px 8px;border-radius:999px;border:1px solid #252d3a;background:#121720;color:#c9d1d9;font:9.5px "JetBrains Mono",monospace;cursor:pointer}',
      '.ng-organ-chip.awake{border-color:var(--lc);color:var(--lc);background:rgba(90,173,114,.1)}',
      /* φ 38.2% Minor Pane when an organ bubble is expanded to state 2 (touch) */
      '#ng-phi-pane{position:fixed;top:0;right:0;width:min(38.2vw,540px);height:100vh;z-index:9400;background:#08090b;border-left:2px solid #5aad72;display:none;flex-direction:column;box-shadow:-16px 0 48px rgba(0,0,0,.75)}',
      '#ng-phi-pane.open{display:flex}',
      '#ng-phi-head{display:flex;align-items:center;justify-content:space-between;padding:6px 10px;background:#0d1117;border-bottom:1px solid #1e2228;font:10px "JetBrains Mono",monospace;color:#8b949e}',
      '#ng-phi-frame{flex:1;width:100%;border:0;background:#08090b}'
    ].join('\n');
    document.head.appendChild(st);
  }

  function ensureGlobalChrome() {
    injectStyles();

    if (!byId('ng-hook-toast')) {
      var toast = document.createElement('div');
      toast.id = 'ng-hook-toast';
      document.body.appendChild(toast);
    }

    if (!byId('ng-phi-pane')) {
      var pane = document.createElement('aside');
      pane.id = 'ng-phi-pane';
      pane.setAttribute('aria-label', 'NestGate φ 38.2% Organ Bubble Pane');
      pane.innerHTML =
        '<div id="ng-phi-head">' +
          '<span id="ng-phi-title">φ 38.2% · organ bubble</span>' +
          '<div style="display:flex;gap:6px">' +
            '<a id="ng-phi-ext" href="/nestgate" target="_blank" rel="noopener" style="color:#58a6ff;text-decoration:none">↗ open</a>' +
            '<button type="button" id="ng-phi-close" style="background:#161b22;border:1px solid #30363d;color:#e6edf3;border-radius:6px;padding:1px 8px;cursor:pointer;font:inherit">Esc ×</button>' +
          '</div>' +
        '</div>' +
        '<iframe id="ng-phi-frame" title="Expanded NestGate Organ Bubble" src="about:blank"></iframe>';
      document.body.appendChild(pane);
      byId('ng-phi-close').onclick = function () {
        ORGANS.forEach(function (o) { if (state.organState[o.id] === 2) state.organState[o.id] = 1; });
        renderAll();
        syncOutToGaiaOne();
      };
    }

    if (!byId('ng-circle-drawer')) {
      var dr = document.createElement('div');
      dr.id = 'ng-circle-drawer';
      dr.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">' +
          '<span style="color:#ffd93d;font-weight:700">◯ CRON RINGS &amp; EXPANDING BUBBLES (O HOOK)</span>' +
          '<button type="button" id="ng-drawer-close" style="background:none;border:0;color:#8b949e;cursor:pointer;font-size:14px">×</button>' +
        '</div>' +
        '<div style="font-size:9.5px;color:#8b949e" id="ng-cron-meta">sexagesimal — · φ — · beats 0 · breaths 0</div>' +
        '<div class="ng-cron-rings" id="ng-cron-list"></div>' +
        '<div style="font-size:9px;color:#6e7681;margin-top:4px">EXPANDING NESTGATE LAYER BUBBLES (hover grows · click wakes · 2nd click opens φ pane):</div>' +
        '<div class="ng-bubble-strip" id="ng-drawer-bubbles"></div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px">' +
          '<button type="button" class="ng-hk-btn" data-hk="O" id="ng-trig-pop">◯ Bubble Pop (n-gon → π)</button>' +
          '<button type="button" class="ng-hk-btn" data-hk="??" id="ng-trig-klein">?? Invert Klein (cis↔trans)</button>' +
          '<button type="button" class="ng-hk-btn" data-hk="???" id="ng-trig-layers">??? Open All 8 Layers</button>' +
          '<a href="/chipmunk" class="ng-hk-btn" style="text-decoration:none;color:#5aad72;border-color:#5aad72">🐿️ /chipmunk</a>' +
        '</div>';
      document.body.appendChild(dr);
      byId('ng-drawer-close').onclick = function () {
        state.circleDrawerOpen = false;
        dr.classList.remove('open');
      };
      byId('ng-trig-pop').onclick = function () { pullHook('O', 'pop'); };
      byId('ng-trig-klein').onclick = function () { pullHook('??', 'klein', { foldKlein: true }); };
      byId('ng-trig-layers').onclick = function () {
        if (global.hudOne && typeof global.hudOne.show === 'function') global.hudOne.show('layers');
        state.circleDrawerOpen = false;
        dr.classList.remove('open');
      };
    }

    // Mount Hook Strip into #hud-one top bar on hud.primals.eco (senses.html)
    var hudBar = byId('hud-one');
    if (hudBar && !byId('ng-topbar-hooks')) {
      var strip = document.createElement('span');
      strip.id = 'ng-topbar-hooks';
      strip.className = 'ng-hook-strip';
      strip.innerHTML =
        '<button type="button" class="ng-hk-btn" data-hk="?" title="? Hook — 1D Button/Pulse: wake organ &amp; pull hook-keys">?</button>' +
        '<button type="button" class="ng-hk-btn" data-hk="??" title="?? Hook — 2D Toggle: flip cis↔trans Klein fold &amp; sort">??</button>' +
        '<button type="button" class="ng-hk-btn" data-hk="???" title="??? Hook — 3D Deep: cycle φ bubble pane &amp; evolve Big Band GA">???</button>' +
        '<button type="button" class="ng-hk-btn" data-hk="O" title="O Hook — Active Cron Rings &amp; Expanding NestGate Bubbles">O · crons</button>' +
        '<button type="button" class="ng-hk-btn" id="ng-bigband-pill" title="Rapping Chipmunk &amp; 6-VPS Sovereign Big Band (Beat+Breath OTP)" style="border-color:rgba(63,185,80,.55);color:#56d364">🐿️🎤 band</button>';
      var tabs = byId('hud-tabs');
      if (tabs) hudBar.insertBefore(strip, tabs);
      else hudBar.appendChild(strip);

      var btns = strip.querySelectorAll('button[data-hk]');
      btns[0].onclick = function () { pullHook('?', 'chipmunk', { buttonEl: this }); };
      btns[1].onclick = function () { pullHook('??', 'klein', { foldKlein: true, buttonEl: this }); };
      btns[2].onclick = function () {
        if (global.hudOne && typeof global.hudOne.show === 'function') global.hudOne.show('layers');
        pullHook('???', 'bigband', { buttonEl: this });
      };
      btns[3].onclick = function () { pullHook('O', 'crons', { buttonEl: this }); };
      byId('ng-bigband-pill').onclick = function () {
        if (global.ChipmunkBigBandHUD) {
          var bd = byId('cb-portal-backdrop');
          if (bd) bd.classList.remove('cb-docked');
          else global._ngBigBandSynth = global.ChipmunkBigBandHUD.mountEntryPortal();
        } else {
          pullHook('???', 'bigband');
        }
      };
    }
  }

  // =========================================================================
  // FULL 8-LAYER NESTGATE CORONA + CIS/TRANS BOARD SECTION FOR hud.primals.eco
  // =========================================================================
  function buildHudLayersSection() {
    var sec = byId('hud-nestgate-layers');
    if (!sec) return;
    sec.innerHTML =
      '<div class="ng-toolbar">' +
        '<div>' +
          '<strong style="color:#5aad72">nestgate.io //\\\\ 8-LAYER KLEIN BODY &amp; CHIPMUNK CORONA</strong> ' +
          '<span style="font-size:10px;color:#8b949e" id="ng-corona-status">cis · in | terra 1.00 | trans · out</span>' +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:5px">' +
          '<button type="button" class="ng-hk-btn" data-hk="?" id="ng-wake-all">? wake all</button>' +
          '<button type="button" class="ng-hk-btn" id="ng-sleep-all">sleep</button>' +
          '<button type="button" class="ng-hk-btn" data-hk="??" id="ng-invert-btn">?? invert · klein</button>' +
          '<button type="button" class="ng-hk-btn" data-hk="O" id="ng-crons-btn">O cron rings</button>' +
          '<a href="/chipmunk" class="ng-hk-btn" style="text-decoration:none;color:#56d364;border-color:#56d364">🐿️ nestgate.io/chipmunk</a>' +
          '<a href="/chipmunk-song-live.html" class="ng-hk-btn" style="text-decoration:none;color:#39d3f5;border-color:#39d3f5">🎺 Big Band OTP Studio</a>' +
        '</div>' +
      '</div>' +
      '<div class="ng-corona-wrap">' +
        '<div class="ng-stage" id="ng-stage">' +
          '<svg viewBox="0 0 1000 1000" id="ng-corona-svg" aria-label="8 NestGate layers, cron rings, and expanding organ bubbles"></svg>' +
          '<div class="ng-discs" id="ng-discs"></div>' +
        '</div>' +
        '<div class="ng-board" id="ng-board"></div>' +
      '</div>';

    byId('ng-wake-all').onclick = function () {
      ORGANS.forEach(function (o) { if (!state.organState[o.id]) state.organState[o.id] = 1; });
      pullHook('?', 'chipmunk');
    };
    byId('ng-sleep-all').onclick = function () {
      ORGANS.forEach(function (o) { state.organState[o.id] = 0; });
      renderAll();
      syncOutToGaiaOne();
    };
    byId('ng-invert-btn').onclick = function () {
      pullHook('??', 'klein', { foldKlein: true, buttonEl: this });
    };
    byId('ng-crons-btn').onclick = function () {
      pullHook('O', 'crons', { buttonEl: this });
    };
  }

  function renderCoronaAndBoard() {
    var svgEl = byId('ng-corona-svg');
    var discsEl = byId('ng-discs');
    var boardEl = byId('ng-board');
    if (!svgEl || !discsEl || !boardEl) return;

    var C = 500;
    var cisLeft = !state.klein;
    var parts = [];
    // Cis / Trans hemispheres
    parts.push('<path d="M500,26 A474,474 0 0 0 500,974 Z" fill="' + (cisLeft ? '#00bfa5' : '#ff9100') + '" fill-opacity="0.045"/>');
    parts.push('<path d="M500,26 A474,474 0 0 1 500,974 Z" fill="' + (cisLeft ? '#ff9100' : '#00bfa5') + '" fill-opacity="0.045"/>');
    parts.push('<text x="20" y="34" fill="' + (cisLeft ? '#00bfa5' : '#ff9100') + '" font-size="18" font-family="monospace">' + (cisLeft ? 'cis · in' : 'trans · out') + '</text>');
    parts.push('<text x="980" y="34" text-anchor="end" fill="' + (cisLeft ? '#ff9100' : '#00bfa5') + '" font-size="18" font-family="monospace">' + (cisLeft ? 'out · trans' : 'in · cis') + '</text>');

    // 8 Layer Rings
    var ordered = state.klein ? LAYER_META.slice().reverse() : LAYER_META;
    var ringRadiusByLayer = {};
    ordered.forEach(function (L, i) {
      var r = 135 + i * 42;
      ringRadiusByLayer[L.id] = r;
      var anyAwake = ORGANS.some(function (o) { return o.layer === L.id && state.organState[o.id] > 0; });
      parts.push('<circle cx="500" cy="500" r="' + r + '" fill="none" stroke="' + L.color + '" stroke-opacity="' + (anyAwake ? '0.82' : '0.28') + '" stroke-width="' + (anyAwake ? '2.4' : '1.3') + '"/>');
      parts.push('<text x="500" y="' + (500 - r + 13) + '" text-anchor="middle" fill="' + L.color + '" font-size="14" font-family="monospace">' + L.id + '</text>');
    });

    // Outer Active Cron Ring (O Hook)
    var cronR = 478;
    parts.push('<circle cx="500" cy="500" r="' + cronR + '" fill="none" stroke="#ffd93d" stroke-opacity="0.35" stroke-dasharray="4 6"/>');
    CRON_RING_DEFS.forEach(function (cr, idx) {
      var ang = (idx / CRON_RING_DEFS.length) * Math.PI * 2 - Math.PI / 2;
      var cx = C + Math.cos(ang) * cronR;
      var cy = C + Math.sin(ang) * cronR;
      var isLit = state.activeCronRings.indexOf(cr.ring) >= 0;
      parts.push('<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + (isLit ? 11 : 6) + '" fill="' + cr.color + '" fill-opacity="' + (isLit ? '0.95' : '0.3') + '"><title>O cron ring ' + cr.ring + ': ' + cr.label + ' (' + cr.period + ')</title></circle>');
    });

    // Terra 1.00 / .55 / .19 Core at centre
    parts.push('<circle cx="500" cy="500" r="88" fill="#143a66" fill-opacity="0.55" stroke="#5aad72" stroke-width="2.2"/>');
    parts.push('<circle cx="500" cy="500" r="48" fill="none" stroke="#d4af37" stroke-opacity="0.7" stroke-width="1.8"/>');
    parts.push('<circle cx="500" cy="500" r="17" fill="none" stroke="#d4af37" stroke-opacity="0.85" stroke-width="1.8"/>');
    parts.push('<text x="500" y="505" text-anchor="middle" fill="#e8f6ee" font-size="16" font-family="monospace">terra 1.00</text>');
    svgEl.innerHTML = parts.join('');

    // Expanding Organ Bubbles (.ng-bubble) on each ring
    ['cis', 'trans'].forEach(function (face) {
      var list = ORGANS.filter(function (o) { return o.face === face; });
      var side = (face === 'cis') !== state.klein ? -1 : 1;
      list.forEach(function (o, idx) {
        var r = ringRadiusByLayer[o.layer] || 220;
        var span = 1.38 * Math.PI;
        var m = -span / 2 + ((idx + 0.5) / list.length) * span;
        var x = C + side * r * Math.cos(m);
        var y = C + r * Math.sin(m);
        var layerColor = (LAYER_META.find(function (l) { return l.id === o.layer; }) || {}).color || '#5aad72';
        var el = byId('ng-bub-' + o.id);
        if (!el) {
          el = document.createElement('div');
          el.id = 'ng-bub-' + o.id;
          el.className = 'ng-bubble';
          el.tabIndex = 0;
          el.setAttribute('role', 'button');
          el.onclick = function () {
            var next = ((state.organState[o.id] || 0) + 1) % 3;
            if (next === 2) {
              ORGANS.forEach(function (other) { if (other.id !== o.id && state.organState[other.id] === 2) state.organState[other.id] = 1; });
            }
            state.organState[o.id] = next;
            announceHook(o.hook + ' bubble → ' + o.label + ' (' + ['asleep', 'see', 'touch φ-pane'][next] + ')', layerColor);
            renderAll();
            syncOutToGaiaOne();
          };
          discsEl.appendChild(el);
        }
        var st = state.organState[o.id] || 0;
        el.className = 'ng-bubble' + (st === 1 ? ' see' : st === 2 ? ' touch' : '');
        el.style.setProperty('--lc', layerColor);
        el.style.setProperty('--x', (x / 10).toFixed(2) + '%');
        el.style.setProperty('--y', (y / 10).toFixed(2) + '%');
        el.style.setProperty('--d', '7.2%');
        el.title = o.layer + ' · ' + o.face + ' · ' + o.label + ' [' + o.hook + '] — ' + o.say;

        if (st > 0 && !el.querySelector('iframe')) {
          el.innerHTML = '<iframe src="' + resolveOrganUrl(o.url) + '" loading="lazy" title="' + o.label + '"></iframe>';
        } else if (st === 0 && el.querySelector('iframe')) {
          el.innerHTML = '';
        }
        if (st === 0) {
          el.innerHTML = '<span class="hk-tag">' + o.hook + '</span><span>' + o.label + '</span>';
        }
      });
    });

    // Unrolled 8-Layer Cis / Trans Board beside the Corona
    var rowsHtml = [];
    ordered.forEach(function (L) {
      ['cis', 'trans'].forEach(function (face) {
        var actualFace = state.klein ? (face === 'cis' ? 'trans' : 'cis') : face;
        var organsHere = ORGANS.filter(function (o) { return o.layer === L.id && o.face === actualFace; });
        var chips = organsHere.map(function (o) {
          var st = state.organState[o.id] || 0;
          return '<button type="button" class="ng-organ-chip' + (st > 0 ? ' awake' : '') + '" style="--lc:' + L.color + '" data-oid="' + o.id + '" title="' + o.say + '">' +
            '<span style="opacity:.7">' + o.hook + '</span> ' + o.label + (st === 2 ? ' ◉' : st === 1 ? ' ○' : '') +
          '</button>';
        }).join('');
        rowsHtml.push(
          '<div class="ng-face-card ' + actualFace + '" style="--lc:' + L.color + '">' +
            '<div class="ng-face-head"><span>' + L.id + '</span><span>' + actualFace + (actualFace === 'cis' ? ' · in' : ' · out') + '</span></div>' +
            '<div>' + chips + '</div>' +
          '</div>'
        );
      });
    });
    boardEl.innerHTML = rowsHtml.join('');
    boardEl.querySelectorAll('.ng-organ-chip').forEach(function (btn) {
      btn.onclick = function () {
        var oid = btn.getAttribute('data-oid');
        var o = ORGANS.find(function (x) { return x.id === oid; });
        if (o) pullHook('???', o.id);
      };
    });

    var statusEl = byId('ng-corona-status');
    if (statusEl) {
      var awakeCnt = ORGANS.filter(function (o) { return state.organState[o.id] > 0; }).length;
      statusEl.textContent = awakeCnt + '/' + ORGANS.length + ' bubbles awake · ' +
        (state.klein ? 'INVERTED (trans↔cis)' : 'UPRIGHT (cis↔trans)') +
        ' · crons [' + state.activeCronRings.join(',') + ']';
    }
  }

  function renderCronDrawer() {
    var meta = byId('ng-cron-meta');
    if (meta) {
      meta.textContent = 'base-12 ' + state.sexagesimal + ' · φ ' + state.goldenPhase +
        ' · beats ' + state.beats + ' · breaths ' + state.breaths + ' (' + state.bpm + ' bpm)';
    }
    var list = byId('ng-cron-list');
    if (list) {
      list.innerHTML = CRON_RING_DEFS.map(function (cr) {
        var lit = state.activeCronRings.indexOf(cr.ring) >= 0;
        return '<button type="button" class="ng-cron-pill' + (lit ? ' lit' : '') + '" style="--cc:' + cr.color + '" data-cring="' + cr.ring + '">' +
          '<span>' + (lit ? '◉' : '○') + '</span>' +
          '<span>R' + cr.ring + ' ' + cr.label + ' (' + cr.period + ')</span>' +
        '</button>';
      }).join('');
      list.querySelectorAll('.ng-cron-pill').forEach(function (b) {
        b.onclick = function () {
          var r = +b.getAttribute('data-cring');
          var idx = state.activeCronRings.indexOf(r);
          if (idx >= 0) state.activeCronRings.splice(idx, 1);
          else state.activeCronRings.push(r);
          renderAll();
          syncOutToGaiaOne({ mark: 'O', target: 'cron-' + r, layer: 'metabolism', mode: 'toggle', ts: Date.now() });
        };
      });
    }
    var bStrip = byId('ng-drawer-bubbles');
    if (bStrip) {
      bStrip.innerHTML = ORGANS.slice(0, 12).map(function (o) {
        var col = (LAYER_META.find(function (l) { return l.id === o.layer; }) || {}).color || '#5aad72';
        var awake = state.organState[o.id] > 0;
        return '<button type="button" class="ng-mini-bubble' + (awake ? ' awake' : '') + '" style="--lc:' + col + '" data-oid="' + o.id + '" title="' + o.layer + ' · ' + o.say + '">' +
          '<span style="font-size:7px;color:#fff">' + o.hook + '</span>' +
          '<span>' + o.label.slice(0, 7) + '</span>' +
        '</button>';
      }).join('');
      bStrip.querySelectorAll('.ng-mini-bubble').forEach(function (b) {
        b.onclick = function () { pullHook('???', b.getAttribute('data-oid')); };
      });
    }
  }

  function renderPhiPane() {
    var pane = byId('ng-phi-pane');
    var frame = byId('ng-phi-frame');
    if (!pane || !frame) return;
    var front = ORGANS.find(function (o) { return state.organState[o.id] === 2; });
    if (!front) {
      pane.classList.remove('open');
      return;
    }
    var url = resolveOrganUrl(front.url);
    byId('ng-phi-title').textContent = 'φ 38.2% · ' + front.layer + ' · ' + front.face + ' · ' + front.label + ' [' + front.hook + ']';
    byId('ng-phi-ext').href = url;
    if (frame.getAttribute('data-loaded') !== url) {
      frame.src = url;
      frame.setAttribute('data-loaded', url);
    }
    pane.classList.add('open');
  }

  function renderAll() {
    renderCoronaAndBoard();
    renderCronDrawer();
    renderPhiPane();
  }

  // =========================================================================
  // BIND EXISTING ? / ?? / ??? / O RING BUTTONS ON senses.html & chipmunk.html
  // =========================================================================
  function bindExistingDomHooks() {
    var buttons = document.querySelectorAll('.ring-btn, [data-hook]');
    buttons.forEach(function (btn) {
      if (btn._ngBound) return;
      btn._ngBound = true;
      var iconEl = btn.querySelector('.icon');
      var lblEl = btn.querySelector('.lbl');
      var explicitHook = btn.getAttribute('data-hook');
      var rawIcon = iconEl ? iconEl.textContent.trim() : '';
      var lbl = lblEl ? lblEl.textContent.trim().toLowerCase() : '';

      var hookMark = explicitHook || null;
      if (!hookMark) {
        if (/^\?{1,3}$/.test(rawIcon)) hookMark = rawIcon;
        else if (rawIcon === '○' || rawIcon === '◉' || rawIcon === '◯' || rawIcon === 'O') hookMark = 'O';
        else if (btn.getAttribute('data-dim') === '1d') hookMark = '?';
        else if (btn.getAttribute('data-dim') === '2d') hookMark = '??';
        else if (btn.getAttribute('data-dim') === '3d') hookMark = '???';
      }
      if (!hookMark) return;

      btn.setAttribute('data-hook', hookMark);
      var targetMap = {
        speed: 'polaris',
        sort: 'klein',
        neutron: 'hub',
        pipeline: 'hub',
        membrane: 'signal',
        humans: 'chipmunk',
        braids: 'crons',
        trace: 'signal',
        energy: 'hotp',
        eyes: 'windows',
        above: 'outer',
        green: 'irreducible',
        'you are here': 'terra'
      };
      var target = btn.getAttribute('data-hook-target') || targetMap[lbl] || 'chipmunk';
      btn.addEventListener('click', function () {
        pullHook(hookMark, target, { buttonEl: btn });
      });
    });
  }

  function init() {
    ensureGlobalChrome();
    buildHudLayersSection();
    bindExistingDomHooks();
    renderAll();
    pollOrganism();
    setInterval(pollOrganism, 15000);

    // Esc closes φ minor pane or circle drawer
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        var anyFront = false;
        ORGANS.forEach(function (o) { if (state.organState[o.id] === 2) { state.organState[o.id] = 1; anyFront = true; } });
        if (anyFront || state.circleDrawerOpen) {
          state.circleDrawerOpen = false;
          var dr = byId('ng-circle-drawer');
          if (dr) dr.classList.remove('open');
          renderAll();
          syncOutToGaiaOne();
        }
      }
    });

    // Listen to incoming cross-face state from nestgate.io or nestgate.io/chipmunk
    if (global.gaiaOne && global.gaiaOne.on) {
      global.gaiaOne.on(function (st, changed, wasHeard) {
        if (!wasHeard) return;
        if (changed.klein) state.klein = !!st.klein;
        if (changed.woken && Array.isArray(st.woken)) {
          ORGANS.forEach(function (o) {
            state.organState[o.id] = st.woken.indexOf(o.id) >= 0 ? 1 : 0;
          });
        }
        if (changed.front) {
          if (st.front && state.organState[st.front] != null) state.organState[st.front] = 2;
        }
        if (changed.crons && Array.isArray(st.crons)) {
          state.activeCronRings = st.crons.map(Number).filter(function (n) { return !isNaN(n); });
        }
        renderAll();
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  global.NestGateHooks = {
    LAYERS: LAYER_META,
    ORGANS: ORGANS,
    CRON_RINGS: CRON_RING_DEFS,
    pull: pullHook,
    state: function () { return state; },
    render: renderAll
  };
})(window);
