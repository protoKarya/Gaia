/* numinous-play — human PLAY board · live browser I/O for flagship · catalog mortar · v3 */
"use strict";
(() => {
  const NEST = "https://nestgate.io";
  const CREDIT = "https://github.com/blisspixel/numinous";
  const INSTALL = "https://github.com/blisspixel/numinous#install";
  const PLAY_MD = "https://github.com/blisspixel/numinous/blob/main/PLAY.md";
  const FLAG = "times-tables";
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

  function card(r, active) {
    const id = r.id || "";
    const a = document.createElement("a");
    a.className = "grx-vbtn" + (id === active ? " active" : "");
    // relative href — stays on this mouth; chrome-wire must NOT flatten ?room=
    a.href = `/play?room=${encodeURIComponent(id)}`;
    a.textContent = id;
    a.dataset.room = id;
    a.dataset.nestPath = `/play?room=${encodeURIComponent(id)}`;
    a.title = `room ${id} · mesh I/O select`;
    a.setAttribute("data-chrome-preserve", "1");
    a.addEventListener("click", (ev) => {
      if (document.getElementById("hud-trefoil-sovereign") || document.getElementById("hud-stage")) {
        if (!location.hostname.endsWith("nestgate.io")) {
          ev.preventDefault();
          dive(a.dataset.nestPath);
        }
      }
    });
    return a;
  }

  /** Live times-tables instrument — browser IN path (drag dial). Credit: Numinous pattern, Gaia petalTongue stub. */
  function liveTimesTables(mount) {
    const wrap = document.createElement("div");
    wrap.id = "numinous-live-io";
    wrap.dataset.io = "live";
    wrap.style.cssText =
      "position:relative;max-width:min(720px,100%);margin:0 auto 10px;border:1px solid #38bdf866;border-radius:12px;background:#05070c;touch-action:none";

    const badge = document.createElement("div");
    badge.style.cssText =
      "position:absolute;left:10px;top:8px;z-index:2;font:10px ui-monospace,monospace;color:#86efac;letter-spacing:.08em";
    badge.textContent = "LIVE I/O · drag dial · browser stub (not native Numinous binary)";

    const meta = document.createElement("div");
    meta.style.cssText =
      "position:absolute;right:10px;top:8px;z-index:2;font:10px ui-monospace,monospace;color:#93c5fd";
    meta.textContent = "ROOM · times-tables";

    const canvas = document.createElement("canvas");
    canvas.width = 720;
    canvas.height = 720;
    canvas.style.cssText = "display:block;width:100%;height:auto;cursor:ew-resize;border-radius:12px";
    canvas.setAttribute("aria-label", "times-tables live dial");

    const hud = document.createElement("div");
    hud.style.cssText =
      "position:absolute;left:10px;right:10px;bottom:10px;z-index:2;display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;font:11px ui-monospace,monospace;color:#e0dcd6;pointer-events:none";

    const state = { n: 200, k: 2, target: 4, dragging: false };
    const ctx = canvas.getContext("2d");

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
        const t = i / state.n;
        const hue = (t * 300 + state.k * 20) % 360;
        ctx.strokeStyle = `hsla(${hue},85%,62%,0.55)`;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a0) * r, cy + Math.sin(a0) * r);
        ctx.lineTo(cx + Math.cos(a1) * r, cy + Math.sin(a1) * r);
        ctx.stroke();
      }
      hud.innerHTML = `<span>DRAG · TURN THE DIAL</span><span>K ${state.k.toFixed(2)} · N ${state.n} · TARGET ${state.target}</span><span>mesh IN closed</span>`;
    }

    function setKFromEvent(ev) {
      const rect = canvas.getBoundingClientRect();
      const x = (("touches" in ev ? ev.touches[0].clientX : ev.clientX) - rect.left) / rect.width;
      state.k = Math.max(0.5, Math.min(state.n / 2, 0.5 + x * (state.target * 2)));
      paint();
    }

    canvas.addEventListener("pointerdown", (ev) => {
      state.dragging = true;
      canvas.setPointerCapture(ev.pointerId);
      setKFromEvent(ev);
    });
    canvas.addEventListener("pointermove", (ev) => {
      if (!state.dragging) return;
      setKFromEvent(ev);
    });
    canvas.addEventListener("pointerup", () => {
      state.dragging = false;
    });
    canvas.addEventListener("pointercancel", () => {
      state.dragging = false;
    });

    wrap.append(badge, meta, canvas, hud);
    mount.appendChild(wrap);
    paint();
    return { paint, state };
  }

  function stage(host, data, room) {
    const box = document.createElement("section");
    box.id = "numinous-room-stage";
    box.style.cssText =
      "margin:12px 0;padding:12px;border:1px solid #243044;border-radius:14px;background:#070a10;position:relative;z-index:20;pointer-events:auto";

    const title = document.createElement("div");
    title.className = "sn-kv";
    title.innerHTML = `<b>ROOM</b> · <code>${room}</code> · Apache-2.0 island · credit <a href="${data.credit || CREDIT}" rel="noopener" target="_blank">blisspixel/numinous</a>`;
    box.appendChild(title);

    if (room === "times-tables" || room === FLAG) {
      liveTimesTables(box);
      const note = document.createElement("p");
      note.className = "sn-kv";
      note.innerHTML =
        "<b>I/O</b> · this canvas is Gaia petalTongue live stub (IN=drag · OUT=paint). Native Numinous binary is richer (audio/MCP) — install for full instrument. Catalog pills below swap rooms.";
      box.appendChild(note);
    } else {
      const warn = document.createElement("div");
      warn.style.cssText =
        "margin:0 0 8px;padding:6px 10px;border:1px solid #f59e0b66;border-radius:8px;color:#fbbf24;font:11px ui-monospace,monospace";
      warn.textContent =
        "PREVIEW ONLY · PNG screen (no dial I/O). Flagship times-tables has live browser IN. Native app for full rooms.";
      const img = document.createElement("img");
      img.alt = `${room} · Numinous screen preview`;
      img.loading = "lazy";
      img.src = SCREEN(room);
      img.style.cssText =
        "display:block;max-width:min(720px,100%);max-height:42vh;margin:0 auto 10px;border-radius:10px;border:1px solid #1e293b;background:#000;pointer-events:none";
      img.onerror = () => {
        img.replaceWith(
          Object.assign(document.createElement("p"), {
            className: "sn-kv",
            textContent: `no screen yet for ${room} · pick times-tables for live I/O · or install Numinous`
          })
        );
      };
      box.append(warn, img);
    }

    const bar = document.createElement("div");
    bar.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;margin-top:8px";
    [
      ["install Numinous", INSTALL],
      ["PLAY.md", PLAY_MD],
      ["credit · source", data.credit || CREDIT],
      ["↑ primals land", "https://primals.eco/"],
      ["BODY nest", `${NEST}/`],
      ["times-tables LIVE", "/play?room=times-tables"]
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
    box.appendChild(bar);
    host.appendChild(box);
  }

  function mount(host, data) {
    const room = qs("room") || data.flagship || FLAG;
    host.innerHTML = "";
    host.style.position = "relative";
    host.style.zIndex = "20";
    host.style.pointerEvents = "auto";
    const head = document.createElement("div");
    head.className = "sn-kv";
    head.innerHTML = `<b>PLAY</b> · ${data.n || 0} rooms · active <code>${room}</code> · human face · agent <code>/api/rooms</code> · ${data.law || ""}`;
    host.appendChild(head);
    stage(host, data || {}, room);
    const grid = document.createElement("div");
    grid.id = "numinous-room-grid";
    grid.style.cssText =
      "display:flex;flex-wrap:wrap;gap:6px;max-height:42vh;overflow:auto;padding:8px 0;position:relative;z-index:20;pointer-events:auto";
    (data.rooms || []).slice(0, 120).forEach((r) => grid.appendChild(card(r, room)));
    host.appendChild(grid);
    if ((data.rooms || []).length > 120) {
      const more = document.createElement("p");
      more.className = "sn-kv";
      more.textContent = `showing 120 / ${data.n} · full catalog for agents: /api/rooms`;
      host.appendChild(more);
    }
    // re-wire chrome after dynamic mount, but preserve room hrefs
    if (window.GaiaChromeWire && typeof window.GaiaChromeWire.wire === "function") {
      window.GaiaChromeWire.wire();
    }
  }

  function boot() {
    const host =
      document.getElementById("numinous-play") ||
      document.getElementById("sn-play-rooms") ||
      document.querySelector("section[data-organ='play']");
    if (!host) return;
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
  window.GaiaNuminousPlay = { boot, dive, nest: NEST };
})();
