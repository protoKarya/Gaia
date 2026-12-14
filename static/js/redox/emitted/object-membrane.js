/* MEITOU protein · emitted from RNA petals/object-membrane.ts · do not hand-edit */
"use strict";
(() => {
  // shim:amalgam-shim
  function register(id, api) {
    const w = window;
    if (!w.GaiaAmalgam || !w.GaiaAmalgam.register) {
      console.warn("[emit] GaiaAmalgam missing for", id);
      return { ok: false, err: "no-bus" };
    }
    api.rna = true;
    api.emit = true;
    return w.GaiaAmalgam.register(id, api);
  }

  // src/petals/object-membrane.ts
  (function() {
    "use strict";
    const LAW = "ALL objects have their own membrane \xB7 membrane = boundary pushing against OTHER cell membranes \xB7 spaces = tissue";
    const GAP_PX = 14;
    const MAX_PUSH = 6;
    const MAX_OBJECTS = 220;
    const SPACE_KEY = "gaiaObjectMembraneSpace";
    const SELECTORS = [
      "[data-cell]",
      "[data-door]",
      "[data-room]",
      "[data-om-object]",
      ".tg-cell",
      ".tgg-cell",
      ".tgx-doors a",
      ".tgx-doors button",
      ".fn-facet",
      "#numinous-room-nav a",
      "#numinous-room-nav button",
      "#numinous-live-io [data-room]",
      "nav a[href]",
      "aside a[href]",
      ".sn-box a[href]",
      "[data-tab]",
      "main article h1, main article h2",
      "main .phi-face a[href]",
      "#sn-self-sort a[href]",
      ".grx-vbtn[href]",
      "a.grx-vbtn"
    ].join(",");
    const SKIP = /* @__PURE__ */ new Set(["SCRIPT", "STYLE", "META", "LINK", "NOSCRIPT", "BR", "HR"]);
    function fnv(str) {
      let h = 2166136261;
      const s = String(str || "");
      for (let i = 0; i < s.length; i++) {
        h ^= s.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      h >>>= 0;
      return {
        x: h % 5 + 1,
        y: (h >> 4) % 5 + 1,
        z: (h >> 8) % 5 + 1,
        hex: ("00000000" + h.toString(16)).slice(-8),
        h
      };
    }
    function spaceId() {
      if (window.GaiaBingoBag && typeof window.GaiaBingoBag.roomIdFrom === "function") {
        try {
          const r = window.GaiaBingoBag.roomIdFrom(location.href);
          return { id: r.id || `bc:${r.hex}`, hex: r.hex, label: r.label, canon: r.canon };
        } catch {
        }
      }
      const c = location.origin + location.pathname + (location.hash || "");
      const b = fnv(c);
      return { id: `bc:${b.hex}`, hex: b.hex, label: `[${b.x},${b.y},${b.z}] \xB7 ${b.hex}`, canon: c };
    }
    function objectKey(el) {
      const href = el.getAttribute("href") || el.dataset.href || "";
      const id = el.id || el.getAttribute("data-cell") || el.getAttribute("data-door") || el.getAttribute("data-room") || el.getAttribute("data-tab") || "";
      const role = el.getAttribute("data-strand") || el.getAttribute("aria-label") || "";
      const txt = (el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 48);
      const tag = el.tagName.toLowerCase();
      return [spaceId().hex, tag, id, href, role, txt].filter(Boolean).join("|");
    }
    function membraneOf(el) {
      const key = objectKey(el);
      const b = fnv(key);
      return {
        id: `om:${b.hex}`,
        hex: b.hex,
        xyz: [b.x, b.y, b.z],
        key,
        label: (el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 36) || el.tagName.toLowerCase()
      };
    }
    function boxOf(el) {
      const r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) return null;
      if (r.bottom < -40 || r.top > (window.innerHeight || 800) + 40) return null;
      return { l: r.left, t: r.top, r: r.right, b: r.bottom, cx: r.left + r.width / 2, cy: r.top + r.height / 2, w: r.width, h: r.height };
    }
    function edgeGap(a, b) {
      const dx = a.l < b.l ? b.l - a.r : a.l - b.r;
      const dy = a.t < b.t ? b.t - a.b : a.t - b.b;
      if (dx <= 0 && dy <= 0) return Math.min(dx, dy);
      if (dx <= 0) return dy;
      if (dy <= 0) return dx;
      return Math.hypot(dx, dy);
    }
    function pushSide(a, b) {
      const dx = b.cx - a.cx;
      const dy = b.cy - a.cy;
      if (Math.abs(dx) >= Math.abs(dy)) return dx >= 0 ? "E" : "W";
      return dy >= 0 ? "S" : "N";
    }
    function collectElements() {
      const seen = /* @__PURE__ */ new Set();
      const out = [];
      const nodes = document.querySelectorAll(SELECTORS);
      for (let i = 0; i < nodes.length && out.length < MAX_OBJECTS; i++) {
        const el = nodes[i];
        if (!el || SKIP.has(el.tagName)) continue;
        if (el.closest("#bingo-bag-dock,#bingo-bag-modal,#object-membrane-chip,#object-membrane-panel")) continue;
        if (el.closest("[data-om-skip='1']")) continue;
        if (seen.has(el)) continue;
        const st = window.getComputedStyle(el);
        if (st.display === "none" || st.visibility === "hidden" || Number(st.opacity) === 0) continue;
        seen.add(el);
        out.push(el);
      }
      return out;
    }
    const state = {
      space: null,
      cells: [],
      // { el, mem, box, push:[{id,force,side,label}] }
      byId: /* @__PURE__ */ Object.create(null),
      focus: null
    };
    function ensureCss() {
      if (document.getElementById("object-membrane-css")) return;
      const st = document.createElement("style");
      st.id = "object-membrane-css";
      st.textContent = [
        "[data-om-id]{outline:1px solid transparent;outline-offset:2px;transition:outline-color .18s,box-shadow .18s}",
        "html[data-om-show='1'] [data-om-id]{outline-color:rgba(52,211,153,.35)}",
        "html[data-om-show='1'] [data-om-id][data-om-push]:hover,",
        "[data-om-id].om-focus{outline-color:#34d399;box-shadow:0 0 0 1px #34d39955,0 0 18px #34d39933}",
        "[data-om-id].om-neighbor{outline-color:#fbbf24;box-shadow:0 0 0 1px #fbbf2455}",
        /* chip KNITTED into SW desk corner · not a float over GIS */
        "#object-membrane-chip{position:fixed;left:0;bottom:0;z-index:125;",
        "height:var(--rail-b,32px);min-width:calc(var(--rail-l,32px) + var(--hud-pad,8px)*6);",
        "margin:0;border:0;border-radius:0;border-top:2px solid var(--band-green,#3dcf6a);border-right:1px solid var(--band-green,#3dcf6a);",
        "background:rgba(7,10,18,.98);color:#a7f3d0;cursor:pointer;",
        "font:700 var(--hud-fs-chrome,10px)/1 ui-monospace,monospace;",
        "padding:0 calc(var(--hud-pad,8px)*1.1);display:inline-flex;align-items:center;gap:calc(var(--hud-gap,6px)*.7);",
        "box-shadow:none;writing-mode:horizontal-tb;transform:none}",
        ".sn-bottom #object-membrane-chip{",
        "position:static;height:auto;min-height:44px;min-width:44px;order:-2;touch-action:manipulation;",
        "flex:0 0 auto;align-self:stretch;border-top:0;border-right:1px solid var(--band-green,#3dcf6a);",
        "border-left:0;border-radius:6px;padding:calc(var(--hud-pad,8px)*.55) calc(var(--hud-pad,8px)*.95);",
        "background:var(--card,#0c0a08);font:700 var(--hud-fs-chrome,10px)/1 inherit;-webkit-tap-highlight-color:transparent}",
        ".sn-sw #object-membrane-chip,.sn-sw>#object-membrane-chip{",
        "position:absolute;inset:0;width:100%;height:100%;min-width:0;border:0;",
        "border-top:2px solid var(--band-green,#3dcf6a);border-right:2px solid var(--band-green,#3dcf6a);",
        "font:700 var(--hud-fs-atom,9px)/1.1 inherit;padding:2px;justify-content:center;text-align:center;white-space:normal}",
        "#object-membrane-chip b{color:#fde68a}",
        "#object-membrane-chip:hover{color:#86efac;border-color:var(--mint,#3dcf6a)}",
        /* panel rises from desk edge · same membrane as bottom rail */
        "#object-membrane-panel{position:fixed;left:var(--rail-l,32px);bottom:var(--rail-b,32px);z-index:126;",
        "width:min(calc(var(--rail,32px)*7.2),min(92vw,calc(100vw - var(--rail-l,32px) - var(--rail-r,32px))));",
        "display:none;background:rgba(7,10,18,.98);border:2px solid var(--band-green,#3dcf6a);border-bottom:0;",
        "border-radius:10px 10px 0 0;padding:var(--hud-pad,8px);color:#e2e8f0;",
        "font:var(--hud-fs-kv,11px)/1.4 ui-monospace,monospace;box-shadow:0 -12px 32px rgba(0,0,0,.4)}",
        "#object-membrane-panel.open{display:block}",
        "#object-membrane-panel h4{margin:0 0 6px;color:#6ee7b7;display:flex;justify-content:space-between;align-items:center}",
        "#object-membrane-panel .om-row{border-top:1px solid #1e293b;padding:4px 0;color:#94a3b8}",
        "#object-membrane-panel .om-row strong{color:#fde68a;font-weight:600}",
        "#om-svg{position:fixed;inset:0;pointer-events:none;z-index:10030}",
        "html[data-om-lines='0'] #om-svg{display:none}"
      ].join("");
      document.head.appendChild(st);
    }
    function ensureSvg() {
      let svg = document.getElementById("om-svg");
      if (svg) return svg;
      svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.id = "om-svg";
      svg.setAttribute("width", "100%");
      svg.setAttribute("height", "100%");
      document.body.appendChild(svg);
      return svg;
    }
    function paintLines(focusId) {
      const svg = ensureSvg();
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      if (!focusId) return;
      const cell = state.byId[focusId];
      if (!cell || !cell.box) return;
      cell.push.forEach((p) => {
        const other = state.byId[p.id];
        if (!other || !other.box) return;
        const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.setAttribute("x1", String(cell.box.cx));
        line.setAttribute("y1", String(cell.box.cy));
        line.setAttribute("x2", String(other.box.cx));
        line.setAttribute("y2", String(other.box.cy));
        line.setAttribute("stroke", "#34d399");
        line.setAttribute("stroke-opacity", String(0.25 + Math.min(0.55, p.force)));
        line.setAttribute("stroke-width", String(1 + p.force * 2));
        svg.appendChild(line);
      });
    }
    function clearFocus() {
      document.querySelectorAll(".om-focus,.om-neighbor").forEach((el) => {
        el.classList.remove("om-focus", "om-neighbor");
      });
      state.focus = null;
      paintLines(null);
    }
    function focusCell(id) {
      clearFocus();
      const cell = state.byId[id];
      if (!cell) return;
      state.focus = id;
      cell.el.classList.add("om-focus");
      cell.push.forEach((p) => {
        const o = state.byId[p.id];
        if (o) o.el.classList.add("om-neighbor");
      });
      paintLines(id);
      paintPanel(cell);
    }
    function knitChipIntoDesk(chip) {
      const bottom = document.querySelector(".sn-bottom");
      const sw = document.querySelector(".sn-sw");
      chip.classList.add("om-desk-knit");
      chip.setAttribute("data-hud-edge", "desk");
      chip.setAttribute("data-pi-role", "chrome");
      chip.setAttribute("data-hud-size", "chrome");
      if (bottom) {
        if (chip.parentElement !== bottom) bottom.insertBefore(chip, bottom.firstChild);
        chip.dataset.omSeat = "sn-bottom";
        return "sn-bottom";
      }
      if (sw) {
        if (chip.parentElement !== sw) {
          sw.textContent = "";
          sw.appendChild(chip);
        }
        chip.dataset.omSeat = "sn-sw";
        return "sn-sw";
      }
      if (chip.parentElement !== document.body) document.body.appendChild(chip);
      chip.dataset.omSeat = "sw-fixed";
      return "sw-fixed";
    }
    function mountChip() {
      ensureCss();
      let chip = document.getElementById("object-membrane-chip");
      if (!chip) {
        chip = document.createElement("button");
        chip.type = "button";
        chip.id = "object-membrane-chip";
        chip.title = LAW + " \xB7 Alt+M \xB7 knitted into desk edge";
        chip.addEventListener("click", () => {
          const on = document.documentElement.dataset.omShow !== "1";
          document.documentElement.dataset.omShow = on ? "1" : "0";
          const panel2 = document.getElementById("object-membrane-panel");
          if (panel2) panel2.classList.toggle("open", on);
          if (!on) clearFocus();
        });
      }
      knitChipIntoDesk(chip);
      const n = state.cells.length;
      const pushes = state.cells.reduce((a, c) => a + c.push.length, 0);
      const seat = chip.dataset.omSeat || "";
      if (seat === "sn-sw") {
        chip.innerHTML = `<b>${n}</b><span style="opacity:.75">\xB7${pushes}</span>`;
        chip.title = `${n} cells \xB7 ${pushes} pushes \xB7 ${LAW}`;
      } else {
        chip.innerHTML = `\u{1F9A0} <b>${n}</b> cells \xB7 ${pushes} pushes`;
      }
      let panel = document.getElementById("object-membrane-panel");
      if (!panel) {
        panel = document.createElement("div");
        panel.id = "object-membrane-panel";
        panel.setAttribute("data-hud-edge", "desk");
        panel.innerHTML = `<h4><span>object membranes \xB7 tissue</span><button type="button" class="grx-vbtn" id="om-close">\u2715</button></h4><p style="margin:0 0 8px;color:#94a3b8;font-size:10px">${LAW}</p><div id="om-space" style="color:#6ee7b7;margin-bottom:6px"></div><div id="om-body"></div>`;
        document.body.appendChild(panel);
        panel.querySelector("#om-close").onclick = () => {
          panel.classList.remove("open");
          document.documentElement.dataset.omShow = "0";
          clearFocus();
        };
      }
      paintPanel(null);
    }
    function paintPanel(cell) {
      const spaceEl = document.getElementById("om-space");
      const body = document.getElementById("om-body");
      if (!spaceEl || !body) return;
      const sp = state.space || spaceId();
      spaceEl.textContent = `space ${sp.label || sp.id} \xB7 ${state.cells.length} objects`;
      if (!cell) {
        const top = state.cells.slice().sort((a, b) => b.push.length - a.push.length).slice(0, 8);
        body.innerHTML = top.length ? top.map(
          (c) => `<div class="om-row" data-om-focus="${c.mem.id}"><strong>${c.mem.label.slice(0, 28) || c.mem.hex}</strong> \xB7 ${c.push.length} contacts \xB7 om:${c.mem.hex.slice(0, 6)}</div>`
        ).join("") : `<div class="om-row">no cells in viewport \xB7 scroll / open doors</div>`;
        body.querySelectorAll("[data-om-focus]").forEach((row) => {
          row.style.cursor = "pointer";
          row.onclick = () => focusCell(row.getAttribute("data-om-focus"));
        });
        return;
      }
      body.innerHTML = `<div class="om-row"><strong>${cell.mem.label}</strong><br>om:${cell.mem.hex} \xB7 [${cell.mem.xyz.join(",")}]</div>` + (cell.push.length ? cell.push.map(
        (p) => `<div class="om-row">push <strong>${p.side}</strong> \u2192 ${p.label.slice(0, 28)} \xB7 force ${p.force.toFixed(2)} \xB7 ${p.id.slice(0, 12)}</div>`
      ).join("") : `<div class="om-row">isolated \xB7 no neighbor membrane in contact</div>`);
    }
    function sizeRole(cell, all) {
      const area = cell.box && cell.box.w * cell.box.h || 0;
      const neighborAreas = (cell.push || []).map((p) => {
        const o = all.find((x) => x.mem.id === p.id);
        return o && o.box ? o.box.w * o.box.h : 0;
      }).filter((a) => a > 0).sort((a, b) => a - b);
      let ref = area;
      if (neighborAreas.length) {
        ref = neighborAreas[Math.floor(neighborAreas.length / 2)];
      } else if (all.length > 1) {
        const areas = all.map((c) => c.box.w * c.box.h).sort((a, b) => a - b);
        ref = areas[Math.floor(areas.length / 2)] || area;
      }
      const ratio = ref > 0 ? area / ref : 1;
      let role = "control";
      if (ratio < 0.45) role = "atom";
      else if (ratio < 0.75) role = "chrome";
      else if (ratio < 1.15) role = "control";
      else if (ratio < 1.6) role = "label";
      else if (ratio < 2.4) role = "title";
      else role = "hero";
      if (cell.el.hasAttribute("data-hud-size") && !cell.el.getAttribute("data-hud-size-rel")) {
      } else if (!cell.el.hasAttribute("data-hud-size")) {
        cell.el.setAttribute("data-hud-size", role);
      }
      cell.el.setAttribute("data-hud-size-rel", role);
      cell.el.setAttribute("data-om-size-ratio", ratio.toFixed(2));
      return role;
    }
    function stampAttrs(cell, all) {
      const el = cell.el;
      el.setAttribute("data-om-id", cell.mem.id);
      el.setAttribute("data-om-hex", cell.mem.hex);
      el.setAttribute("data-om-space", state.space && state.space.hex || "");
      sizeRole(cell, all || state.cells);
      if (cell.push.length) {
        el.setAttribute("data-om-push", cell.push.map((p) => p.id).join(","));
        el.setAttribute("data-om-force", String(Math.max(...cell.push.map((p) => p.force)).toFixed(3)));
      } else {
        el.removeAttribute("data-om-push");
        el.removeAttribute("data-om-force");
      }
      if (!el.dataset.omBound) {
        el.dataset.omBound = "1";
        el.addEventListener("pointerenter", () => {
          if (document.documentElement.dataset.omShow === "1") focusCell(cell.mem.id);
        });
        el.addEventListener("pointerleave", () => {
          if (document.documentElement.dataset.omShow === "1") {
          }
        });
      }
    }
    function scan() {
      state.space = spaceId();
      try {
        sessionStorage.setItem(SPACE_KEY, JSON.stringify(state.space));
      } catch {
      }
      document.documentElement.dataset.omSpace = state.space.hex;
      document.documentElement.dataset.omLaw = "object-membrane";
      const els = collectElements();
      const packed = [];
      for (let i = 0; i < els.length; i++) {
        const el = els[i];
        const box = boxOf(el);
        if (!box) continue;
        const mem = membraneOf(el);
        packed.push({ el, mem, box, push: [] });
      }
      for (let i = 0; i < packed.length; i++) {
        const A = packed[i];
        const hits = [];
        for (let j = 0; j < packed.length; j++) {
          if (i === j) continue;
          const B = packed[j];
          const sameParent = A.el.parentElement && A.el.parentElement === B.el.parentElement;
          const gap = edgeGap(A.box, B.box);
          const limit = sameParent ? GAP_PX * 1.6 : GAP_PX;
          if (gap > limit) continue;
          const force = gap <= 0 ? 1 : Math.max(0.05, 1 - gap / limit);
          hits.push({
            id: B.mem.id,
            force: sameParent ? Math.min(1, force + 0.15) : force,
            side: pushSide(A.box, B.box),
            label: B.mem.label,
            hex: B.mem.hex
          });
        }
        hits.sort((a, b) => b.force - a.force);
        A.push = hits.slice(0, MAX_PUSH);
      }
      state.cells = packed;
      state.byId = /* @__PURE__ */ Object.create(null);
      packed.forEach((c) => {
        state.byId[c.mem.id] = c;
        stampAttrs(c, packed);
      });
      mountChip();
      window.dispatchEvent(new CustomEvent("gaia-object-membrane", {
        detail: { action: "scan", space: state.space, cells: packed.length, pushes: packed.reduce((a, c) => a + c.push.length, 0) }
      }));
      return state;
    }
    let scanTimer = null;
    function scheduleScan() {
      if (scanTimer) clearTimeout(scanTimer);
      scanTimer = setTimeout(() => scan(), 120);
    }
    function boot() {
      ensureCss();
      document.documentElement.dataset.omShow = document.documentElement.dataset.omShow || "0";
      document.documentElement.dataset.omLines = "1";
      scan();
      window.addEventListener("resize", scheduleScan, { passive: true });
      window.addEventListener("scroll", scheduleScan, { passive: true });
      window.addEventListener("hashchange", scheduleScan);
      window.addEventListener("gaia-bingo-bag", scheduleScan);
      try {
        const mo = new MutationObserver(() => scheduleScan());
        mo.observe(document.body, { childList: true, subtree: true });
      } catch {
      }
      window.addEventListener("keydown", (e) => {
        if (e.altKey && (e.key === "m" || e.key === "M")) {
          e.preventDefault();
          const chip = document.getElementById("object-membrane-chip");
          if (chip) chip.click();
        }
      });
    }
    const api = {
      law: LAW,
      scan,
      spaceId,
      membraneOf,
      fnv,
      get state() {
        return state;
      },
      contacts: () => state.cells.map((c) => ({ id: c.mem.id, push: c.push })),
      focus: focusCell,
      clearFocus,
      mount: boot,
      v: 1,
      legacyGlobal: "GaiaObjectMembrane"
    };
    register("object-membrane", api);
    window.GaiaObjectMembrane = api;
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
    else boot();
  })();
})();
