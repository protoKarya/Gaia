/* numinous-play — human PLAY board · live browser I/O for catalog flagships · v4 */
"use strict";
(() => {
  const NEST = "https://nestgate.io";
  const CREDIT = "https://github.com/blisspixel/numinous";
  const INSTALL = "https://github.com/blisspixel/numinous#install";
  const PLAY_MD = "https://github.com/blisspixel/numinous/blob/main/PLAY.md";
  const FLAG = "times-tables";
  /** First catalog row = live petalTongue stubs (IN=drag/pointer · OUT=paint). */
  const LIVE = [
    "times-tables",
    "cellular-automata",
    "chaos-game",
    "golden-angle",
    "galton-board",
    "lissajous",
    "chladni",
    "ripple"
  ];
  const SCREEN = (id) =>
    `https://raw.githubusercontent.com/blisspixel/numinous/main/assets/screens/${encodeURIComponent(id)}.png`;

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
    a.textContent = id + (LIVE.includes(id) ? " ·LIVE" : "");
    a.dataset.room = id;
    a.dataset.nestPath = `/play?room=${encodeURIComponent(id)}`;
    a.title = LIVE.includes(id)
      ? `room ${id} · live mesh I/O · hot-swap`
      : `room ${id} · pregen stub · hot-swap`;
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

  /** Pregen canvas when blisspixel PNG missing — still interactive seed, not dead text. */
  function pregenStub(mount, room) {
    const { canvas, hud, ctx } = shell(mount, room, "pregen stub · drag seed");
    const state = { seed: 1 };
    function paint() {
      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = "#05070c";
      ctx.fillRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      for (let i = 0; i < 180; i++) {
        const a = i * 0.35 + state.seed;
        const r = 40 + (i % 40) * 6 + (state.seed % 7) * 3;
        const hue = (i * 7 + state.seed * 40) % 360;
        ctx.strokeStyle = `hsla(${hue},70%,55%,0.45)`;
        ctx.beginPath();
        ctx.arc(cx, cy, r, a, a + 1.2);
        ctx.stroke();
      }
      ctx.fillStyle = "#93c5fd";
      ctx.font = "14px ui-monospace,monospace";
      ctx.fillText(room, 24, 40);
      hud.innerHTML = `<span>PREGEN · NO PNG</span><span>SEED ${state.seed.toFixed(2)}</span><span>mesh IN open</span>`;
    }
    bindDrag(canvas, ({ x, y }) => {
      state.seed = x * 12 + y * 7;
      paint();
    });
    paint();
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
      const note = document.createElement("p");
      note.className = "sn-kv";
      note.innerHTML =
        "<b>I/O</b> · hot-swap pills · Gaia petalTongue LIVE stub (IN=drag · OUT=paint). Native Numinous = audio/MCP. <b>" +
        LIVE.length +
        " LIVE</b> · others pregen.";
      box.appendChild(note);
    } else {
      const warn = document.createElement("div");
      warn.style.cssText =
        "margin:0 0 8px;padding:6px 10px;border:1px solid #38bdf866;border-radius:8px;color:#7dd3fc;font:11px ui-monospace,monospace";
      warn.textContent =
        "PREGEN stub · drag seed · PNG if present. Flagship LIVE: " + LIVE.join(", ") + ".";
      const img = document.createElement("img");
      img.alt = `${room} · Numinous screen preview`;
      img.loading = "lazy";
      img.src = SCREEN(room);
      img.style.cssText =
        "display:block;max-width:min(720px,100%);max-height:42vh;margin:0 auto 10px;border-radius:10px;border:1px solid #1e293b;background:#000";
      img.onerror = () => {
        img.remove();
        pregenStub(box, room);
      };
      box.append(warn, img);
    }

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
    LIVE.forEach((id) => {
      const a = document.createElement("a");
      a.className = "grx-vbtn" + (id === room ? " active" : "");
      a.href = `/play?room=${id}`;
      a.textContent = id + " ·LIVE";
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

  function mount(host, data, roomOpt) {
    CATALOG = data || CATALOG;
    HOST = host;
    const room = roomOpt || qs("room") || CATALOG.flagship || FLAG;
    host.innerHTML = "";
    host.style.position = "relative";
    host.style.zIndex = "20";
    host.style.pointerEvents = "auto";
    const head = document.createElement("div");
    head.className = "sn-kv";
    head.innerHTML = `<b>PLAY</b> · ${CATALOG.n || 0} rooms · active <code>${room}</code> · <b>${LIVE.length} LIVE</b> + pregen · hot-swap · agent <code>/api/rooms</code>`;
    host.appendChild(head);
    stage(host, CATALOG, room);
    const grid = document.createElement("div");
    grid.id = "numinous-room-grid";
    grid.style.cssText =
      "display:flex;flex-wrap:wrap;gap:6px;max-height:42vh;overflow:auto;padding:8px 0;position:relative;z-index:20;pointer-events:auto";
    (CATALOG.rooms || []).slice(0, 120).forEach((r) => grid.appendChild(card(r, room)));
    host.appendChild(grid);
    if ((CATALOG.rooms || []).length > 120) {
      const more = document.createElement("p");
      more.className = "sn-kv";
      more.textContent = `showing 120 / ${CATALOG.n} · full catalog for agents: /api/rooms`;
      host.appendChild(more);
    }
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
    fetch("/api/rooms", {
      credentials: "same-origin",
      headers: { Accept: "application/json" }
    })
      .then((r) => r.json())
      .then((data) => mount(host, data || {}))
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
  window.GaiaNuminousPlay = { boot, dive, nest: NEST, live: LIVE, swapRoom };
})();
