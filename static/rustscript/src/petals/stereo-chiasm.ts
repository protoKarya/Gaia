/**
 * stereo-chiasm — Trinocular Optic Chiasm · L/R blink · 3rd eye HUD (RNA).
 * Protein: emitted/stereo-chiasm.js
 */
// @ts-nocheck
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

let D = document;
  let W = window;
  let params = new URLSearchParams(W.location.search || '');

  let isSubframe = (W !== W.top);
  let roleStorageKey = isSubframe ? 'gaia_sub_eye_role' : 'gaia_top_eye_role';

  // ── 1. Eye Role & Chiasm Room Detection ──────────────────────────────────
  function thirdEyeFace() {
    if (!/hud\.primals\.eco$/i.test(W.location.hostname || '')) return false;
    let path = W.location.pathname || '';
    if (path !== '/' && !/\/senses\/?$/.test(path)) return false;
    let hash = (W.location.hash || '').replace(/^#/, '').toLowerCase();
    return hash === '' || hash === 'senses' || ['vitruvian', 'vitruvius', 'eye', 'live', 'body', 'full'].indexOf(hash) >= 0
      || !!D.getElementById('hud-vitruvian-live');
  }

  function detectEyeRole() {
    let qEye = (params.get('eye') || '').toLowerCase();
    if (qEye === 'left' || qEye === 'right') {
      if (!isSubframe && params.get('twin') !== '1') {
        try { sessionStorage.setItem(roleStorageKey, qEye); } catch (e) {}
      }
      return qEye;
    }
    if (!isSubframe) {
      try {
        let saved = sessionStorage.getItem(roleStorageKey);
        if (saved === 'left' || saved === 'right') return saved;
      } catch (e) {}
    }
    let path = (W.location.pathname || '').toLowerCase();
    if (path === '/sense' || path === '/sense.html' || path === '/left-eye' || path === '/iphone') return 'left';
    let reg = W.regime && W.regime.name;
    if (reg === 'single' || reg === 'watch') return 'left';
    if (/iPhone|iPod|Android.*Mobile|Windows Phone|Mobile/i.test(navigator.userAgent || '')) return 'left';
    if ((W.innerWidth || 1024) < 680) return 'left';
    return 'right';
  }

  function detectDeviceLabel(role) {
    let ua = navigator.userAgent || '';
    if (/iPhone/i.test(ua)) return 'iPhone · southGate';
    if (/Pixel/i.test(ua)) return 'Pixel · grapheneGate';
    if (/Android/i.test(ua)) return 'Android · mobile';
    if (params.get('twin') === '1') return 'Mobile Left-Eye Twin';
    return role === 'left' ? 'Mobile · Left Eye' : 'Browser · Right Eye';
  }

  function getChiasmCode() {
    let q = params.get('chiasm');
    if (q && /^[A-Za-z0-9_-]{3,24}$/.test(q)) {
      try { localStorage.setItem('gaia_chiasm_code', q.toLowerCase()); } catch (e) {}
      return q.toLowerCase();
    }
    try {
      let s = localStorage.getItem('gaia_chiasm_code');
      if (s && /^[A-Za-z0-9_-]{3,24}$/.test(s)) return s;
    } catch (e) {}
    return '';
  }

  let state = {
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
    thirdEyeOpen: true,   // THE HUD IS ALWAYS THE 3RD EYE — never sleeps, never blinks!
    locked: true,         // Always anchored at Null 0.00 by the 3rd Eye in the HUD
    trinocular: false,    // True when Left + Right + 3rd Eye are all open (3/3)
    eyesOpenCount: 2,     // 1..3 (3rd Eye = 1 + Left + Right)
    winkLeft: false,      // Manual / comparator wink on Left Eye
    winkRight: false,     // Manual / comparator wink on Right Eye
    autoBlinkL: false,    // Brief 140ms autonomic eyelid shutter (Left)
    autoBlinkR: false,    // Brief 140ms autonomic eyelid shutter (Right)
    comparator: false,    // Alternating L ⇄ R Stereo Blink Comparator mode (period = π/2 s)
    comparatorPhase: 'left',
    vergence: 61.8,
    disparity: 0.3,
    leftPaired: false,
    rightPaired: true,
    leftOpen: false,
    rightOpen: true,
    leftPeer: null,
    rightPeer: null,
    focus: { x: 0.5, y: 0.5, view: 'centre', organ: 'chipmunk', layer: 'skin', klein: false, hook: null, hook_seq: 0 },
    lastHookSeq: 0,
    keepTerraOpen: false,
    twinOpen: false,
    /** Human face: mobile L + desktop R = partial hemifields; 3rd eye = optic chiasm at nose tip. */
    faceMirror: false,
    /** HUD law: L 9:16 mobile · R 16:9 desk · Gaia square 9:9≡16:16 · 90° L↔R chiasm. */
    aspect: '16:9',
    aspectMode: 'landscape',
    aspectShiftDeg: 0,
    aspectSeat: 'R',
    pairModalOpen: false,
    pairRoute: 'pi-self', // routes are limbs; identity is shared organism
    // π-body shared localhost — NOT a gate. LAN/VPS/mesh/ALL collapse here.
    organism_ip: 'o.69.0.96.O',
    piLan: {
      self_ip: 'o.69.0.96.O',
      self_gate: 'GAIA@HOME',
      organism_ip: 'o.69.0.96.O',
      northGate: '192.168.4.147',
      eastGate: '192.168.4.248',
      grapheneGate: '192.168.9.217',
      grapheneLan: '192.168.4.249',
      pi_gate_port: 4197,
      gate_port: 8443
    }
  };
  state.device = detectDeviceLabel(state.eye);
  // Desktop R defaults into face-mirror; twin subframe is always L socket of the face.
  state.faceMirror = params.get('face') === '1' || params.get('twin') === '1' || (!isSubframe && state.eye === 'right');

  /** L 9:16 mobile · R 16:9 desk · Gaia square 9:9 ≡ 16:16. */
  function applyAspectDom() {
    try {
      let root = D.documentElement;
      if (root) {
        root.dataset.hudAspect = state.aspectMode;
        root.dataset.aspect = state.aspect;
        root.dataset.aspectShift = String(state.aspectShiftDeg);
        root.dataset.aspectSeat = state.aspectSeat || '';
        root.style.setProperty('--hud-aspect', state.aspect);
        root.style.setProperty('--hud-aspect-shift', state.aspectShiftDeg + 'deg');
        root.style.setProperty('--hud-gaia-square', '1/1');
      }
      if (D.body) {
        D.body.dataset.hudAspect = state.aspectMode;
        D.body.dataset.aspect = state.aspect;
        D.body.dataset.aspectSeat = state.aspectSeat || '';
      }
    } catch (e) {}
  }
  function paintAspectTriad() {
    let dock = D.getElementById('hud-aspect-triad');
    if (!dock) return;
    dock.querySelectorAll('[data-seat]').forEach((btn) => {
      btn.classList.toggle('on', btn.getAttribute('data-seat') === state.aspectSeat);
    });
  }
  function ensureAspectTriad() {
    if (isSubframe) return;
    let dock = D.getElementById('hud-aspect-triad');
    if (!dock) {
      dock = D.createElement('div');
      dock.id = 'hud-aspect-triad';
      dock.setAttribute('role', 'group');
      dock.setAttribute('aria-label', 'L mobile 9:16 · Gaia square · R desk 16:9');
      dock.innerHTML =
        '<button type="button" class="hat-pane hat-L" data-seat="L" title="L · mobile 9:16">L<br><em>9:16</em></button>' +
        '<button type="button" class="hat-pane hat-G" data-seat="Gaia" title="Gaia · square 9:9 ≡ 16:16">Gaia<br><em>9:9 · 16:16</em></button>' +
        '<button type="button" class="hat-pane hat-R" data-seat="R" title="R · desk 16:9">R<br><em>16:9</em></button>';
      let host = D.getElementById('optic-chiasm') || D.getElementById('hud-stage') || D.body;
      if (host && host.parentNode) host.parentNode.insertBefore(dock, host.nextSibling);
      else D.body.appendChild(dock);
      dock.querySelectorAll('[data-seat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          let seat = btn.getAttribute('data-seat') || 'Gaia';
          let map = { L: '9:16', R: '16:9', Gaia: '1:1' };
          let u = new URL(W.location.href);
          u.searchParams.set('aspect', map[seat] || '1:1');
          if (seat === 'L') u.searchParams.set('eye', 'left');
          else if (seat === 'R') u.searchParams.set('eye', 'right');
          else u.searchParams.delete('eye');
          W.history.replaceState(null, '', u.toString());
          params = new URLSearchParams(u.search);
          detectAspectChiasm();
          paintAspectTriad();
        });
      });
    }
    paintAspectTriad();
  }
  function detectAspectChiasm() {
    if (thirdEyeFace()) {
      state.aspectMode = 'square';
      state.aspect = '1:1';
      state.aspectShiftDeg = 0;
      state.aspectSeat = 'Gaia';
      applyAspectDom();
      ensureAspectTriad();
      return state;
    }
    let w = W.innerWidth || 1024;
    let h = W.innerHeight || 768;
    let portrait = h > w;
    let q = (params.get('aspect') || '').trim().toLowerCase();
    if (q === '16:9' || q === 'r' || q === 'desk' || q === 'desktop') portrait = false;
    else if (q === '9:16' || q === 'l' || q === 'mobile' || q === 'phone') portrait = true;
    else if (q === '1:1' || q === '9:9' || q === '16:16' || q === 'gaia' || q === 'square') {
      state.aspectMode = 'square';
      state.aspect = '1:1';
      state.aspectShiftDeg = 0;
      state.aspectSeat = 'Gaia';
      applyAspectDom();
      ensureAspectTriad();
      return state;
    }
    state.aspectMode = portrait ? 'portrait' : 'landscape';
    state.aspect = portrait ? '9:16' : '16:9';
    state.aspectShiftDeg = portrait ? 90 : 0;
    state.aspectSeat = portrait ? 'L' : 'R';
    applyAspectDom();
    ensureAspectTriad();
    return state;
  }
  detectAspectChiasm();
  W.addEventListener('resize', function () {
    detectAspectChiasm();
    try { if (state.faceMirror && typeof applyFaceMirror === 'function') applyFaceMirror(); } catch (e) {}
  });
  W.addEventListener('orientationchange', function () {
    setTimeout(function () {
      detectAspectChiasm();
      try { if (state.faceMirror && typeof applyFaceMirror === 'function') applyFaceMirror(); } catch (e) {}
    }, 120);
  });

  // ── Pure ISO/IEC 18004 QR Code + bingoCube [5×5×5] Encoder (Versions 1..6 Level L, up to 134 bytes) ──
  let QR_V_SPEC = [
    null,
    { size: 21, total: 26,  data: 19,  ecPerBlock: 7,  blocks: 1, align: [] },
    { size: 25, total: 44,  data: 34,  ecPerBlock: 10, blocks: 1, align: [6, 18] },
    { size: 29, total: 70,  data: 55,  ecPerBlock: 15, blocks: 1, align: [6, 22] },
    { size: 33, total: 100, data: 80,  ecPerBlock: 20, blocks: 1, align: [6, 26] },
    { size: 37, total: 134, data: 108, ecPerBlock: 26, blocks: 1, align: [6, 30] },
    { size: 41, total: 172, data: 136, ecPerBlock: 18, blocks: 2, align: [6, 34] }
  ];
  let GF_EXP = new Uint8Array(512), GF_LOG = new Uint8Array(256);
  (function initGF() {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      GF_EXP[i] = x; GF_LOG[x] = i;
      x <<= 1; if (x & 0x100) x ^= 0x11d;
    }
    for (let j = 255; j < 512; j++) GF_EXP[j] = GF_EXP[j - 255];
  })();
  function gfMul(a, b) { return (a === 0 || b === 0) ? 0 : GF_EXP[GF_LOG[a] + GF_LOG[b]]; }
  function rsEncode(dataBytes, ecLen) {
    let gen = [1];
    for (let i = 0; i < ecLen; i++) {
      let next = new Array(gen.length + 1).fill(0);
      for (let j = 0; j < gen.length; j++) {
        next[j] ^= gen[j];
        next[j + 1] ^= gfMul(gen[j], GF_EXP[i]);
      }
      gen = next;
    }
    let msg = dataBytes.slice();
    for (let k = 0; k < ecLen; k++) msg.push(0);
    for (let p = 0; p < dataBytes.length; p++) {
      let coef = msg[p];
      if (coef !== 0) {
        for (let g = 0; g < gen.length; g++) msg[p + g] ^= gfMul(gen[g], coef);
      }
    }
    return msg.slice(dataBytes.length);
  }
  function encodeIsoQr(text) {
    let utf8 = [];
    for (let i = 0; i < text.length; i++) {
      let c = text.charCodeAt(i);
      if (c < 0x80) utf8.push(c);
      else if (c < 0x800) utf8.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      else utf8.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
    }
    let ver = 1;
    while (ver <= 6 && utf8.length > QR_V_SPEC[ver].data - 2) ver++;
    if (ver > 6) { utf8 = utf8.slice(0, 132); ver = 6; }
    let spec = QR_V_SPEC[ver], N = spec.size;

    // Bit stream: 0100 (byte mode) + 8-bit length + bytes + terminator + pad 0xEC/0x11
    let bits = [];
    function pushBits(val, len) { for (let b = len - 1; b >= 0; b--) bits.push((val >> b) & 1); }
    pushBits(4, 4);
    pushBits(utf8.length, 8);
    utf8.forEach(function (b) { pushBits(b, 8); });
    for (let t = 0; t < 4 && bits.length < spec.data * 8; t++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);
    let dataCw = [];
    for (let bi = 0; bi < bits.length; bi += 8) {
      let byteVal = 0;
      for (let k = 0; k < 8; k++) byteVal = (byteVal << 1) | bits[bi + k];
      dataCw.push(byteVal);
    }
    let padIdx = 0;
    while (dataCw.length < spec.data) { dataCw.push(padIdx % 2 === 0 ? 0xec : 0x11); padIdx++; }

    let finalCw = [];
    if (spec.blocks === 1) {
      finalCw = dataCw.concat(rsEncode(dataCw, spec.ecPerBlock));
    } else {
      let half = spec.data / 2;
      let b1 = dataCw.slice(0, half), b2 = dataCw.slice(half);
      let e1 = rsEncode(b1, spec.ecPerBlock), e2 = rsEncode(b2, spec.ecPerBlock);
      for (let d = 0; d < half; d++) finalCw.push(b1[d], b2[d]);
      for (let e = 0; e < spec.ecPerBlock; e++) finalCw.push(e1[e], e2[e]);
    }

    let mat = [], res = [];
    for (let r = 0; r < N; r++) { mat.push(new Uint8Array(N)); res.push(new Uint8Array(N)); }
    function setMod(r, c, v) { if (r >= 0 && r < N && c >= 0 && c < N) { mat[r][c] = v ? 1 : 0; res[r][c] = 1; } }
    function placeFinder(r0, c0) {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          let inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          let onRing = dr === 0 || dr === 6 || dc === 0 || dc === 6;
          let inCore = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
          setMod(r0 + dr, c0 + dc, inOuter && (onRing || inCore));
        }
      }
    }
    placeFinder(0, 0); placeFinder(0, N - 7); placeFinder(N - 7, 0);
    if (spec.align.length) {
      for (let ai = 0; ai < spec.align.length; ai++) {
        for (let aj = 0; aj < spec.align.length; aj++) {
          let ar = spec.align[ai], ac = spec.align[aj];
          if ((ar < 9 && ac < 9) || (ar < 9 && ac > N - 10) || (ar > N - 10 && ac < 9)) continue;
          for (let dr2 = -2; dr2 <= 2; dr2++) {
            for (let dc2 = -2; dc2 <= 2; dc2++) {
              setMod(ar + dr2, ac + dc2, Math.max(Math.abs(dr2), Math.abs(dc2)) !== 1);
            }
          }
        }
      }
    }
    for (let ti = 8; ti < N - 8; ti++) {
      if (!res[6][ti]) setMod(6, ti, ti % 2 === 0);
      if (!res[ti][6]) setMod(ti, 6, ti % 2 === 0);
    }
    setMod(4 * ver + 9, 8, 1); // dark module
    // Reserve format areas
    for (let fi = 0; fi < 9; fi++) {
      if (!res[8][fi]) res[8][fi] = 1;
      if (!res[fi][8]) res[fi][8] = 1;
    }
    for (let fj = 0; fj < 8; fj++) {
      res[8][N - 1 - fj] = 1;
      res[N - 1 - fj][8] = 1;
    }

    // Zig-zag upward/downward placement + Mask 0 ((r + c) % 2 === 0)
    let cwBits = [];
    finalCw.forEach(function (b) { for (let k = 7; k >= 0; k--) cwBits.push((b >> k) & 1); });
    let bitPtr = 0, upward = true;
    for (let col = N - 1; col >= 1; col -= 2) {
      if (col === 6) col--;
      for (let step = 0; step < N; step++) {
        let row = upward ? (N - 1 - step) : step;
        for (let dx = 0; dx < 2; dx++) {
          let cc = col - dx;
          if (!res[row][cc]) {
            let bit = bitPtr < cwBits.length ? cwBits[bitPtr++] : 0;
            if ((row + cc) % 2 === 0) bit ^= 1;
            mat[row][cc] = bit;
          }
        }
      }
      upward = !upward;
    }

    // Format Info for Level L (01), Mask 0 (000) => 0x77C4 (111011111000100)
    let fmt = 0x77c4;
    let fCoordsA = [[8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[8,7],[8,8],[7,8],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8]];
    for (let q = 0; q < 15; q++) {
      let fb = (fmt >> (14 - q)) & 1;
      mat[fCoordsA[q][0]][fCoordsA[q][1]] = fb;
      if (q < 7) mat[N - 1 - q][8] = fb;
      else mat[8][N - 15 + q] = fb;
    }
    return { size: N, modules: mat, version: ver };
  }

  function bingoHashCoords(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    h >>>= 0;
    return {
      x: (h % 5) + 1,
      y: ((h >> 4) % 5) + 1,
      z: ((h >> 8) % 5) + 1,
      hex: ('00000000' + h.toString(16)).slice(-8)
    };
  }

  function renderBingoCubeQr(canvas, urlText) {
    if (!canvas) return null;
    let qr = encodeIsoQr(urlText);
    let bc = bingoHashCoords(urlText);
    let quiet = 4;
    let totalMods = qr.size + quiet * 2;
    let scale = Math.max(4, Math.floor(204 / totalMods));
    let pxSize = totalMods * scale;
    canvas.width = pxSize;
    canvas.height = pxSize;
    let ctx = canvas.getContext('2d');

    // High-contrast crisp ivory/white quiet zone so GrapheneOS Pixel 8a camera locks in <80ms
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, pxSize, pxSize);

    for (let r = 0; r < qr.size; r++) {
      for (let c = 0; c < qr.size; c++) {
        if (!qr.modules[r][c]) continue;
        // Tint the 3 finder-eye 3×3 inner cores with dark high-contrast bingoCube chromatic ink (keeps luminance < 0.18 for 100% QR compliance!)
        let inTL = (r >= 2 && r <= 4 && c >= 2 && c <= 4);
        let inTR = (r >= 2 && r <= 4 && c >= qr.size - 5 && c <= qr.size - 3);
        let inBL = (r >= qr.size - 5 && r <= qr.size - 3 && c >= 2 && c <= 4);
        ctx.fillStyle = inTL ? '#0f5132' : inTR ? '#1e1b4b' : inBL ? '#3b0764' : '#090d16';
        ctx.fillRect((c + quiet) * scale, (r + quiet) * scale, scale, scale);
      }
    }
    return bc;
  }

  let bc = null;
  try {
    if (W.BroadcastChannel) bc = new BroadcastChannel('gaia-stereo-chiasm');
  } catch (e) {}

  // ── SVG Eyelid & Unblinking 3rd-Eye Helpers ──────────────────────────────
  function lateralEyeSvg(side, cls) {
    let stroke = side === 'left' ? '#d2a8ff' : '#79c0ff';
    let iris = side === 'left' ? '#a371f7' : '#58a6ff';
    return '<svg class="sc-mini-eye ' + (cls || '') + '" data-eye="' + side + '" width="18" height="12" viewBox="0 0 20 14" aria-hidden="true">'
      + '<g class="sc-svg-lid sc-lid-' + side + '">'
      + '<path d="M1.5 7 Q10 1 18.5 7 Q10 13 1.5 7 Z" fill="rgba(8,11,18,.9)" stroke="' + stroke + '" stroke-width="1.4"/>'
      + '<circle class="sc-iris" cx="10" cy="7" r="3.1" fill="' + iris + '"/>'
      + '<circle class="sc-pupil" cx="10" cy="7" r="1.3" fill="#05070c"/>'
      + '</g>'
      + '<line class="sc-closed-arc sc-arc-' + side + '" x1="3" y1="7.5" x2="17" y2="7.5" stroke="' + stroke + '" stroke-width="1.5" stroke-linecap="round"/>'
      + '</svg>';
  }

  function thirdEyeSvg(size) {
    let w = size || 20, h = Math.round(w * 0.72);
    return '<svg class="sc-third-eye-svg" data-eye="third" width="' + w + '" height="' + h + '" viewBox="0 0 24 18" aria-hidden="true">'
      + '<line x1="12" y1="0.5" x2="12" y2="2.8" stroke="#fde68a" stroke-width="1.2" stroke-linecap="round"/>'
      + '<line x1="12" y1="15.2" x2="12" y2="17.5" stroke="#fde68a" stroke-width="1.2" stroke-linecap="round"/>'
      + '<path d="M1.8 9 Q12 1.4 22.2 9 Q12 16.6 1.8 9 Z" fill="rgba(28,16,46,.95)" stroke="#facc15" stroke-width="1.6"/>'
      + '<circle class="sc-iris" cx="12" cy="9" r="4.1" fill="#c084fc"/>'
      + '<circle class="sc-pupil" cx="12" cy="9" r="1.8" fill="#fef08a"/>'
      + '</svg>';
  }

  // Pupils track human pointer (gx/gy) — ALL 3 eyes of Gaia attend
  function updatePupils(gx, gy) {
    let dx = ((gx == null ? state.gx : gx) - 0.5) * 2.4;
    let dy = ((gy == null ? state.gy : gy) - 0.5) * 1.8;
    D.querySelectorAll('.sc-mini-eye .sc-pupil, .sc-mini-eye .sc-iris').forEach(function (c) {
      let baseX = c.classList.contains('sc-iris') ? 10 : 10;
      let baseY = 7;
      c.setAttribute('cx', (baseX + dx).toFixed(2));
      c.setAttribute('cy', (baseY + dy).toFixed(2));
    });
    D.querySelectorAll('.sc-third-eye-svg .sc-pupil, .sc-third-eye-svg .sc-iris').forEach(function (c) {
      let r = parseFloat(c.getAttribute('r') || '2');
      let baseX = 12, baseY = 9;
      let scale = r > 3 ? 1.4 : 1;
      c.setAttribute('cx', (baseX + dx * scale).toFixed(2));
      c.setAttribute('cy', (baseY + dy * scale).toFixed(2));
    });
  }

  // Gaia nudge: when idle, glance eyes toward SHE's explore targets
  let lastPointerTs = Date.now();
  let nudgeTimer = null;
  let NUDGE_SELECTORS = [
    '[data-tab="desks"]', '[data-tab="mesh"]', '[data-tab="membrane"]', '[data-tab="layers"]',
    'a[href*="browse"]', 'a[href*="footprint"]', 'a[href*="senses"]',
    '.grx-vbtn', '#sn-wrap [data-gate]', '[data-explore]', '#hud-tabs [data-tab]'
  ];
  function pickNudgeTarget() {
    for (let i = 0; i < NUDGE_SELECTORS.length; i++) {
      let nodes = D.querySelectorAll(NUDGE_SELECTORS[i]);
      if (!nodes.length) continue;
      let el = nodes[Math.floor(Math.random() * Math.min(nodes.length, 6))];
      let r = el.getBoundingClientRect();
      if (r.width < 4 || r.height < 4) continue;
      return { el: el, gx: (r.left + r.width / 2) / Math.max(1, W.innerWidth), gy: (r.top + r.height / 2) / Math.max(1, W.innerHeight) };
    }
    return null;
  }
  function runGaiaNudge() {
    if (Date.now() - lastPointerTs < 2800) return; // human still steering
    let t = pickNudgeTarget();
    if (!t) return;
    state.gx = t.gx; state.gy = t.gy;
    updatePupils(t.gx, t.gy);
    updateFocalReticle();
    t.el.classList.add('gaia-eye-nudge');
    setTimeout(function () { try { t.el.classList.remove('gaia-eye-nudge'); } catch (e) {} }, 1600);
    let tip = D.getElementById('gaia-nudge-tip');
    if (!tip) {
      tip = D.createElement('div');
      tip.id = 'gaia-nudge-tip';
      tip.setAttribute('aria-live', 'polite');
      D.body.appendChild(tip);
    }
    tip.textContent = '🧿 Gaia nudges → ' + ((t.el.textContent || t.el.getAttribute('href') || 'explore').trim().slice(0, 42));
    tip.classList.add('show');
    setTimeout(function () { tip.classList.remove('show'); }, 1800);
  }

  // ── 2. Styles: Fix #hud-terra Collision, 3rd-Eye Anchor, Blinking Eyelids & Reticle ──
  function injectStyles() {
    if (D.getElementById('gaia-stereo-chiasm-css')) return;
    let st = D.createElement('style');
    st.id = 'gaia-stereo-chiasm-css';
    st.textContent = [
      /* Fix #hud-terra (38.2% polar pane) colliding with #hud-centre / #hud-null at 50vw! */
      'body.has-polar-pane:not([data-hud-view="orrery"]) #hud-centre,',
      'body.has-polar-pane:not([data-hud-view="orrery"]) #hud-null,',
      'body.has-polar-pane:not([data-hud-view="orrery"]) #hud-null-orbit {',
      '  left: calc(let(--phi-major, 61.8%) * 0.5) !important;',
      '}',
      /* When Trinocular Stereo is active (Mobile = Left Eye holds polar body, Browser = Right Eye, HUD = 3rd Eye): */
      'body[data-trinocular="1"][data-eye-role="right"]:not(.keep-terra-pane) #hud-terra { display: none !important; }',
      'body[data-trinocular="1"][data-eye-role="right"]:not(.keep-terra-pane) #hud-stage {',
      '  width: 100% !important; max-width: min(1280px, 96vw) !important; margin: 0 auto !important; padding-right: 0 !important;',
      '}',
      /* THE HUD IS ALWAYS THE 3RD EYE: never float unlocked or dusk-fade away! */
      'body[data-third-eye="open"] { --hud-dusk: 0 !important; }',
      'body[data-third-eye="open"] #float-off { opacity: 0 !important; transition: opacity .35s ease; pointer-events: none !important; }',
      'nav.gaia-nav[data-helix-own] { background: transparent !important; -webkit-backdrop-filter: none !important; backdrop-filter: none !important; border-bottom-color: transparent !important; }',
      /* Plumb Null-Polar Axis Lock */
      'nav.gaia-nav, #hud-one, #tube-cross-svg, #ng-corona-svg, #triOverlay svg, svg[data-polar-locked="1"] { transform: none !important; rotate: 0deg !important; }',
      'body[data-third-eye="open"] #hud-one {',
      '  border-color: rgba(250, 204, 21, .42) !important;',
      '  box-shadow: 0 0 0 1px rgba(192, 132, 252, .18), 0 8px 28px rgba(0, 0, 0, .55) !important;',
      '}',
      'body[data-trinocular="1"] #hud-one {',
      '  border-color: rgba(90, 184, 122, .62) !important;',
      '  box-shadow: 0 0 0 1px rgba(250, 204, 21, .28), 0 8px 28px rgba(0, 0, 0, .55) !important;',
      '}',
      /* Crisp biological SVG eyelid shutter (Left & Right blink; 3rd Eye NEVER blinks!) */
      '.sc-mini-eye, .sc-third-eye-svg { vertical-align: -2px; flex-shrink: 0; overflow: visible; }',
      '.sc-svg-lid { transform-box: fill-box; transform-origin: center; transition: transform 95ms cubic-bezier(.4, 0, .2, 1), opacity 95ms ease; }',
      '.sc-closed-arc { opacity: 0; transition: opacity 85ms ease; }',
      '.is-blinked-l .sc-lid-left, .sc-eye-chip.left.blinked .sc-lid-left { transform: scaleY(0.08); opacity: .25; }',
      '.is-blinked-l .sc-arc-left, .sc-eye-chip.left.blinked .sc-arc-left { opacity: 1; }',
      '.is-blinked-r .sc-lid-right, .sc-eye-chip.right.blinked .sc-lid-right { transform: scaleY(0.08); opacity: .25; }',
      '.is-blinked-r .sc-arc-right, .sc-eye-chip.right.blinked .sc-arc-right { opacity: 1; }',
      '.sc-third-eye-svg { filter: drop-shadow(0 0 6px rgba(250, 204, 21, .55)); }',
      /* Status triad badge inside #hud-one */
      '#stereo-hud-pill {',
      '  display: inline-flex; align-items: center; gap: 6px; padding: 3px 10px; border-radius: 999px;',
      '  font: 600 10px/1.3 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; cursor: pointer;',
      '  border: 1px solid rgba(250, 204, 21, .52); background: linear-gradient(90deg, rgba(163,113,247,.14), rgba(250,204,21,.14), rgba(88,166,255,.14));',
      '  color: #fde68a; white-space: nowrap; transition: all .22s ease; box-shadow: 0 0 14px rgba(192, 132, 252, .18);',
      '}',
      /* When Chromium litho has no #hud-one host — float the triad top-center */
      'body > #stereo-hud-pill {',
      '  position: fixed; top: 10px; left: 50%; transform: translateX(-50%); z-index: 10050;',
      '}',
      '#stereo-hud-pill.trinocular {',
      '  border-color: rgba(74, 222, 128, .72); color: #bbf7d0;',
      '  box-shadow: 0 0 16px rgba(74, 222, 128, .25);',
      '}',
      '.gaia-eye-nudge { outline: 2px solid rgba(250,204,21,.85) !important; outline-offset: 3px !important;',
      '  box-shadow: 0 0 18px rgba(250,204,21,.45) !important; transition: outline .2s, box-shadow .2s; }',
      '#gaia-nudge-tip {',
      '  position: fixed; bottom: 56px; left: 50%; transform: translateX(-50%) translateY(8px); z-index: 10060;',
      '  padding: 6px 12px; border-radius: 999px; font: 600 11px/1.3 ui-monospace,monospace;',
      '  background: rgba(12,16,24,.94); border: 1px solid rgba(250,204,21,.55); color: #fde68a;',
      '  opacity: 0; pointer-events: none; transition: opacity .25s, transform .25s;',
      '}',
      '#gaia-nudge-tip.show { opacity: 1; transform: translateX(-50%) translateY(0); }',
      /* Upgraded #optic-chiasm bar */
      '#optic-chiasm.stereo-chiasm-bar {',
      '  position: fixed !important; bottom: 8px !important; left: 50% !important; transform: translateX(-50%) !important;',
      '  z-index: 1002 !important; display: flex !important; flex-wrap: nowrap; align-items: center; gap: 6px !important;',
      '  padding: 5px 11px !important; border-radius: 999px !important; background: rgba(8, 11, 16, .95) !important;',
      '  border: 1px solid rgba(250, 204, 21, .38) !important; backdrop-filter: blur(10px);',
      '  font: 10.5px/1.3 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace !important; max-width: calc(100vw - 10px);',
      '  box-shadow: 0 0 22px rgba(192, 132, 252, .16), 0 4px 18px rgba(0,0,0,.68) !important;',
      '}',
      '#optic-chiasm.stereo-chiasm-bar.trinocular {',
      '  border-color: rgba(74, 222, 128, .65) !important;',
      '  box-shadow: 0 0 24px rgba(74, 222, 128, .22), 0 4px 18px rgba(0,0,0,.68) !important;',
      '}',
      '.sc-eye-chip {',
      '  display: inline-flex; align-items: center; gap: 5px; padding: 3px 9px; border-radius: 999px;',
      '  border: 1px solid rgba(255,255,255,.14); color: #9ca3af; background: rgba(255,255,255,.04);',
      '  white-space: nowrap; font: 600 10px/1.2 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; cursor: pointer;',
      '  transition: border-color .18s, background .18s, opacity .18s;',
      '}',
      '.sc-eye-chip:hover { border-color: #fde68a; color: #fff; }',
      '.sc-eye-chip.left.open { border-color: rgba(163, 113, 247, .62); color: #e9d5ff; background: rgba(163, 113, 247, .15); }',
      '.sc-eye-chip.right.open { border-color: rgba(88, 166, 255, .62); color: #bae6fd; background: rgba(88, 166, 255, .15); }',
      '.sc-eye-chip.winked { border-style: dashed; opacity: .72; }',
      '.sc-eye-chip.me { font-weight: 700; }',
      '.sc-focus-core {',
      '  display: inline-flex; align-items: center; gap: 6px; padding: 4px 11px; border-radius: 999px;',
      '  border: 1.5px solid rgba(250, 204, 21, .68); background: linear-gradient(135deg, rgba(46, 22, 74, .82), rgba(20, 42, 34, .82));',
      '  color: #fef08a; font-weight: 700; font-size: 10.5px; cursor: pointer; white-space: nowrap;',
      '  box-shadow: 0 0 14px rgba(250, 204, 21, .22);',
      '}',
      '.sc-focus-core.trinocular {',
      '  border-color: rgba(74, 222, 128, .8); color: #bbf7d0;',
      '  box-shadow: 0 0 16px rgba(74, 222, 128, .28);',
      '}',
      '.sc-btn {',
      '  font: 600 10px/1.2 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;',
      '  padding: 4px 8px; border-radius: 999px; border: 1px solid rgba(255,255,255,.16);',
      '  background: rgba(22, 27, 34, .9); color: #c9d1d9; cursor: pointer; white-space: nowrap;',
      '}',
      '.sc-btn:hover { border-color: #58a6ff; color: #fff; }',
      '.sc-btn.active { border-color: #facc15; color: #fef08a; background: rgba(250, 204, 21, .16); }',
      /* Always-Open 3rd-Eye HUD Reticle */
      '#chiasm-focus-reticle {',
      '  position: fixed; left: 50%; top: 50%; width: 38px; height: 28px; margin: -14px 0 0 -19px;',
      '  pointer-events: none; z-index: 995; display: flex; align-items: center; justify-content: center;',
      '  transition: left .18s ease-out, top .18s ease-out, transform .18s ease, opacity .25s;',
      '  opacity: .72; filter: drop-shadow(0 0 10px rgba(250, 204, 21, .35));',
      '}',
      'body[data-wink="left"] #chiasm-focus-reticle { transform: translateX(6px); filter: drop-shadow(0 0 12px rgba(88, 166, 255, .55)); }',
      'body[data-wink="right"] #chiasm-focus-reticle { transform: translateX(-6px); filter: drop-shadow(0 0 12px rgba(163, 113, 247, .55)); }',
      'body[data-wink="both"] #chiasm-focus-reticle { transform: scale(1.22); opacity: .96; filter: drop-shadow(0 0 18px rgba(250, 204, 21, .8)); }',
      /* Pairing & bingoCube QR Modal */
      '#sc-pair-modal {',
      '  position: fixed; bottom: 52px; left: 50%; transform: translateX(-50%); z-index: 1005;',
      '  width: min(560px, 95vw); background: rgba(9, 13, 20, .98); border: 1.5px solid rgba(74, 222, 128, .55);',
      '  border-radius: 16px; padding: 14px 16px; color: #c9d1d9; box-shadow: 0 20px 60px rgba(0,0,0,.88);',
      '  font: 11px/1.45 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; display: none;',
      '}',
      '#sc-pair-modal.open { display: block; }',
      '#sc-pair-modal h4 { margin: 0 0 8px; font-size: 12px; color: #4ade80; letter-spacing: .05em; display: flex; align-items: center; justify-content: space-between; }',
      '.sc-bingo-grid { display: grid; grid-template-columns: 186px minmax(0, 1fr); gap: 14px; align-items: center; }',
      '@media (max-width: 540px) { .sc-bingo-grid { grid-template-columns: 1fr; justify-items: center; } }',
      '.sc-bingo-card {',
      '  background: linear-gradient(145deg, #111927, #070a10); border: 1.5px solid rgba(250, 204, 21, .55);',
      '  border-radius: 12px; padding: 8px; text-align: center; box-shadow: 0 0 24px rgba(74, 222, 128, .14);',
      '}',
      '#sc-bingocube-qr { width: 168px; height: 168px; border-radius: 6px; image-rendering: pixelated; display: block; margin: 0 auto; }',
      '.sc-bingo-meta { margin-top: 5px; font-size: 9.5px; color: #fde68a; letter-spacing: .04em; }',
      '.sc-route-pills { display: flex; flex-wrap: wrap; gap: 5px; margin: 6px 0; }',
      '.sc-route-btn {',
      '  background: #0d131d; color: #9ca3af; border: 1px solid #283548; border-radius: 7px;',
      '  padding: 4px 8px; font: 10px ui-monospace, monospace; cursor: pointer; text-align: left;',
      '}',
      '.sc-route-btn.active { color: #ecfdf5; border-color: #4ade80; background: rgba(34, 197, 94, .18); font-weight: 700; }',
      '.sc-url-box { display: flex; gap: 6px; margin: 6px 0; align-items: center; }',
      '.sc-url-box input {',
      '  flex: 1; background: #06080c; border: 1px solid #30363d; border-radius: 8px; padding: 5px 8px;',
      '  color: #7ee787; font: 10.5px ui-monospace, monospace; outline: none;',
      '}',
      /* Embedded Mobile Left-Eye Twin Dock */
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
      /* FACE MIRROR — L/R partial hemifields · nose tip = optic chiasm */
      'html[data-face-mirror="1"] { --sc-hemi: 42%; --sc-nose-x: 50%; --sc-gaze-l: 0.35; --sc-gaze-r: 0.65; --sc-disp: 0.3; }',
      'html[data-face-mirror="1"] body { perspective: 1400px; }',
      'html[data-face-mirror="1"] #sc-left-twin.open {',
      '  left: max(8px, 2vw); bottom: 64px; width: min(36vw, 380px); height: min(62vh, 560px);',
      '  border-radius: 28px 18px 22px 28px; border-color: rgba(163,113,247,.85);',
      '  box-shadow: -8px 12px 40px rgba(88,40,160,.35), 0 0 0 1px rgba(250,204,21,.15);',
      '  transform: perspective(900px) rotateY(8deg) rotateZ(-1.2deg); transform-origin: right center;',
      '}',
      'html[data-face-mirror="1"] #sc-left-twin iframe {',
      '  clip-path: inset(0 var(--sc-hemi) 0 0);',
      '  filter: saturate(1.05) contrast(1.04);',
      '  transform: translateX(calc((0.5 - var(--sc-gaze-l)) * -18px));',
      '}',
      'html[data-face-mirror="1"][data-eye-hemi="right"] #hud-one,',
      'html[data-face-mirror="1"][data-eye-hemi="right"] #hud-stage,',
      'html[data-face-mirror="1"][data-eye-hemi="right"] #hud-trefoil-sovereign {',
      '  transform: perspective(1400px) rotateY(-5deg); transform-origin: left center;',
      '  clip-path: inset(0 0 0 calc(var(--sc-hemi) - 18%));',
      '}',
      'html[data-face-mirror="1"][data-eye-hemi="left"] body {',
      '  clip-path: inset(0 calc(var(--sc-hemi) - 12%) 0 0);',
      '}',
      'html[data-eye-hemi="chiasm"] body, html[data-eye-hemi="chiasm"] #hud-one, html[data-eye-hemi="chiasm"] #hud-trefoil-sovereign {',
      '  clip-path: none !important; transform: none !important;',
      '}',
      'html[data-eye-hemi="chiasm"] #hud-stage { clip-path: none !important; transform: none !important; }',
      'html[data-eye-hemi="chiasm"] #chiasm-focus-reticle {',
      '  left: calc(var(--sc-nose-x, 50) * 1%); top: calc(var(--sc-nose-y, 50) * 1%);',
      '}',
      'html[data-face-mirror="1"] #optic-chiasm.stereo-chiasm-bar {',
      '  position: fixed; bottom: 10px; left: 50%; transform: translateX(-50%); width: min(720px, 92vw);',
      '  border-radius: 999px; border: 1.5px solid rgba(250,204,21,.55);',
      '  box-shadow: 0 0 24px rgba(250,204,21,.22), 0 8px 28px rgba(0,0,0,.55);',
      '  background: linear-gradient(90deg, rgba(88,40,160,.35), rgba(20,16,8,.92) 38%, rgba(20,16,8,.92) 62%, rgba(30,80,160,.35));',
      '}',
      'html[data-face-mirror="1"] #optic-chiasm.stereo-chiasm-bar::before {',
      '  content: ""; position: absolute; left: 18%; right: 18%; top: 50%; height: 2px;',
      '  background: linear-gradient(90deg, transparent, #a371f7 20%, #facc15 50%, #58a6ff 80%, transparent);',
      '  transform: translateY(-50%) rotate(-7deg); opacity: .85; pointer-events: none;',
      '}',
      'html[data-face-mirror="1"] #optic-chiasm.stereo-chiasm-bar::after {',
      '  content: ""; position: absolute; left: 18%; right: 18%; top: 50%; height: 2px;',
      '  background: linear-gradient(90deg, transparent, #58a6ff 20%, #facc15 50%, #a371f7 80%, transparent);',
      '  transform: translateY(-50%) rotate(7deg); opacity: .85; pointer-events: none;',
      '}',
      'html[data-face-mirror="1"] #sc-focus-btn {',
      '  z-index: 2; border-color: #facc15; box-shadow: 0 0 16px rgba(250,204,21,.45);',
      '}',
      'html[data-face-mirror="1"] #chiasm-focus-reticle {',
      '  left: calc(var(--sc-nose-x) * 1%); top: 48%;',
      '}',
      'html[data-face-mirror="1"] .sc-btn.face-on { border-color: #facc15; color: #fde68a; background: rgba(250,204,21,.12); }',
      /* 90° ASPECT CHIASM — L 9:16 · R 16:9 · Gaia square 9:9≡16:16 */
      'html[data-hud-aspect="landscape"] { --hud-frame: 16/9; --hud-aspect-label: "16:9"; }',
      'html[data-hud-aspect="portrait"] { --hud-frame: 9/16; --hud-aspect-label: "9:16"; }',
      'html[data-hud-aspect="square"] { --hud-frame: 1/1; --hud-aspect-label: "1:1"; }',
      '#hud-aspect-triad{display:flex;gap:6px;justify-content:flex-end;align-items:center;padding:6px 8px;position:sticky;top:0;z-index:998;max-height:52px;overflow:hidden;background:rgba(8,10,14,.92);border-bottom:1px solid #243040}',
      '#hud-aspect-triad .hat-pane{flex:0 0 auto;height:40px;min-height:0;aspect-ratio:auto;max-width:none;border:1px solid #334155;border-radius:10px;background:#0a0c0f;color:#9a958d;font:600 11px/1.2 ui-monospace,monospace;cursor:pointer;padding:4px 8px}',
      '#hud-aspect-triad .hat-pane em{display:block;font-style:normal;font-weight:500;color:#64748b;margin-top:2px;font-size:10px}',
      '#hud-aspect-triad .hat-L{aspect-ratio:auto}',
      '#hud-aspect-triad .hat-R{aspect-ratio:auto}',
      '#hud-aspect-triad .hat-G{aspect-ratio:auto;border-color:#fde04755;color:#fde68a}',
      '#hud-aspect-triad .hat-pane.on{border-color:#7ea6dc;color:#e0dcd6;box-shadow:0 0 0 1px #7ea6dc inset}',
      '#hud-aspect-triad .hat-G.on{border-color:#fde047;box-shadow:0 0 0 1px #fde047 inset}',
      '@media (min-width:900px){#hud-aspect-triad{justify-content:flex-end}#hud-aspect-triad .hat-pane{flex:0 0 auto}}',
      'html[data-aspect-shift="90"] #hud-stage,',
      'html[data-aspect-shift="90"] #hud-trefoil-sovereign,',
      'html[data-aspect-shift="90"] #hud-one {',
      '  --sc-aspect-rot: 0deg;', /* content stays upright; the *frame* is the 90° law */
      '}',
      'html[data-hud-aspect="portrait"] #optic-chiasm.stereo-chiasm-bar::after {',
      '  content: " · 9:16 · 90°";',
      '}',
      '@media (orientation: portrait) {',
      '  html:not([data-aspect="16:9"]) { --hud-aspect-shift: 90deg; }',
      '}',
      '@media (orientation: landscape) {',
      '  html:not([data-aspect="9:16"]) { --hud-aspect-shift: 0deg; }',
      '}',
      /* Mobile Left-Eye Banner when viewing on phone */
      '#sc-mobile-lens-bar {',
      '  position: sticky; top: 0; z-index: 999; display: flex; align-items: center; justify-content: space-between;',
      '  gap: 8px; padding: 6px 10px; background: rgba(20, 14, 34, .94); border-bottom: 1px solid rgba(163, 113, 247, .45);',
      '  font: 10.5px ui-monospace, monospace; color: #d2a8ff;',
      '}',
      'button[data-sky].on { outline: 1px solid #fde047; color: #fde68a; }',
      '#sc-eyes-view { position: fixed; left: 50%; top: 42%; transform: translate(-50%, -50%); z-index: 1000; display: flex; flex-direction: column; gap: 4px; padding: 16px 22px; background: rgba(8,10,14,.94); border: 1px solid rgba(250,204,21,.65); color: #fde68a; font: 600 13px ui-monospace, monospace; }',
      '#sc-eyes-view[hidden] { display: none !important; }',
      '@media (max-width: 820px) {',
      '  #optic-chiasm.stereo-chiasm-bar {',
      '    gap: 4px !important; padding: 4px 8px !important; font-size: 9.5px !important;',
      '    flex-wrap: wrap !important; justify-content: center;',
      '    left: 6px !important; right: 6px !important; width: auto !important; max-width: none !important;',
      '    transform: none !important; border-radius: 16px !important;',
      '  }',
      '  #hud-aspect-triad {',
      '    position: sticky !important; top: 0 !important; bottom: auto !important;',
      '    left: auto !important; right: auto !important; z-index: 998 !important;',
      '  }',
      '  button[data-sky].on { outline: 1px solid #fde047; color: #fde68a; }',
      '  #hud-aspect-triad .hat-pane {',
      '    aspect-ratio: auto !important; height: 40px !important; min-height: 0 !important;',
      '    max-width: none !important; flex: 0 0 auto !important;',
      '  }',
      '  .sc-hide-sm { display: none !important; }',
      '  html[data-face-mirror="1"] #sc-left-twin.open { width: min(92vw, 360px); transform: none; }',
      '}'
    ].join('\n');
    D.head.appendChild(st);
  }

  // ── 3. Read Current HUD State, Blink State & Sensors ─────────────────────
  function isLeftBlinked() {
    return !!(state.winkLeft || state.autoBlinkL || (state.comparator && state.comparatorPhase === 'left'));
  }
  function isRightBlinked() {
    return !!(state.winkRight || state.autoBlinkR || (state.comparator && state.comparatorPhase === 'right'));
  }

  function currentHudSnapshot(extraHook, extraOrgan) {
    let view = (D.body && D.body.getAttribute('data-hud-view')) || (state.eye === 'left' ? 'layers' : 'centre');
    let nh = W.NestGateHooks && W.NestGateHooks.state ? W.NestGateHooks.state() : null;
    let cb = W.ChipmunkBigBandGA && W.ChipmunkBigBandGA.getState ? W.ChipmunkBigBandGA.getState() : null;
    let myBlink = state.eye === 'left' ? isLeftBlinked() : isRightBlinked();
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
      blink: myBlink,
      blink_left: isLeftBlinked(),
      blink_right: isRightBlinked(),
      comparator: !!state.comparator,
      hook: extraHook || undefined,
      beats: cb ? (cb.beats || 0) : 0,
      breaths: cb ? (cb.breaths || 0) : 0,
      ts: Date.now() / 1000
    };
  }

  // ── 4. Enforce Always-Open 3rd-Eye Lock & Stereo Blink Parallax on DOM ───
  function syncPolarPaneClass() {
    if (!D.body) return;
    let terra = D.getElementById('hud-terra');
    let phiPane = D.getElementById('ng-phi-pane');
    let terraVisible = !!(terra && !terra.hidden && getComputedStyle(terra).display !== 'none');
    let phiVisible = !!(phiPane && phiPane.classList.contains('open'));
    D.body.classList.toggle('has-polar-pane', terraVisible || phiVisible);
    D.body.classList.toggle('keep-terra-pane', !!state.keepTerraOpen);
  }

  let unlockedAnnounced = false;
  function applyStereoState() {
    if (!D.body) return;
    if (thirdEyeFace()) {
      state.comparator = false;
      state.autoBlinkL = false;
      state.autoBlinkR = false;
      state.winkLeft = false;
      state.winkRight = false;
      if (comparatorTimer) { clearInterval(comparatorTimer); comparatorTimer = null; }
    }
    let bL = isLeftBlinked();
    let bR = isRightBlinked();
    let winkMode = (bL && bR) ? 'both' : (bL ? 'left' : (bR ? 'right' : 'none'));

    D.body.setAttribute('data-eye-role', state.eye);
    D.body.setAttribute('data-third-eye', 'open'); // ALWAYS 3RD EYE IN THE HUD!
    D.body.setAttribute('data-stereo', 'locked');  // Never floats unlocked because 3rd Eye holds Null 0.00!
    D.body.setAttribute('data-trinocular', state.trinocular ? '1' : '0');
    D.body.setAttribute('data-wink', winkMode);
    syncPolarPaneClass();

    // ALWAYS anchor float-off.js & pbody-orient.js via the Always-Open 3rd Eye!
    if (W._floatOff && typeof W._floatOff.here === 'function') {
      try { W._floatOff.here(); } catch (e) {}
    }
    D.body.classList.remove('float-off', 'hud-night');
    D.body.dataset.bodyState = 'locked';
    let host = D.getElementById('membrane-focal-svg');
    if (host) {
      host.style.filter = '';
      host.style.transform = 'translate(0px, 0px)';
    }
    if (!unlockedAnnounced) {
      unlockedAnnounced = true;
      try {
        D.dispatchEvent(new CustomEvent('pi-unlock', {
          detail: { count: 3, t: performance.now() / 1000, stereo: true, thirdEye: true, vergence: state.vergence }
        }));
      } catch (e) {}
    }

    updateChiasmUI();
    updateTriangulationOverlay();
    updateFocalReticle();
    applyFaceMirror();
  }

  /** Face geometry: L mobile + R desktop = partial views; nose tip (#optic-chiasm) = optic chiasm. */
  function applyFaceMirror() {
    let root = D.documentElement;
    if (!root) return;
    let on = !!state.faceMirror;
    if (thirdEyeFace()) {
      root.dataset.faceMirror = '1';
      root.dataset.eyeHemi = 'chiasm';
      if (D.body) D.body.dataset.faceMirror = '1';
      let lx = (state.leftPeer && state.leftPeer.gx != null) ? state.leftPeer.gx : 0.35;
      let rx = (state.rightPeer && state.rightPeer.gx != null) ? state.rightPeer.gx : 0.65;
      let ly = (state.leftPeer && state.leftPeer.gy != null) ? state.leftPeer.gy : 0.55;
      let ry = (state.rightPeer && state.rightPeer.gy != null) ? state.rightPeer.gy : 0.45;
      root.style.setProperty('--sc-gaze-l', String(+lx.toFixed(3)));
      root.style.setProperty('--sc-gaze-r', String(+rx.toFixed(3)));
      root.style.setProperty('--sc-nose-x', String(+(((lx + rx) / 2) * 100).toFixed(1)));
      root.style.setProperty('--sc-nose-y', '50');
      root.style.setProperty('--sc-near', '0.82');
      root.style.setProperty('--sc-far', '0.18');
      root.style.setProperty('--sc-depth', '50');
      root.style.setProperty('--sc-hemi', '0%');
      return;
    }
    root.dataset.faceMirror = on ? '1' : '0';
    root.dataset.eyeHemi = state.eye === 'left' ? 'left' : 'right';
    if (D.body) D.body.dataset.faceMirror = on ? '1' : '0';

    let lx = (state.leftPeer && state.leftPeer.gx != null) ? state.leftPeer.gx : (state.eye === 'left' ? state.gx : 0.35);
    let rx = (state.rightPeer && state.rightPeer.gx != null) ? state.rightPeer.gx : (state.eye === 'right' ? state.gx : 0.65);
    // Mirror: each hemifield biases toward temporal rim; chiasm fuses nasal fibers at nose tip.
    if (on && state.eye === 'right' && state.leftPeer) {
      // Desktop R reads L gaze as crossed nasal input → slight compensatory pan
      rx = Math.max(0.05, Math.min(0.95, rx * 0.72 + (1 - lx) * 0.28));
    }
    if (on && state.eye === 'left' && state.rightPeer) {
      lx = Math.max(0.05, Math.min(0.95, lx * 0.72 + (1 - rx) * 0.28));
    }
    root.style.setProperty('--sc-gaze-l', String(+lx.toFixed(3)));
    root.style.setProperty('--sc-gaze-r', String(+rx.toFixed(3)));
    root.style.setProperty('--sc-disp', String(state.disparity));
    root.style.setProperty('--sc-nose-x', String(+(state.focus.x * 100).toFixed(1)));
    // Wider overlap when vergence high (eyes locked on same point).
    let hemi = state.trinocular ? Math.max(28, 48 - state.vergence * 0.12) : 42;
    root.style.setProperty('--sc-hemi', hemi.toFixed(1) + '%');

    let fbtn = D.getElementById('sc-face-btn');
    if (fbtn) fbtn.classList.toggle('face-on', on);
    let ftxt = D.getElementById('sc-face-txt');
    if (ftxt) ftxt.textContent = on ? 'FACE · L⟷R chiasm' : 'FACE mirror';

    // Keep twin open as the left socket whenever face-mirror is on (desktop R).
    if (on && !isSubframe && state.eye === 'right' && !state.twinOpen && !state._faceOpening) {
      state._faceOpening = true;
      try { toggleLeftTwin(true); } catch (e) {}
      state._faceOpening = false;
    }
  }

  function toggleFaceMirror(force) {
    state.faceMirror = force !== undefined ? !!force : !state.faceMirror;
    if (!state.faceMirror && state.twinOpen && params.get('twin') !== '1') {
      // leave twin as-is; user can close separately
    }
    applyFaceMirror();
    applyStereoState();
    pulseLocal();
  }

  // ── 5. Apply Incoming Chiasm State (from Server or Local BroadcastChannel) ──
  let localPeerCache = { left: null, right: null };

  function recomputeFromLocalAndServer(srv) {
    let nowS = Date.now() / 1000;
    if (srv && srv.chiasm) state.serverChiasm = srv.chiasm;
    if (srv && srv.pi_lan && srv.pi_lan.self_ip) {
      state.piLan = srv.pi_lan;
      if (state.pairModalOpen) updatePairUrl();
    }

    let leftCandidate = (srv && srv.left) || null;
    let rightCandidate = (srv && srv.right) || null;

    if (localPeerCache.left && (nowS - localPeerCache.left.ts) < 30) {
      if (!leftCandidate || localPeerCache.left.ts >= leftCandidate.ts) leftCandidate = localPeerCache.left;
    }
    if (localPeerCache.right && (nowS - localPeerCache.right.ts) < 30) {
      if (!rightCandidate || localPeerCache.right.ts >= rightCandidate.ts) rightCandidate = localPeerCache.right;
    }

    let meSnap = currentHudSnapshot();
    if (state.eye === 'left') leftCandidate = meSnap;
    else rightCandidate = meSnap;

    let lPaired = !!(leftCandidate && (nowS - leftCandidate.ts) < 30);
    let rPaired = !!(rightCandidate && (nowS - rightCandidate.ts) < 30);
    let bL = isLeftBlinked() || !!(lPaired && leftCandidate.blink && state.eye !== 'right');
    let bR = isRightBlinked() || !!(rPaired && rightCandidate.blink && state.eye !== 'left');

    state.leftPaired = lPaired;
    state.rightPaired = rPaired;
    state.leftOpen = lPaired && !bL;
    state.rightOpen = rPaired && !bR;
    state.thirdEyeOpen = true; // ALWAYS OPEN IN THE HUD!
    state.leftPeer = lPaired ? leftCandidate : null;
    state.rightPeer = rPaired ? rightCandidate : null;
    state.locked = true;
    state.trinocular = !!(state.leftOpen && state.rightOpen && state.thirdEyeOpen);
    state.eyesOpenCount = 1 + (state.leftOpen ? 1 : 0) + (state.rightOpen ? 1 : 0);

    let lx = lPaired ? leftCandidate.gx : 0.35;
    let ly = lPaired ? leftCandidate.gy : 0.55;
    let rx = rPaired ? rightCandidate.gx : 0.65;
    let ry = rPaired ? rightCandidate.gy : 0.45;
    let disp = Math.sqrt((lx - rx) * (lx - rx) + (ly - ry) * (ly - ry));
    state.disparity = +disp.toFixed(4);
    state.vergence = (lPaired && rPaired)
      ? +Math.max(0, (1 - Math.min(disp / 0.85, 1)) * 100).toFixed(1)
      : 61.8;

    // 3rd Eye sits at (0.5, 0.5) Null 0.00; blinking Left or Right shifts stereo weight toward open eye + 3rd Eye!
    let fx, fy;
    if (state.leftOpen && state.rightOpen) {
      fx = (lx + rx + 0.5) / 3;
      fy = (ly + ry + 0.5) / 3;
    } else if (state.leftOpen && !state.rightOpen) {
      fx = lx * 0.58 + 0.5 * 0.42;
      fy = ly * 0.58 + 0.5 * 0.42;
    } else if (state.rightOpen && !state.leftOpen) {
      fx = rx * 0.58 + 0.5 * 0.42;
      fy = ry * 0.58 + 0.5 * 0.42;
    } else {
      // Both lateral eyes blinked/winked shut => Pure 3rd Eye at Null 0.00!
      fx = 0.5;
      fy = 0.5;
    }
    if (thirdEyeFace()) {
      fx = (lx + rx) / 2;
      fy = (ly + ry) / 2;
    }
    state.focus.x = +fx.toFixed(4);
    state.focus.y = +fy.toFixed(4);

    if (srv && srv.focus) {
      state.focus.organ = srv.focus.organ || state.focus.organ;
      state.focus.klein = !!srv.focus.klein;
      if (srv.focus.hook_seq && srv.focus.hook_seq > state.lastHookSeq) {
        let prevSeq = state.lastHookSeq;
        state.lastHookSeq = srv.focus.hook_seq;
        if (prevSeq > 0 && srv.focus.hook && srv.focus.hook_by && srv.focus.hook_by !== state.eye) {
          mirrorPeerHook(srv.focus.hook, srv.focus.organ, srv.focus.view);
        }
      }
    }

    applyStereoState();
  }

  function mirrorPeerHook(hook, organ, peerView) {
    if (thirdEyeFace()) return;
    if (W.NestGateHooks && typeof W.NestGateHooks.pull === 'function') {
      W.NestGateHooks.pull(hook, organ || 'chipmunk', { foldKlein: organ === 'klein' });
    }
    // Face mirror: either socket can steer the other through the chiasm (nose tip).
    if (W.hudOne && typeof W.hudOne.show === 'function' && peerView) {
      let views = W.hudOne.views ? W.hudOne.views() : [];
      if (views.indexOf(peerView) >= 0 && peerView !== 'more') {
        if (state.faceMirror || state.eye === 'right') W.hudOne.show(peerView);
      }
    }
    if (state.faceMirror) applyFaceMirror();
  }

  // ── 6. Trinocular #triOverlay & #triInfo ("eyes" Sensing Triangle) ───────
  function setAttr(id, k, v) {
    let el = D.getElementById(id);
    if (el) el.setAttribute(k, v);
  }

  let triBoxesWired = false;
  function wireTriInfoBoxes() {
    if (triBoxesWired) return;
    let bl = D.getElementById('tri-box-l');
    let b3 = D.getElementById('tri-box-3rd');
    let br = D.getElementById('tri-box-r');
    if (!bl && !b3 && !br) return;
    triBoxesWired = true;
    if (bl) bl.onclick = function () { toggleWink('left'); };
    if (br) br.onclick = function () { toggleWink('right'); };
    if (b3) b3.onclick = function () { launchThirdEyeTriangle(); };
  }

  function launchThirdEyeTriangle() {
    if (W._thirdEye && typeof W._thirdEye.activate === 'function') {
      W._thirdEye.activate();
    } else if (W.hudOne && typeof W.hudOne.show === 'function') {
      W.hudOne.show('eyes');
    }
  }

  function updateTriangulationOverlay() {
    let overlay = D.getElementById('triOverlay');
    if (!overlay) return;
    overlay.setAttribute('data-stereo-driven', '1');
    wireTriInfoBoxes();

    let bL = isLeftBlinked();
    let bR = isRightBlinked();

    // ViewBox is 1000 x 600: Anatomical Inter-Pupillary Triangle (Left Eye at ~310, Right Eye at ~690, 3rd Eye Apex at 500,205)
    let rawLx = state.leftPeer ? state.leftPeer.gx : 0.5;
    let rawLy = state.leftPeer ? state.leftPeer.gy : 0.5;
    let rawRx = state.rightPeer ? state.rightPeer.gx : 0.5;
    let rawRy = state.rightPeer ? state.rightPeer.gy : 0.5;
    let lx = 310 + (rawLx - 0.5) * 220;
    let ly = 395 + (rawLy - 0.5) * 140;
    let rx = 690 + (rawRx - 0.5) * 220;
    let ry = 395 + (rawRy - 0.5) * 140;
    let gx = 500;
    let gy = 205;

    let fx, fy;
    if (!bL && !bR) {
      fx = (lx + rx + gx) / 3;
      fy = (ly + ry + gy) / 3;
    } else if (bL && !bR) {
      fx = rx * 0.55 + gx * 0.45;
      fy = ry * 0.55 + gy * 0.45;
    } else if (!bL && bR) {
      fx = lx * 0.55 + gx * 0.45;
      fy = ly * 0.55 + gy * 0.45;
    } else {
      fx = gx;
      fy = gy;
    }

    setAttr('t-user', 'cx', lx.toFixed(1));
    setAttr('t-user', 'cy', ly.toFixed(1));
    setAttr('t-player', 'cx', rx.toFixed(1));
    setAttr('t-player', 'cy', ry.toFixed(1));
    setAttr('t-gaia', 'cx', gx.toFixed(1));
    setAttr('t-gaia', 'cy', gy.toFixed(1));

    let eye3 = D.getElementById('eye-3rd-group');
    let eyeL = D.getElementById('eye-l-group');
    let eyeR = D.getElementById('eye-r-group');
    if (eye3) eye3.setAttribute('transform', 'translate(' + gx.toFixed(1) + ',' + gy.toFixed(1) + ')');
    if (eyeL) eyeL.setAttribute('transform', 'translate(' + lx.toFixed(1) + ',' + ly.toFixed(1) + ')');
    if (eyeR) eyeR.setAttribute('transform', 'translate(' + rx.toFixed(1) + ',' + ry.toFixed(1) + ')');

    let lidL = D.getElementById('eye-l-lid');
    let lidR = D.getElementById('eye-r-lid');
    if (lidL) lidL.classList.toggle('blinked', bL);
    if (lidR) lidR.classList.toggle('blinked', bR);

    let pairs = [
      ['tl-gp', gx, gy, rx, ry, bR ? 'rgba(121,192,255,0.14)' : 'rgba(121,192,255,0.52)'],
      ['tl-gu', gx, gy, lx, ly, bL ? 'rgba(210,168,255,0.14)' : 'rgba(210,168,255,0.52)'],
      ['tl-pu', rx, ry, lx, ly, (bL || bR) ? 'rgba(250,204,21,0.12)' : 'rgba(250,204,21,0.38)']
    ];
    pairs.forEach(function (p) {
      setAttr(p[0], 'x1', p[1].toFixed(1));
      setAttr(p[0], 'y1', p[2].toFixed(1));
      setAttr(p[0], 'x2', p[3].toFixed(1));
      setAttr(p[0], 'y2', p[4].toFixed(1));
      setAttr(p[0], 'stroke', p[5]);
    });

    setAttr('t-focus', 'cx', fx.toFixed(1));
    setAttr('t-focus', 'cy', fy.toFixed(1));
    setAttr('t-focus-ring', 'cx', fx.toFixed(1));
    setAttr('t-focus-ring', 'cy', fy.toFixed(1));
    setAttr('t-focus-ring', 'r', state.trinocular ? Math.max(9, 22 - state.vergence * 0.12).toFixed(1) : '16');
    setAttr('t-focus-ring', 'stroke', state.trinocular ? 'rgba(126,231,135,0.9)' : 'rgba(250,204,21,0.85)');

    let tlG = D.getElementById('tl-g');
    let tlP = D.getElementById('tl-p');
    let tlU = D.getElementById('tl-u');
    if (tlU) {
      tlU.textContent = bL ? '💎︶L blinked (CIS resting)' : (state.leftPaired ? '💎👁L grapheneGate · CIS open' : '💎👁L CIS · tap to wink / scan QR');
      tlU.setAttribute('x', Math.max(20, lx - 85).toFixed(1));
      tlU.setAttribute('y', (ly + 26).toFixed(1));
    }
    if (tlP) {
      tlP.textContent = bR ? '︶R blinked (TRANS resting)' : '👁R π-body · TRANS open';
      tlP.setAttribute('x', Math.min(820, rx - 55).toFixed(1));
      tlP.setAttribute('y', (ry + 26).toFixed(1));
    }
    if (tlG) {
      tlG.textContent = (bL && bR)
        ? '🧿 PURE 3RD EYE · NULL 0.00 (L+R blinked — 3rd Eye ALWAYS awake!)'
        : ('🧿 3RD EYE · THE HUD · ALWAYS OPEN (' + state.eyesOpenCount + '/3 eyes)');
      tlG.setAttribute('text-anchor', 'middle');
      tlG.setAttribute('x', gx.toFixed(1));
      tlG.setAttribute('y', (gy - 24).toFixed(1));
    }

    let blBox = D.getElementById('tri-box-l');
    let b3Box = D.getElementById('tri-box-3rd');
    let brBox = D.getElementById('tri-box-r');
    let tiU = D.getElementById('ti-u');
    let tiG = D.getElementById('ti-g');
    let tiP = D.getElementById('ti-p');
    if (blBox) {
      blBox.classList.toggle('winked', bL);
      let lLbl = blBox.querySelector('.lbl');
      if (lLbl) lLbl.textContent = bL ? '💎︶L left blinked (click)' : '💎👁L left eye · CIS (wink)';
    }
    if (tiU) {
      tiU.textContent = bL
        ? 'eyelid shut → TRANS+3rd'
        : (state.leftPaired ? ('open · β' + Math.round((state.leftPeer && state.leftPeer.beta) || 45) + '° γ' + Math.round((state.leftPeer && state.leftPeer.gamma) || 0) + '°') : 'ready · pair Pixel or wink');
    }
    if (b3Box) {
      let gLbl = b3Box.querySelector('.lbl');
      if (gLbl) gLbl.textContent = '🧿 3RD EYE · THE HUD';
    }
    if (tiG) {
      tiG.textContent = (bL && bR)
        ? 'PURE 3RD EYE · 1/3 AWAKE'
        : (state.trinocular ? ('TRINOCULAR 3/3 · ' + state.vergence.toFixed(0) + '%') : ('ALWAYS AWAKE · ' + state.eyesOpenCount + '/3 EYES'));
    }
    if (brBox) {
      brBox.classList.toggle('winked', bR);
      let rLbl = brBox.querySelector('.lbl');
      if (rLbl) rLbl.textContent = bR ? '︶R right blinked (click)' : '👁R right eye · TRANS (wink)';
    }
    if (tiP) {
      tiP.textContent = bR
        ? 'eyelid shut → CIS+3rd'
        : (((state.rightPeer && state.rightPeer.view) || 'centre') + ' · open');
    }
  }

  function updateFocalReticle() {
    let ret = D.getElementById('chiasm-focus-reticle');
    if (!ret) return;
    // Prefer live pointer gaze; fall back to stereo focus blend
    let fx = state.gx != null ? state.gx : state.focus.x;
    let fy = state.gy != null ? state.gy : state.focus.y;
    ret.style.left = (fx * 100).toFixed(1) + '%';
    ret.style.top = (fy * 100).toFixed(1) + '%';
    updatePupils(fx, fy);
  }

  // ── 7. Blink & Wink Controls (Autonomic Blink + Manual Wink + L⇄R Comparator) ──
  let comparatorTimer = null;
  let autoBlinkTimer = null;

  function toggleWink(side, force) {
    if (state.comparator) stopComparator();
    if (side === 'left') {
      state.winkLeft = force !== undefined ? !!force : !state.winkLeft;
    } else if (side === 'right') {
      state.winkRight = force !== undefined ? !!force : !state.winkRight;
    } else if (side === 'both') {
      let target = force !== undefined ? !!force : !(state.winkLeft && state.winkRight);
      state.winkLeft = target;
      state.winkRight = target;
    }
    pulseLocal();
    pulseServer();
  }

  function stopComparator() {
    state.comparator = false;
    if (comparatorTimer) { clearInterval(comparatorTimer); comparatorTimer = null; }
  }

  function toggleComparator(force) {
    let next = force !== undefined ? !!force : !state.comparator;
    if (!next) {
      stopComparator();
      state.winkLeft = false;
      state.winkRight = false;
      pulseLocal();
      pulseServer();
      return;
    }
    state.winkLeft = false;
    state.winkRight = false;
    state.comparator = true;
    state.comparatorPhase = 'left'; // blink L -> blink R -> open both (3/3) -> repeat every π/2 s!
    let phases = ['left', 'right', 'open'];
    let idx = 0;
    if (comparatorTimer) clearInterval(comparatorTimer);
    comparatorTimer = setInterval(function () {
      idx = (idx + 1) % phases.length;
      state.comparatorPhase = phases[idx];
      pulseLocal();
    }, 1570); // π/2 seconds ≈ 1.57s stereo blink comparator cadence!
    pulseLocal();
    pulseServer();
  }

  function triggerNaturalBlink() {
    // Only blink eyelids briefly (140ms) when not holding both eyes shut; 3rd Eye NEVER blinks!
    if (!state.winkLeft) state.autoBlinkL = true;
    applyStereoState();
    setTimeout(function () {
      if (!state.winkRight) state.autoBlinkR = true;
      applyStereoState();
    }, 18); // slight biological chiasm micro-phase
    setTimeout(function () {
      state.autoBlinkL = false;
      state.autoBlinkR = false;
      applyStereoState();
    }, 155);
  }

  function scheduleAutonomicBlink() {
    if (thirdEyeFace()) return;
    if (autoBlinkTimer) clearTimeout(autoBlinkTimer);
    // Natural calm blink every ~1.5π seconds (4.3s – 5.6s); Left & Right blink, 3rd Eye stays wide open!
    let delayMs = Math.round(4300 + Math.random() * 1300);
    autoBlinkTimer = setTimeout(function () {
      if (!D.hidden && !state.comparator && !(state.winkLeft && state.winkRight)) {
        triggerNaturalBlink();
      }
      scheduleAutonomicBlink();
    }, delayMs);
  }

  // ── 8. Build Chiasm Bar, 3-Eye HUD Pill, Pairing Modal & Left-Eye Twin ───
  function ensureChrome() {
    if (!D.body) return;

    // Center Always-Open 3rd-Eye Reticle — ALL browsers (Chromium/Brave/Firefox/Edge)
    if (!D.getElementById('chiasm-focus-reticle')) {
      let ret = D.createElement('div');
      ret.id = 'chiasm-focus-reticle';
      ret.setAttribute('aria-hidden', 'true');
      ret.innerHTML = thirdEyeSvg(28);
      D.body.appendChild(ret);
    }

    // 3-Eye Triad Pill ALWAYS (was gated on #hud-one → Chromium litho desk only saw 1 eye)
    let hudOne = D.getElementById('hud-one');
    if (!D.getElementById('stereo-hud-pill')) {
      let pill = D.createElement('button');
      pill.type = 'button';
      pill.id = 'stereo-hud-pill';
      pill.title = 'Left · 3rd · Right — ALL 3 eyes of Gaia follow pointer · Shift+Click QR Pair';
      pill.innerHTML = ''
        + lateralEyeSvg('left')
        + '<span id="sc-pill-mid" style="display:inline-flex;align-items:center;gap:4px">' + thirdEyeSvg(18) + '<span id="sc-pill-txt">3RD EYE · HUD</span></span>'
        + lateralEyeSvg('right');
      pill.onclick = function (ev) {
        if (ev && ev.shiftKey) togglePairModal();
        else if (W.hudOne && typeof W.hudOne.show === 'function') W.hudOne.show('eyes');
        else togglePairModal();
      };
      let tabs = D.getElementById('hud-tabs');
      if (hudOne && tabs) hudOne.insertBefore(pill, tabs);
      else if (hudOne) hudOne.appendChild(pill);
      else D.body.appendChild(pill); // fixed float when no #hud-one (Chromium litho)
    }

    // Mobile Left-Eye top lens strip when opened on phone or Left-Eye Twin
    if (state.eye === 'left' && hudOne && !D.getElementById('sc-mobile-lens-bar')) {
      let mbar = D.createElement('div');
      mbar.id = 'sc-mobile-lens-bar';
      mbar.innerHTML = '<span>💎👁L <strong>LEFT EYE · CIS</strong> (wink/steer → 🧿 3rd Eye HUD)</span>'
        + '<span style="display:flex;gap:6px;align-items:center">'
        + '<button type="button" class="sc-btn" id="sc-mob-wink">😉 Wink L</button>'
        + '<button type="button" class="sc-btn" id="sc-gyro-btn">🧭 gyro</button>'
        + '<span id="sc-mobile-lock-txt">🧿 3rd Eye awake</span>'
        + '</span>';
      D.body.insertBefore(mbar, D.body.firstChild);
      let gbtn = D.getElementById('sc-gyro-btn');
      if (gbtn) gbtn.onclick = requestGyroPermission;
      let mwbtn = D.getElementById('sc-mob-wink');
      if (mwbtn) mwbtn.onclick = function () { toggleWink('left'); };
      if (W.hudOne && typeof W.hudOne.show === 'function' && !W.location.hash) {
        let vs = W.hudOne.views ? W.hudOne.views() : [];
        if (vs.indexOf('layers') >= 0) setTimeout(function () { W.hudOne.show('layers'); }, 120);
      }
    }

    // Upgrade or create #optic-chiasm — mount on body even without #hud-one (Chromium)
    let ch = D.getElementById('optic-chiasm');
    if (!ch) {
      ch = D.createElement('div');
      ch.id = 'optic-chiasm';
      D.body.appendChild(ch);
    }
    if (ch && ch.dataset.stereoWired !== 'face2') {
      ch.dataset.stereoWired = 'face2';
      ch.className = 'stereo-chiasm-bar';
      ch.removeAttribute('style');
      ch.innerHTML = ''
        + '<button type="button" class="sc-eye-chip left" id="sc-chip-left" title="Click to wink/blink Left Eye ([ key) · CIS · grapheneGate Pixel 8a">'
        +   lateralEyeSvg('left') + '<span id="sc-chip-left-txt">💎L grapheneGate</span>'
        + '</button>'
        + '<button type="button" class="sc-focus-core" id="sc-focus-btn" title="THE HUD IS ALWAYS THE 3RD EYE (never blinks!) · Click for Sensing Triangle, Shift+Click for Pineal 3rd-Eye · optic chiasm at nose tip">'
        +   thirdEyeSvg(19) + '<span id="sc-focus-txt">3RD EYE · optic chiasm</span>'
        + '</button>'
        + '<button type="button" class="sc-eye-chip right" id="sc-chip-right" title="Click to wink/blink Right Eye (] key) · TRANS · π-Body Browser">'
        +   lateralEyeSvg('right') + '<span id="sc-chip-right-txt">R π-body</span>'
        + '</button>'
        + '<button type="button" class="sc-btn" id="sc-blink-btn" title="Stereo Blink Comparator (\\ key): alternate Left ⇄ Right blink around the unblinking 3rd Eye!">😉 L⇄R Blink</button>'
        + '<button type="button" class="sc-btn sc-hide-sm" id="sc-pure3rd-btn" title="Close both Left & Right eyelids (| key) → Pure 3rd Eye in the HUD">🧿 Pure 3rd</button>'
        + '<button type="button" class="sc-btn" id="sc-pair-btn" title="Open scannable bingoCube QR Code for Pixel 8a on grapheneGate">🎲 QR · Pair</button>'
        + '<button type="button" class="sc-btn sc-hide-sm" id="sc-twin-btn" title="Open live grapheneGate Left-Eye Twin beside/inside this browser">👁L+R Twin</button>'
        + '<button type="button" class="sc-btn sc-hide-sm" id="sc-face-btn" title="Mirror mobile L + desktop R like a human face · 3rd eye = optic chiasm at nose tip"><span id="sc-face-txt">FACE mirror</span></button>'
        + '<button type="button" class="sc-btn sc-hide-sm" id="sc-terra-btn" title="Toggle local 38.2% polar NestGate pane" style="display:none">◐ Polar</button>';

      D.getElementById('sc-chip-left').onclick = function () { toggleWink('left'); };
      D.getElementById('sc-chip-right').onclick = function () { toggleWink('right'); };
      D.getElementById('sc-focus-btn').onclick = function (ev) {
        if (ev && ev.shiftKey) launchThirdEyeTriangle();
        else if (W.hudOne && typeof W.hudOne.show === 'function') W.hudOne.show('eyes');
        else launchThirdEyeTriangle();
        D.body.setAttribute('data-third-eye', 'open');
        D.body.setAttribute('data-eyes-view', (ev && ev.shiftKey) ? 'third-eye' : 'eyes');
        let one = D.getElementById('hud-one');
        if (one) one.setAttribute('data-eyes-open', '1');
        else if (!(W.hudOne && typeof W.hudOne.show === 'function')) {
          let panel = D.getElementById('sc-eyes-view');
          if (!panel) {
            panel = D.createElement('aside');
            panel.id = 'sc-eyes-view';
            panel.setAttribute('aria-label', 'eyes');
            panel.innerHTML = '<strong>eyes</strong><span>third eye</span>';
            D.body.appendChild(panel);
          }
          panel.hidden = false;
        }
      };
      D.getElementById('sc-blink-btn').onclick = function () { toggleComparator(); };
      let p3btn = D.getElementById('sc-pure3rd-btn');
      if (p3btn) p3btn.onclick = function () { toggleWink('both'); };
      D.getElementById('sc-pair-btn').onclick = function () { togglePairModal(); };
      D.getElementById('sc-twin-btn').onclick = function () { toggleLeftTwin(); };
      let fbtn = D.getElementById('sc-face-btn');
      if (fbtn) fbtn.onclick = function () { toggleFaceMirror(); };
      let tbtn = D.getElementById('sc-terra-btn');
      if (tbtn) {
        if (D.getElementById('hud-terra')) tbtn.style.display = 'inline-block';
        tbtn.onclick = function () {
          state.keepTerraOpen = !state.keepTerraOpen;
          tbtn.classList.toggle('active', state.keepTerraOpen);
          applyStereoState();
        };
      }
    }
    D.querySelectorAll('button[data-sky="sun"], button[data-sky="moon"]').forEach(function (btn) {
      if (btn.dataset.skyWired === '1') return;
      btn.dataset.skyWired = '1';
      let name = btn.getAttribute('data-sky') || '';
      btn.title = name + ' · sky reference';
      btn.setAttribute('aria-pressed', 'false');
      btn.addEventListener('click', function () {
        D.querySelectorAll('button[data-sky]').forEach(function (other) {
          let on = other === btn;
          other.classList.toggle('on', on);
          other.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        D.documentElement.dataset.sky = name;
        try {
          let u = new URL(W.location.href);
          u.searchParams.set('sky', name);
          W.history.replaceState(null, '', u.toString());
        } catch (e) {}
      });
    });

    // bingoCube QR Pairing Modal (First Mobile = Pixel 8a on grapheneGate; NEVER 127.0.0.1 — always π-Body IP!)
    if (!D.getElementById('sc-pair-modal')) {
      let pm = D.createElement('div');
      pm.id = 'sc-pair-modal';
      pm.innerHTML = ''
        + '<h4><span>🎲 bingoCube QR · 💎 grapheneGate (Left) + 🧿 3rd Eye (HUD) + 👁R (π-Body)</span><button type="button" class="sc-btn" id="sc-pair-close">✕</button></h4>'
        + '<div class="sc-bingo-grid">'
        + '  <div class="sc-bingo-card">'
        + '    <canvas id="sc-bingocube-qr" width="180" height="180" aria-label="Scannable bingoCube QR Code for grapheneGate Pixel 8a"></canvas>'
        + '    <div class="sc-bingo-meta" id="sc-bingo-coords">bingoCube [5,5,5] · π[50]</div>'
        + '  </div>'
        + '  <div>'
        + '    <div style="color:#9ca3af;font-size:10.5px;margin-bottom:5px">Left &amp; Right eyes blink for CIS ⇄ TRANS parallax while <strong>🧿 3rd Eye in the HUD</strong> never sleeps. Pair <strong>Pixel 8a · grapheneGate · π.50.28.84</strong> · water π IP · nestgate.io BODY:</div>'
        + '    <div class="sc-route-pills">'
        + '      <button type="button" class="sc-route-btn active" data-pi-route="pi-self">💎 GAIA@HOME · o.69.0.96.O · π.43.38.32</button>'
        + '      <button type="button" class="sc-route-btn" data-pi-route="pi-east">🧠 eastFace · π.house · nestgate.io</button>'
        + '      <button type="button" class="sc-route-btn" data-pi-route="wan">🌐 hud.primals.eco · water</button>'
        + '    </div>'
        + '    <div class="sc-url-box"><input id="sc-pair-url" type="text" readonly><button type="button" class="sc-btn" id="sc-copy-url">Copy</button></div>'
        + '    <div style="display:flex;gap:6px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin-top:6px">'
        + '      <label style="font-size:10px;color:#8b949e">Chiasm: <input id="sc-room-input" type="text" maxlength="20" placeholder="house" style="width:86px;background:#06080c;border:1px solid #30363d;border-radius:6px;padding:3px 6px;color:#79c0ff;font:10.5px monospace"></label>'
        + '      <div style="display:flex;gap:5px">'
        + '        <button type="button" class="sc-btn" id="sc-role-swap" title="Switch eye role">Role: ' + state.eye.toUpperCase() + '</button>'
        + '        <button type="button" class="sc-btn active" id="sc-modal-twin">Open grapheneGate Twin</button>'
        + '      </div>'
        + '    </div>'
        + '  </div>'
        + '</div>';
      D.body.appendChild(pm);

      D.getElementById('sc-pair-close').onclick = function () { togglePairModal(false); };
      Array.prototype.forEach.call(pm.querySelectorAll('[data-pi-route]'), function (rb) {
        rb.onclick = function () {
          state.pairRoute = rb.getAttribute('data-pi-route');
          Array.prototype.forEach.call(pm.querySelectorAll('[data-pi-route]'), function (x) {
            x.classList.toggle('active', x === rb);
          });
          updatePairUrl();
        };
      });
      D.getElementById('sc-copy-url').onclick = function () {
        let inp = D.getElementById('sc-pair-url');
        if (inp && navigator.clipboard) navigator.clipboard.writeText(inp.value).catch(function () {});
        this.textContent = 'Copied ✓';
        let self = this;
        setTimeout(function () { self.textContent = 'Copy'; }, 1500);
      };
      let rInp = D.getElementById('sc-room-input');
      rInp.value = state.chiasm || state.serverChiasm || 'house';
      rInp.onchange = function () {
        let v = rInp.value.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '');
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

    // Embedded Mobile Left-Eye Twin
    if (!thirdEyeFace() && state.eye === 'right' && params.get('twin') !== '1' && !D.getElementById('sc-left-twin')) {
      let tw = D.createElement('aside');
      tw.id = 'sc-left-twin';
      tw.innerHTML = ''
        + '<div class="sc-twin-bar"><span>💎👁L MOBILE LEFT EYE · face socket</span><button type="button" class="sc-btn" id="sc-twin-close">✕</button></div>'
        + '<iframe id="sc-twin-frame" title="Mobile Left Eye · partial hemifield"></iframe>';
      D.body.appendChild(tw);
      D.getElementById('sc-twin-close').onclick = function () {
        toggleLeftTwin(false);
        if (state.faceMirror) toggleFaceMirror(false);
      };
    }
  }

  function chiasmApiUrl() {
    let h = W.location.hostname || '';
    if (/^hud\./i.test(h)) return 'https://primals.eco/chiasm';
    return '/chiasm';
  }

  function hudEntryPath() {
    return (/^hud\./.test(W.location.hostname) || W.location.hostname === 'in.nestgate.io') ? '/' : '/senses';
  }

  function resolvePiPairBase() {
    if (state.pairRoute === 'wan') return 'https://hud.primals.eco/';
    if (state.pairRoute === 'pi-east') {
      let eIp = (state.piLan && state.piLan.eastGate) || '192.168.4.248';
      return 'http://' + eIp + ':8443/senses';
    }
    let host = W.location.hostname;
    let port = W.location.port ? (':' + W.location.port) : '';
    let proto = W.location.protocol === 'https:' ? 'https:' : 'http:';
    if (host === '127.0.0.1' || host === 'localhost' || host === '[::1]' || host === 'hud.gaia' || host === 'pi.gaia') {
      // GAIA@HOME = localhost for ALL · socket rides northGate BODY LAN (identity = o.69.0.96.O)
      let piIp = (window.GaiaBodyOrigin && window.GaiaBodyOrigin.bodyIp && window.GaiaBodyOrigin.bodyIp()) ||
        (state.piLan && state.piLan.northGate) || '192.168.4.147';
      return 'http://' + piIp + (port || ':8080') + '/senses';
    }
    return proto + '//' + host + port + hudEntryPath();
  }

  function updatePairUrl() {
    let inp = D.getElementById('sc-pair-url');
    let rInp = D.getElementById('sc-room-input');
    let qrCv = D.getElementById('sc-bingocube-qr');
    let metaEl = D.getElementById('sc-bingo-coords');
    let selfBtn = D.querySelector('[data-pi-route="pi-self"]');
    if (selfBtn) {
      let org = (window.__GAIA_LOCALHOST__) || (state.piLan && state.piLan.self_ip) || 'o.69.0.96.O';
      let gate = (state.piLan && state.piLan.self_gate) || 'GAIA@HOME';
      selfBtn.textContent = '💎 ' + gate + ' · ' + org + ' · π.43.38.32';
    }
    let code = state.chiasm || state.serverChiasm || 'house';
    if (rInp && D.activeElement !== rInp) rInp.value = code;
    let u = new URL(resolvePiPairBase());
    u.searchParams.set('eye', 'left');
    u.searchParams.set('dev', 'grapheneGate');
    u.searchParams.set('chiasm', code);
    let finalUrl = u.toString();
    if (inp) inp.value = finalUrl;
    let bc = renderBingoCubeQr(qrCv, finalUrl);
    if (metaEl && bc) {
      metaEl.textContent = 'bingoCube [' + bc.x + ',' + bc.y + ',' + bc.z + '] · ' + bc.hex + ' · π[50]';
    }
  }

  function togglePairModal(force) {
    ensureChrome();
    let pm = D.getElementById('sc-pair-modal');
    if (!pm) return;
    state.pairModalOpen = force !== undefined ? !!force : !state.pairModalOpen;
    pm.classList.toggle('open', state.pairModalOpen);
    if (state.pairModalOpen) updatePairUrl();
  }

  function toggleLeftTwin(force) {
    ensureChrome();
    let tw = D.getElementById('sc-left-twin');
    let f = D.getElementById('sc-twin-frame');
    let btn = D.getElementById('sc-twin-btn');
    if (!tw || !f) return;
    state.twinOpen = force !== undefined ? !!force : !state.twinOpen;
    tw.classList.toggle('open', state.twinOpen);
    if (btn) btn.classList.toggle('active', state.twinOpen);
    if (state.twinOpen) {
      let code = state.chiasm || state.serverChiasm || 'house';
      let face = state.faceMirror ? '&face=1' : '';
      let target = W.location.origin + hudEntryPath() + '?eye=left&twin=1' + face + '&chiasm=' + encodeURIComponent(code) + '#layers';
      if (f.getAttribute('src') !== target) f.setAttribute('src', target);
      if (state.faceMirror) applyFaceMirror();
    } else {
      f.removeAttribute('src');
      localPeerCache.left = null;
      fetch(chiasmApiUrl(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ eye: 'left', chiasm: state.chiasm || undefined, close: true })
      }).then(function (r) { return r.json(); }).then(recomputeFromLocalAndServer).catch(function () {});
    }
  }

  function updateChiasmUI() {
    let bL = isLeftBlinked();
    let bR = isRightBlinked();
    let bothWinked = (state.winkLeft && state.winkRight) || (bL && bR && !state.autoBlinkL && !state.autoBlinkR);

    let pill = D.getElementById('stereo-hud-pill');
    let pillTxt = D.getElementById('sc-pill-txt');
    if (pill) {
      pill.classList.toggle('trinocular', state.trinocular);
      pill.classList.toggle('is-blinked-l', bL);
      pill.classList.toggle('is-blinked-r', bR);
      if (pillTxt) {
        if (bothWinked) {
          pillTxt.textContent = '3RD EYE ONLY · 1/3';
        } else if (state.comparator) {
          pillTxt.textContent = '3RD EYE · L⇄R ' + state.eyesOpenCount + '/3';
        } else if (state.trinocular) {
          pillTxt.textContent = '3RD EYE · 3/3 (' + state.vergence.toFixed(0) + '%)';
        } else if (state.winkLeft) {
          pillTxt.textContent = '3RD EYE + R · TRANS';
        } else if (state.winkRight) {
          pillTxt.textContent = 'L + 3RD EYE · CIS';
        } else {
          pillTxt.textContent = '3RD EYE · ' + state.eyesOpenCount + '/3 AWAKE';
        }
      }
    }

    let bar = D.getElementById('optic-chiasm');
    if (bar && bar.classList.contains('stereo-chiasm-bar')) {
      bar.classList.toggle('trinocular', state.trinocular);
      let cl = D.getElementById('sc-chip-left');
      let clTxt = D.getElementById('sc-chip-left-txt');
      let cr = D.getElementById('sc-chip-right');
      let crTxt = D.getElementById('sc-chip-right-txt');
      let fc = D.getElementById('sc-focus-btn');
      let fcTxt = D.getElementById('sc-focus-txt');
      let bBtn = D.getElementById('sc-blink-btn');
      let p3Btn = D.getElementById('sc-pure3rd-btn');

      if (cl) {
        cl.className = 'sc-eye-chip left'
          + (state.leftOpen ? ' open' : '')
          + (bL ? ' blinked' : '')
          + (state.winkLeft ? ' winked' : '')
          + (state.eye === 'left' ? ' me' : '');
        if (clTxt) {
          clTxt.textContent = state.winkLeft
            ? '💎L winked'
            : (state.leftPaired
                ? ('💎L ' + ((state.leftPeer && state.leftPeer.organ) || 'grapheneGate'))
                : '💎L CIS · wink/QR');
        }
      }
      if (cr) {
        cr.className = 'sc-eye-chip right'
          + (state.rightOpen ? ' open' : '')
          + (bR ? ' blinked' : '')
          + (state.winkRight ? ' winked' : '')
          + (state.eye === 'right' ? ' me' : '');
        if (crTxt) {
          crTxt.textContent = state.winkRight
            ? 'R winked'
            : ('R ' + ((state.rightPeer && state.rightPeer.view) || 'π-body'));
        }
      }
      if (fc) {
        fc.className = 'sc-focus-core' + (state.trinocular ? ' trinocular' : '');
        if (fcTxt) {
          if (bothWinked) {
            fcTxt.textContent = 'PURE 3RD EYE · HUD NULL 0.00 (1/3)';
          } else if (state.comparator) {
            fcTxt.textContent = '3RD EYE HUD · BLINK ' + (state.comparatorPhase === 'left' ? '︶L·👁R' : state.comparatorPhase === 'right' ? '👁L·︶R' : '👁L+👁R');
          } else if (state.trinocular) {
            fcTxt.textContent = '3RD EYE HUD · 3/3 LOCKED (' + state.vergence.toFixed(0) + '%)';
          } else if (state.winkLeft) {
            fcTxt.textContent = '3RD EYE HUD + R (TRANS · 2/3)';
          } else if (state.winkRight) {
            fcTxt.textContent = 'L + 3RD EYE HUD (CIS · 2/3)';
          } else {
            fcTxt.textContent = '3RD EYE IN HUD · ALWAYS OPEN (' + state.eyesOpenCount + '/3)';
          }
        }
      }
      if (bBtn) bBtn.classList.toggle('active', !!state.comparator);
      if (p3Btn) p3Btn.classList.toggle('active', !!(state.winkLeft && state.winkRight));
    }

    let mtxt = D.getElementById('sc-mobile-lock-txt');
    if (mtxt) {
      mtxt.textContent = state.trinocular ? ('🧿 3/3 LOCKED ' + state.vergence.toFixed(0) + '%') : '🧿 3rd Eye HUD awake';
      mtxt.style.color = state.trinocular ? '#7ee787' : '#fde68a';
    }
  }

  // ── 9. Sensor Listeners, Keyboard Blink Hooks & Pulse Loops ──────────────
  function requestGyroPermission() {
    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
      DeviceOrientationEvent.requestPermission().then(function (res) {
        if (res === 'granted') bindGyro();
      }).catch(function () {});
    } else {
      bindGyro();
    }
  }

  let gyroBound = false;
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
    let snap = currentHudSnapshot(extraHook, extraOrgan);
    localPeerCache[state.eye] = snap;
    if (bc) {
      try { bc.postMessage({ type: 'eye-pulse', snap: snap }); } catch (e) {}
    }
    if (W.parent && W.parent !== W) {
      try { W.parent.postMessage({ gaiaStereo: 'eye-pulse', snap: snap }, '*'); } catch (e) {}
    }
    let twinFrame = D.querySelector('#sc-left-twin iframe');
    if (twinFrame && twinFrame.contentWindow) {
      try { twinFrame.contentWindow.postMessage({ gaiaStereo: 'eye-pulse', snap: snap }, '*'); } catch (e) {}
    }
    recomputeFromLocalAndServer(null);
  }

  let serverBusy = false;
  function pulseServer(extraHook, extraOrgan) {
    if (serverBusy && !extraHook) return;
    serverBusy = true;
    let snap = currentHudSnapshot(extraHook, extraOrgan);
    fetch(chiasmApiUrl(), {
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
    scheduleAutonomicBlink();

    // Keyboard shortcuts: '[' wink Left, ']' wink Right, '\' L⇄R Blink Comparator, '|' Pure 3rd Eye
    W.addEventListener('keydown', function (e) {
      let tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || (e.target && e.target.isContentEditable)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === '[') { toggleWink('left'); }
      else if (e.key === ']') { toggleWink('right'); }
      else if (e.key === '\\') { toggleComparator(); }
      else if (e.key === '|') { toggleWink('both'); }
    });

    // Pointer & touch gaze tracking — pupils + reticle follow human on EVERY browser
    W.addEventListener('pointermove', function (e) {
      if (!W.innerWidth || !W.innerHeight) return;
      lastPointerTs = Date.now();
      state.gx = Math.max(0, Math.min(1, e.clientX / W.innerWidth));
      state.gy = Math.max(0, Math.min(1, e.clientY / W.innerHeight));
      updatePupils(state.gx, state.gy);
      updateFocalReticle();
      pulseLocal();
    }, { passive: true });

    W.addEventListener('touchmove', function (e) {
      let t = e.touches && e.touches[0];
      if (!t || !W.innerWidth || !W.innerHeight) return;
      lastPointerTs = Date.now();
      state.gx = Math.max(0, Math.min(1, t.clientX / W.innerWidth));
      state.gy = Math.max(0, Math.min(1, t.clientY / W.innerHeight));
      updatePupils(state.gx, state.gy);
      updateFocalReticle();
      pulseLocal();
    }, { passive: true });

    // Gaia explore nudge when human rests — SHE glances eyes toward next explore
    if (nudgeTimer) clearInterval(nudgeTimer);
    nudgeTimer = setInterval(runGaiaNudge, 4200);

    // Listen to local BroadcastChannel + iframe postMessage for <5ms twin/tab convergence
    if (bc) {
      bc.onmessage = function (ev) {
        let d = ev && ev.data;
        if (!d || d.type !== 'eye-pulse' || !d.snap) return;
        localPeerCache[d.snap.eye] = d.snap;
        if (d.snap.hook && d.snap.eye !== state.eye) {
          mirrorPeerHook(d.snap.hook, d.snap.organ, d.snap.view);
        }
        recomputeFromLocalAndServer(null);
      };
    }

    W.addEventListener('message', function (ev) {
      let d = ev && ev.data;
      if (!d || d.gaiaStereo !== 'eye-pulse' || !d.snap) return;
      localPeerCache[d.snap.eye] = d.snap;
      if (d.snap.hook && d.snap.eye !== state.eye) {
        mirrorPeerHook(d.snap.hook, d.snap.organ, d.snap.view);
      }
      recomputeFromLocalAndServer(null);
    });

    D.addEventListener('nestgate-hook', function (e) {
      let det = (e && e.detail) || {};
      pulseLocal(det.mark, det.target);
      pulseServer(det.mark, det.target);
    });

    D.addEventListener('hud-one-view', function () {
      syncPolarPaneClass();
      pulseLocal();
      pulseServer();
    });

    setInterval(function () {
      ensureChrome();
      applyStereoState();
    }, 1000);

    pulseLocal();
    pulseServer();
    setInterval(function () { pulseLocal(); pulseServer(); }, 2500);

    W.addEventListener('beforeunload', function () {
      try {
        if (navigator.sendBeacon) {
          navigator.sendBeacon(chiasmApiUrl(), JSON.stringify({ eye: state.eye, chiasm: state.chiasm || undefined, close: true }));
        }
      } catch (e) {}
    });
  }

function boot(){ init(); }
const api = {
  v: 2,
  rna: true,
  active: true,
  state: () => state,
  setEye: (role) => {
    if (role !== "left" && role !== "right") return;
    state.eye = role;
    state.device = detectDeviceLabel(role);
    pulseLocal();
    pulseServer();
  },
  winkLeft: (force) => toggleWink("left", force),
  winkRight: (force) => toggleWink("right", force),
  winkBoth: (force) => toggleWink("both", force),
  blinkNow: () => triggerNaturalBlink(),
  toggleComparator: (force) => toggleComparator(force),
  openThirdEye: () => launchThirdEyeTriangle(),
  openTwin: () => toggleLeftTwin(true),
  closeTwin: () => toggleLeftTwin(false),
  faceMirror: (force) => toggleFaceMirror(force),
  aspectChiasm: () => detectAspectChiasm(),
  aspectLaw: () => ({
    L: '9:16',
    R: '16:9',
    Gaia: '1:1',
    Gaia_aliases: ['9:9', '16:16'],
    desktop: '16:9',
    mobile: '9:16',
    shift_deg: 90,
    current: state.aspect,
    mode: state.aspectMode,
    seat: state.aspectSeat,
    say: 'L mobile 9:16 · R desk 16:9 · Gaia square 9:9≡16:16'
  }),
  openPair: () => togglePairModal(true),
  pulse: (hook, organ) => { pulseLocal(hook, organ); pulseServer(hook, organ); },
  boot,
  stack: STACK_LAW,
  legacyGlobal: "GaiaStereoChiasm",
};
register("stereo-chiasm", api);
(window as unknown as Record<string, unknown>).GaiaStereoChiasm = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();
export { api as stereoChiasm };
