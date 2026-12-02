/**
 * stereo-chiasm.js — Binocular Optic Chiasm & Stereo Focus Lock
 *
 *   LEFT EYE  = Mobile  (CIS · near · polar · gyro/touch · 8 NestGate rings · ? ?? ??? O thumb hooks)
 *   RIGHT EYE = Browser (TRANS · far · cartesian · stage · HUD viewpoints)
 *   FOCUS     = THE HUD (Optic Chiasm convergence — stops floating & locks the HUD!)
 *
 * Why the HUD previously floated & stayed unlocked:
 *   1. float-off.js & pbody-orient.js drifted <body> into .float-off / data-body-state="floating" with no stereo anchor.
 *   2. #hud-terra (38.2% right polar iframe) floated over #hud-centre (pinned at 50vw instead of 30.9vw).
 *   3. #triOverlay / #triInfo ("eyes") ran synthetic Math.sin/cos ellipses disconnected from real mobile/browser eyes.
 *   4. #optic-chiasm was static links instead of a live binocular relay locking Left Eye (mobile) + Right Eye (browser).
 */
(function () {
  'use strict';
  if (window.GaiaStereoChiasm) return;

  var D = document;
  var W = window;
  var params = new URLSearchParams(W.location.search || '');

  var isSubframe = (W !== W.top);
  var roleStorageKey = isSubframe ? 'gaia_sub_eye_role' : 'gaia_top_eye_role';

  // ── 1. Eye Role & Chiasm Room Detection ──────────────────────────────────
  function detectEyeRole() {
    var qEye = (params.get('eye') || '').toLowerCase();
    if (qEye === 'left' || qEye === 'right') {
      if (!isSubframe && params.get('twin') !== '1') {
        try { sessionStorage.setItem(roleStorageKey, qEye); } catch (e) {}
      }
      return qEye;
    }
    if (!isSubframe) {
      try {
        var saved = sessionStorage.getItem(roleStorageKey);
        if (saved === 'left' || saved === 'right') return saved;
      } catch (e) {}
    }
    var path = (W.location.pathname || '').toLowerCase();
    if (path === '/sense' || path === '/sense.html' || path === '/left-eye' || path === '/iphone') return 'left';
    var reg = W.regime && W.regime.name;
    if (reg === 'single' || reg === 'watch') return 'left';
    if (/iPhone|iPod|Android.*Mobile|Windows Phone|Mobile/i.test(navigator.userAgent || '')) return 'left';
    if ((W.innerWidth || 1024) < 680) return 'left';
    return 'right';
  }

  function detectDeviceLabel(role) {
    var ua = navigator.userAgent || '';
    if (/iPhone/i.test(ua)) return 'iPhone · southGate';
    if (/Pixel/i.test(ua)) return 'Pixel · grapheneGate';
    if (/Android/i.test(ua)) return 'Android · mobile';
    if (params.get('twin') === '1') return 'Mobile Left-Eye Twin';
    return role === 'left' ? 'Mobile · Left Eye' : 'Browser · Right Eye';
  }

  function getChiasmCode() {
    var q = params.get('chiasm');
    if (q && /^[A-Za-z0-9_-]{3,24}$/.test(q)) {
      try { localStorage.setItem('gaia_chiasm_code', q.toLowerCase()); } catch (e) {}
      return q.toLowerCase();
    }
    try {
      var s = localStorage.getItem('gaia_chiasm_code');
      if (s && /^[A-Za-z0-9_-]{3,24}$/.test(s)) return s;
    } catch (e) {}
    return '';
  }

  var state = {
    eye: detectEyeRole(),
    device: '',
    chiasm: getChiasmCode(),
    serverChiasm: 'house',
    gx: 0.5,
    gy: 0.5,
    alpha: 0,
    beta: 45,
    gamma: 0,
    hasGyro: false,
    locked: false,
    vergence: 0,
    disparity: 0.3,
    leftOpen: false,
    rightOpen: false,
    leftPeer: null,
    rightPeer: null,
    focus: { x: 0.5, y: 0.5, view: 'centre', organ: 'chipmunk', layer: 'skin', klein: false, hook: null, hook_seq: 0 },
    lastHookSeq: 0,
    keepTerraOpen: false,
    twinOpen: false,
    pairModalOpen: false
  };
  state.device = detectDeviceLabel(state.eye);

  var bc = null;
  try {
    if (W.BroadcastChannel) bc = new BroadcastChannel('gaia-stereo-chiasm');
  } catch (e) {}

  // ── 2. Styles: Fix #hud-terra Collision, Float-Off Lock, Chiasm Bar & Reticle ──
  function injectStyles() {
    if (D.getElementById('gaia-stereo-chiasm-css')) return;
    var st = D.createElement('style');
    st.id = 'gaia-stereo-chiasm-css';
    st.textContent = [
      /* Fix #hud-terra (38.2% polar pane) colliding with #hud-centre / #hud-null at 50vw! */
      'body.has-polar-pane:not([data-hud-view="orrery"]) #hud-centre,',
      'body.has-polar-pane:not([data-hud-view="orrery"]) #hud-null,',
      'body.has-polar-pane:not([data-hud-view="orrery"]) #hud-null-orbit {',
      '  left: calc(var(--phi-major, 61.8%) * 0.5) !important;',
      '}',
      /* When Binocular Stereo is LOCKED (Mobile = Left Eye holds the polar body, Browser = Right Eye holds the full HUD focus): */
      'body[data-stereo="locked"][data-eye-role="right"]:not(.keep-terra-pane) #hud-terra { display: none !important; }',
      'body[data-stereo="locked"][data-eye-role="right"]:not(.keep-terra-pane) #hud-stage {',
      '  width: 100% !important; max-width: min(1280px, 96vw) !important; margin: 0 auto !important; padding-right: 0 !important;',
      '}',
      'body[data-stereo="locked"] {',
      '  --hud-dusk: 0 !important;',
      '}',
      'body[data-stereo="locked"] #float-off { opacity: 0 !important; transition: opacity .35s ease; }',
      'nav.gaia-nav[data-helix-own] { background: transparent !important; -webkit-backdrop-filter: none !important; backdrop-filter: none !important; border-bottom-color: transparent !important; }',
      'body[data-stereo="locked"] nav.gaia-nav { transform: none !important; rotate: none !important; }',
      'body[data-stereo="locked"] #hud-one {',
      '  border-color: rgba(90, 184, 122, .55) !important;',
      '  box-shadow: 0 0 0 1px rgba(90, 184, 122, .22), 0 8px 28px rgba(0, 0, 0, .55) !important;',
      '}',
      /* Status badge inside #hud-one */
      '#stereo-hud-pill {',
      '  display: inline-flex; align-items: center; gap: 6px; padding: 3px 10px; border-radius: 999px;',
      '  font: 600 10px/1.3 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; cursor: pointer;',
      '  border: 1px solid rgba(210, 153, 34, .45); background: rgba(210, 153, 34, .10); color: #f2cc60;',
      '  white-space: nowrap; transition: all .25s ease;',
      '}',
      '#stereo-hud-pill.locked {',
      '  border-color: rgba(63, 185, 80, .65); background: rgba(63, 185, 80, .14); color: #7ee787;',
      '  box-shadow: 0 0 14px rgba(63, 185, 80, .22);',
      '}',
      /* Upgraded #optic-chiasm bar */
      '#optic-chiasm.stereo-chiasm-bar {',
      '  position: fixed !important; bottom: 8px !important; left: 50% !important; transform: translateX(-50%) !important;',
      '  z-index: 1002 !important; display: flex !important; flex-wrap: nowrap; align-items: center; gap: 8px !important;',
      '  padding: 5px 12px !important; border-radius: 999px !important; background: rgba(8, 11, 16, .94) !important;',
      '  border: 1px solid rgba(139, 148, 158, .28) !important; backdrop-filter: blur(10px);',
      '  font: 11px/1.3 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace !important; max-width: calc(100vw - 12px);',
      '}',
      '#optic-chiasm.stereo-chiasm-bar.locked {',
      '  border-color: rgba(63, 185, 80, .58) !important;',
      '  box-shadow: 0 0 22px rgba(63, 185, 80, .20), 0 4px 18px rgba(0,0,0,.65) !important;',
      '}',
      '.sc-eye-chip {',
      '  display: inline-flex; align-items: center; gap: 5px; padding: 3px 9px; border-radius: 999px;',
      '  border: 1px solid rgba(255,255,255,.12); color: #8b949e; background: rgba(255,255,255,.03);',
      '  white-space: nowrap; font-size: 10px;',
      '}',
      '.sc-eye-chip.left.open { border-color: rgba(163, 113, 247, .55); color: #d2a8ff; background: rgba(163, 113, 247, .13); }',
      '.sc-eye-chip.right.open { border-color: rgba(88, 166, 255, .55); color: #79c0ff; background: rgba(88, 166, 255, .13); }',
      '.sc-eye-chip.me { font-weight: 700; }',
      '.sc-focus-core {',
      '  display: inline-flex; align-items: center; gap: 6px; padding: 4px 11px; border-radius: 999px;',
      '  border: 1px solid rgba(210, 153, 34, .45); background: rgba(210, 153, 34, .10); color: #f2cc60;',
      '  font-weight: 700; font-size: 10.5px; cursor: pointer; white-space: nowrap;',
      '}',
      '.sc-focus-core.locked {',
      '  border-color: rgba(63, 185, 80, .7); background: rgba(63, 185, 80, .16); color: #7ee787;',
      '}',
      '.sc-btn {',
      '  font: 600 10px/1.2 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;',
      '  padding: 4px 9px; border-radius: 999px; border: 1px solid rgba(255,255,255,.16);',
      '  background: rgba(22, 27, 34, .9); color: #c9d1d9; cursor: pointer; white-space: nowrap;',
      '}',
      '.sc-btn:hover { border-color: #58a6ff; color: #fff; }',
      '.sc-btn.active { border-color: #3fb950; color: #7ee787; background: rgba(63,185,80,.15); }',
      /* Binocular HUD Focal Reticle */
      '#chiasm-focus-reticle {',
      '  position: fixed; left: 50%; top: 50%; width: 44px; height: 44px; margin: -22px 0 0 -22px;',
      '  border-radius: 50%; border: 1.5px dashed rgba(242, 204, 96, .45); pointer-events: none; z-index: 995;',
      '  transition: left .18s ease-out, top .18s ease-out, width .25s, height .25s, border-color .25s, opacity .3s;',
      '  opacity: .55; display: flex; align-items: center; justify-content: center;',
      '}',
      '#chiasm-focus-reticle::after {',
      '  content: ""; width: 5px; height: 5px; border-radius: 50%; background: #f2cc60; opacity: .75;',
      '}',
      'body[data-stereo="locked"] #chiasm-focus-reticle {',
      '  width: 28px; height: 28px; margin: -14px 0 0 -14px; border-style: solid;',
      '  border-color: rgba(126, 231, 135, .85); box-shadow: 0 0 18px rgba(63, 185, 80, .35); opacity: .9;',
      '}',
      'body[data-stereo="locked"] #chiasm-focus-reticle::after { background: #7ee787; box-shadow: 0 0 8px #7ee787; }',
      /* Pairing & Stereo Control Modal */
      '#sc-pair-modal {',
      '  position: fixed; bottom: 52px; left: 50%; transform: translateX(-50%); z-index: 1005;',
      '  width: min(460px, 94vw); background: rgba(10, 14, 20, .97); border: 1px solid rgba(88, 166, 255, .42);',
      '  border-radius: 14px; padding: 14px 16px; color: #c9d1d9; box-shadow: 0 16px 48px rgba(0,0,0,.8);',
      '  font: 11.5px/1.5 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; display: none;',
      '}',
      '#sc-pair-modal.open { display: block; }',
      '#sc-pair-modal h4 { margin: 0 0 6px; font-size: 12px; color: #79c0ff; letter-spacing: .06em; display: flex; justify-content: space-between; }',
      '.sc-url-box {',
      '  display: flex; gap: 6px; margin: 8px 0; align-items: center;',
      '}',
      '.sc-url-box input {',
      '  flex: 1; background: #06080c; border: 1px solid #30363d; border-radius: 8px; padding: 6px 8px;',
      '  color: #7ee787; font: 11px ui-monospace, monospace; outline: none;',
      '}',
      /* Embedded Mobile Left-Eye Twin Dock (for testing or single-screen binocular lock) */
      '#sc-left-twin {',
      '  position: fixed; left: 12px; bottom: 52px; width: 320px; height: 500px; max-height: calc(100vh - 110px);',
      '  z-index: 1003; background: #05070b; border: 1.5px solid rgba(163, 113, 247, .65); border-radius: 20px;',
      '  box-shadow: 0 16px 48px rgba(0,0,0,.82); overflow: hidden; display: none; flex-direction: column;',
      '}',
      '#sc-left-twin.open { display: flex; }',
      '#sc-left-twin .sc-twin-bar {',
      '  display: flex; align-items: center; justify-content: space-between; padding: 6px 12px;',
      '  background: rgba(22, 16, 36, .95); border-bottom: 1px solid rgba(163, 113, 247, .3);',
      '  font: 700 10px ui-monospace, monospace; color: #d2a8ff;',
      '}',
      '#sc-left-twin iframe { flex: 1; width: 100%; border: 0; background: #05070b; }',
      /* Mobile Left-Eye Banner when viewing on phone */
      '#sc-mobile-lens-bar {',
      '  position: sticky; top: 0; z-index: 999; display: flex; align-items: center; justify-content: space-between;',
      '  gap: 8px; padding: 6px 10px; background: rgba(20, 14, 34, .94); border-bottom: 1px solid rgba(163, 113, 247, .45);',
      '  font: 10.5px ui-monospace, monospace; color: #d2a8ff;',
      '}',
      '@media (max-width: 720px) {',
      '  #optic-chiasm.stereo-chiasm-bar { gap: 5px !important; padding: 4px 8px !important; font-size: 9.5px !important; }',
      '  .sc-hide-sm { display: none !important; }',
      '}'
    ].join('\n');
    D.head.appendChild(st);
  }

  // ── 3. Read Current HUD State & Sensors ──────────────────────────────────
  function currentHudSnapshot(extraHook, extraOrgan) {
    var view = (D.body && D.body.getAttribute('data-hud-view')) || (state.eye === 'left' ? 'layers' : 'centre');
    var nh = W.NestGateHooks && W.NestGateHooks.state ? W.NestGateHooks.state() : null;
    var cb = W.ChipmunkBigBandGA && W.ChipmunkBigBandGA.getState ? W.ChipmunkBigBandGA.getState() : null;
    return {
      eye: state.eye,
      device: state.device,
      chiasm: state.chiasm || undefined,
      regime: (W.regime && W.regime.name) || (state.eye === 'left' ? 'single' : 'split'),
      gx: +state.gx.toFixed(4),
      gy: +state.gy.toFixed(4),
      alpha: +state.alpha.toFixed(1),
      beta: +state.beta.toFixed(1),
      gamma: +state.gamma.toFixed(1),
      view: view,
      organ: extraOrgan || (nh && nh.front) || state.focus.organ || 'chipmunk',
      layer: 'skin',
      klein: nh ? !!nh.klein : !!state.focus.klein,
      hook: extraHook || undefined,
      beats: cb ? (cb.beats || 0) : 0,
      breaths: cb ? (cb.breaths || 0) : 0,
      ts: Date.now() / 1000
    };
  }

  // ── 4. Enforce Lock vs Float on DOM ──────────────────────────────────────
  function syncPolarPaneClass() {
    if (!D.body) return;
    var terra = D.getElementById('hud-terra');
    var phiPane = D.getElementById('ng-phi-pane');
    var terraVisible = !!(terra && !terra.hidden && getComputedStyle(terra).display !== 'none');
    var phiVisible = !!(phiPane && phiPane.classList.contains('open'));
    D.body.classList.toggle('has-polar-pane', terraVisible || phiVisible);
    D.body.classList.toggle('keep-terra-pane', !!state.keepTerraOpen);
  }

  var unlockedAnnounced = false;
  function applyStereoState() {
    if (!D.body) return;
    D.body.setAttribute('data-eye-role', state.eye);
    D.body.setAttribute('data-stereo', state.locked ? 'locked' : 'monocular');
    syncPolarPaneClass();

    if (state.locked) {
      // STOP FLOATING: anchor float-off.js & pbody-orient.js
      if (W._floatOff && typeof W._floatOff.here === 'function') {
        try { W._floatOff.here(); } catch (e) {}
      }
      D.body.classList.remove('float-off', 'hud-night');
      D.body.dataset.bodyState = 'locked';
      var host = D.getElementById('membrane-focal-svg');
      if (host) {
        host.style.filter = '';
        host.style.transform = 'translate(0px, 0px)';
      }
      if (!unlockedAnnounced) {
        unlockedAnnounced = true;
        try {
          D.dispatchEvent(new CustomEvent('pi-unlock', {
            detail: { count: 3, t: performance.now() / 1000, stereo: true, vergence: state.vergence }
          }));
        } catch (e) {}
      }
    } else {
      unlockedAnnounced = false;
    }

    updateChiasmUI();
    updateTriangulationOverlay();
    updateFocalReticle();
  }

  // ── 5. Apply Incoming Chiasm State (from Server or Local BroadcastChannel) ──
  var localPeerCache = { left: null, right: null };

  function recomputeFromLocalAndServer(srv) {
    var nowS = Date.now() / 1000;
    if (srv && srv.chiasm) state.serverChiasm = srv.chiasm;

    var leftCandidate = (srv && srv.left) || null;
    var rightCandidate = (srv && srv.right) || null;

    if (localPeerCache.left && (nowS - localPeerCache.left.ts) < 12) {
      if (!leftCandidate || localPeerCache.left.ts >= leftCandidate.ts) leftCandidate = localPeerCache.left;
    }
    if (localPeerCache.right && (nowS - localPeerCache.right.ts) < 12) {
      if (!rightCandidate || localPeerCache.right.ts >= rightCandidate.ts) rightCandidate = localPeerCache.right;
    }

    var meSnap = currentHudSnapshot();
    if (state.eye === 'left') leftCandidate = meSnap;
    else rightCandidate = meSnap;

    var lOpen = !!(leftCandidate && (nowS - leftCandidate.ts) < 30);
    var rOpen = !!(rightCandidate && (nowS - rightCandidate.ts) < 30);
    state.leftOpen = lOpen;
    state.rightOpen = rOpen;
    state.leftPeer = lOpen ? leftCandidate : null;
    state.rightPeer = rOpen ? rightCandidate : null;
    state.locked = lOpen && rOpen;

    var lx = lOpen ? leftCandidate.gx : 0.35;
    var ly = lOpen ? leftCandidate.gy : 0.55;
    var rx = rOpen ? rightCandidate.gx : 0.65;
    var ry = rOpen ? rightCandidate.gy : 0.45;
    var disp = Math.sqrt((lx - rx) * (lx - rx) + (ly - ry) * (ly - ry));
    state.disparity = +disp.toFixed(4);
    state.vergence = state.locked ? +Math.max(0, (1 - Math.min(disp / 0.85, 1)) * 100).toFixed(1) : 0;

    var fx = state.locked ? (lx + rx) * 0.5 : (rOpen ? rx : lx);
    var fy = state.locked ? (ly + ry) * 0.5 : (rOpen ? ry : ly);
    state.focus.x = +fx.toFixed(4);
    state.focus.y = +fy.toFixed(4);

    if (srv && srv.focus) {
      state.focus.organ = srv.focus.organ || state.focus.organ;
      state.focus.klein = !!srv.focus.klein;
      // If the OTHER eye fired a hook, mirror it into the HUD focus!
      if (srv.focus.hook_seq && srv.focus.hook_seq > state.lastHookSeq) {
        var prevSeq = state.lastHookSeq;
        state.lastHookSeq = srv.focus.hook_seq;
        if (prevSeq > 0 && srv.focus.hook && srv.focus.hook_by && srv.focus.hook_by !== state.eye) {
          mirrorPeerHook(srv.focus.hook, srv.focus.organ, srv.focus.view);
        }
      }
    }

    applyStereoState();
  }

  function mirrorPeerHook(hook, organ, peerView) {
    if (W.NestGateHooks && typeof W.NestGateHooks.pull === 'function') {
      W.NestGateHooks.pull(hook, organ || 'chipmunk', { foldKlein: organ === 'klein' });
    }
    if (state.eye === 'right' && W.hudOne && typeof W.hudOne.show === 'function' && peerView) {
      var views = W.hudOne.views ? W.hudOne.views() : [];
      if (views.indexOf(peerView) >= 0 && peerView !== 'more') {
        W.hudOne.show(peerView);
      }
    }
  }

  // ── 6. Real Binocular #triOverlay & #triInfo ("eyes" viewpoint) ──────────
  function setAttr(id, k, v) {
    var el = D.getElementById(id);
    if (el) el.setAttribute(k, v);
  }

  function updateTriangulationOverlay() {
    var overlay = D.getElementById('triOverlay');
    if (!overlay) return;
    overlay.setAttribute('data-stereo-driven', '1');

    // ViewBox is 1000 x 600: Left Eye (mobile), Right Eye (browser), Gaia Spine (chiasm anchor)
    var lx = (state.leftPeer ? state.leftPeer.gx : 0.28) * 1000;
    var ly = (state.leftPeer ? state.leftPeer.gy : 0.56) * 600;
    var rx = (state.rightPeer ? state.rightPeer.gx : 0.72) * 1000;
    var ry = (state.rightPeer ? state.rightPeer.gy : 0.44) * 600;
    var gx = 500;
    var gy = state.locked ? 240 : 190;

    var fx = state.locked ? (lx + rx) * 0.5 : (lx + rx + gx) / 3;
    var fy = state.locked ? (ly + ry) * 0.5 : (ly + ry + gy) / 3;

    // t-user = Left Eye (Mobile, violet), t-player = Right Eye (Browser, green), t-gaia = HUD Focus/Spine (blue/gold)
    setAttr('t-user', 'cx', lx.toFixed(1));
    setAttr('t-user', 'cy', ly.toFixed(1));
    setAttr('t-player', 'cx', rx.toFixed(1));
    setAttr('t-player', 'cy', ry.toFixed(1));
    setAttr('t-gaia', 'cx', gx.toFixed(1));
    setAttr('t-gaia', 'cy', gy.toFixed(1));

    var pairs = [
      ['tl-gp', gx, gy, rx, ry],
      ['tl-gu', gx, gy, lx, ly],
      ['tl-pu', rx, ry, lx, ly]
    ];
    pairs.forEach(function (p) {
      setAttr(p[0], 'x1', p[1].toFixed(1));
      setAttr(p[0], 'y1', p[2].toFixed(1));
      setAttr(p[0], 'x2', p[3].toFixed(1));
      setAttr(p[0], 'y2', p[4].toFixed(1));
    });

    setAttr('t-focus', 'cx', fx.toFixed(1));
    setAttr('t-focus', 'cy', fy.toFixed(1));
    setAttr('t-focus-ring', 'cx', fx.toFixed(1));
    setAttr('t-focus-ring', 'cy', fy.toFixed(1));
    setAttr('t-focus-ring', 'r', state.locked ? Math.max(8, 22 - state.vergence * 0.14).toFixed(1) : '28');
    setAttr('t-focus-ring', 'stroke', state.locked ? 'rgba(126,231,135,0.85)' : 'rgba(242,204,96,0.45)');

    var tlG = D.getElementById('tl-g');
    var tlP = D.getElementById('tl-p');
    var tlU = D.getElementById('tl-u');
    if (tlU) { tlU.textContent = 'left eye · mobile'; tlU.setAttribute('x', (lx + 10).toFixed(1)); tlU.setAttribute('y', (ly - 8).toFixed(1)); }
    if (tlP) { tlP.textContent = 'right eye · browser'; tlP.setAttribute('x', (rx + 10).toFixed(1)); tlP.setAttribute('y', (ry - 8).toFixed(1)); }
    if (tlG) { tlG.textContent = state.locked ? 'HUD FOCUS · LOCKED' : 'optic chiasm · unlocked'; tlG.setAttribute('x', (gx + 10).toFixed(1)); tlG.setAttribute('y', (gy - 8).toFixed(1)); }

    var triInfo = D.getElementById('triInfo');
    if (triInfo) {
      var boxes = triInfo.querySelectorAll('.eye-box');
      if (boxes[0]) {
        boxes[0].querySelector('.lbl').textContent = '🎯 HUD focus';
        D.getElementById('ti-g').textContent = state.locked
          ? ('LOCKED · ' + state.vergence.toFixed(0) + '% vergence')
          : 'FLOATING · 1/2 eyes';
      }
      if (boxes[1]) {
        boxes[1].querySelector('.lbl').textContent = '👁R browser (right)';
        D.getElementById('ti-p').textContent = state.rightOpen
          ? ((state.rightPeer && state.rightPeer.view) || 'open')
          : 'waiting';
      }
      if (boxes[2]) {
        boxes[2].querySelector('.lbl').textContent = '👁L mobile (left)';
        D.getElementById('ti-u').textContent = state.leftOpen
          ? ('open · β' + Math.round((state.leftPeer && state.leftPeer.beta) || 45) + '° γ' + Math.round((state.leftPeer && state.leftPeer.gamma) || 0) + '°')
          : 'unpaired — tap Pair';
      }
    }
  }

  function updateFocalReticle() {
    var ret = D.getElementById('chiasm-focus-reticle');
    if (!ret) return;
    var xPct = (state.focus.x * 100).toFixed(1) + '%';
    var yPct = (state.focus.y * 100).toFixed(1) + '%';
    ret.style.left = xPct;
    ret.style.top = yPct;
  }

  // ── 7. Build Chiasm Bar, HUD Pill, Pairing Modal & Left-Eye Twin ─────────
  function ensureChrome() {
    if (!D.body) return;

    // Reticle
    if (!D.getElementById('chiasm-focus-reticle') && (D.getElementById('hud-one') || D.getElementById('triOverlay'))) {
      var ret = D.createElement('div');
      ret.id = 'chiasm-focus-reticle';
      ret.setAttribute('aria-hidden', 'true');
      D.body.appendChild(ret);
    }

    // Pill inside #hud-one
    var hudOne = D.getElementById('hud-one');
    if (hudOne && !D.getElementById('stereo-hud-pill')) {
      var pill = D.createElement('button');
      pill.type = 'button';
      pill.id = 'stereo-hud-pill';
      pill.title = 'Binocular Stereo Focus: Mobile = Left Eye, Browser = Right Eye, Focus = THE HUD';
      pill.onclick = function () { togglePairModal(); };
      var tabs = D.getElementById('hud-tabs');
      if (tabs) hudOne.insertBefore(pill, tabs);
      else hudOne.appendChild(pill);
    }

    // Mobile Left-Eye top lens strip when opened on phone or Left-Eye Twin
    if (state.eye === 'left' && hudOne && !D.getElementById('sc-mobile-lens-bar')) {
      var mbar = D.createElement('div');
      mbar.id = 'sc-mobile-lens-bar';
      mbar.innerHTML = '<span>👁L <strong>LEFT EYE · MOBILE</strong> (steers HUD focus)</span>'
        + '<span style="display:flex;gap:6px;align-items:center">'
        + '<button type="button" class="sc-btn" id="sc-gyro-btn">🧭 gyro</button>'
        + '<span id="sc-mobile-lock-txt">syncing…</span>'
        + '</span>';
      D.body.insertBefore(mbar, D.body.firstChild);
      var gbtn = D.getElementById('sc-gyro-btn');
      if (gbtn) gbtn.onclick = requestGyroPermission;
      // Default mobile Left Eye onto the polar 8-layer NestGate rings if available
      if (W.hudOne && typeof W.hudOne.show === 'function' && !W.location.hash) {
        var vs = W.hudOne.views ? W.hudOne.views() : [];
        if (vs.indexOf('layers') >= 0) setTimeout(function () { W.hudOne.show('layers'); }, 120);
      }
    }

    // Upgrade or create #optic-chiasm
    var ch = D.getElementById('optic-chiasm');
    if (!ch && hudOne) {
      ch = D.createElement('div');
      ch.id = 'optic-chiasm';
      D.body.appendChild(ch);
    }
    if (ch && !ch.dataset.stereoWired) {
      ch.dataset.stereoWired = '1';
      ch.className = 'stereo-chiasm-bar';
      ch.removeAttribute('style');
      ch.innerHTML = ''
        + '<span class="sc-eye-chip left" id="sc-chip-left" title="Left Eye = Mobile (CIS · polar · gyro/touch)">👁L mobile · waiting</span>'
        + '<button type="button" class="sc-focus-core" id="sc-focus-btn" title="Optic Chiasm: Left Eye + Right Eye converge to lock the HUD">☁ FLOATING · UNLOCKED</button>'
        + '<span class="sc-eye-chip right" id="sc-chip-right" title="Right Eye = Browser (TRANS · cartesian · HUD stage)">👁R browser · open</span>'
        + '<button type="button" class="sc-btn" id="sc-pair-btn" title="Pair Mobile Phone as Left Eye">📱 Pair Phone</button>'
        + '<button type="button" class="sc-btn sc-hide-sm" id="sc-twin-btn" title="Open live Mobile Left-Eye Twin beside/inside this browser to lock stereo focus immediately">👁L+R Lock Twin</button>'
        + '<button type="button" class="sc-btn sc-hide-sm" id="sc-terra-btn" title="Toggle local 38.2% polar NestGate pane" style="display:none">◐ Polar</button>';

      D.getElementById('sc-focus-btn').onclick = function () {
        if (W.hudOne && typeof W.hudOne.show === 'function') W.hudOne.show('eyes');
        else togglePairModal();
      };
      D.getElementById('sc-pair-btn').onclick = function () { togglePairModal(); };
      D.getElementById('sc-twin-btn').onclick = function () { toggleLeftTwin(); };
      var tbtn = D.getElementById('sc-terra-btn');
      if (tbtn) {
        if (D.getElementById('hud-terra')) tbtn.style.display = 'inline-block';
        tbtn.onclick = function () {
          state.keepTerraOpen = !state.keepTerraOpen;
          tbtn.classList.toggle('active', state.keepTerraOpen);
          applyStereoState();
        };
      }
    }

    // Pairing Modal
    if (!D.getElementById('sc-pair-modal')) {
      var pm = D.createElement('div');
      pm.id = 'sc-pair-modal';
      pm.innerHTML = ''
        + '<h4><span>👁L MOBILE + 👁R BROWSER ⇄ 🎯 HUD FOCUS</span><button type="button" class="sc-btn" id="sc-pair-close">✕</button></h4>'
        + '<div style="color:#8b949e;font-size:10.5px">Open this link on your phone (<strong>Left Eye</strong>) while this browser stays open (<strong>Right Eye</strong>). On the same Wi-Fi/LAN they lock automatically; across cellular + Wi-Fi they share the Chiasm code below:</div>'
        + '<div class="sc-url-box"><input id="sc-pair-url" type="text" readonly><button type="button" class="sc-btn" id="sc-copy-url">Copy</button></div>'
        + '<div style="display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin-top:6px">'
        + '  <label style="font-size:10px;color:#8b949e">Chiasm code: <input id="sc-room-input" type="text" maxlength="20" placeholder="house" style="width:96px;background:#06080c;border:1px solid #30363d;border-radius:6px;padding:3px 6px;color:#79c0ff;font:10.5px monospace"></label>'
        + '  <div style="display:flex;gap:6px">'
        + '    <button type="button" class="sc-btn" id="sc-role-swap" title="Switch this tab between Left Eye and Right Eye">Role: ' + state.eye.toUpperCase() + '</button>'
        + '    <button type="button" class="sc-btn active" id="sc-modal-twin">Open Mobile Left-Eye Twin</button>'
        + '  </div>'
        + '</div>';
      D.body.appendChild(pm);

      D.getElementById('sc-pair-close').onclick = function () { togglePairModal(false); };
      D.getElementById('sc-copy-url').onclick = function () {
        var inp = D.getElementById('sc-pair-url');
        if (inp && navigator.clipboard) navigator.clipboard.writeText(inp.value).catch(function () {});
        this.textContent = 'Copied ✓';
        var self = this;
        setTimeout(function () { self.textContent = 'Copy'; }, 1500);
      };
      var rInp = D.getElementById('sc-room-input');
      rInp.value = state.chiasm || state.serverChiasm || 'house';
      rInp.onchange = function () {
        var v = rInp.value.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '');
        state.chiasm = v;
        try {
          if (v) localStorage.setItem('gaia_chiasm_code', v);
          else localStorage.removeItem('gaia_chiasm_code');
        } catch (e) {}
        updatePairUrl();
        pulseServer();
      };
      D.getElementById('sc-role-swap').onclick = function () {
        state.eye = state.eye === 'left' ? 'right' : 'left';
        state.device = detectDeviceLabel(state.eye);
        try { sessionStorage.setItem(roleStorageKey, state.eye); } catch (e) {}
        this.textContent = 'Role: ' + state.eye.toUpperCase();
        pulseLocal();
        pulseServer();
      };
      D.getElementById('sc-modal-twin').onclick = function () {
        togglePairModal(false);
        toggleLeftTwin(true);
      };
    }

    // Embedded Mobile Left-Eye Twin (lets user test/lock Left+Right eye immediately on desktop)
    if (state.eye === 'right' && params.get('twin') !== '1' && !D.getElementById('sc-left-twin')) {
      var tw = D.createElement('aside');
      tw.id = 'sc-left-twin';
      tw.innerHTML = ''
        + '<div class="sc-twin-bar"><span>👁L MOBILE LEFT EYE · POLAR LENS</span><button type="button" class="sc-btn" id="sc-twin-close">✕</button></div>'
        + '<iframe id="sc-twin-frame" title="Mobile Left Eye Lens"></iframe>';
      D.body.appendChild(tw);
      D.getElementById('sc-twin-close').onclick = function () { toggleLeftTwin(false); };
    }
  }

  function updatePairUrl() {
    var inp = D.getElementById('sc-pair-url');
    var rInp = D.getElementById('sc-room-input');
    var code = state.chiasm || state.serverChiasm || 'house';
    if (rInp && D.activeElement !== rInp) rInp.value = code;
    if (inp) {
      var u = new URL(W.location.origin + '/');
      u.searchParams.set('eye', 'left');
      u.searchParams.set('chiasm', code);
      inp.value = u.toString();
    }
  }

  function togglePairModal(force) {
    ensureChrome();
    var pm = D.getElementById('sc-pair-modal');
    if (!pm) return;
    state.pairModalOpen = force !== undefined ? !!force : !state.pairModalOpen;
    pm.classList.toggle('open', state.pairModalOpen);
    if (state.pairModalOpen) updatePairUrl();
  }

  function toggleLeftTwin(force) {
    ensureChrome();
    var tw = D.getElementById('sc-left-twin');
    var f = D.getElementById('sc-twin-frame');
    var btn = D.getElementById('sc-twin-btn');
    if (!tw || !f) return;
    state.twinOpen = force !== undefined ? !!force : !state.twinOpen;
    tw.classList.toggle('open', state.twinOpen);
    if (btn) btn.classList.toggle('active', state.twinOpen);
    if (state.twinOpen) {
      var code = state.chiasm || state.serverChiasm || 'house';
      var target = W.location.origin + '/?eye=left&twin=1&chiasm=' + encodeURIComponent(code) + '#layers';
      if (f.getAttribute('src') !== target) f.setAttribute('src', target);
    } else {
      f.removeAttribute('src');
      localPeerCache.left = null;
      fetch('/api/chiasm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ eye: 'left', chiasm: state.chiasm || undefined, close: true })
      }).then(function (r) { return r.json(); }).then(recomputeFromLocalAndServer).catch(function () {});
    }
  }

  function updateChiasmUI() {
    var pill = D.getElementById('stereo-hud-pill');
    if (pill) {
      pill.classList.toggle('locked', state.locked);
      pill.textContent = state.locked
        ? ('🔒 STEREO LOCKED · ' + state.vergence.toFixed(0) + '% FOCUS')
        : ('☁ UNLOCKED · ' + (state.leftOpen || state.rightOpen ? '1/2' : '0/2') + ' EYES');
    }

    var bar = D.getElementById('optic-chiasm');
    if (bar && bar.classList.contains('stereo-chiasm-bar')) {
      bar.classList.toggle('locked', state.locked);
      var cl = D.getElementById('sc-chip-left');
      var cr = D.getElementById('sc-chip-right');
      var fc = D.getElementById('sc-focus-btn');
      if (cl) {
        cl.className = 'sc-eye-chip left' + (state.leftOpen ? ' open' : '') + (state.eye === 'left' ? ' me' : '');
        cl.textContent = state.leftOpen
          ? ('👁L mobile · ' + (state.leftPeer && state.leftPeer.organ ? state.leftPeer.organ : 'open'))
          : '👁L mobile · waiting';
      }
      if (cr) {
        cr.className = 'sc-eye-chip right' + (state.rightOpen ? ' open' : '') + (state.eye === 'right' ? ' me' : '');
        cr.textContent = state.rightOpen
          ? ('👁R browser · ' + ((state.rightPeer && state.rightPeer.view) || 'centre'))
          : '👁R browser · waiting';
      }
      if (fc) {
        fc.className = 'sc-focus-core' + (state.locked ? ' locked' : '');
        fc.textContent = state.locked
          ? ('🎯 HUD FOCUS LOCKED · ' + state.vergence.toFixed(0) + '%')
          : '☁ FLOATING · UNLOCKED (pair mobile)';
      }
    }

    var mtxt = D.getElementById('sc-mobile-lock-txt');
    if (mtxt) {
      mtxt.textContent = state.locked ? ('🔒 LOCKED ' + state.vergence.toFixed(0) + '%') : '⏳ waiting for Right Eye…';
      mtxt.style.color = state.locked ? '#7ee787' : '#f2cc60';
    }
  }

  // ── 8. Sensor Listeners & Pulse Loops ────────────────────────────────────
  function requestGyroPermission() {
    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
      DeviceOrientationEvent.requestPermission().then(function (res) {
        if (res === 'granted') bindGyro();
      }).catch(function () {});
    } else {
      bindGyro();
    }
  }

  var gyroBound = false;
  function bindGyro() {
    if (gyroBound || !('DeviceOrientationEvent' in W)) return;
    gyroBound = true;
    W.addEventListener('deviceorientation', function (e) {
      if (e.beta == null && e.gamma == null) return;
      state.hasGyro = true;
      state.alpha = e.alpha || 0;
      state.beta = e.beta != null ? e.beta : 45;
      state.gamma = e.gamma != null ? e.gamma : 0;
      if (state.eye === 'left') {
        state.gx = Math.max(0.05, Math.min(0.95, 0.5 + state.gamma / 90));
        state.gy = Math.max(0.05, Math.min(0.95, 0.5 + (state.beta - 45) / 90));
        pulseLocal();
      }
    }, { passive: true });
  }

  function pulseLocal(extraHook, extraOrgan) {
    var snap = currentHudSnapshot(extraHook, extraOrgan);
    localPeerCache[state.eye] = snap;
    if (bc) {
      try { bc.postMessage({ type: 'eye-pulse', snap: snap }); } catch (e) {}
    }
    if (W.parent && W.parent !== W) {
      try { W.parent.postMessage({ gaiaStereo: 'eye-pulse', snap: snap }, '*'); } catch (e) {}
    }
    recomputeFromLocalAndServer(null);
  }

  var serverBusy = false;
  function pulseServer(extraHook, extraOrgan) {
    if (serverBusy && !extraHook) return;
    serverBusy = true;
    var snap = currentHudSnapshot(extraHook, extraOrgan);
    fetch('/api/chiasm', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(snap)
    })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (j) {
        serverBusy = false;
        recomputeFromLocalAndServer(j);
      })
      .catch(function () {
        serverBusy = false;
        recomputeFromLocalAndServer(null);
      });
  }

  function init() {
    injectStyles();
    ensureChrome();
    bindGyro();

    // Pointer & touch gaze tracking
    W.addEventListener('pointermove', function (e) {
      if (!W.innerWidth || !W.innerHeight) return;
      state.gx = Math.max(0, Math.min(1, e.clientX / W.innerWidth));
      state.gy = Math.max(0, Math.min(1, e.clientY / W.innerHeight));
      pulseLocal();
    }, { passive: true });

    W.addEventListener('touchmove', function (e) {
      var t = e.touches && e.touches[0];
      if (!t || !W.innerWidth || !W.innerHeight) return;
      state.gx = Math.max(0, Math.min(1, t.clientX / W.innerWidth));
      state.gy = Math.max(0, Math.min(1, t.clientY / W.innerHeight));
      pulseLocal();
    }, { passive: true });

    // Listen to local BroadcastChannel + iframe postMessage for <5ms twin/tab convergence
    if (bc) {
      bc.onmessage = function (ev) {
        var d = ev && ev.data;
        if (!d || d.type !== 'eye-pulse' || !d.snap) return;
        localPeerCache[d.snap.eye] = d.snap;
        if (d.snap.hook && d.snap.eye !== state.eye) {
          mirrorPeerHook(d.snap.hook, d.snap.organ, d.snap.view);
        }
        recomputeFromLocalAndServer(null);
      };
    }

    W.addEventListener('message', function (ev) {
      var d = ev && ev.data;
      if (!d || d.gaiaStereo !== 'eye-pulse' || !d.snap) return;
      localPeerCache[d.snap.eye] = d.snap;
      if (d.snap.hook && d.snap.eye !== state.eye) {
        mirrorPeerHook(d.snap.hook, d.snap.organ, d.snap.view);
      }
      recomputeFromLocalAndServer(null);
    });

    // Forward ? / ?? / ??? / O hook events across the Optic Chiasm!
    D.addEventListener('nestgate-hook', function (e) {
      var det = (e && e.detail) || {};
      pulseLocal(det.mark, det.target);
      pulseServer(det.mark, det.target);
    });

    D.addEventListener('hud-one-view', function () {
      syncPolarPaneClass();
      pulseLocal();
      pulseServer();
    });

    // Keep guarding against float-off.js / #hud-terra mutations while locked
    setInterval(function () {
      ensureChrome();
      applyStereoState();
    }, 1000);

    pulseLocal();
    pulseServer();
    setInterval(function () { pulseServer(); }, 2600);

    W.addEventListener('beforeunload', function () {
      try {
        if (navigator.sendBeacon) {
          navigator.sendBeacon('/api/chiasm', JSON.stringify({ eye: state.eye, chiasm: state.chiasm || undefined, close: true }));
        }
      } catch (e) {}
    });
  }

  W.GaiaStereoChiasm = {
    active: true,
    state: function () { return state; },
    setEye: function (role) {
      if (role !== 'left' && role !== 'right') return;
      state.eye = role;
      state.device = detectDeviceLabel(role);
      pulseLocal();
      pulseServer();
    },
    openTwin: function () { toggleLeftTwin(true); },
    closeTwin: function () { toggleLeftTwin(false); },
    openPair: function () { togglePairModal(true); },
    pulse: function (hook, organ) { pulseLocal(hook, organ); pulseServer(hook, organ); }
  };

  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', init);
  else init();
})();
