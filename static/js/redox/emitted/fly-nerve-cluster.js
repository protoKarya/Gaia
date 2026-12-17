/* MEITOU protein · emitted from RNA petals/fly-nerve-cluster.ts · do not hand-edit */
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

  // src/petals/fly-nerve-cluster.ts
  (function() {
    "use strict";
    const BODY = "https://nestgate.io";
    const LAW = "L\xB7R\xB73rd = compound eye \xB7 nestgate circles = nerve cluster \xB7 pull UP into HUD \xB7 push DOWN into BODY";
    const LAYERS = [
      { id: "skin", n: 8, color: "#5aad72" },
      { id: "head", n: 7, color: "#ff8c6b" },
      { id: "brain", n: 6, color: "#9b7ed4" },
      { id: "heart", n: 5, color: "#fb923c" },
      { id: "guts", n: 4, color: "#ffd93d" },
      { id: "metabolism", n: 3, color: "#f0883e" },
      { id: "muscle", n: 2, color: "#d45b5b" },
      { id: "ground", n: 1, color: "#fde047" }
    ];
    const NERVES = [
      { id: "chipmunk", label: "chipmunk", layer: "skin", hemi: "L", url: "/chipmunk", path: "/chipmunk" },
      { id: "ghost", label: "ghost", layer: "skin", hemi: "R", url: "/ghost", path: "/ghost" },
      { id: "dissolve", label: "DISSOLVE", layer: "skin", hemi: "R", url: "https://hud.primals.eco/", path: "/" },
      { id: "senses", label: "sensors", layer: "head", hemi: "L", url: "/senses", path: "/senses" },
      { id: "deck", label: "deck", layer: "head", hemi: "R", url: "/static/deck.html", path: "/static/deck.html" },
      { id: "neurons", label: "neurons", layer: "brain", hemi: "L", url: "/neural", path: "/neural" },
      { id: "desk", label: "desk \u2191", layer: "brain", hemi: "R", url: "https://primals.eco/", path: "/" },
      { id: "kevin", label: "kevin", layer: "heart", hemi: "L", url: "https://kevin.primals.eco/", path: "/" },
      { id: "polaris", label: "pulse", layer: "heart", hemi: "R", url: "/polaris", path: "/polaris" },
      { id: "bingo", label: "bingoCube", layer: "guts", hemi: "3", url: "/bingo", path: "/bingo" },
      { id: "reedit", label: "reedit", layer: "guts", hemi: "L", url: "/reedit", path: "/reedit" },
      { id: "land", label: "primals", layer: "guts", hemi: "L", url: "https://primals.eco/", path: "/" },
      { id: "water", label: "water", layer: "guts", hemi: "R", url: "https://water.primals.eco/", path: "/" },
      { id: "crons", label: "time", layer: "metabolism", hemi: "L", url: "/nestgate#layers", path: "/#layers" },
      { id: "play", label: "PLAY", layer: "metabolism", hemi: "R", url: "/play", path: "/play" },
      { id: "dock", label: "models", layer: "muscle", hemi: "R", url: "/spacedock", path: "/spacedock" },
      { id: "detroit", label: "detroit", layer: "muscle", hemi: "R", url: "https://detroit.primals.eco/", path: "/" },
      { id: "earth", label: "earth", layer: "ground", hemi: "L", url: "/atlas", path: "/atlas" },
      { id: "atlas", label: "atlas", layer: "ground", hemi: "R", url: "/atlas", path: "/atlas" },
      { id: "flybrain", label: "flyBrain", layer: "brain", hemi: "3", url: "/flybrain", path: "/flybrain", local: true },
      { id: "eye", label: "EYE LIVE", layer: "head", hemi: "3", url: "/senses#eye", path: "/senses#eye", local: true }
    ];
    const st = { focus: null, layer: "head", gx: 0.5, gy: 0.5, mode: "up" };
    function ensureCss() {
      if (document.getElementById("fly-nerve-css")) return;
      const s = document.createElement("style");
      s.id = "fly-nerve-css";
      s.textContent = [
        "#fly-nerve-cluster{margin:8px 0;border:1px solid #f5c54255;border-radius:12px;padding:10px;background:rgba(6,8,14,.72)}",
        "#fly-nerve-cluster .fn-law{font:11px/1.4 ui-monospace,monospace;color:#94a3b8;margin:0 0 8px}",
        "#fly-nerve-tri{display:grid;grid-template-columns:1fr auto 1fr;gap:8px;align-items:start}",
        ".fn-hemi{min-height:120px}",
        ".fn-hemi h4{margin:0 0 6px;font:600 11px ui-monospace,monospace;letter-spacing:.08em;color:#fde68a}",
        ".fn-hemi[data-hemi=L] h4{color:#a78bfa}",
        ".fn-hemi[data-hemi=R] h4{color:#38bdf8}",
        ".fn-hemi[data-hemi='3'] h4{color:#f5c542;text-align:center}",
        ".fn-facets{display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-start}",
        ".fn-hemi[data-hemi=R] .fn-facets{justify-content:flex-end}",
        ".fn-hemi[data-hemi='3'] .fn-facets{justify-content:center}",
        ".fn-facet{width:52px;height:52px;border-radius:50%;border:1.5px solid var(--lc,#5aad72);background:#0b0f16;color:var(--lc,#5aad72);",
        "display:flex;flex-direction:column;align-items:center;justify-content:center;font:8px/1.1 ui-monospace,monospace;cursor:pointer;",
        "text-align:center;padding:2px;transition:transform .2s,box-shadow .2s,border-color .2s}",
        ".fn-facet:hover,.fn-facet.focus{transform:scale(1.18);z-index:3;box-shadow:0 0 16px color-mix(in srgb,var(--lc,#5aad72) 45%,transparent)}",
        ".fn-facet.active{border-width:2.5px;background:#111827}",
        ".fn-facet .fn-ly{opacity:.65;font-size:7px}",
        "#fn-rings{display:flex;flex-wrap:wrap;gap:4px;margin:8px 0 4px;justify-content:center}",
        ".fn-ring{border-radius:999px;border:1px solid #334155;padding:2px 8px;font:10px ui-monospace,monospace;color:#94a3b8;cursor:pointer;background:#0a0e16}",
        ".fn-ring.on{border-color:#f5c542;color:#fde68a;background:#1a1408}",
        "#fn-actions{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:8px}",
        "#fn-status{font:11px ui-monospace,monospace;color:#94a3b8;text-align:center;margin-top:6px}",
        "body[data-fly-nerve=1] #chiasm-focus-reticle{opacity:.85}"
      ].join("");
      document.head.appendChild(s);
    }
    function nestUrl(nerve) {
      if (nerve.local) return nerve.url;
      if (/^https?:/i.test(nerve.url)) return nerve.url;
      return BODY.replace(/\/$/, "") + (nerve.path || nerve.url);
    }
    function pullUp(nerve) {
      st.focus = nerve;
      st.layer = nerve.layer;
      st.mode = "up";
      const frame = document.getElementById("fly-body-frame") || document.getElementById("fb-body");
      const url = nestUrl(nerve);
      if (nerve.local && /^\/(flybrain|senses)/.test(nerve.url)) {
        try {
          location.assign(nerve.url);
        } catch {
        }
        return;
      }
      if (frame) {
        frame.dataset.locked = "1";
        frame.src = url.includes("?") ? url + "&embed=1&from=fly-nerve" : url + (url.includes("#") ? "" : "?embed=1&from=fly-nerve");
        window.setTimeout(() => {
          try {
            delete frame.dataset.locked;
          } catch {
          }
        }, 2500);
      }
      paint();
      window.dispatchEvent(new CustomEvent("gaia-nerve", { detail: { action: "pull-up", nerve, url } }));
      try {
        sessionStorage.setItem("gaiaNerve", JSON.stringify({ id: nerve.id, layer: nerve.layer, ts: Date.now() }));
      } catch {
      }
      const status = document.getElementById("fn-status");
      if (status) status.textContent = `PULL UP \xB7 ${nerve.label} \xB7 ${nerve.layer} \xB7 ${url}`;
    }
    function pushDown(nerve) {
      const n = nerve || st.focus || NERVES.find((x) => x.layer === st.layer) || NERVES[0];
      st.mode = "down";
      const url = nestUrl(n);
      window.dispatchEvent(new CustomEvent("gaia-nerve", { detail: { action: "push-down", nerve: n, url } }));
      const status = document.getElementById("fn-status");
      if (status) status.textContent = `PUSH DOWN \xB7 ${n.label} \xB7 BODY nestgate`;
      try {
        window.open(url, "_blank", "noopener");
      } catch {
        location.href = url;
      }
    }
    const listening = /* @__PURE__ */ new WeakSet();
    function paint() {
      const root = document.getElementById("fly-nerve-cluster");
      if (!root) return;
      const L = NERVES.filter((n) => n.hemi === "L");
      const R = NERVES.filter((n) => n.hemi === "R");
      const T = NERVES.filter((n) => n.hemi === "3");
      const mk = (list) => list.map((n) => {
        const ly = LAYERS.find((l) => l.id === n.layer);
        const lc = ly && ly.color || "#5aad72";
        const on = st.focus && st.focus.id === n.id ? " active" : "";
        const near = st.layer === n.layer ? " focus" : "";
        return `<button type="button" class="fn-facet${on}${near}" data-nerve="${n.id}" data-hemi="${n.hemi}" style="--lc:${lc}" title="${n.label} \xB7 ${n.layer} \xB7 ${n.hemi}"><span>${n.label}</span><span class="fn-ly">${n.layer}</span></button>`;
      }).join("");
      const rings = LAYERS.map((l) => `<button type="button" class="fn-ring${st.layer === l.id ? " on" : ""}" data-layer="${l.id}" style="border-color:${l.color}55">${l.id}</button>`).join("");
      if (!listening.has(root) || !["#fn-rings", '[data-bank="L"]', '[data-bank="R"]', '[data-bank="3"]', "#fn-pull", "#fn-push"].every((sel) => root.querySelector(sel))) {
        root.innerHTML = `
        <p class="fn-law">${LAW}</p>
        <div id="fn-rings">${rings}</div>
        <div id="fly-nerve-tri">
          <div class="fn-hemi" data-hemi="L"><h4>L \xB7 CIS \xB7 left ommatidia</h4><div class="fn-facets" data-bank="L">${mk(L)}</div></div>
          <div class="fn-hemi" data-hemi="3"><h4>3RD \xB7 focus \xB7 unblinking</h4><div class="fn-facets" data-bank="3">${mk(T)}</div></div>
          <div class="fn-hemi" data-hemi="R"><h4>R \xB7 TRANS \xB7 right ommatidia</h4><div class="fn-facets" data-bank="R">${mk(R)}</div></div>
        </div>
        <div id="fn-actions">
          <button type="button" class="grx-vbtn" id="fn-pull">\u2191 PULL UP into eye</button>
          <button type="button" class="grx-vbtn" id="fn-push">\u2193 PUSH DOWN to nestgate</button>
          <a class="grx-vbtn" href="${BODY}/?from=fly-nerve">nerve BODY \u2197</a>
          <a class="grx-vbtn" href="/flybrain">flyBrain \u2197</a>
        </div>
        <div id="fn-status">gaze \u2192 pick a nerve \xB7 L/R portal \xB7 3rd holds focus</div>`;
        if (listening.has(root)) return;
        listening.add(root);
        root.addEventListener("click", (ev) => {
          if (ev.target.closest("#fn-pull")) return pullUp(st.focus || NERVES.find((x) => x.hemi === "3") || NERVES[0]);
          if (ev.target.closest("#fn-push")) return pushDown();
          const facet = ev.target && ev.target.closest && ev.target.closest(".fn-facet");
          if (facet) {
            const n = NERVES.find((x) => x.id === facet.getAttribute("data-nerve"));
            if (!n) return;
            if (ev.shiftKey) pushDown(n);
            else pullUp(n);
            return;
          }
          const ring = ev.target && ev.target.closest && ev.target.closest(".fn-ring");
          if (ring) {
            st.layer = ring.getAttribute("data-layer") || st.layer;
            const hit = NERVES.find((x) => x.layer === st.layer);
            if (hit) pullUp(hit);
            else paint();
          }
        });
      } else {
        const banks = ["L", "R", "3"].map((id) => root.querySelector(`[data-bank="${id}"]`));
        const ringHost = root.querySelector("#fn-rings");
        if (banks.some((node) => !node) || !ringHost) return;
        banks[0].innerHTML = mk(L);
        banks[1].innerHTML = mk(R);
        banks[2].innerHTML = mk(T);
        ringHost.innerHTML = rings;
      }
    }
    function onGaze(ev) {
      const g = ev && ev.detail;
      if (!g) return;
      st.gx = g.ax != null ? g.ax : st.gx;
      st.gy = g.ay != null ? g.ay : st.gy;
      const band = Math.min(7, Math.max(0, Math.floor((1 - (g.ay != null ? g.ay : 0.5)) * 8)));
      const ly = LAYERS[band];
      if (ly && ly.id !== st.layer) {
        st.layer = ly.id;
        paint();
      }
    }
    function onPointer(e) {
      if (!window.innerWidth || !window.innerHeight) return;
      st.gx = e.clientX / window.innerWidth;
      st.gy = e.clientY / window.innerHeight;
      const band = Math.min(7, Math.max(0, Math.floor((1 - st.gy) * 8)));
      const ly = LAYERS[band];
      if (ly) {
        document.querySelectorAll(".fn-ring").forEach((el) => el.classList.toggle("on", el.getAttribute("data-layer") === ly.id));
      }
    }
    function mount() {
      ensureCss();
      document.body.setAttribute("data-fly-nerve", "1");
      document.body.setAttribute("data-third-eye", "open");
      document.body.setAttribute("data-trinocular", "1");
      let host = document.getElementById("fly-nerve-cluster");
      if (!host) {
        const compound = document.getElementById("fly-compound");
        host = document.createElement("section");
        host.id = "fly-nerve-cluster";
        host.setAttribute("data-petal", "fly-nerve-cluster");
        host.setAttribute("aria-label", "fly nerve cluster \xB7 nestgate portals");
        if (compound && compound.parentElement) compound.parentElement.insertBefore(host, compound.nextSibling);
        else {
          const main = document.getElementById("hud-one") || document.querySelector("main.sn-wrap");
          if (main) main.insertBefore(host, main.firstChild);
          else return;
        }
      }
      paint();
      window.addEventListener("gaia-gaze", onGaze);
      window.addEventListener("pointermove", onPointer, { passive: true });
      try {
        const raw = sessionStorage.getItem("gaiaNerve");
        if (raw) {
          const j = JSON.parse(raw);
          const n = NERVES.find((x) => x.id === j.id);
          if (n) {
            st.focus = n;
            st.layer = n.layer;
            paint();
          }
        }
      } catch {
      }
    }
    const api = { mount, paint, pullUp, pushDown, NERVES, LAYERS, law: LAW, state: st, v: 1, legacyGlobal: "GaiaFlyNerve" };
    register("fly-nerve-cluster", api);
    window.GaiaFlyNerve = api;
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
    else mount();
  })();
})();
