/* numinous-play — human PLAY board · ALL catalog rooms LIVE · v7
 * RNA law: static/rustscript/src/petals/numinous-play.ts · full canvas still protein until MEITOU port
 * v7: Vitruvian body sort · list/table/cloud · family→zone from gut SoT */
"use strict";
(() => {
  const NEST = "https://nestgate.io";
  const CREDIT = "https://github.com/blisspixel/numinous";
  const INSTALL = "https://github.com/blisspixel/numinous#install";
  const PLAY_MD = "https://github.com/blisspixel/numinous/blob/main/PLAY.md";
  const FLAG = "times-tables";
  /** Specialized petalTongue instruments (exact dials). All other rooms = universal LIVE. */
  const SPECIALIZED = [
    "times-tables",
    "cellular-automata",
    "chaos-game",
    "golden-angle",
    "galton-board",
    "lissajous",
    "chladni",
    "ripple"
  ];
  /** LIVE = entire catalog once /api/rooms loads; SPECIALIZED keep hand-tuned dials. */
  let LIVE = SPECIALIZED.slice();
  const SCREEN = (id) =>
    `https://raw.githubusercontent.com/blisspixel/numinous/main/assets/screens/${encodeURIComponent(id)}.png`;

  function hashRoom(id) {
    let h = 2166136261;
    const s = String(id || "room");
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function qs(name) {
    try {
      return new URLSearchParams(location.search).get(name) || "";
    } catch {
      return "";
    }
  }

  function dive(path) {
    const trefoil = window.GaiaTrefoilOuter || window.GaiaHudTrefoil;
    if (trefoil && typeof trefoil.diveNest === "function") {
      trefoil.diveNest(path);
      return;
    }
    const pore = document.getElementById("tf-pore");
    if (pore) {
      pore.src = NEST + path;
      return;
    }
    location.href = NEST + path;
  }

  let CATALOG = { rooms: [], n: 0, flagship: FLAG, credit: CREDIT, law: "" };
  let HOST = null;

  function swapRoom(id, push) {
    if (!HOST || !id) return;
    if (push !== false) {
      try {
        history.pushState({ room: id }, "", `/play?room=${encodeURIComponent(id)}`);
      } catch (_) {}
    }
    mount(HOST, CATALOG, id);
  }

  function card(r, active) {
    const id = r.id || "";
    const a = document.createElement("a");
    a.className = "grx-vbtn" + (id === active ? " active" : "");
    a.href = `/play?room=${encodeURIComponent(id)}`;
    a.textContent = id + (SPECIALIZED.includes(id) ? " ·LIVE★" : " ·LIVE");
    a.dataset.room = id;
    a.dataset.nestPath = `/play?room=${encodeURIComponent(id)}`;
    a.title = SPECIALIZED.includes(id)
      ? `room ${id} · specialized live dial · hot-swap`
      : `room ${id} · live universal instrument · hot-swap`;
    a.setAttribute("data-chrome-preserve", "1");
    a.addEventListener("click", (ev) => {
      // Hot-swap on nestgate PLAY face — no full reload / CF HTML cache
      if (location.hostname.endsWith("nestgate.io") || document.getElementById("numinous-play")) {
        ev.preventDefault();
        ev.stopPropagation();
        swapRoom(id, true);
        return;
      }
      if (document.getElementById("hud-trefoil-sovereign") || document.getElementById("hud-stage")) {
        ev.preventDefault();
        dive(a.dataset.nestPath);
      }
    });
    return a;
  }

  /** Universal LIVE instrument — every catalog room gets drag I/O; family from room id hash. */
  function liveUniversal(mount, room) {
    const h = hashRoom(room);
    const family = h % 8;
    const hue0 = h % 360;
    const { canvas, hud, ctx } = shell(
      mount,
      room,
      "universal LIVE · family " + family + " · drag"
    );
    const state = { x: 0.45 + ((h >>> 8) % 100) / 250, y: 0.4 + ((h >>> 16) % 100) / 250, t: 0 };
    let raf = 0;
    function paint() {
      const w = canvas.width;
      const hgt = canvas.height;
      const cx = w / 2;
      const cy = hgt / 2;
      ctx.fillStyle = "#05070c";
      ctx.fillRect(0, 0, w, hgt);
      const a = 0.4 + state.x * 8;
      const b = 0.4 + state.y * 8;
      if (family === 0) {
        const n = 80 + Math.floor(state.x * 220);
        const k = 1 + state.y * (n / 2);
        const r = Math.min(w, hgt) * 0.42;
        for (let i = 0; i < n; i++) {
          const a0 = (i / n) * Math.PI * 2 - Math.PI / 2;
          const j = (i * k) % n;
          const a1 = (j / n) * Math.PI * 2 - Math.PI / 2;
          ctx.strokeStyle = `hsla(${(hue0 + i) % 360},85%,62%,0.5)`;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(a0) * r, cy + Math.sin(a0) * r);
          ctx.lineTo(cx + Math.cos(a1) * r, cy + Math.sin(a1) * r);
          ctx.stroke();
        }
      } else if (family === 1) {
        const cols = 96;
        const rows = 96;
        const rule = Math.floor(state.x * 255);
        const cells = new Uint8Array(cols);
        cells[Math.floor(cols / 2)] = 1;
        const cw = w / cols;
        const ch = hgt / rows;
        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            if (!cells[x]) continue;
            ctx.fillStyle = `hsla(${(hue0 + x * 3 + rule) % 360},80%,55%,0.9)`;
            ctx.fillRect(x * cw, y * ch, cw + 0.5, ch + 0.5);
          }
          const next = new Uint8Array(cols);
          for (let x = 0; x < cols; x++) {
            const l = cells[(x - 1 + cols) % cols];
            const c = cells[x];
            const r = cells[(x + 1) % cols];
            next[x] = (rule >> ((l << 2) | (c << 1) | r)) & 1;
          }
          cells.set(next);
        }
      } else if (family === 2) {
        const verts = 3 + Math.floor(state.x * 5);
        const jump = 0.3 + state.y * 0.55;
        const r = Math.min(cx, cy) * 0.42;
        const corners = [];
        for (let i = 0; i < verts; i++) {
          const ang = (i / verts) * Math.PI * 2 - Math.PI / 2;
          corners.push([cx + Math.cos(ang) * r, cy + Math.sin(ang) * r]);
        }
        let x = cx;
        let y = cy;
        ctx.fillStyle = `hsla(${hue0},85%,65%,0.55)`;
        for (let i = 0; i < 14000; i++) {
          const c = corners[(Math.random() * corners.length) | 0];
          x += (c[0] - x) * jump;
          y += (c[1] - y) * jump;
          if (i > 20) ctx.fillRect(x, y, 1.2, 1.2);
        }
      } else if (family === 3) {
        const PHI = Math.PI * (3 - Math.sqrt(5));
        const n = 120 + Math.floor(state.x * 1200);
        const scale = 0.55 + state.y * 1.1;
        for (let i = 0; i < n; i++) {
          const ang = i * PHI;
          const rad = 6 * Math.sqrt(i) * scale;
          ctx.fillStyle = `hsla(${(hue0 + i * 2.4) % 360},85%,60%,0.85)`;
          ctx.beginPath();
          ctx.arc(cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (family === 4) {
        let bins = 7 + Math.floor(state.x * 34);
        if (bins % 2 === 0) bins++;
        const bias = 0.2 + state.y * 0.6;
        const hist = new Array(bins).fill(0);
        const rows = bins - 1;
        for (let i = 0; i < 3500; i++) {
          let k = 0;
          for (let r = 0; r < rows; r++) k += Math.random() < bias ? 1 : 0;
          hist[k]++;
        }
        const max = Math.max(...hist, 1);
        const bw = w / bins;
        for (let i = 0; i < bins; i++) {
          const bh = (hist[i] / max) * (hgt * 0.78);
          ctx.fillStyle = `hsla(${(hue0 + (i / bins) * 120) % 360},80%,55%,0.85)`;
          ctx.fillRect(i * bw + 1, hgt - 24 - bh, bw - 2, bh);
        }
      } else if (family === 5) {
        const aa = 1 + Math.floor(state.x * 8);
        const bb = 1 + Math.floor(state.y * 8);
        const rx = cx * 0.72;
        const ry = cy * 0.72;
        ctx.beginPath();
        for (let i = 0; i <= 2000; i++) {
          const t = (i / 2000) * Math.PI * 2;
          const x = cx + Math.sin(aa * t + Math.PI / 2) * rx;
          const y = cy + Math.sin(bb * t) * ry;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `hsla(${hue0},85%,65%,0.85)`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      } else if (family === 6) {
        const n = 1 + Math.floor(state.x * 11);
        const m = 1 + Math.floor(state.y * 11);
        const img = ctx.createImageData(w, hgt);
        const data = img.data;
        for (let y = 0; y < hgt; y++) {
          const yy = (y / hgt) * Math.PI;
          for (let x = 0; x < w; x++) {
            const xx = (x / w) * Math.PI;
            const v =
              Math.sin(n * xx) * Math.sin(m * yy) + Math.sin(m * xx) * Math.sin(n * yy);
            const av = Math.min(255, Math.abs(v) * 140);
            const i = (y * w + x) * 4;
            data[i] = 40 + av * 0.3;
            data[i + 1] = 80 + av * 0.7;
            data[i + 2] = 140 + av;
            data[i + 3] = 255;
          }
        }
        ctx.putImageData(img, 0, 0);
      } else {
        const sources = 1 + Math.floor(state.x * 4);
        const wave = 8 + state.y * 36;
        const img = ctx.createImageData(w, hgt);
        const data = img.data;
        const src = [];
        for (let s = 0; s < sources; s++) {
          const ang = (s / sources) * Math.PI * 2 + state.t * 0.2;
          src.push([cx + Math.cos(ang) * w * 0.22, cy + Math.sin(ang) * hgt * 0.22]);
        }
        for (let y = 0; y < hgt; y += 2) {
          for (let x = 0; x < w; x += 2) {
            let v = 0;
            for (let s = 0; s < src.length; s++) {
              const dx = x - src[s][0];
              const dy = y - src[s][1];
              v += Math.sin(Math.sqrt(dx * dx + dy * dy) / wave - state.t);
            }
            const av = Math.min(255, Math.abs(v) * 70);
            for (let oy = 0; oy < 2; oy++) {
              for (let ox = 0; ox < 2; ox++) {
                const i = ((y + oy) * w + (x + ox)) * 4;
                data[i] = 20 + (hue0 % 40);
                data[i + 1] = 90 + av;
                data[i + 2] = 160 + av * 0.5;
                data[i + 3] = 255;
              }
            }
          }
        }
        ctx.putImageData(img, 0, 0);
      }
      ctx.fillStyle = "#93c5fd";
      ctx.font = "13px ui-monospace,monospace";
      ctx.fillText(room, 24, 40);
      hud.innerHTML = `<span>DRAG · UNIVERSAL LIVE</span><span>FAM ${family} · A ${a.toFixed(2)} · B ${b.toFixed(2)}</span><span>mesh IN open</span>`;
    }
    function tick() {
      if (family === 7) {
        state.t += 0.12;
        paint();
        raf = requestAnimationFrame(tick);
      }
    }
    bindDrag(canvas, ({ x, y }) => {
      state.x = x;
      state.y = y;
      paint();
    });
    paint();
    if (family === 7) tick();
    const wrap = mount.querySelector("#numinous-live-io");
    if (wrap) {
      wrap.addEventListener("remove", () => cancelAnimationFrame(raf), { once: true });
    }
  }

  function shell(mount, room, hint) {
    const wrap = document.createElement("div");
    wrap.id = "numinous-live-io";
    wrap.dataset.io = "live";
    wrap.dataset.room = room;
    wrap.style.cssText =
      "position:relative;max-width:min(720px,100%);margin:0 auto 10px;border:1px solid #38bdf866;border-radius:12px;background:#05070c;touch-action:none;overflow:hidden";

    const badge = document.createElement("div");
    badge.style.cssText =
      "position:absolute;left:10px;top:8px;z-index:2;font:10px ui-monospace,monospace;color:#86efac;letter-spacing:.08em";
    badge.textContent = "LIVE I/O · " + hint;

    const meta = document.createElement("div");
    meta.style.cssText =
      "position:absolute;right:10px;top:8px;z-index:2;font:10px ui-monospace,monospace;color:#93c5fd";
    meta.textContent = "ROOM · " + room;

    const canvas = document.createElement("canvas");
    canvas.width = 720;
    canvas.height = 720;
    canvas.style.cssText = "display:block;width:100%;height:auto;cursor:crosshair;border-radius:12px";
    canvas.setAttribute("aria-label", room + " live instrument");

    const hud = document.createElement("div");
    hud.style.cssText =
      "position:absolute;left:10px;right:10px;bottom:10px;z-index:2;display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;font:11px ui-monospace,monospace;color:#e0dcd6;pointer-events:none";

    wrap.append(badge, meta, canvas, hud);
    mount.appendChild(wrap);
    return { wrap, canvas, hud, ctx: canvas.getContext("2d") };
  }

  function bindDrag(canvas, onMove) {
    let dragging = false;
    const xy = (ev) => {
      const rect = canvas.getBoundingClientRect();
      const src = "touches" in ev && ev.touches[0] ? ev.touches[0] : ev;
      return {
        x: Math.max(0, Math.min(1, (src.clientX - rect.left) / rect.width)),
        y: Math.max(0, Math.min(1, (src.clientY - rect.top) / rect.height))
      };
    };
    canvas.addEventListener("pointerdown", (ev) => {
      dragging = true;
      canvas.setPointerCapture(ev.pointerId);
      onMove(xy(ev), true);
    });
    canvas.addEventListener("pointermove", (ev) => {
      if (!dragging) return;
      onMove(xy(ev), false);
    });
    canvas.addEventListener("pointerup", () => {
      dragging = false;
    });
    canvas.addEventListener("pointercancel", () => {
      dragging = false;
    });
  }

  function liveTimesTables(mount) {
    const { canvas, hud, ctx } = shell(mount, "times-tables", "drag dial · browser stub");
    const state = { n: 200, k: 2, target: 4 };
    function paint() {
      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h / 2;
      const r = Math.min(w, h) * 0.42;
      ctx.fillStyle = "#05070c";
      ctx.fillRect(0, 0, w, h);
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 1;
      ctx.stroke();
      for (let i = 0; i < state.n; i++) {
        const a0 = (i / state.n) * Math.PI * 2 - Math.PI / 2;
        const j = (i * state.k) % state.n;
        const a1 = (j / state.n) * Math.PI * 2 - Math.PI / 2;
        const hue = ((i / state.n) * 300 + state.k * 20) % 360;
        ctx.strokeStyle = `hsla(${hue},85%,62%,0.55)`;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a0) * r, cy + Math.sin(a0) * r);
        ctx.lineTo(cx + Math.cos(a1) * r, cy + Math.sin(a1) * r);
        ctx.stroke();
      }
      hud.innerHTML = `<span>DRAG · TURN THE DIAL</span><span>K ${state.k.toFixed(2)} · N ${state.n} · TARGET ${state.target}</span><span>mesh IN open</span>`;
    }
    bindDrag(canvas, ({ x }) => {
      state.k = Math.max(0.5, Math.min(state.n / 2, 0.5 + x * (state.target * 2)));
      paint();
    });
    paint();
  }

  function liveCellular(mount) {
    const { canvas, hud, ctx } = shell(mount, "cellular-automata", "drag · rule + seed");
    const cols = 120;
    const rows = 120;
    const state = { rule: 30, cells: new Uint8Array(cols * rows) };
    function seed() {
      state.cells.fill(0);
      state.cells[Math.floor(cols / 2)] = 1;
      for (let y = 1; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const l = state.cells[(y - 1) * cols + ((x - 1 + cols) % cols)];
          const c = state.cells[(y - 1) * cols + x];
          const r = state.cells[(y - 1) * cols + ((x + 1) % cols)];
          const idx = (l << 2) | (c << 1) | r;
          state.cells[y * cols + x] = (state.rule >> idx) & 1;
        }
      }
    }
    function paint() {
      const cw = canvas.width / cols;
      const ch = canvas.height / rows;
      ctx.fillStyle = "#05070c";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          if (!state.cells[y * cols + x]) continue;
          const hue = (x * 3 + state.rule * 7) % 360;
          ctx.fillStyle = `hsla(${hue},80%,55%,0.9)`;
          ctx.fillRect(x * cw, y * ch, cw + 0.5, ch + 0.5);
        }
      }
      hud.innerHTML = `<span>DRAG · RULE WOLFRAM</span><span>RULE ${state.rule}</span><span>mesh IN open</span>`;
    }
    bindDrag(canvas, ({ x }) => {
      state.rule = Math.max(0, Math.min(255, Math.floor(x * 255)));
      seed();
      paint();
    });
    seed();
    paint();
  }

  function liveChaosGame(mount) {
    const { canvas, hud, ctx } = shell(mount, "chaos-game", "drag · vertices / jump");
    const state = { verts: 3, jump: 0.5, pts: [] };
    function rebuild() {
      state.pts = [];
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const r = Math.min(cx, cy) * 0.42;
      const corners = [];
      for (let i = 0; i < state.verts; i++) {
        const a = (i / state.verts) * Math.PI * 2 - Math.PI / 2;
        corners.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
      }
      let x = cx;
      let y = cy;
      for (let i = 0; i < 18000; i++) {
        const c = corners[(Math.random() * corners.length) | 0];
        x += (c[0] - x) * state.jump;
        y += (c[1] - y) * state.jump;
        if (i > 20) state.pts.push(x, y);
      }
    }
    function paint() {
      ctx.fillStyle = "#05070c";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "rgba(125,211,252,0.55)";
      for (let i = 0; i < state.pts.length; i += 2) {
        ctx.fillRect(state.pts[i], state.pts[i + 1], 1.2, 1.2);
      }
      hud.innerHTML = `<span>DRAG X·verts Y·jump</span><span>V ${state.verts} · J ${state.jump.toFixed(2)}</span><span>mesh IN open</span>`;
    }
    bindDrag(canvas, ({ x, y }) => {
      state.verts = Math.max(3, Math.min(8, 3 + Math.floor(x * 5)));
      state.jump = 0.3 + y * 0.55;
      rebuild();
      paint();
    });
    rebuild();
    paint();
  }

  function liveGolden(mount) {
    const { canvas, hud, ctx } = shell(mount, "golden-angle", "drag · seeds / scale");
    const PHI = Math.PI * (3 - Math.sqrt(5));
    const state = { n: 600, scale: 1 };
    function paint() {
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      ctx.fillStyle = "#05070c";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < state.n; i++) {
        const a = i * PHI;
        const rad = 6 * Math.sqrt(i) * state.scale;
        const x = cx + Math.cos(a) * rad;
        const y = cy + Math.sin(a) * rad;
        const hue = (i * 2.4) % 360;
        ctx.fillStyle = `hsla(${hue},85%,60%,0.85)`;
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      hud.innerHTML = `<span>DRAG · PHYLOTAXIS</span><span>N ${state.n} · SCALE ${state.scale.toFixed(2)}</span><span>mesh IN open</span>`;
    }
    bindDrag(canvas, ({ x, y }) => {
      state.n = Math.max(80, Math.min(1400, Math.floor(80 + x * 1320)));
      state.scale = 0.55 + y * 1.1;
      paint();
    });
    paint();
  }

  function liveGalton(mount) {
    const { canvas, hud, ctx } = shell(mount, "galton-board", "drag · bins / bias");
    const state = { bins: 21, bias: 0.5, hist: [] };
    function run() {
      state.hist = new Array(state.bins).fill(0);
      const drops = 4000;
      const rows = state.bins - 1;
      for (let i = 0; i < drops; i++) {
        let k = 0;
        for (let r = 0; r < rows; r++) k += Math.random() < state.bias ? 1 : 0;
        state.hist[k]++;
      }
    }
    function paint() {
      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = "#05070c";
      ctx.fillRect(0, 0, w, h);
      const max = Math.max(...state.hist, 1);
      const bw = w / state.bins;
      for (let i = 0; i < state.bins; i++) {
        const bh = (state.hist[i] / max) * (h * 0.78);
        const hue = 190 + (i / state.bins) * 120;
        ctx.fillStyle = `hsla(${hue},80%,55%,0.85)`;
        ctx.fillRect(i * bw + 1, h - 24 - bh, bw - 2, bh);
      }
      hud.innerHTML = `<span>DRAG X·bins Y·bias</span><span>BINS ${state.bins} · BIAS ${state.bias.toFixed(2)}</span><span>mesh IN open</span>`;
    }
    bindDrag(canvas, ({ x, y }) => {
      state.bins = Math.max(7, Math.min(41, 7 + Math.floor(x * 34)));
      if (state.bins % 2 === 0) state.bins++;
      state.bias = 0.2 + y * 0.6;
      run();
      paint();
    });
    run();
    paint();
  }

  function liveLissajous(mount) {
    const { canvas, hud, ctx } = shell(mount, "lissajous", "drag · freq A/B");
    const state = { a: 3, b: 2, delta: Math.PI / 2 };
    function paint() {
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const rx = cx * 0.72;
      const ry = cy * 0.72;
      ctx.fillStyle = "#05070c";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.beginPath();
      for (let i = 0; i <= 2000; i++) {
        const t = (i / 2000) * Math.PI * 2;
        const x = cx + Math.sin(state.a * t + state.delta) * rx;
        const y = cy + Math.sin(state.b * t) * ry;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "hsla(280,85%,65%,0.85)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      hud.innerHTML = `<span>DRAG · LISSAJOUS</span><span>A ${state.a} · B ${state.b}</span><span>mesh IN open</span>`;
    }
    bindDrag(canvas, ({ x, y }) => {
      state.a = Math.max(1, Math.min(9, 1 + Math.floor(x * 8)));
      state.b = Math.max(1, Math.min(9, 1 + Math.floor(y * 8)));
      paint();
    });
    paint();
  }

  function liveChladni(mount) {
    const { canvas, hud, ctx } = shell(mount, "chladni", "drag · modes n/m");
    const state = { n: 3, m: 5 };
    function paint() {
      const w = canvas.width;
      const h = canvas.height;
      const img = ctx.createImageData(w, h);
      const data = img.data;
      for (let y = 0; y < h; y++) {
        const yy = (y / h) * Math.PI;
        for (let x = 0; x < w; x++) {
          const xx = (x / w) * Math.PI;
          const v = Math.sin(state.n * xx) * Math.sin(state.m * yy) + Math.sin(state.m * xx) * Math.sin(state.n * yy);
          const a = Math.min(255, Math.abs(v) * 140);
          const i = (y * w + x) * 4;
          data[i] = 40 + a * 0.3;
          data[i + 1] = 80 + a * 0.7;
          data[i + 2] = 140 + a;
          data[i + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
      hud.innerHTML = `<span>DRAG · CHLADNI MODES</span><span>N ${state.n} · M ${state.m}</span><span>mesh IN open</span>`;
    }
    bindDrag(canvas, ({ x, y }) => {
      state.n = Math.max(1, Math.min(12, 1 + Math.floor(x * 11)));
      state.m = Math.max(1, Math.min(12, 1 + Math.floor(y * 11)));
      paint();
    });
    paint();
  }

  function liveRipple(mount) {
    const { canvas, hud, ctx } = shell(mount, "ripple", "drag · sources / wavelength");
    const state = { sources: 2, wave: 18, t: 0 };
    let raf = 0;
    function paint() {
      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h / 2;
      const img = ctx.createImageData(w, h);
      const data = img.data;
      const src = [];
      for (let s = 0; s < state.sources; s++) {
        const a = (s / state.sources) * Math.PI * 2 + state.t * 0.2;
        src.push([cx + Math.cos(a) * w * 0.22, cy + Math.sin(a) * h * 0.22]);
      }
      for (let y = 0; y < h; y += 2) {
        for (let x = 0; x < w; x += 2) {
          let v = 0;
          for (let s = 0; s < src.length; s++) {
            const dx = x - src[s][0];
            const dy = y - src[s][1];
            const d = Math.sqrt(dx * dx + dy * dy);
            v += Math.sin(d / state.wave - state.t);
          }
          const a = Math.min(255, Math.abs(v) * 70);
          for (let oy = 0; oy < 2; oy++) {
            for (let ox = 0; ox < 2; ox++) {
              const i = ((y + oy) * w + (x + ox)) * 4;
              data[i] = 20;
              data[i + 1] = 90 + a;
              data[i + 2] = 160 + a * 0.5;
              data[i + 3] = 255;
            }
          }
        }
      }
      ctx.putImageData(img, 0, 0);
      hud.innerHTML = `<span>DRAG · RIPPLE FIELD</span><span>SRC ${state.sources} · λ ${state.wave.toFixed(0)}</span><span>mesh IN open</span>`;
    }
    function tick() {
      state.t += 0.12;
      paint();
      raf = requestAnimationFrame(tick);
    }
    bindDrag(canvas, ({ x, y }) => {
      state.sources = Math.max(1, Math.min(5, 1 + Math.floor(x * 4)));
      state.wave = 8 + y * 36;
    });
    tick();
    mount.querySelector("#numinous-live-io").addEventListener(
      "remove",
      () => cancelAnimationFrame(raf),
      { once: true }
    );
  }

  const LIVE_FN = {
    "times-tables": liveTimesTables,
    "cellular-automata": liveCellular,
    "chaos-game": liveChaosGame,
    "golden-angle": liveGolden,
    "galton-board": liveGalton,
    lissajous: liveLissajous,
    chladni: liveChladni,
    ripple: liveRipple
  };

  function stage(host, data, room) {
    const box = document.createElement("section");
    box.id = "numinous-room-stage";
    box.style.cssText =
      "margin:12px 0;padding:12px;border:1px solid #243044;border-radius:14px;background:#070a10;position:relative;z-index:20;pointer-events:auto";

    const title = document.createElement("div");
    title.className = "sn-kv";
    title.innerHTML = `<b>ROOM</b> · <code>${room}</code> · Apache-2.0 island · credit <a href="${data.credit || CREDIT}" rel="noopener" target="_blank">blisspixel/numinous</a>`;
    box.appendChild(title);

    if (LIVE_FN[room]) {
      LIVE_FN[room](box);
    } else {
      liveUniversal(box, room);
    }
    const note = document.createElement("p");
    note.className = "sn-kv";
    note.innerHTML =
      "<b>I/O</b> · ALL rooms LIVE · " +
      (SPECIALIZED.includes(room) ? "specialized dial" : "universal instrument") +
      " (IN=drag · OUT=paint). Native Numinous = audio/MCP. Catalog <b>" +
      (LIVE.length || CATALOG.n || 0) +
      "</b> · credit blisspixel/numinous · CANS peer: topology credit (S/H/R) complements Numinous lines.";
    box.appendChild(note);
    const img = document.createElement("img");
    img.alt = `${room} · Numinous screen reference`;
    img.loading = "lazy";
    img.src = SCREEN(room);
    img.title = "blisspixel screen reference (optional)";
    img.style.cssText =
      "display:block;max-width:min(320px,48%);max-height:18vh;margin:8px auto 0;border-radius:8px;border:1px solid #1e293b;background:#000;opacity:0.85";
    img.onerror = () => img.remove();
    box.appendChild(img);

    const bar = document.createElement("div");
    bar.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;margin-top:8px";
    [
      ["install Numinous", INSTALL, false],
      ["PLAY.md", PLAY_MD, false],
      ["credit · source", data.credit || CREDIT, false],
      ["↑ primals land", "https://primals.eco/", false],
      ["BODY nest", `${NEST}/`, false]
    ].forEach(([label, href]) => {
      const a = document.createElement("a");
      a.className = "grx-vbtn";
      a.href = href;
      a.rel = "noopener";
      a.setAttribute("data-chrome-preserve", "1");
      if (href.startsWith("http") && !href.includes("nestgate.io") && !href.includes("primals.eco")) {
        a.target = "_blank";
      }
      a.textContent = label;
      bar.appendChild(a);
    });
    SPECIALIZED.forEach((id) => {
      const a = document.createElement("a");
      a.className = "grx-vbtn" + (id === room ? " active" : "");
      a.href = `/play?room=${id}`;
      a.textContent = id + " ·LIVE★";
      a.setAttribute("data-chrome-preserve", "1");
      a.addEventListener("click", (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        swapRoom(id, true);
      });
      bar.appendChild(a);
    });
    box.appendChild(bar);
    host.appendChild(box);
  }

  function syncLiveFromCatalog(data) {
    const rooms = (data && data.rooms) || [];
    const ids = rooms
      .map((r) => (typeof r === "string" ? r : r && r.id))
      .filter(Boolean);
    if (ids.length) LIVE = ids;
    else if (data && Array.isArray(data.live) && data.live.length) LIVE = data.live.slice();
    else LIVE = SPECIALIZED.slice();
  }

  /** Persist nav chrome across hot-swaps. */
  let NAV = { q: "", sort: "body", view: "list", starOnly: false };
  try {
    const raw = sessionStorage.getItem("numinous-nav-v2");
    if (raw) NAV = Object.assign(NAV, JSON.parse(raw));
  } catch (_) {}

  /** Vitruvian zone map · SoT data/gut/vitruvian-site-sort.json */
  let VIT = { zones: [], familyToZone: {}, zoneOrder: {}, zoneLabel: {} };

  function saveNav() {
    try {
      sessionStorage.setItem("numinous-nav-v2", JSON.stringify(NAV));
    } catch (_) {}
  }

  function absorbVitruvius(data) {
    const zones = (data && data.zones) || [];
    const familyToZone = {};
    const zoneOrder = {};
    const zoneLabel = {};
    zones.forEach((z, i) => {
      zoneOrder[z.id] = typeof z.y === "number" ? z.y : i * 10;
      zoneLabel[z.id] = z.label || z.id;
      (z.numinous_families || []).forEach((f) => {
        familyToZone[f] = z.id;
      });
    });
    VIT = { zones, familyToZone, zoneOrder, zoneLabel };
  }

  function roomIdOf(r) {
    return typeof r === "string" ? r : (r && r.id) || "";
  }

  function roomFamily(id) {
    const s = String(id || "").toLowerCase();
    if (SPECIALIZED.includes(id)) return "specialized";
    if (/automata|langton|turmite|wireworld|sandpile|game-of-life|brian|life-/.test(s)) return "automata";
    if (/mandel|julia|fractal|sierpinski|koch|menger|dragon|hilbert-curve|barnsley|buddhabrot|lyapunov|newton-fractal|ifs/.test(s))
      return "fractal";
    if (/lorenz|rossler|aizawa|chen|thomas|sprott|clifford|dejong|ikeda|henon|duffing|chua|attractor|chaos/.test(s))
      return "chaos";
    if (/wave|ripple|chladni|lissajous|fourier|oscill|harmonic|pendulum|string|schrodinger|modulation|beat/.test(s))
      return "wave";
    if (/voronoi|delaunay|truchet|penrose|tiling|packing|spiral|golden|phyllotaxis|circle-pack|hex/.test(s))
      return "geometry";
    if (/galton|random|brownian|markov|monte|noise|perlin|poisson|walk|drunk/.test(s)) return "chance";
    if (/prime|pascal|collatz|ulam|arith|agm|times|fibonacci|pi-|euler|number|mod-/.test(s)) return "number";
    if (/n-body|gravity|orbit|kepler|spring|field|maxwell|fluid|diffusion|heat|ising|magnetic/.test(s))
      return "physics";
    if (/turing|machine|logic|busy-beaver|halting|register|cellular/.test(s)) return "compute";
    return "other";
  }

  function roomZone(family) {
    return VIT.familyToZone[family] || "torso";
  }

  function normalizedRooms() {
    return (CATALOG.rooms || [])
      .map((r) => {
        const id = roomIdOf(r);
        const family = roomFamily(id);
        const zone = roomZone(family);
        return {
          id,
          raw: typeof r === "string" ? { id } : r || { id },
          star: SPECIALIZED.includes(id),
          family,
          zone,
          zoneLabel: VIT.zoneLabel[zone] || zone,
          zoneY: VIT.zoneOrder[zone] != null ? VIT.zoneOrder[zone] : 50
        };
      })
      .filter((r) => r.id);
  }

  function filteredRooms() {
    let rooms = normalizedRooms();
    if (NAV.starOnly) rooms = rooms.filter((r) => r.star);
    const q = String(NAV.q || "")
      .trim()
      .toLowerCase();
    if (q) {
      rooms = rooms.filter(
        (r) =>
          r.id.includes(q) ||
          r.family.includes(q) ||
          r.zone.includes(q) ||
          String(r.zoneLabel || "")
            .toLowerCase()
            .includes(q)
      );
    }
    const cmp =
      {
        az: (a, b) => a.id.localeCompare(b.id),
        za: (a, b) => b.id.localeCompare(a.id),
        star: (a, b) => Number(b.star) - Number(a.star) || a.id.localeCompare(b.id),
        family: (a, b) => a.family.localeCompare(b.family) || a.id.localeCompare(b.id),
        body: (a, b) => a.zoneY - b.zoneY || a.family.localeCompare(b.family) || a.id.localeCompare(b.id)
      }[NAV.sort] || ((a, b) => a.id.localeCompare(b.id));
    rooms.sort(cmp);
    return rooms;
  }

  function bindRoomOpen(el, id) {
    el.addEventListener("click", (ev) => {
      if (location.hostname.endsWith("nestgate.io") || document.getElementById("numinous-play")) {
        ev.preventDefault();
        ev.stopPropagation();
        swapRoom(id, true);
        return;
      }
      if (document.getElementById("hud-trefoil-sovereign") || document.getElementById("hud-stage")) {
        ev.preventDefault();
        dive(`/play?room=${encodeURIComponent(id)}`);
      }
    });
  }

  function paintRoomNav(host, active) {
    const wrap = document.createElement("section");
    wrap.id = "numinous-room-nav";
    wrap.style.cssText =
      "margin-top:10px;position:relative;z-index:20;pointer-events:auto;border-top:1px solid #1e293b;padding-top:10px";

    const tools = document.createElement("div");
    tools.id = "numinous-room-tools";
    tools.style.cssText =
      "display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:8px;font:12px/1.3 ui-monospace,Consolas,monospace;color:#9fb0c7";

    const search = document.createElement("input");
    search.type = "search";
    search.id = "numinous-room-search";
    search.placeholder = "filter rooms…";
    search.value = NAV.q || "";
    search.setAttribute("data-chrome-preserve", "1");
    search.style.cssText =
      "flex:1 1 160px;min-width:140px;max-width:280px;background:#0b1220;border:1px solid #334155;color:#e2e8f0;border-radius:8px;padding:6px 10px";

    const sort = document.createElement("select");
    sort.id = "numinous-room-sort";
    sort.setAttribute("data-chrome-preserve", "1");
    sort.style.cssText =
      "background:#0b1220;border:1px solid #334155;color:#e2e8f0;border-radius:8px;padding:6px 8px";
    [
      ["body", "sort Vitruvian body"],
      ["az", "sort A→Z"],
      ["za", "sort Z→A"],
      ["star", "sort ★ first"],
      ["family", "sort by family"]
    ].forEach(([v, label]) => {
      const o = document.createElement("option");
      o.value = v;
      o.textContent = label;
      if (NAV.sort === v) o.selected = true;
      sort.appendChild(o);
    });

    const views = document.createElement("div");
    views.style.cssText = "display:flex;gap:4px;flex-wrap:wrap";
    const viewBtns = {};
    ["cloud", "list", "table"].forEach((v) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "grx-vbtn" + (NAV.view === v ? " active" : "");
      b.textContent = v;
      b.dataset.view = v;
      b.setAttribute("data-chrome-preserve", "1");
      b.title = v === "cloud" ? "pill cloud" : v === "list" ? "sorted list" : "table columns";
      views.appendChild(b);
      viewBtns[v] = b;
    });

    const star = document.createElement("button");
    star.type = "button";
    star.className = "grx-vbtn" + (NAV.starOnly ? " active" : "");
    star.textContent = "★ only";
    star.setAttribute("data-chrome-preserve", "1");
    star.title = "show specialized LIVE★ rooms only";

    const count = document.createElement("span");
    count.id = "numinous-room-count";
    count.style.cssText = "margin-left:auto;opacity:0.85";

    tools.appendChild(search);
    tools.appendChild(sort);
    tools.appendChild(views);
    tools.appendChild(star);
    tools.appendChild(count);
    wrap.appendChild(tools);

    const grid = document.createElement("div");
    grid.id = "numinous-room-grid";
    grid.style.cssText =
      "max-height:48vh;overflow:auto;padding:4px 0 8px;position:relative;z-index:20;pointer-events:auto";
    wrap.appendChild(grid);

    function groupKey(row) {
      if (NAV.sort === "body") return row.zoneLabel || row.zone;
      if (NAV.sort === "family") return row.family;
      if (NAV.sort === "az" || NAV.sort === "za") return (row.id[0] || "#").toUpperCase();
      if (NAV.sort === "star") return row.star ? "LIVE★ specialized" : "LIVE universal";
      return "";
    }

    function render() {
      saveNav();
      const rooms = filteredRooms();
      count.textContent = `${rooms.length} / ${normalizedRooms().length}`;
      Object.entries(viewBtns).forEach(([v, b]) => {
        b.className = "grx-vbtn" + (NAV.view === v ? " active" : "");
      });
      star.className = "grx-vbtn" + (NAV.starOnly ? " active" : "");
      grid.innerHTML = "";
      grid.dataset.view = NAV.view;

      if (NAV.view === "table") {
        grid.style.display = "block";
        const table = document.createElement("table");
        table.style.cssText =
          "width:100%;border-collapse:collapse;font:12px/1.35 ui-monospace,Consolas,monospace;color:#dbe4f0";
        table.innerHTML =
          "<thead><tr>" +
          ["room", "kind", "family", "zone", "open"]
            .map(
              (h) =>
                `<th style="text-align:left;padding:6px 8px;border-bottom:1px solid #334155;color:#93a4bd;font-weight:600">${h}</th>`
            )
            .join("") +
          "</tr></thead>";
        const tb = document.createElement("tbody");
        let last = "";
        rooms.forEach((row) => {
          const gk = groupKey(row);
          if (gk && gk !== last) {
            last = gk;
            const gr = document.createElement("tr");
            gr.innerHTML = `<td colspan="5" style="padding:10px 8px 4px;color:#f2c85a;letter-spacing:0.04em">${gk}</td>`;
            tb.appendChild(gr);
          }
          const tr = document.createElement("tr");
          tr.style.cssText = row.id === active ? "background:#132033" : "";
          const open = document.createElement("a");
          open.href = `/play?room=${encodeURIComponent(row.id)}`;
          open.textContent = "→";
          open.className = "grx-vbtn";
          open.style.cssText = "padding:2px 8px";
          open.setAttribute("data-chrome-preserve", "1");
          bindRoomOpen(open, row.id);
          tr.innerHTML = `<td style="padding:5px 8px;border-bottom:1px solid #1e293b"><code>${row.id}</code></td>
            <td style="padding:5px 8px;border-bottom:1px solid #1e293b">${row.star ? "LIVE★" : "LIVE"}</td>
            <td style="padding:5px 8px;border-bottom:1px solid #1e293b">${row.family}</td>
            <td style="padding:5px 8px;border-bottom:1px solid #1e293b">${row.zone}</td>
            <td style="padding:5px 8px;border-bottom:1px solid #1e293b"></td>`;
          tr.lastElementChild.appendChild(open);
          tb.appendChild(tr);
        });
        table.appendChild(tb);
        grid.appendChild(table);
        return;
      }

      if (NAV.view === "list") {
        grid.style.display = "flex";
        grid.style.flexDirection = "column";
        grid.style.flexWrap = "nowrap";
        grid.style.gap = "2px";
        let last = "";
        rooms.forEach((row) => {
          const gk = groupKey(row);
          if (gk && gk !== last) {
            last = gk;
            const h = document.createElement("div");
            h.textContent = gk;
            h.style.cssText =
              "margin:8px 0 2px;padding:2px 0;color:#f2c85a;font:11px/1.2 ui-monospace,Consolas,monospace;letter-spacing:0.05em;border-bottom:1px solid #243044";
            grid.appendChild(h);
          }
          const a = document.createElement("a");
          a.href = `/play?room=${encodeURIComponent(row.id)}`;
          a.className = "grx-vbtn" + (row.id === active ? " active" : "");
          a.style.cssText =
            "display:flex;justify-content:space-between;gap:12px;width:100%;box-sizing:border-box;border-radius:8px";
          a.setAttribute("data-chrome-preserve", "1");
          a.innerHTML = `<span>${row.id}</span><span style="opacity:0.75">${row.star ? "LIVE★" : "LIVE"} · ${row.family} · ${row.zone}</span>`;
          bindRoomOpen(a, row.id);
          grid.appendChild(a);
        });
        return;
      }

      // cloud (default pills)
      grid.style.display = "flex";
      grid.style.flexDirection = "row";
      grid.style.flexWrap = "wrap";
      grid.style.gap = "6px";
      rooms.forEach((row) => grid.appendChild(card(row.raw, active)));
    }

    search.addEventListener("input", () => {
      NAV.q = search.value;
      render();
    });
    sort.addEventListener("change", () => {
      NAV.sort = sort.value;
      render();
    });
    Object.values(viewBtns).forEach((b) =>
      b.addEventListener("click", () => {
        NAV.view = b.dataset.view;
        render();
      })
    );
    star.addEventListener("click", () => {
      NAV.starOnly = !NAV.starOnly;
      render();
    });

    render();
    host.appendChild(wrap);
  }

  function mount(host, data, roomOpt) {
    CATALOG = data || CATALOG;
    syncLiveFromCatalog(CATALOG);
    HOST = host;
    const room = roomOpt || qs("room") || CATALOG.flagship || FLAG;
    host.innerHTML = "";
    host.style.position = "relative";
    host.style.zIndex = "20";
    host.style.pointerEvents = "auto";
    const head = document.createElement("div");
    head.className = "sn-kv";
    head.innerHTML = `<b>PLAY</b> · ${CATALOG.n || LIVE.length || 0} rooms · active <code>${room}</code> · <b>${LIVE.length} LIVE</b> (8★ specialized + universal) · Vitruvian sort · hot-swap · agent <code>/api/rooms</code>`;
    host.appendChild(head);
    stage(host, CATALOG, room);
    paintRoomNav(host, room);
  }

  function boot() {
    const host =
      document.getElementById("numinous-play") ||
      document.getElementById("sn-play-rooms") ||
      document.querySelector("section[data-organ='play']");
    if (!host) return;
    HOST = host;
    window.addEventListener("popstate", () => {
      if (HOST) mount(HOST, CATALOG, qs("room") || FLAG);
    });
    const roomsP = fetch("/api/rooms", {
      credentials: "same-origin",
      headers: { Accept: "application/json" }
    }).then((r) => r.json());
    const vitP = fetch("/data/gut/vitruvian-site-sort.json", {
      credentials: "same-origin",
      headers: { Accept: "application/json" }
    })
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null);
    Promise.all([roomsP, vitP])
      .then(([data, vit]) => {
        if (vit) absorbVitruvius(vit);
        mount(host, data || {});
      })
      .catch(() => {
        host.innerHTML =
          "<p class='sn-kv'>PLAY catalog cold · /api/rooms · credit <a href='" +
          CREDIT +
          "' rel='noopener' target='_blank'>blisspixel/numinous</a></p>";
        liveTimesTables(host);
      });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  window.GaiaNuminousPlay = {
    boot,
    dive,
    nest: NEST,
    get live() {
      return LIVE;
    },
    specialized: SPECIALIZED,
    swapRoom
  };
})();
