/* MEITOU protein · emitted from RNA petals/bingo-bag.ts · do not hand-edit */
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

  // src/petals/bingo-bag.ts
  (function() {
    "use strict";
    const LAW = "The die is the local bingoCube. The one dot is the free space. Press it to walk the content on this page. The label is the room.";
    const BAG_KEY = "gaiaBingoBag";
    const MAX_BAG = 48;
    const SITE_ATLAS = "/data/gut/site-tree-bag.json";
    const SITE_HUB = "/static/site/";
    let siteAtlas = null;
    let step = 0;
    const DIE_PIPS = {
      1: [[1, 1]],
      2: [[0, 0], [2, 2]],
      3: [[0, 0], [1, 1], [2, 2]],
      4: [[0, 0], [0, 2], [2, 0], [2, 2]],
      5: [[0, 0], [0, 2], [1, 1], [2, 0], [2, 2]],
      6: [[0, 0], [0, 1], [0, 2], [2, 0], [2, 1], [2, 2]]
    };
    function faceFor(at) {
      if (at <= 0) return 1;
      return (at - 1) % 5 + 2;
    }
    function dieSvg(face) {
      const pips = DIE_PIPS[face] || DIE_PIPS[1];
      const dots = pips.map(([col, row]) => {
        const free = face === 1;
        const cx = 5 + col * 7;
        const cy = 5 + row * 7;
        return `<circle cx="${cx}" cy="${cy}" r="${free ? 2.6 : 1.7}" fill="${free ? "#fde68a" : "#e9d5ff"}"/>`;
      }).join("");
      const freeRing = face === 1 ? "" : `<circle cx="12" cy="12" r="2.3" fill="none" stroke="#fde68a" stroke-width="1.1"/>`;
      return `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="1.2" y="1.2" width="21.6" height="21.6" rx="4" fill="#140c22" stroke="#a78bfa"/>${dots}${freeRing}</svg>`;
    }
    function contentRoot() {
      return document.querySelector("main, [role='main'], article") || document.body;
    }
    function contentMarks() {
      const root = contentRoot();
      const seen = /* @__PURE__ */ new Set();
      const out = [];
      root.querySelectorAll("h1, h2, h3, section[id], article[id]").forEach((el) => {
        if (seen.has(el)) return;
        if (el.closest("#bingo-bag-dock, #bingo-bag-modal, #bingo-bag-chip")) return;
        seen.add(el);
        out.push(el);
      });
      return out.slice(0, 24);
    }
    function paintDie() {
      const die = document.getElementById("bb-die");
      if (!die) return;
      const face = faceFor(step);
      die.innerHTML = dieSvg(face);
      const say = step === 0 ? "Free space. The one dot. Click to walk into the content." : `Face ${face}. The center ring is the free space. Click to walk on. Shift-click steps back.`;
      die.title = say;
      die.setAttribute("aria-label", say);
    }
    function walk(next, scroll) {
      const list = contentMarks();
      step = Math.max(0, Math.min(list.length, next));
      paintDie();
      paintBoard();
      if (!scroll) return;
      if (step === 0) {
        contentRoot().scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      list[step - 1].scrollIntoView({ behavior: "smooth", block: "start" });
    }
    function paintBoard() {
      const host = document.getElementById("bb-board");
      if (!host) return;
      const list = contentMarks();
      let n = 0;
      let html = "";
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 5; c++) {
          if (r === 2 && c === 2) {
            html += `<button type="button" class="bb-free${step === 0 ? " on" : ""}" data-free="1" title="Free space. The one dot. Back to the start of this page.">1</button>`;
            continue;
          }
          if (n < list.length) {
            const el = list[n];
            const name = (el.getAttribute("aria-label") || el.textContent || el.id || "section").replace(/\s+/g, " ").trim().slice(0, 16);
            html += `<button type="button" data-mark="${n}" class="${step === n + 1 ? "on" : ""}" title="${name}">${name || "\xB7"}</button>`;
            n += 1;
          } else {
            html += `<button type="button" disabled>\xB7</button>`;
          }
        }
      }
      host.innerHTML = html;
      const free = host.querySelector("[data-free]");
      if (free) free.addEventListener("click", () => walk(0, true));
      host.querySelectorAll("[data-mark]").forEach((btn) => {
        btn.addEventListener("click", () => walk(Number(btn.getAttribute("data-mark")) + 1, true));
      });
    }
    function bingoHashCoords(str) {
      let h = 2166136261;
      for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      h >>>= 0;
      return {
        x: h % 5 + 1,
        y: (h >> 4) % 5 + 1,
        z: (h >> 8) % 5 + 1,
        hex: ("00000000" + h.toString(16)).slice(-8)
      };
    }
    function canonicalize(href) {
      let u;
      try {
        u = new URL(href || location.href, location.origin);
      } catch {
        return String(href || location.href).split("#")[0];
      }
      const drop = /* @__PURE__ */ new Set([
        "embed",
        "from",
        "twin",
        "pane",
        "suppressGuide",
        "farther",
        "rgb",
        "cache",
        "ts",
        "_",
        "v"
      ]);
      const keep = [];
      u.searchParams.forEach((val, key) => {
        if (drop.has(key)) return;
        keep.push([key, val]);
      });
      keep.sort((a, b) => a[0].localeCompare(b[0]));
      const q = keep.map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`).join("&");
      let hash = u.hash || "";
      if (/^#(shape-\d|\?{1,3})$/.test(hash)) hash = hash;
      return u.origin + u.pathname + (q ? "?" + q : "") + hash;
    }
    function roomIdFrom(href) {
      const canon = canonicalize(href);
      const bc = bingoHashCoords(canon);
      return {
        canon,
        ...bc,
        id: `bc:${bc.hex}`,
        label: `[${bc.x},${bc.y},${bc.z}] \xB7 ${bc.hex}`,
        title: document.title || canon
      };
    }
    function loadBag() {
      try {
        const raw = localStorage.getItem(BAG_KEY);
        const arr = raw ? JSON.parse(raw) : [];
        return Array.isArray(arr) ? arr : [];
      } catch {
        return [];
      }
    }
    function saveBag(arr) {
      try {
        localStorage.setItem(BAG_KEY, JSON.stringify(arr.slice(0, MAX_BAG)));
      } catch {
      }
    }
    function absorb(room) {
      const bag = loadBag().filter((r) => r.id !== room.id);
      bag.unshift({
        id: room.id,
        hex: room.hex,
        x: room.x,
        y: room.y,
        z: room.z,
        canon: room.canon,
        title: (room.title || "").slice(0, 80),
        host: (() => {
          try {
            return new URL(room.canon).hostname;
          } catch {
            return "";
          }
        })(),
        at: (/* @__PURE__ */ new Date()).toISOString()
      });
      saveBag(bag);
      try {
        sessionStorage.setItem("gaiaBingoRoom", JSON.stringify(room));
      } catch {
      }
      window.dispatchEvent(new CustomEvent("gaia-bingo-bag", { detail: { action: "absorb", room, bag } }));
      return bag;
    }
    function pairUrl(room) {
      const u = new URL(room.canon);
      u.searchParams.set("eye", "left");
      u.searchParams.set("bc", room.hex);
      u.searchParams.set("bag", "1");
      u.searchParams.set("dev", "grapheneGate");
      return u.toString();
    }
    function drawQr(canvas, text) {
      if (!canvas) return null;
      if (window.GaiaStereoChiasm && typeof window.GaiaStereoChiasm.renderBingoCubeQr === "function") {
        try {
          return window.GaiaStereoChiasm.renderBingoCubeQr(canvas, text);
        } catch {
        }
      }
      const ctx = canvas.getContext("2d");
      const n = 21;
      canvas.width = 168;
      canvas.height = 168;
      const s = 168 / n;
      ctx.fillStyle = "#f8fafc";
      ctx.fillRect(0, 0, 168, 168);
      let h = 2166136261;
      for (let i = 0; i < text.length; i++) {
        h ^= text.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
          const bit = h >>> (r * n + c) % 31 & 1 || r < 3 && c < 3 || r < 3 && c > n - 4 || r > n - 4 && c < 3;
          if (!bit) continue;
          ctx.fillStyle = "#090d16";
          ctx.fillRect(c * s, r * s, s, s);
        }
      }
      return bingoHashCoords(text);
    }
    function ensureCss() {
      if (document.getElementById("bingo-bag-css")) return;
      const st = document.createElement("style");
      st.id = "bingo-bag-css";
      st.textContent = [
        "#bingo-bag-dock{position:fixed;right:10px;bottom:max(64px,calc(env(safe-area-inset-bottom,0px)+56px));z-index:10040;display:flex;flex-direction:column;gap:6px;align-items:flex-end;font:11px ui-monospace,monospace;touch-action:manipulation}",
        ".sn-bottom #bingo-bag-chip,.sn-bottom>#bingo-bag-dock{position:static}",
        "#bingo-bag-chip{display:inline-flex;align-items:center;gap:8px;border:1px solid #a78bfa88;background:rgba(12,8,20,.94);color:#e9d5ff;border-radius:12px;padding:6px 12px 6px 6px;min-height:44px;min-width:44px;box-shadow:0 8px 24px rgba(0,0,0,.45);-webkit-tap-highlight-color:transparent;touch-action:manipulation}",
        "#bb-die,#bb-label{background:transparent;border:0;color:inherit;font:inherit;cursor:pointer;padding:0}",
        "#bb-die{width:32px;height:32px;display:flex;align-items:center;justify-content:center;border-radius:8px}",
        "#bb-die:hover,#bb-label:hover{color:#fde68a}",
        "#bb-board{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;margin:8px 0}",
        "#bb-board button{min-height:40px;padding:3px;font:9px ui-monospace,monospace;color:#94a3b8;background:#0b1220;border:1px solid #334155;border-radius:6px;cursor:pointer;overflow:hidden}",
        "#bb-board button.bb-free{color:#1a1028;background:#fde68a;border-color:#fde68a;font:700 13px ui-monospace,monospace}",
        "#bb-board button.on{border-color:#fde68a;color:#fde68a}",
        "#bb-board button:disabled{opacity:.35;cursor:default}",
        "#bingo-bag-chip b{color:#fde68a}",
        "#bingo-bag-chip:active{transform:scale(.97)}",
        ".sn-bottom #bingo-bag-dock{order:-2;flex:0 0 auto;align-self:stretch;right:auto;bottom:auto;box-shadow:none}",
        ".sn-bottom #bingo-bag-chip{box-shadow:none;border-radius:6px;padding:calc(var(--hud-pad,8px)*.5) calc(var(--hud-pad,8px)*.85);min-height:auto}",
        "#bingo-bag-modal{position:fixed;inset:auto 12px max(96px,calc(env(safe-area-inset-bottom,0px)+72px)) auto;z-index:10050;width:min(420px,94vw);max-height:min(78vh,640px);overflow:auto;display:none;background:rgba(8,10,16,.97);border:1px solid #a78bfa66;border-radius:14px;padding:12px;color:#e2e8f0;box-shadow:0 18px 50px rgba(0,0,0,.65);touch-action:manipulation}",
        "#bingo-bag-modal.open{display:block}",
        "#bingo-bag-modal h4{margin:0 0 8px;font:600 12px ui-monospace,monospace;color:#fde68a;display:flex;justify-content:space-between;align-items:center;gap:8px}",
        "#bingo-bag-modal .bb-grid{display:grid;grid-template-columns:150px 1fr;gap:10px}",
        "@media(max-width:520px){#bingo-bag-modal{inset:auto 8px max(88px,calc(env(safe-area-inset-bottom,0px)+64px)) 8px;width:auto}#bingo-bag-modal .bb-grid{grid-template-columns:1fr}#bingo-bag-dock{right:8px}}",
        "#bingo-bag-modal canvas{width:140px;height:140px;border-radius:8px;image-rendering:pixelated;background:#fff}",
        "#bingo-bag-modal input{width:100%;font:10px ui-monospace,monospace;background:#0b1220;border:1px solid #334155;color:#e2e8f0;border-radius:8px;padding:10px 8px;min-height:44px}",
        "#bingo-bag-modal .grx-vbtn,#bingo-bag-modal button.grx-vbtn,#bingo-bag-modal a.grx-vbtn{min-height:44px;min-width:44px;padding:10px 12px;display:inline-flex;align-items:center;justify-content:center;touch-action:manipulation;cursor:pointer}",
        "#bingo-bag-list{max-height:160px;overflow:auto;margin-top:8px;border-top:1px solid #243040;padding-top:6px}",
        "#bingo-bag-list button{display:block;width:100%;text-align:left;background:transparent;border:0;color:#94a3b8;font:11px ui-monospace,monospace;padding:10px 6px;min-height:44px;cursor:pointer;touch-action:manipulation}",
        "#bingo-bag-list button:hover,#bingo-bag-list button:active{color:#fde68a;background:#121826}",
        "#bingo-bag-site{margin-top:8px;border-top:1px solid #243040;padding-top:8px}",
        "#bingo-bag-site .bb-site-h{font:700 10px ui-monospace,monospace;color:#5eead4;margin:0 0 6px;letter-spacing:.08em}",
        "#bingo-bag-site .bb-site-row{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 8px}",
        "#bingo-bag-site button,#bingo-bag-site a{font:700 11px ui-monospace,monospace;color:#99f6e4;border:1px solid #2dd4bf55;border-radius:10px;padding:10px 12px;min-height:44px;min-width:44px;text-decoration:none;background:#071018;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;display:inline-flex;align-items:center;justify-content:center}",
        "#bingo-bag-site button:hover,#bingo-bag-site a:hover,#bingo-bag-site button:active,#bingo-bag-site a:active{border-color:#2dd4bf;color:#ecfeff}",
        "#bingo-bag-site .bb-site-meta{font:9px ui-monospace,monospace;color:#64748b;margin:0 0 4px}",
        "html[data-bingo-bag='1']{--bingo-bag:1}"
      ].join("");
      document.head.appendChild(st);
    }
    async function loadSiteAtlas() {
      if (siteAtlas) return siteAtlas;
      try {
        const r = await fetch(SITE_ATLAS, { cache: "no-store" });
        if (!r.ok) return null;
        siteAtlas = await r.json();
        return siteAtlas;
      } catch {
        return null;
      }
    }
    function paintSiteAtlas(host) {
      if (!host) return;
      const atlas = siteAtlas;
      if (!atlas || !Array.isArray(atlas.pages)) {
        host.innerHTML = `<p class="bb-site-h">SITE TREE \xB7 \u22643\xB0 \xB7 tap</p><p class="bb-site-meta">atlas loading\u2026</p><div class="bb-site-row"><button type="button" data-go="${encodeURIComponent(SITE_HUB)}">Site hub</button><button type="button" data-go="${encodeURIComponent("/api/self-walk")}">self-walk JSON</button></div>`;
        host.querySelectorAll("button[data-go]").forEach((btn) => {
          btn.onclick = () => {
            try {
              location.assign(decodeURIComponent(btn.getAttribute("data-go")));
            } catch {
            }
          };
        });
        return;
      }
      const w = atlas.width && atlas.width.n || 5;
      const h = atlas.height && atlas.height.depth || 3;
      const organs = (atlas.pages || []).filter((p) => p.level === 1);
      const leaves = (atlas.pages || []).filter((p) => p.level === 2);
      const mkBtn = (href, label, title) => `<button type="button" data-go="${encodeURIComponent(href)}" title="${title || label}">${label}</button>`;
      const organBtns = organs.map((p) => mkBtn(p.path || p.url, p.organ, p.title)).join("");
      const leafBtns = leaves.slice(0, 10).map((p) => mkBtn(p.path || p.url, (p.title || p.id).slice(0, 18), p.title)).join("");
      host.innerHTML = `<p class="bb-site-h">SITE TREE \xB7 FULL ${w}\xD7${h} \xB7 \u22643\xB0 \xB7 tap</p><p class="bb-site-meta">${atlas.n_pages || leaves.length} pages \xB7 bag invert \xB7 touch1=organ \xB7 touch2=page \xB7 touch3=live</p><div class="bb-site-row">${mkBtn(SITE_HUB, "hub", "Site Tree hub")}${organBtns}</div><div class="bb-site-row">${leafBtns}</div><div class="bb-site-row">${mkBtn("/api/self-walk", "\u22643\xB0 prove", "self-walk JSON")}${mkBtn("/data/gut/site-tree-bag.json", "atlas JSON", "site-tree-bag")}</div>`;
      host.querySelectorAll("button[data-go]").forEach((btn) => {
        btn.onclick = () => {
          try {
            location.assign(decodeURIComponent(btn.getAttribute("data-go")));
          } catch {
          }
        };
      });
    }
    function knitBagChip(dock, chip) {
      const bottom = document.querySelector(".sn-bottom");
      if (bottom) {
        if (dock.parentElement !== bottom) {
          const pad = document.getElementById("hud-control-pad");
          if (pad && pad.parentElement === bottom) bottom.insertBefore(dock, pad.nextSibling);
          else bottom.appendChild(dock);
        }
        dock.dataset.seat = "sn-bottom";
        if (chip.parentElement !== dock) dock.appendChild(chip);
        return;
      }
      if (dock.parentElement !== document.body) document.body.appendChild(dock);
      if (chip.parentElement !== dock) dock.appendChild(chip);
      dock.dataset.seat = "fixed";
    }
    function mountUi(room) {
      ensureCss();
      document.documentElement.dataset.bingoBag = "1";
      let dock = document.getElementById("bingo-bag-dock");
      if (!dock) {
        dock = document.createElement("div");
        dock.id = "bingo-bag-dock";
      }
      let chip = document.getElementById("bingo-bag-chip");
      if (!chip) {
        chip = document.createElement("div");
        chip.id = "bingo-bag-chip";
        chip.innerHTML = `<button type="button" id="bb-die" title="Free space. The one dot."></button><button type="button" id="bb-label" title="${LAW} \xB7 Alt+B"></button>`;
        chip.querySelector("#bb-die").addEventListener("click", (e) => {
          e.stopPropagation();
          const list = contentMarks();
          if (e.shiftKey) walk(step - 1, true);
          else walk(step >= list.length ? 0 : step + 1, true);
        });
        chip.querySelector("#bb-label").addEventListener("click", () => toggleModal());
      }
      knitBagChip(dock, chip);
      const label = document.getElementById("bb-label");
      if (label) label.innerHTML = `<b>${room.label}</b>`;
      step = 0;
      paintDie();
      let modal = document.getElementById("bingo-bag-modal");
      if (!modal) {
        modal = document.createElement("div");
        modal.id = "bingo-bag-modal";
        modal.innerHTML = `<h4><span>\u{1F3B2} bag of holding \xB7 room QR</span><button type="button" class="grx-vbtn" id="bb-close">\u2715</button></h4><p style="font-size:10px;color:#94a3b8;margin:0 0 8px">${LAW}</p><div id="bb-board" aria-label="Bingo board. The center one-dot is the free space."></div><div class="bb-grid"><canvas id="bb-qr" width="180" height="180" aria-label="bingoCube room QR"></canvas><div><div id="bb-meta" style="color:#fde68a;font-size:11px;margin-bottom:6px"></div><input id="bb-url" readonly /><div style="display:flex;gap:6px;margin-top:6px;flex-wrap:wrap"><button type="button" class="grx-vbtn" id="bb-copy">Copy</button><button type="button" class="grx-vbtn" id="bb-open-l">Open L eye</button><a class="grx-vbtn" id="bb-self-fp" href="/senses#self-fp">SELF FP</a><a class="grx-vbtn" id="bb-site" href="${SITE_HUB}">Site</a></div></div></div><div id="bingo-bag-site" aria-label="Site Tree \u22643\xB0"></div><div id="bingo-bag-list"></div>`;
        document.body.appendChild(modal);
        modal.querySelector("#bb-close").onclick = () => toggleModal(false);
        modal.querySelector("#bb-copy").onclick = async () => {
          const inp = document.getElementById("bb-url");
          try {
            await navigator.clipboard.writeText(inp.value);
          } catch {
            inp.select();
          }
        };
        modal.querySelector("#bb-open-l").onclick = () => {
          const inp = document.getElementById("bb-url");
          try {
            window.open(inp.value, "_blank", "noopener");
          } catch {
            location.href = inp.value;
          }
        };
      }
      paintModal(room);
    }
    function paintModal(room) {
      const meta = document.getElementById("bb-meta");
      const inp = document.getElementById("bb-url");
      const cv = document.getElementById("bb-qr");
      const list = document.getElementById("bingo-bag-list");
      const pair = pairUrl(room);
      if (meta) meta.textContent = `bingoCube ${room.label} \xB7 ${room.title.slice(0, 48)}`;
      if (inp) inp.value = pair;
      drawQr(cv, pair);
      paintBoard();
      paintSiteAtlas(document.getElementById("bingo-bag-site"));
      if (list) {
        const bag = loadBag();
        list.innerHTML = bag.slice(0, 12).map(
          (r) => `<button type="button" data-canon="${encodeURIComponent(r.canon)}">[${r.x},${r.y},${r.z}] ${r.host || ""} \xB7 ${(r.title || r.hex).slice(0, 36)}</button>`
        ).join("") || `<span style="color:#64748b;font-size:10px">bag empty \xB7 travel absorbs rooms</span>`;
        list.querySelectorAll("button[data-canon]").forEach((btn) => {
          btn.onclick = () => {
            try {
              location.assign(decodeURIComponent(btn.getAttribute("data-canon")));
            } catch {
            }
          };
        });
      }
    }
    function toggleModal(force) {
      const modal = document.getElementById("bingo-bag-modal");
      if (!modal) return;
      const on = force !== void 0 ? !!force : !modal.classList.contains("open");
      modal.classList.toggle("open", on);
      if (on) {
        const room = roomIdFrom(location.href);
        paintModal(room);
      }
    }
    function boot() {
      const room = roomIdFrom(location.href);
      absorb(room);
      try {
        absorb(roomIdFrom(new URL(SITE_HUB, location.origin).href));
      } catch {
      }
      mountUi(room);
      loadSiteAtlas().then((atlas) => {
        if (!atlas) return;
        paintSiteAtlas(document.getElementById("bingo-bag-site"));
        document.documentElement.dataset.siteTreeW = String(atlas.width && atlas.width.n || 5);
        document.documentElement.dataset.siteTreeH = String(atlas.height && atlas.height.depth || 3);
        document.documentElement.dataset.siteTreeN = String(atlas.n_pages || 0);
      });
      document.documentElement.dataset.bingoHex = room.hex;
      document.documentElement.dataset.bingoId = room.id;
      window.addEventListener("keydown", (e) => {
        if (e.altKey && (e.key === "b" || e.key === "B")) {
          e.preventDefault();
          toggleModal(true);
        }
      });
      window.addEventListener("hashchange", () => {
        const r = roomIdFrom(location.href);
        absorb(r);
        mountUi(r);
      });
    }
    const api = {
      law: LAW,
      roomIdFrom,
      canonicalize,
      bingoHashCoords,
      absorb,
      loadBag,
      pairUrl,
      toggleModal,
      walk,
      faceFor,
      loadSiteAtlas,
      siteAtlas: () => siteAtlas,
      siteHub: SITE_HUB,
      mount: boot,
      v: 2,
      legacyGlobal: "GaiaBingoBag"
    };
    register("bingo-bag", api);
    window.GaiaBingoBag = api;
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
    else boot();
  })();
})();
