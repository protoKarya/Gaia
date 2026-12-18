/* MEITOU protein · emitted from RNA petals/hud-vitruvian-live.ts · do not hand-edit */
"use strict";
(() => {
  // src/petals/hud-ring-visit.ts
  var documents = /* @__PURE__ */ new Map([
    ["university", "https://gaia.primals.eco/"],
    ["hire", "https://kevin.primals.eco/"],
    ["play", "https://nestgate.io/play?from=hud-trefoil"],
    ["detroit", "https://detroit.primals.eco/"],
    ["tuebor", "https://tuebor.primals.eco/"],
    ["body", "https://nestgate.io/?from=vitruvian"],
    ["klein", "/"],
    ["flybrain", "/flybrain"],
    ["water", "https://water.primals.eco/"],
    ["litho", "/static/dual-ide.htm"],
    ["earth", "/right-foot/"]
  ]);
  var feeds = /* @__PURE__ */ new Map([
    ["art", "/api/paintings"],
    ["skin", "/api/paintings"],
    ["mesh", "/api/mesh/crosstalk"],
    ["primals", "/api/primals"],
    ["desk", "/api/senses?vantage=local"],
    ["skunky", "/api/senses"],
    ["corona", "/api/corona"],
    ["self-fp", ""],
    ["mirror", ""],
    ["membrane", "/api/membrane/svg"]
  ]);
  function element(host, tag, text = "") {
    const n = document.createElement(tag);
    n.textContent = text;
    host.append(n);
    return n;
  }
  function link(host, url, label) {
    const a = element(host, "a", label);
    a.href = url;
    a.dataset.chromePreserve = "1";
  }
  function drawing(host, src, alt) {
    const img = element(host, "img");
    img.alt = alt;
    img.onerror = () => img.replaceWith(document.createTextNode("Drawing unavailable."));
    img.src = src;
  }
  async function render(key, path, host, signal) {
    const win = window;
    if (key === "self-fp") {
      const original = document.querySelector("#self-footprint #sfp-map");
      if (!win.GaiaSelfFootPrint && !original) throw Error();
      if (original) {
        const surface = original.parentElement;
        const marker = document.createComment("SELF map");
        surface.before(marker);
        host.append(surface);
        signal.addEventListener("abort", () => marker.replaceWith(surface), { once: true });
      } else win.GaiaSelfFootPrint.mountInto(host, { compact: true });
      return;
    }
    if (key === "mirror") {
      element(host, "p", "As above, so below \xB7 HUD and FootPrint");
      link(host, "/senses#vitruvian", "HUD \xB7 compound eye");
      link(host, "https://footprint.primals.eco/footprint/membrane.html", "FootPrint \xB7 thin map");
      link(host, "https://nestgate.io/atlas", "NestGate \xB7 atlas");
      return;
    }
    if (key === "membrane") {
      drawing(host, path, "Live membrane");
      return;
    }
    const response = await fetch(path, { signal, cache: "no-store" });
    if (!response.ok) throw Error();
    const data = await response.json();
    if (signal.aborted) return;
    if (data.ok === false) throw Error();
    if (key === "art") {
      const gallery = element(host, "div");
      gallery.className = "vl-gallery";
      for (const work of data.paintings) {
        if (typeof work.url !== "string" || !/^\/paintings\/[^/]+\.(jpe?g|webp|png)$/i.test(work.url)) continue;
        const a = element(gallery, "a");
        a.href = work.url;
        const img = element(a, "img");
        img.loading = "lazy";
        img.alt = work.title || work.name;
        img.src = work.url;
        element(a, "span", img.alt);
      }
      if (!gallery.childElementCount) throw Error();
    } else if (key === "skin") {
      element(host, "p", "Ectoderm \xB7 " + data.total_eaten + " works");
      element(host, "small", "Open 365 on the metabolism ring to browse the gallery.");
      const list = element(host, "ul");
      for (const work of data.paintings.slice(0, 12)) element(list, "li", work.title || work.name);
    } else if (key === "mesh") {
      element(host, "p", "Crosstalk");
      element(host, "strong", data.messages.length + " messages \xB7 " + data.tasks.length + " tasks");
    } else if (key === "primals") {
      element(host, "p", data.primals_alive + " of " + data.primals_total + " alive");
      const list = element(host, "ul");
      for (const item of data.roster) element(list, "li", item.id + " \xB7 " + (item.alive ? "alive" : "quiet"));
    } else if (key === "desk") {
      element(host, "p", "Local senses \xB7 " + data.primals_alive + " primals \xB7 " + data.capabilities + " capabilities");
      link(host, "/experiments", "Experiments");
      link(host, "/static/dual-ide.htm", "Dual IDE");
    } else if (key === "skunky") {
      element(host, "p", "Nest \xB7 " + (data.swarmvine_gossip.alive ? "SwarmVine live" : "SwarmVine quiet"));
      drawing(host, "/api/atlas/svg", "Solar atlas");
      link(host, "https://nestgate.io/?from=hud-trefoil", "Open NestGate");
    } else if (key === "corona") {
      if (!data.corona_svg) throw Error();
      element(host, "p", data.moon_phase + " \xB7 " + data.moon_lit_pct + "% lit");
      drawing(host, "data:image/svg+xml;charset=utf-8," + encodeURIComponent(data.corona_svg), "NestGate orrery");
    }
  }
  function visit(key, source, rail) {
    const url = documents.get(key);
    if (url) {
      location.assign(url);
      return;
    }
    const path = feeds.get(key);
    if (path === void 0) {
      source.click();
      return;
    }
    const cam = window.GaiaHudCam;
    const dialog = document.createElement("dialog");
    dialog.id = "vl-destination";
    dialog.dataset.destination = key;
    dialog.setAttribute("aria-labelledby", "vl-destination-title");
    const header = element(dialog, "header");
    const title = element(header, "h2", source.textContent || key);
    title.id = "vl-destination-title";
    const close = element(header, "button", "Back to rings");
    close.type = "button";
    close.onclick = () => dialog.close();
    const content = element(dialog, "article");
    const controller = new AbortController();
    const from = location.href;
    const previous = history.state;
    const hash = "#" + (source.dataset.tab || key);
    const leave = () => dialog.close();
    dialog.onclose = () => {
      window.removeEventListener("popstate", leave);
      if (location.hash === hash) history.replaceState(previous, "", from);
      controller.abort();
      dialog.remove();
      if (rail.isConnected) {
        rail.open = true;
        rail.querySelector('[data-route="' + key + '"]')?.focus({ preventScroll: true });
      }
    };
    document.body.append(dialog);
    dialog.showModal();
    history.replaceState(previous, "", hash);
    window.addEventListener("popstate", leave, { once: true });
    if (cam?.byId(key)) cam.goto(key);
    content.setAttribute("aria-busy", "true");
    void render(key, path, content, controller.signal).catch(() => {
      if (!controller.signal.aborted) content.textContent = "This view is unavailable. Close and retry.";
    }).finally(() => content.removeAttribute("aria-busy"));
  }
  function open(key) {
    const name = (key || "").replace(/^#/, "").toLowerCase();
    if (documents.has(name)) {
      location.assign(documents.get(name));
      return;
    }
    if (!feeds.has(name)) return;
    if (document.querySelector(`dialog[data-destination="${name}"]`)) return;
    const source = document.querySelector(`[data-route="${name}"]`) || document.createElement("button");
    if (!source.isConnected) source.type = "button";
    if (!source.textContent) source.textContent = name === "self-fp" ? "SELF FP" : name;
    source.dataset.tab = name;
    const rail = source.closest("details") || document.createElement("details");
    visit(name, source, rail);
  }
  var ringApi = { open, visit };
  window.GaiaRingVisit = ringApi;
  window.addEventListener("popstate", () => {
    const name = (location.hash || "").replace(/^#/, "").toLowerCase();
    if (feeds.has(name)) open(name);
  });

  // src/petals/hud-ring-sort.ts
  var rings = [
    ["geosync", []],
    ["skin", ["skin", "membrane", "klein"]],
    ["head", ["vitruvian", "university", "hire"]],
    ["brain", ["desk", "flybrain", "mirror", "mesh"]],
    ["heart", []],
    ["guts", ["skunky", "water"]],
    ["metabolism", ["play", "art"]],
    ["muscle", ["primals", "detroit", "tuebor", "body"]],
    ["ground", ["earth", "litho", "self-fp"]]
  ];
  function referenceStars() {
    return `<svg class="vl-cast" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"></svg>
  <div class="vl-null" data-surface="torus"><svg viewBox="0 0 100 100" aria-label="torus, the hole is the HUD">
    <circle cx="50" cy="50" r="49" fill="none" stroke="#c4a574" stroke-width="0.8"/>
    <circle cx="50" cy="50" r="30.3" fill="none" stroke="#fde68a" stroke-width="0.7"/>
  </svg></div>`;
  }
  var css = `
#vl-destination{margin:auto;position:fixed;inset:0;width:min(680px,94vw);max-height:85dvh;overflow:auto;box-sizing:border-box;background:#07111c;color:#e6f2f6;border:1px solid #396675;border-radius:16px;padding:0;font:16px/1.55 system-ui;overscroll-behavior:contain;pointer-events:auto}
#vl-destination::backdrop{background:#02070dcc}
#vl-destination header{position:sticky;inset:0 0 auto;display:flex;align-items:center;justify-content:space-between;background:#102435;padding:12px 18px;z-index:2}
#vl-destination h2{font:600 18px system-ui;color:#fde68a;margin:0}
#vl-destination button,#vl-destination article>a{display:inline-block;background:#123240;border:1px solid #488092;border-radius:10px;padding:10px 14px;color:#baf7ef;cursor:pointer;font:14px/1.5 system-ui;margin:3px}
#vl-destination .vl-gallery{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(170px,100%),1fr));gap:18px}
#vl-destination .vl-gallery a{color:#c2e3fa;font-size:14px}
#vl-destination .vl-gallery img{display:block;height:150px;background:#05090f}
#vl-destination article{padding:16px 20px;overflow-wrap:anywhere}
#vl-destination img,#vl-destination svg{width:100%;height:auto;max-height:56dvh;object-fit:contain}
#vl-destination article[aria-busy=true]:empty:before{content:"Loading\u2026"}
#vl-destination #self-footprint{display:block!important;position:relative!important;inset:auto!important;opacity:1!important;max-height:none!important;width:100%!important}

#hud-vitruvian-live .vl-cast{position:absolute;inset:0;z-index:1;width:100%;height:100%;opacity:.28;pointer-events:none}
#hud-vitruvian-live .vl-null{position:absolute;z-index:1;left:50%;top:56%;width:min(68vh,74vw);transform:translate(-50%,-50%);opacity:.85;pointer-events:none}
#hud-vitruvian-live .vl-null svg{display:block;width:100%}

#vl-rings{position:fixed;left:1.2vw;top:12vh;transform:none;width:14.6vw;max-height:76dvh;overflow:auto;overscroll-behavior:contain;pointer-events:auto;z-index:70;background:#07101bf7;border:1px solid #315264;border-radius:14px;color:#bce5ee;font:12px/1.35 ui-monospace,monospace;box-shadow:0 12px 36px #0006}
#vl-rings summary{cursor:pointer;padding:11px 14px;color:#fde68a;letter-spacing:.08em;text-transform:uppercase}
#vl-rings section{display:grid;grid-template-columns:12ch 1fr;align-items:center;gap:7px;padding:6px 10px;border-top:1px solid #203547}
#vl-rings section b{font-size:11px;font-weight:500}
#vl-rings section div{display:flex;gap:4px;flex-wrap:wrap}
#vl-rings button{margin:0;font:inherit;min-height:26px;padding:3px 7px;background:#102333;color:#d4e7ef;border:1px solid #385468;border-radius:6px;cursor:pointer}
#vl-rings button:is(:focus-visible,:hover,[aria-current=true]){color:#fde68a;border-color:currentColor}
#vl-rings section:is(:focus-within,:hover){background:#152c40;color:#fde68a}
#vl-rings small{color:#94acbf;font-size:11px}
#vl-orbits{position:absolute;inset:0;width:100%;height:100%;transform:none;pointer-events:none;z-index:2}
#vl-orbits .orbit{fill:none;stroke:#74b5cf;stroke-opacity:.27;stroke-width:1;vector-effect:non-scaling-stroke}
#vl-orbits .lit{stroke:#fde68a;stroke-opacity:.92;stroke-width:2}
html:has(#vl-rings) #hud-tabs,html:has(#vl-rings) #uf-spots [data-ring-covered]{display:none!important}
@media(max-width:1140px),(max-height:650px){
 /* A perspective on body anchors fixed children to the scrolling page. */
 body:has(#hud-vitruvian-live.face-one #vl-rings){perspective:none!important}
 #hud-vitruvian-live.face-one{height:100dvh!important}
 #vl-rings{top:auto;bottom:calc(76px + env(safe-area-inset-bottom));left:3vw;transform:none;width:max-content;max-width:94vw;max-height:76dvh}
 #vl-rings[open]{width:min(94vw,370px)}
 #vl-rings button{min-height:40px}
 #hud-vitruvian-live .vl-bar{bottom:calc(124px + env(safe-area-inset-bottom));flex-wrap:nowrap;justify-content:start;overflow-x:auto;left:4%;right:4%}
 #hud-vitruvian-live .vl-bar>*{flex-shrink:0}
 #hud-vitruvian-live .vl-bar .sn-kv{display:none}
}
#vl-phi #vl-rings{position:relative;left:auto;top:auto;bottom:auto;width:auto;max-width:none;max-height:none;height:auto;transform:none}
#hud-vitruvian-live[data-surface='torus']{top:auto!important;left:auto!important;right:calc(23.6vw + 12px)!important;bottom:12px!important;width:min(28vh,18vw)!important;height:min(28vh,18vw)!important}
#hud-vitruvian-live[data-surface='torus'] #vl-orbits{inset:0;top:0;left:0;width:100%;height:100%;transform:none}`;
  var observer;
  function seatRings(face) {
    const tabs = document.getElementById("hud-tabs");
    if (!tabs) return;
    observer?.disconnect();
    const style = document.createElement("style");
    style.textContent = css;
    const compact = matchMedia("(max-width:1140px),(max-height:650px)");
    const rail = document.createElement("details");
    rail.id = "vl-rings";
    rail.open = face.dataset.ringsOpen ? face.dataset.ringsOpen === "1" : !compact.matches;
    rail.ontoggle = () => {
      face.dataset.ringsOpen = rail.open ? "1" : "0";
    };
    rail.innerHTML = "<summary>Rings \xB7 far \u2192 near</summary>";
    const nav = document.createElement("nav");
    nav.setAttribute("aria-label", "NestGate rings");
    rail.append(nav);
    const paths = rings.map((_, i) => '<circle class="orbit" data-depth="' + (9 - i) + '" cx="50" cy="50" r="' + (48 - 1.9 * i) + '"/>');
    if (!face.querySelector(".vl-null")) face.insertAdjacentHTML("afterbegin", referenceStars());
    face.insertAdjacentHTML("afterbegin", `<svg id="vl-orbits" viewBox="0 0 100 100" aria-label="torus, ground to geosync">
    <circle cx="50" cy="50" r="49" fill="none" stroke="#c4a574" stroke-width=".7"/>
    <circle cx="50" cy="50" r="30.3" fill="#070b10" stroke="#fde68a" stroke-width=".65"/>
    ${paths.join("")}
    <circle cx="17" cy="50" r=".85" fill="#67e8f9"><title>Earth \xB7 ground</title></circle>
    </svg>`);
    const orbits = face.querySelectorAll("#vl-orbits .orbit");
    function light(index) {
      orbits.forEach((o, i) => o.classList.toggle("lit", i === index));
    }
    function sync() {
      const buttons = /* @__PURE__ */ new Map();
      tabs.querySelectorAll("button[data-spot]").forEach((b) => buttons.set(b.dataset.spot, b));
      const used = /* @__PURE__ */ new Set();
      const rows = document.createDocumentFragment();
      function row(name, keys, index) {
        const group = document.createElement("section");
        const label = document.createElement("b");
        const items = document.createElement("div");
        if (index >= 0) group.dataset.ring = name;
        label.textContent = (index < 0 ? "" : 9 - index + " ") + name;
        group.append(label, items);
        group.onpointerenter = () => light(index);
        group.addEventListener("focusin", () => light(index));
        if (index === 0 || index === 4) {
          const note = document.createElement("small");
          note.textContent = index === 0 ? "Far view" : "No tab";
          items.append(note);
        }
        for (const key of keys) {
          const source = buttons.get(key);
          if (!source) continue;
          used.add(key);
          const button = document.createElement("button");
          button.type = "button";
          button.dataset.route = key;
          button.textContent = source.textContent;
          button.title = source.title;
          button.disabled = source.disabled;
          if (source.classList.contains("active")) button.setAttribute("aria-current", "true");
          button.onclick = () => {
            if (compact.matches) rail.open = false;
            visit(key, source, rail);
          };
          items.append(button);
        }
        rows.append(group);
      }
      rings.forEach(([name, keys], i) => row(name, keys, i));
      const extra = [...buttons.keys()].filter((k) => !used.has(k));
      if (extra.length) row("Views", extra, -1);
      nav.replaceChildren(rows);
      document.querySelectorAll("#uf-spots [data-spot]").forEach((b) => {
        const key = b.dataset.spot;
        b.toggleAttribute("data-ring-covered", buttons.has(key === "365" ? "art" : key));
      });
    }
    nav.onpointerleave = () => light(-1);
    nav.addEventListener("focusout", () => light(-1));
    rail.onkeydown = (e) => {
      if (e.key === "Escape") {
        rail.open = false;
        rail.querySelector("summary")?.focus();
      }
    };
    face.append(style, rail);
    sync();
    observer = new MutationObserver((records) => {
      if (!face.isConnected) {
        observer?.disconnect();
        return;
      }
      if (records.every((r) => r.attributeName === "class")) {
        for (const record of records) {
          const tab = record.target;
          nav.querySelectorAll("button").forEach((b) => {
            if (b.dataset.route === tab.dataset.spot)
              b.setAttribute("aria-current", String(tab.classList.contains("active")));
          });
        }
      } else sync();
    });
    observer.observe(tabs, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["disabled", "class"] });
    const front = document.getElementById("hud-one");
    if (front) observer.observe(front, { childList: true });
    const book = (location.hash || "").replace(/^#/, "").toLowerCase();
    if (book === "mesh" || book === "self-fp" || book === "primals") open(book);
  }

  // shim:amalgam-shim
  function register(id, api2) {
    const w = window;
    if (!w.GaiaAmalgam || !w.GaiaAmalgam.register) {
      console.warn("[emit] GaiaAmalgam missing for", id);
      return { ok: false, err: "no-bus" };
    }
    api2.rna = true;
    api2.emit = true;
    return w.GaiaAmalgam.register(id, api2);
  }

  // src/types/common.ts
  var STACK_LAW = "crown:github.io>HEAD:hud+footprint+numinous>BODY:nestgate~primals";

  // src/petals/hud-vitruvian-live.ts
  var LAW = "CROSS \xB7 hologram. Three axes. The focal sits on the HUD. Lower Willis is the left eye. Upper Willis is the right eye. This desk holds their confocal image.";
  var ZONES = [
    {
      id: "head",
      label: "HEAD \xB7 FOREHEAD",
      y: 13,
      color: "#ff8c6b",
      strand: "brain",
      tags: [
        { id: "university", href: "/senses#university", say: "GaiaU \xB7 over MSU" },
        { id: "spore", href: "https://protokarya.github.io/sporePrint/cogen/", say: "crown \xB7 coGen, the collaborator's voice" },
        { id: "thesis", href: "https://protokarya.github.io/sporePrint/thesis/", say: "UPPER thesis" },
        { id: "lab", href: "https://hypothesis.primals.eco/", say: "science ethics" },
        { id: "membrane", href: "/senses#membrane", say: "at-home membrane" },
        { id: "left", href: "/ide", say: "left eye \xB7 lower willis" },
        { id: "right", href: "/ide", say: "right eye \xB7 upper willis" },
        { id: "focal", href: "/senses#eye", say: "focal on the hud" }
      ]
    },
    {
      id: "brain",
      label: "BRAIN \xB7 DESK",
      y: 22,
      color: "#9b7ed4",
      strand: "brain",
      tags: [
        { id: "desk", href: "/senses#desks", say: "litho desk \u2191" },
        { id: "echo", href: "/senses#mirror", say: "as above \xB7 so below" },
        { id: "med", href: "/neural", say: "neural APU" },
        { id: "dev", href: "/ide", say: "IDE braid" },
        { id: "mouth", href: "/ide", say: "squirrel carries the local model" },
        { id: "hologram", href: "/ide", say: "this desk is the hologram of the cross" }
      ]
    },
    {
      id: "heart",
      label: "HEART \xB7 4 CHAMBERS",
      y: 34,
      color: "#e056fd",
      strand: "body",
      tags: [
        { id: "mesh", href: "/senses#mesh", say: "mesh catch" },
        { id: "primals", href: "/senses#primals", say: "15/15 NUCLEUS" },
        { id: "willis", href: "/ide", say: "tri-axis \xB7 lower, upper, cross" }
      ]
    },
    {
      id: "torso",
      label: "TORSO \xB7 BODY",
      y: 46,
      color: "#fde047",
      strand: "body",
      tags: [
        { id: "nest", href: "https://nestgate.io/?from=vitruvian", say: "nestgate BODY" },
        { id: "corona", href: "/nestgate", say: "live corona" },
        { id: "atlas", href: "/atlas", say: "body on earth" }
      ]
    },
    {
      id: "gut",
      label: "GUT \xB7 bingoCube",
      y: 58,
      color: "#ffd93d",
      strand: "gut",
      tags: [
        { id: "bingo", href: "/bingo", say: "gut engine \xB7 5\xD75\xD75" },
        { id: "water", href: "https://water.primals.eco/", say: "right tract" },
        { id: "reedit", href: "/reedit", say: "left bolus" }
      ]
    },
    {
      id: "arms",
      label: "ARMS \xB7 REACH",
      y: 40,
      color: "#6bcb77",
      strand: "body",
      tags: [
        { id: "detroit", href: "https://detroit.primals.eco/", say: "wide body L" },
        { id: "tuebor", href: "https://tuebor.primals.eco/", say: "defend R" },
        { id: "library", href: "https://library.primals.eco/", say: "Alexandria" },
        { id: "studio", href: "/paintings", say: "the painter's hands" }
      ]
    },
    {
      id: "legs",
      label: "LEGS \xB7 PATH",
      y: 74,
      color: "#4d96ff",
      strand: "body",
      tags: [
        { id: "earth", href: "/senses#earth", say: "EARTH goggles" },
        { id: "fp", href: "/senses#fp", say: "right foot \xB7 outer root" },
        { id: "walk", href: "/senses#detroit", say: "surface walk" }
      ]
    },
    {
      id: "feet",
      label: "FEET \xB7 GROUND",
      y: 90,
      color: "#58a6ff",
      strand: "skin",
      tags: [
        { id: "365", href: "/paintings", say: "art skin" },
        { id: "kevin", href: "https://kevin.primals.eco/", say: "ME face" },
        { id: "ground", href: "/right-foot/", say: "left foot \xB7 inner root" },
        { id: "easel", href: "/paintings", say: "the easel keeps the paintings" }
      ]
    }
  ];
  var state = {
    zone: "heart",
    live: true,
    beats: 0,
    primals: 0,
    depth: 1,
    frame: 2,
    depthBound: false,
    stringsResize: false,
    stringAbort: null
  };
  function applyDepth() {
    const body = document.getElementById("vl-body");
    if (body) body.style.transform = `scale(${state.depth})`;
    paintStrings();
  }
  var wheelBank = 0;
  function liftFrame(dir) {
    state.frame = Math.max(1, Math.min(3, state.frame + dir));
    document.documentElement.dataset.vlFrame = String(state.frame);
    const cam = window.GaiaHudCam;
    cam?.gotoLayer?.(state.frame);
  }
  function bindDepth() {
    const face = document.getElementById("hud-vitruvian-live");
    if (face?.dataset.surface === "torus") {
      state.depth = 1;
      state.frame = 2;
      document.documentElement.dataset.vlFrame = "2";
      applyDepth();
      return;
    }
    applyDepth();
    document.documentElement.dataset.vlFrame = String(state.frame);
    if (state.depthBound) return;
    state.depthBound = true;
    document.addEventListener(
      "wheel",
      (ev) => {
        const live = document.getElementById("hud-vitruvian-live");
        if (!live || live.dataset.surface === "torus") return;
        const el = ev.target instanceof Element ? ev.target : null;
        if (el?.closest("#vl-rings, #vl-destination, #vl-phi")) return;
        if (el?.closest("#hud-vitruvian-live")) {
          ev.preventDefault();
          const closer = ev.deltaY < 0 ? 1 : -1;
          state.depth = Math.max(0.45, Math.min(1.4, state.depth + closer * 0.07));
          applyDepth();
          return;
        }
        if (!document.getElementById("hud-stage") && !document.getElementById("hud-cam")) return;
        ev.preventDefault();
        wheelBank += ev.deltaY;
        if (Math.abs(wheelBank) < 70) return;
        const up = wheelBank < 0 ? 1 : -1;
        wheelBank = 0;
        liftFrame(up);
      },
      { passive: false, capture: true }
    );
  }
  function wantLive() {
    const h = (location.hash || "").replace(/^#/, "").toLowerCase();
    if (["vitruvian", "vitruvius", "body", "live", "mesh", "corona", "nest", "full"].includes(h)) return true;
    if (/vitruvian=1|livehud=1|body=1/i.test(location.search)) return true;
    const stage = document.getElementById("hud-stage");
    if (stage && stage.children.length < 2 && !document.getElementById("pi-compose")) return true;
    return h === "" || h === "senses";
  }
  function ensureCss() {
    let s = document.getElementById("hud-vitruvian-live-css");
    if (!s) {
      s = document.createElement("style");
      s.id = "hud-vitruvian-live-css";
      document.head.appendChild(s);
    }
    s.textContent = [
      'html[data-vitruvian-live="1"]{--vl-gold:#fde047;--vl-gut:#5aad72;--vl-brain:#9b7ed4;--vl-body:#fb923c}',
      'html[data-vitruvian-live="1"] #hud-tabs .sn-tab:not([data-vit="1"]),',
      'html[data-vitruvian-live="1"] #hud-spot-rail,',
      'html[data-vitruvian-live="1"] #hud-layer-rail{opacity:.35;max-height:2.2rem;overflow:hidden}',
      'html[data-vitruvian-live="1"] #hud-tabs{display:flex;flex-wrap:wrap;gap:4px}',
      'html[data-vitruvian-live="1"] #hud-tabs .sn-tab[data-vit="1"]{opacity:1;border-color:var(--vl-gold);color:var(--vl-gold)}',
      "html[data-vitruvian-live='1'] #fly-compound,html[data-vitruvian-live='1'] #fly-nerve-cluster{display:none!important}",
      "html[data-vitruvian-live='1'] #hud-stage{position:relative!important;height:calc(100dvh - 88px)!important;min-height:calc(100dvh - 88px)!important;overflow:hidden!important}",
      "#hud-vitruvian-live.face-one{position:fixed!important;z-index:46;inset:auto;width:min(34vh,280px);height:min(42vh,340px);margin:0;padding:0;border:1px solid #c4a574;border-radius:14px;background:#070b10f2;overflow:hidden;pointer-events:auto;box-shadow:0 12px 32px #000c}",
      "html[data-vl-bingo='out'] .sn-fold-split{grid-template-columns:1fr!important}",
      ".vl-grip{position:absolute;top:0;right:0;z-index:50;width:22px;height:18px;cursor:grab;color:#fde68a;font:700 10px/18px ui-monospace,monospace;text-align:center;background:#070b10ee;border-bottom-left-radius:6px;touch-action:none}",
      ".vl-grip:active{cursor:grabbing}",
      "#vl-anchors{position:fixed;inset:0;z-index:30;pointer-events:none}",
      "#vl-anchors i{position:absolute;width:12px;height:12px;border:1.5px solid #fde68a;opacity:.85}",
      "#vl-anchors i.on{background:#fde68a55}",
      "#hud-vitruvian-live.face-one .vl-near,#hud-vitruvian-live.face-one .vl-far{left:50%;top:46%;width:118%;height:108%}",
      "#hud-vitruvian-live.face-one .vl-pole,#hud-vitruvian-live.face-one .vl-bar,#hud-vitruvian-live.face-one .vl-panel,#hud-vitruvian-live.face-one #vl-orbits,#hud-vitruvian-live.face-one .vl-out,#hud-vitruvian-live.face-one #gaia-right-foot{display:none!important}",
      "#hud-vitruvian-live.face-one::after{content:'INNER ROOT';position:absolute;left:10px;bottom:8px;z-index:9;color:#fde68a;font:700 10px/1 ui-monospace,monospace;letter-spacing:.14em;pointer-events:none}",
      "#hud-vitruvian-live.face-one::before{content:'ME';position:absolute;right:10px;bottom:8px;z-index:9;color:#93c5fd;font:700 10px/1 ui-monospace,monospace;letter-spacing:.14em;pointer-events:none}",
      "#vl-corpus{position:fixed;z-index:45;left:50%;bottom:64px;transform:translateX(-50%);padding:6px 10px;border:1px solid #4ade80;border-radius:999px;background:#071018f2;color:#86efac;font:700 10px/1 ui-monospace,monospace;letter-spacing:.12em;text-decoration:none}",
      "[data-held].home-on{outline:1px solid #fde68a;outline-offset:2px}",
      "#vl-peace-hold{position:fixed;z-index:20;left:50%;top:56%;width:min(16vh,14vw);height:min(16vh,14vw);transform:translate(-50%,-50%);pointer-events:none}",
      "#hud-vitruvian-live .vl-depth{position:absolute;inset:0}",
      "#hud-vitruvian-live .vl-body{position:absolute;inset:0;transform-origin:50% 56%}",
      "#hud-vitruvian-live .vl-far{position:absolute;z-index:4;left:50%;top:56%;width:min(46vh,42vw);height:min(80vh,72vw);transform:translate(-50%,-50%);opacity:.55;pointer-events:none}",
      "#hud-vitruvian-live .vl-out{position:absolute;left:0;right:0;bottom:2px;text-align:center;color:#93c5fd;font:700 11px/1 ui-monospace,monospace;letter-spacing:.14em}",
      "#hud-vitruvian-live .vl-near{position:absolute;z-index:5;left:50%;top:56%;width:min(46vh,42vw);height:min(80vh,72vw);transform:translate(-50%,-50%)}",
      "#hud-vitruvian-live .vl-fig{position:absolute;inset:0;pointer-events:auto}",
      "#vl-cogen{position:absolute;z-index:2;left:8px;top:8px;display:flex;flex-wrap:wrap;width:96px;gap:2px;pointer-events:none}",
      "#vl-cogen a{display:block;width:4px;height:4px;overflow:hidden;opacity:0}",
      "#vl-mine{position:absolute;z-index:2;right:8px;top:8px;display:flex;flex-wrap:wrap;width:48px;gap:2px;pointer-events:none}",
      "#vl-mine a,#vl-mine button{display:block;width:4px;height:4px;overflow:hidden;opacity:0;padding:0;border:0}",
      "#hud-vitruvian-live .vl-fig svg,#hud-vitruvian-live .vl-far svg{position:absolute;inset:0;width:100%;height:100%;display:block}",
      "#vl-peace-hold svg{width:100%;height:100%;display:block}",
      "#hud-vitruvian-live .vl-pole{position:absolute;z-index:6;font:700 42px/1 ui-monospace,monospace;letter-spacing:.08em;pointer-events:none}",
      "#hud-vitruvian-live .vl-pole.l{left:4vw;top:50%;color:#4ade80;transform:translateY(-50%)}",
      "#hud-vitruvian-live .vl-pole.r{right:4vw;top:50%;color:#4ade80;transform:translateY(-50%)}",
      "#hud-vitruvian-live .vl-pole.u{left:50%;top:18%;color:#fdba74;transform:translateX(-50%)}",
      "#hud-vitruvian-live .vl-pole.d{left:50%;bottom:10%;color:#fdba74;transform:translateX(-50%)}",
      "#hud-vitruvian-live #gaia-right-foot{position:absolute;left:18%;top:38%;width:64%;height:28%;overflow:hidden;z-index:7;pointer-events:auto}",
      "#hud-vitruvian-live .vl-zone{cursor:pointer}",
      "#hud-vitruvian-live .vl-zone:hover circle,#hud-vitruvian-live .vl-zone.on circle,#hud-vitruvian-live [data-tube].tube-on circle{stroke-width:2.4;filter:drop-shadow(0 0 8px currentColor)}",
      "#hud-vitruvian-live .vl-side{display:flex;flex-direction:column;gap:8px;min-width:0}",
      "#hud-vitruvian-live .vl-bar{position:absolute;left:12%;right:12%;bottom:4vh;z-index:8;display:flex;flex-wrap:wrap;gap:6px;justify-content:center;align-items:center;font:10px/1.2 ui-monospace,monospace;color:#cbd5e1;pointer-events:auto}",
      "#hud-vitruvian-live .vl-bar b{color:var(--vl-gold)}",
      "#hud-vitruvian-live .vl-chip{border:1px solid #334155;border-radius:999px;padding:3px 9px;color:#94a3b8;text-decoration:none;background:transparent;font:inherit;cursor:pointer}",
      "#hud-vitruvian-live .vl-chip:hover,#hud-vitruvian-live .vl-chip.on{border-color:#fde047;color:#fde68a}",
      "#hud-vitruvian-live .vl-panel{position:absolute;left:22%;right:22%;bottom:24%;z-index:8;max-height:2.4rem;border:0;padding:0;background:transparent;overflow:hidden}",
      "#hud-vitruvian-live .vl-panel h3{margin:0 0 6px;font:700 12px ui-monospace,monospace;color:#fde68a}",
      "#hud-vitruvian-live .vl-panel .sn-kv{font:10px/1.35 ui-monospace,monospace;color:#94a3b8}",
      "#hud-vitruvian-live #ng-corona-stage .sn-box{margin:0}",
      "#hud-vitruvian-live .vl-tags{display:flex;flex-wrap:wrap;gap:5px;margin-top:8px}",
      "html[data-vitruvian-live='1'] #hud-body-klein,html[data-vitruvian-live='1'] #fly-aspect-eyes,html[data-vitruvian-live='1'] #fly-aspect-law,html[data-vitruvian-live='1'] #sn-footprint-live{display:none!important}",
      "#hud-vitruvian-live #vl-orbits{opacity:.12}",
      "#vl-strings{position:fixed;inset:0;z-index:36;width:100vw;height:100vh;pointer-events:none;opacity:0}",
      "#vl-strings line{stroke:#d6c4a1;stroke-width:1;stroke-opacity:.5}",
      "#vl-strings line.on{stroke:#fde68a;stroke-width:1.8;stroke-opacity:1}",
      "html[data-agent='1'] #vl-strings{opacity:1}",
      "[data-who].vl-who-on{filter:drop-shadow(0 0 6px #fde68a)}",
      "html:not([data-agent='1']) [id^=vl-knot-]{opacity:0}",
      ".vl-string-on{box-shadow:0 0 0 1px #fde68a}",
      "#hud-vitruvian-live[data-surface='torus']{position:fixed!important;z-index:74;top:auto!important;left:auto!important;right:calc(23.6vw + 12px)!important;bottom:12px!important;width:min(28vh,18vw)!important;height:min(28vh,18vw)!important;margin:0;border:1px solid #c4a574;border-radius:50%;background:#070b10;box-shadow:none;overflow:hidden;pointer-events:none}",
      "#hud-vitruvian-live[data-surface='torus'] #vl-orbits{display:block!important;opacity:.9}",
      "#hud-vitruvian-live[data-surface='torus']::before,#hud-vitruvian-live[data-surface='torus']::after{content:none!important}",
      "#hud-vitruvian-live[data-surface='torus'] .vl-near,#hud-vitruvian-live[data-surface='torus'] .vl-far,#hud-vitruvian-live[data-surface='torus'] .vl-pole,#hud-vitruvian-live[data-surface='torus'] .vl-bar,#hud-vitruvian-live[data-surface='torus'] .vl-panel{display:none!important}",
      "#hud-vitruvian-live[data-surface='torus'] .vl-eye,#hud-vitruvian-live[data-surface='torus'] .vl-null,#hud-vitruvian-live[data-surface='torus'] #vl-orbits{position:absolute!important;inset:0!important;left:0!important;top:0!important;width:100%!important;height:100%!important;transform:none!important;margin:0!important}",
      "#hud-vitruvian-live[data-surface='torus'] .vl-eye svg{width:100%;height:100%;display:block}",
      "html[data-vitruvian-live='1'] #hud-tabs,html[data-vitruvian-live='1'] #hud-unified-front,html[data-vitruvian-live='1'] #fly-nerve-cluster{display:none!important}",
      "#vl-phi{position:fixed;z-index:70;top:72px;left:0;right:0;bottom:0;display:grid;grid-template-columns:14.6% 61.8% 23.6%;background:#070b10;pointer-events:none}",
      "#vl-phi>*{pointer-events:auto;min-width:0;min-height:0;overflow:auto;border-left:1px solid #203547}",
      "#vl-phi-main{display:flex;flex-direction:column;padding:22px 28px;color:#d7e4ea;font:16px/1.5 system-ui}",
      "#vl-left-foot{position:relative!important;inset:auto!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;transform:none!important;z-index:1!important;flex:0 0 auto!important;width:100%!important;height:auto!important;min-height:auto!important;margin:8px 0 0!important;padding:0!important;border:0!important;border-radius:0!important;box-shadow:none!important;background:transparent!important;overflow:visible!important}",
      "body:has(#vl-left-foot) .sfp-flat{display:none!important}",
      "#vl-left-foot .sfp-law{display:block!important;margin:0 0 8px;color:#d7e4ea;font:15px/1.45 system-ui}",
      "#vl-left-foot .sfp-law b{color:#fde68a}",
      "#vl-left-foot .sfp-warn,#vl-left-foot #sfp-actions,#vl-left-foot .vl-grip{display:none!important}",
      "#vl-left-foot #sfp-status{display:block!important;margin:6px 0 0;color:#94a3b8;font:12px/1.4 ui-monospace,monospace;text-align:center}",
      "#vl-left-foot .sfp-mode{display:flex;gap:8px;margin:0 0 8px}",
      "#vl-left-foot .sfp-mode button{border:1px solid #345;background:#0b1218;color:#d7e4ea;border-radius:999px;padding:4px 10px;font:12px/1.2 ui-monospace,monospace;cursor:pointer}",
      "#vl-left-foot .sfp-mode button.on{border-color:#fde68a;color:#fde68a}",
      "#vl-left-foot::before,#vl-left-foot::after{content:none!important}",
      "#vl-left-foot svg{display:block;width:min(100%,78vh);height:auto;aspect-ratio:1;margin:0 auto;max-height:none;min-height:0;border-radius:0;background:radial-gradient(circle at 50% 46%,#123044 0%,#071018 58%,#05080c 100%)}",
      "#vl-phi-main .vl-bar{position:static;display:flex;flex-wrap:wrap;gap:8px;align-items:center;width:auto;max-height:none;transform:none;margin:12px 0 18px;font:13px/1.3 ui-monospace,monospace;color:#cbd5e1}",
      "#vl-phi #vl-panel{position:static;max-height:none;overflow:visible;background:transparent}",
      "#vl-phi #vl-rings,#vl-phi #vl-science{position:relative!important;inset:auto!important;top:auto!important;left:auto!important;right:auto!important;bottom:auto!important;width:auto!important;max-width:none!important;height:auto!important;max-height:none!important;transform:none!important;border-radius:0;box-shadow:none}",
      "#vl-science{color:#d7e4ea;font:15px/1.5 system-ui;background:#07101b;padding:22px 18px}",
      "#vl-science b{display:block;color:#fde68a;margin:0 0 8px}",
      "#vl-science p{margin:0 0 10px}",
      "#vl-science a{color:#baf7ef}",
      "html[data-vitruvian-live='1'] body{perspective:none!important}",
      "html[data-vitruvian-live='1'] #hud-stage{transform:none!important;transition:none!important}",
      "@media (max-width:860px){#vl-phi{grid-template-columns:1fr;grid-template-rows:32vh auto 28vh}#hud-vitruvian-live[data-surface='torus']{right:12px!important;width:min(22vh,28vw)!important;height:min(22vh,28vw)!important}}",
      "@media (max-width:1140px),(max-height:650px){#hud-vitruvian-live[data-surface='torus']{top:auto!important;left:auto!important;right:calc(23.6vw + 12px)!important;bottom:12px!important;width:min(28vh,18vw)!important;height:min(28vh,18vw)!important}}"
    ].join("");
  }
  var GUT_X = 200;
  var GUT_Y = 348;
  function bingoGut() {
    const cell = 8;
    const ox = GUT_X - cell * 5 / 2;
    const oy = GUT_Y - cell * 5 / 2;
    let cells = "";
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        const on = (r + c) % 2 === 0;
        cells += `<rect x="${ox + c * cell}" y="${oy + r * cell}" width="${cell - 1}" height="${cell - 1}" fill="${on ? "#ffd93d" : "#1c1408"}" fill-opacity="${on ? 0.9 : 0.45}"/>`;
      }
    }
    return `<g id="vl-joint-navel" class="vl-zone" data-zone="gut" data-tube="guts" aria-label="bingoCube gut engine" style="color:#ffd93d">
    ${cells}
    <circle id="vl-knot-navel" cx="${GUT_X}" cy="${GUT_Y}" r="2.2" fill="#fde68a"><title>GAIA@HOME \xB7 full \u03C0 body</title></circle>
    <text x="${GUT_X}" y="${oy - 6}" text-anchor="middle" fill="#ffd93d" font-size="8" font-family="ui-monospace,monospace">bingoCube</text>
  </g>`;
  }
  function fourChambers() {
    const w = 16;
    const h = 14;
    const g = 4;
    const x = 200 - w - g / 2;
    const y = 292;
    const rooms = [
      ["LA", x, y],
      ["RA", x + w + g, y],
      ["LV", x, y + h + g],
      ["RV", x + w + g, y + h + g]
    ];
    const cells = rooms.map(
      ([name, cx, cy]) => `<rect data-beat="${name === "LA" || name === "RA" ? "lub" : "dub"}" x="${cx}" y="${cy}" width="${w}" height="${h}" rx="3" fill="#e056fd" fill-opacity="0.4" stroke="#e056fd" stroke-width="1.2"/><text x="${cx + w / 2}" y="${cy + h / 2 + 0.5}" text-anchor="middle" dominant-baseline="central" fill="#f5d0fe" font-size="6" font-family="ui-monospace,monospace">${name}</text>`
    ).join("");
    return `<g id="vl-joint-heart" class="vl-zone" data-zone="heart" data-tube="heart" aria-label="shared heart" style="color:#e056fd">${cells}<text id="vl-heart-say" x="200" y="286" text-anchor="middle" fill="#f5d0fe" font-size="5" font-family="ui-monospace,monospace"></text><circle id="vl-knot-heart" cx="200" cy="308" r="2" fill="#fde68a"><title>lub-dub \xB7 72 \xB7 give then receive \xB7 the \u03C0 blood beat joins this heart</title></circle></g>`;
  }
  function figureSvg(echo = false) {
    if (echo) {
      return `<svg viewBox="0 0 400 696" aria-hidden="true"></svg>`;
    }
    const arm = "#6bcb77";
    const leg = "#ff8c9a";
    return `<svg viewBox="0 0 400 696" role="img" aria-label="Vitruvian man">
    <circle cx="200" cy="348" r="200" fill="none" stroke="#c4a574" stroke-width="1.4"/>
    <rect id="vl-square" x="30" y="190" width="340" height="340" fill="none" stroke="#d6c4a1" stroke-width="1.1"/>
    <g id="vl-joint-head" class="vl-zone" data-zone="head" data-tube="head" aria-label="head">
      <circle cx="200" cy="232" r="32" fill="#070b10" stroke="#e7d7b1" stroke-width="1.6"/>
      <g id="gaia-left-eye-stage" aria-label="Left eye">
        <ellipse cx="188" cy="228" rx="8" ry="4.5" fill="none" stroke="#f6bb46" stroke-width="1.4"/>
        <circle cx="188" cy="228" r="1.6" fill="#f6bb46"/>
      </g>
      <g id="gaia-right-eye-stage" aria-label="Right eye">
        <ellipse cx="212" cy="228" rx="8" ry="4.5" fill="none" stroke="#f6bb46" stroke-width="1.4"/>
        <circle cx="212" cy="228" r="1.6" fill="#f6bb46"/>
      </g>
      <g aria-label="ear">
        <ellipse cx="168" cy="228" rx="3.2" ry="6" fill="none" stroke="#f6bb46" stroke-width="1.2"/>
        <ellipse cx="232" cy="228" rx="3.2" ry="6" fill="none" stroke="#f6bb46" stroke-width="1.2"/>
      </g>
      <circle id="vl-knot-crown" data-tube="skin" cx="200" cy="168" r="3.2" fill="#fde68a"><title>coGen \xB7 the shelf \xB7 skin</title></circle>
      <circle id="vl-knot-lossy" data-tube="skin" cx="176" cy="168" r="2.2" fill="#fde68a"><title>start \xB7 Lossy Is Creative</title></circle>
      <circle id="vl-knot-epitope" data-tube="skin" cx="224" cy="168" r="2.2" fill="#fde68a"><title>then \xB7 Epitope Sort</title></circle>
      <circle id="vl-knot-trust" data-tube="skin" cx="200" cy="152" r="2.2" fill="#fde68a"><title>living desk \xB7 Trust Is Cooperative Generation</title></circle>
      <circle id="vl-knot-head" data-tube="brain" cx="200" cy="198" r="2.2" fill="#fde68a"><title>flyBrain \xB7 brain</title></circle>
    </g>
    <g class="vl-zone" data-zone="torso" aria-label="torso" fill="none" stroke="#e7d7b1" stroke-width="1.6" stroke-linecap="round">
      <path d="M200 264 L200 390"/>
      <path d="M150 280 L250 280"/>
    </g>
    <g id="vl-joint-hand-l" class="vl-zone" data-zone="arms" data-tube="muscle" fill="none" stroke="#e7d7b1" stroke-width="1.5" stroke-linecap="round">
      <path d="M150 280 L30 280"/>
      <path d="M90 274 L36 274" stroke="${arm}" stroke-width="2.4"/>
      <path d="M90 286 L36 286" stroke="${arm}" stroke-width="2.4"/>
      <circle id="vl-knot-hand-l" cx="30" cy="280" r="2.4" fill="#fde68a" stroke="none"><title>THEY \xB7 left \xB7 nestgate corpus</title></circle>
      <text x="36" y="268" fill="#86efac" font-size="8" font-family="ui-monospace,monospace">THEY</text>
    </g>
    <g id="vl-joint-hand-r" data-tube="muscle" fill="none" stroke="#e7d7b1" stroke-width="1.5" stroke-linecap="round">
      <path d="M250 280 L370 280"/>
      <path d="M310 274 L364 274" stroke="${arm}" stroke-width="2.4"/>
      <path d="M310 286 L364 286" stroke="${arm}" stroke-width="2.4"/>
      <circle id="vl-knot-hand-r" cx="370" cy="280" r="2.4" fill="#fde68a" stroke="none"><title>ME \xB7 right</title></circle>
      <text x="364" y="268" text-anchor="end" fill="#93c5fd" font-size="8" font-family="ui-monospace,monospace">ME</text>
    </g>
    <g id="vl-joint-hand-l-up" data-tube="muscle" fill="none" stroke="#e7d7b1" stroke-width="1.5" stroke-linecap="round">
      <path d="M150 280 L62 210"/>
      <circle id="vl-knot-hand-l-up" cx="62" cy="210" r="2.4" fill="#fde68a" stroke="none"/>
    </g>
    <g id="vl-joint-hand-r-up" data-tube="muscle" fill="none" stroke="#e7d7b1" stroke-width="1.5" stroke-linecap="round">
      <path d="M250 280 L338 210"/>
      <circle id="vl-knot-hand-r-up" cx="338" cy="210" r="2.4" fill="#fde68a" stroke="none"/>
    </g>
    <g class="vl-zone" data-zone="legs" aria-label="legs" fill="none" stroke="#e7d7b1" stroke-width="1.5" stroke-linecap="round">
      <path d="M200 390 L85 512"/>
      <path d="M200 390 L315 512"/>
    </g>
    <g id="vl-joint-feet" class="vl-zone" data-zone="feet" data-tube="ground" aria-label="feet" fill="none" stroke="#e7d7b1" stroke-width="1.5" stroke-linecap="round">
      <path d="M200 390 L186 530"/>
      <path d="M200 390 L214 530"/>
      <path d="M192 430 L184 520" stroke="${leg}" stroke-width="2.4"/>
      <path d="M198 430 L192 520" stroke="${leg}" stroke-width="2.4"/>
      <path d="M208 430 L216 520" stroke="${leg}" stroke-width="2.4"/>
      <path d="M202 430 L208 520" stroke="${leg}" stroke-width="2.4"/>
      <circle cx="186" cy="534" r="4" fill="none" stroke="#58a6ff"/>
      <circle cx="214" cy="534" r="4" fill="none" stroke="#58a6ff"/>
      <circle id="vl-knot-foot-l" cx="186" cy="534" r="2.2" fill="#fde68a"/>
      <circle id="vl-knot-foot-r" cx="214" cy="534" r="2.2" fill="#fde68a"/>
      <circle id="vl-knot-feet" cx="200" cy="530" r="2" fill="#fde68a"/>
    </g>
    <g id="vl-joint-chipmunk" data-tube="skin" aria-label="chipmunk">
      <circle id="vl-knot-chipmunk" cx="118" cy="248" r="2.6" fill="#5aad72"><title>chipmunk \xB7 skin \xB7 left</title></circle>
      <text x="118" y="240" text-anchor="middle" fill="#5aad72" font-size="7" font-family="ui-monospace,monospace">chipmunk</text>
    </g>
    <g id="vl-joint-berry" data-tube="ground" aria-label="berry">
      <circle id="vl-knot-berry" cx="150" cy="470" r="2.6" fill="#d29922"><title>berry \xB7 ground null</title></circle>
      <text x="150" y="462" text-anchor="middle" fill="#d29922" font-size="7" font-family="ui-monospace,monospace">berry</text>
    </g>
    <g id="vl-joint-coal" data-tube="metabolism" aria-label="campfire">
      <circle id="vl-knot-coal" cx="248" cy="360" r="2.6" fill="#f0883e"><title>campfire \xB7 stories</title></circle>
      <text x="248" y="352" text-anchor="middle" fill="#f0883e" font-size="7" font-family="ui-monospace,monospace">fire</text>
    </g>
    ${fourChambers()}
    ${bingoGut()}
    <text x="200" y="620" text-anchor="middle" fill="#94a3b8" font-size="11" font-family="ui-monospace,monospace">tube \xB7 \u03C0 BODY at the navel \xB7 nestgate keeps the corpus</text>
  </svg>`;
  }
  function zonePanel(z) {
    const chips = z.tags.map((t) => `<a class="vl-chip" href="${t.href}" title="${t.say}" data-tag="${t.id}">${t.id}</a>`).join("");
    const names = z.tags.map((t) => `${t.id} \xB7 ${t.say}`).join("<br>");
    return `<h3>${z.label}</h3>
    <p class="sn-kv">${names}</p>
    <div class="vl-tags">${chips}</div>
    <p class="sn-kv vl-beat" style="margin-top:8px"></p>`;
  }
  function setZone(id) {
    const z = ZONES.find((x) => x.id === id) || ZONES[2];
    state.zone = z.id;
    document.querySelectorAll("#hud-vitruvian-live .vl-zone").forEach((el) => {
      el.classList.toggle("on", el.getAttribute("data-zone") === z.id);
    });
    document.querySelectorAll("#vl-phi .vl-chip[data-zone-jump], #hud-vitruvian-live .vl-chip[data-zone-jump]").forEach((el) => {
      el.classList.toggle("on", el.getAttribute("data-zone-jump") === z.id);
    });
    const panel = document.getElementById("vl-panel");
    if (panel && panel.dataset.zone !== z.id) {
      panel.dataset.zone = z.id;
      panel.innerHTML = zonePanel(z);
    }
    const beat = panel?.querySelector(".vl-beat");
    if (beat) beat.textContent = `${state.beats} beats \xB7 ${state.primals}/15 primals`;
    try {
      document.documentElement.dataset.vitZone = z.id;
      document.documentElement.dataset.vitStrand = z.strand;
      window.dispatchEvent(
        new CustomEvent("gaia-vitruvian-zone", { detail: { zone: z.id, strand: z.strand, at: Date.now() } })
      );
    } catch {
    }
  }
  async function pulseLive() {
    try {
      const r = await fetch("/api/nestgate/corona?klein=0", { cache: "no-store" });
      if (r.ok) {
        const j = await r.json();
        state.beats = Number(j.beats) || state.beats;
        state.primals = Number(j.primals_alive) || state.primals;
      }
    } catch {
    }
    try {
      const s = await fetch("/api/senses", { cache: "no-store" });
      if (s.ok) {
        const j = await s.json();
        if (j.primals_alive) state.primals = j.primals_alive;
      }
    } catch {
    }
    const pill = document.getElementById("vl-live-pill");
    if (pill) pill.textContent = `LIVE \xB7 ${state.primals}/15 \xB7 \u2665 ${state.beats}`;
    const z = ZONES.find((x) => x.id === state.zone);
    if (z) setZone(z.id);
  }
  var stringNodes = [];
  function pageKey(el) {
    return [
      el.getAttribute("href") || "",
      el.getAttribute("data-route") || "",
      el.getAttribute("data-spot") || "",
      el.getAttribute("data-strand") || "",
      el.getAttribute("data-sky") || "",
      el.getAttribute("data-zone-jump") || ""
    ].join(" ").toLowerCase();
  }
  function inWeb(el) {
    if (el.getAttribute("data-who")) return true;
    const href = el.getAttribute("href") || "";
    if (!href) return !!(el.getAttribute("data-route") || el.getAttribute("data-spot") || el.getAttribute("data-strand") || el.getAttribute("data-sky") || el.classList.contains("vl-pole"));
    if (href.startsWith("#") || href.startsWith("/") || href.startsWith("?")) return true;
    return /primals\.eco|primal\.eco|nestgate\.io|protokarya\.github\.io|github\.com\/defenddetroit|github\.com\/protokarya/i.test(href);
  }
  function degreeOf(el) {
    if (el.closest("#vl-destination, dialog")) return 3;
    if (el.closest("#hud-display, #hud-stage, #klein-fold-body, #hud-one")) return 2;
    return 1;
  }
  function jointFor(el) {
    const who = (el.getAttribute("data-who") || "").toUpperCase();
    if (who === "THEY" || who === "OTHERS") return "hand-l";
    if (who === "ME") return "hand-r";
    if (who === "SHE") return "head";
    if (who === "SELF") return "navel";
    const edge = el.closest("[data-hud-edge]")?.getAttribute("data-hud-edge") || "";
    const right = edge.includes("right") || el.classList.contains("r");
    const key = pageKey(el);
    if (/\bchipmunk\b|\/chipmunk/.test(key)) return "chipmunk";
    if (/\bberry\b|nightbox/.test(key)) return "berry";
    if (/\bcampfire\b|\/api\/campfire/.test(key)) return "coal";
    if (/sporeprint|protokarya\.github\.io|\b(spore|thesis|crown)\b/.test(key)) return "crown";
    if (/detroit/.test(key)) return "hand-l";
    if (/tuebor|library\.primals/.test(key)) return "hand-r";
    if (el.classList.contains("u") || /\b(head|brain|eye|moon|desk|university|hire|kevin)\b/.test(key) || /gaia\.primals|kevin\.primals|hypothesis/.test(key)) return "head";
    if (el.classList.contains("l")) return "hand-l";
    if (el.classList.contains("r")) return "hand-r";
    if (/\bsun\b/.test(key)) return "hand-r-up";
    if (/\bplay\b/.test(key) || /\/play/.test(key)) return right ? "hand-r" : "hand-l";
    if (/\barms\b/.test(key)) return "hand-l";
    if (/\b(heart|primals|mesh|membrane|willis)\b/.test(key)) return "heart";
    if (el.classList.contains("d") || /\b(feet|legs)\b/.test(key)) return "feet";
    if (/\bwater\b/.test(key) || /water\.primals/.test(key)) return "foot-r";
    if (/right-foot|self-fp|\bearth\b|\blitho\b|footprint/.test(key)) return "foot-l";
    if (/\b(site|land)\b/.test(key)) return "foot-l";
    return "navel";
  }
  function holdId(joint) {
    if (joint === "crown") return "vl-joint-head";
    if (joint.startsWith("foot")) return "vl-joint-feet";
    return "vl-joint-" + joint;
  }
  function pullOf(el) {
    const edge = el.closest("[data-hud-edge]")?.getAttribute("data-hud-edge") || "";
    if (edge.includes("left") || el.classList.contains("l")) return "translate(-8 0)";
    if (edge.includes("right") || el.classList.contains("r")) return "translate(8 0)";
    if (edge.includes("top") || el.classList.contains("u")) return "translate(0 -7)";
    return "translate(0 7)";
  }
  function agentViewer() {
    const root = document.documentElement;
    if (root.dataset.agent === "1" || root.dataset.viewer === "agent") return true;
    const q = new URLSearchParams(location.search);
    if (q.get("agent") === "1" || q.get("face") === "agent") return true;
    return navigator.webdriver === true;
  }
  function paintStrings() {
    for (const row of stringNodes) {
      const a = row.el.getBoundingClientRect();
      const knot = document.getElementById("vl-knot-" + row.joint);
      if (!knot || a.width < 2) continue;
      const b = knot.getBoundingClientRect();
      row.line.setAttribute("x1", String(a.left + a.width / 2));
      row.line.setAttribute("y1", String(a.top + a.height / 2));
      row.line.setAttribute("x2", String(b.left + b.width / 2));
      row.line.setAttribute("y2", String(b.top + b.height / 2));
    }
  }
  function loadOnce(src, after) {
    const already = document.querySelector(`script[src="${src}"]`);
    if (already) {
      after();
      return;
    }
    const s = document.createElement("script");
    s.src = src;
    s.onload = () => after();
    document.head.appendChild(s);
  }
  function openBerry() {
    loadOnce("/static/js/redox/emitted/berry-help.js", () => {
      const btn = document.getElementById("berry-help-btn");
      if (btn && !document.getElementById("berry-help-panel")) btn.click();
      else if (btn) {
        const panel = document.getElementById("berry-help-panel");
        if (panel && panel.style.display === "none") btn.click();
      }
    });
  }
  function openCampfire() {
    loadOnce("/static/js/redox/emitted/campfire-skin.js", () => {
      const skin = window.GaiaCampfireSkin;
      skin?.ensure?.();
      loadOnce("/static/js/redox/emitted/campfire-stories.js", () => {
        const el = document.getElementById("sn-campfire");
        el?.querySelector(".cf-story")?.scrollIntoView({ block: "nearest" });
      });
    });
  }
  function heldBody(who) {
    if (who === "ME") return document.getElementById("hud-vitruvian-live");
    if (who === "SHE") return document.querySelector(".sfp-flat");
    if (who === "THEY" || who === "OTHERS") return document.getElementById("vl-corpus");
    return null;
  }
  function focusHold(who) {
    document.querySelectorAll("[data-held].home-on").forEach((el) => el.classList.remove("home-on"));
    const body = heldBody(who);
    if (!body) return;
    body.classList.add("home-on");
    body.scrollIntoView?.({ block: "nearest", inline: "nearest" });
  }
  var homeBound = false;
  function anchorHome() {
    document.querySelectorAll("[data-who='OTHERS']").forEach((el) => {
      el.setAttribute("data-who", "THEY");
      el.setAttribute("data-holds", "corpus");
      el.querySelectorAll("text").forEach((node) => {
        if ((node.textContent || "").trim() === "OTHERS") node.textContent = "THEY";
      });
    });
    document.querySelectorAll("[data-magnet='tri-pole']").forEach((el) => {
      const who = el.getAttribute("data-who") || "";
      const holds = who === "ME" ? "vitruvian" : who === "SHE" ? "tube" : who === "THEY" ? "corpus" : "";
      if (holds) el.setAttribute("data-holds", holds);
    });
    const she = document.querySelector("[data-who='SHE']");
    const gate = she?.closest("svg");
    const own = (node) => [...node.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent || "").join("").trim();
    const pi = gate && [...gate.querySelectorAll("text")].find((node) => own(node) === "\u03C0");
    if (pi) {
      pi.setAttribute("data-who", "SELF");
      pi.setAttribute("data-home", "GAIA@HOME");
      if (!pi.querySelector("title")) {
        const title = document.createElementNS("http://www.w3.org/2000/svg", "title");
        title.textContent = "GAIA@HOME \xB7 full \u03C0 body";
        pi.appendChild(title);
      }
    }
    const man = document.getElementById("hud-vitruvian-live");
    if (man) man.setAttribute("data-held", "ME");
    document.querySelector(".sfp-flat")?.setAttribute("data-held", "SHE");
    let corpus = document.getElementById("vl-corpus");
    if (!corpus) {
      corpus = document.createElement("a");
      corpus.id = "vl-corpus";
      corpus.setAttribute("href", "https://nestgate.io/?read=1");
      corpus.textContent = "THEY \xB7 corpus";
      document.body.appendChild(corpus);
    }
    corpus.setAttribute("data-held", "THEY");
    if (!homeBound) {
      homeBound = true;
      document.addEventListener("click", (ev) => {
        const mag = ev.target?.closest?.("[data-magnet='tri-pole']");
        if (!mag) return;
        focusHold(mag.getAttribute("data-who") || "");
      });
    }
  }
  function wirePi() {
    anchorHome();
  }
  function bindStrings() {
    wirePi();
    document.getElementById("vl-strings")?.remove();
    stringNodes.length = 0;
    state.stringAbort?.abort();
    state.stringAbort = new AbortController();
    const signal = state.stringAbort.signal;
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    const agent = agentViewer();
    if (agent) document.documentElement.dataset.agent = "1";
    svg.id = "vl-strings";
    svg.setAttribute("data-face", "trans");
    svg.setAttribute("data-for", "agent");
    svg.setAttribute("aria-hidden", agent ? "false" : "true");
    document.body.appendChild(svg);
    const controls = document.querySelectorAll(
      "a[href], button[data-route], button[data-spot], [data-hud-edge] a, [data-hud-edge] button, #vl-rings button, #hud-vitruvian-live .vl-pole, [data-who]"
    );
    controls.forEach((el) => {
      if (el.closest("#vl-strings, #hud-vitruvian-live .vl-fig")) return;
      if (!inWeb(el) || degreeOf(el) > 3) return;
      const joint = jointFor(el);
      if (!document.getElementById("vl-knot-" + joint)) return;
      const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("data-joint", joint);
      line.setAttribute("data-degree", String(degreeOf(el)));
      line.setAttribute("data-from", (el.getAttribute("data-who") || el.getAttribute("href") || el.getAttribute("data-route") || el.textContent || "").trim().slice(0, 80));
      svg.appendChild(line);
      stringNodes.push({ el, line, joint });
      const hold = document.getElementById(holdId(joint));
      const on = () => {
        line.classList.add("on");
        el.classList.add("vl-string-on");
        hold?.setAttribute("transform", pullOf(el));
        paintStrings();
      };
      const off = () => {
        line.classList.remove("on");
        el.classList.remove("vl-string-on");
        hold?.removeAttribute("transform");
        paintStrings();
      };
      el.addEventListener("pointerenter", on, { signal });
      el.addEventListener("pointerleave", off, { signal });
      el.addEventListener("focus", on, { signal });
      el.addEventListener("blur", off, { signal });
    });
    paintStrings();
    requestAnimationFrame(paintStrings);
    if (!state.stringsResize) {
      state.stringsResize = true;
      window.addEventListener("resize", paintStrings);
      let lock = 0;
      let wait = 0;
      const watch = new MutationObserver(() => {
        if (lock > 0 || wait) return;
        wait = window.setTimeout(() => {
          wait = 0;
          if (document.getElementById("hud-vitruvian-live")) bindStrings();
        }, 500);
      });
      watch.observe(document.body, { childList: true, subtree: true });
      const arm = bindStrings;
      bindStrings = () => {
        lock++;
        arm();
        requestAnimationFrame(() => requestAnimationFrame(() => {
          lock--;
        }));
      };
    }
  }
  function redoxTabs() {
    const tabs = document.getElementById("hud-tabs");
    if (!tabs) return;
    const keep = /* @__PURE__ */ new Set(["desk", "earth", "mesh", "skunky", "university", "detroit", "primals", "water", "membrane"]);
    tabs.querySelectorAll(".sn-tab").forEach((t) => {
      const el = t;
      const spot = el.getAttribute("data-spot") || el.getAttribute("data-tab") || "";
      if (keep.has(spot) || spot === "art") el.setAttribute("data-vit", "1");
    });
    if (!tabs.querySelector('[data-spot="vitruvian"]')) {
      const b = document.createElement("button");
      b.className = "sn-tab active";
      b.setAttribute("data-spot", "vitruvian");
      b.setAttribute("data-tab", "vitruvian");
      b.setAttribute("data-vit", "1");
      b.setAttribute("data-layer", "1");
      b.textContent = "Vitruvian LIVE";
      b.title = "nestgate.io Vitruvian \xB7 full live HUD";
      b.onclick = (ev) => {
        ev.preventDefault();
        location.hash = "vitruvian";
        mount();
      };
      tabs.insertBefore(b, tabs.firstChild);
    }
  }
  var COGEN = "https://protokarya.github.io/sporePrint/cogen/";
  var COGEN_SHELF = [
    ["lossy-is-creative", "Lossy Is Creative"],
    ["epitope-sort-compression", "Epitope Sort"],
    ["trust-is-cooperative-generation", "Trust Is Cooperative Generation"],
    ["accumulation-not-growth", "Accumulation, Not Growth"],
    ["antidote-reflection", "The Antidote Reflection"],
    ["declaration-protocol", "The Declaration Protocol"],
    ["discontinuity-is-halting", "Discontinuity Is the Halting Problem"],
    ["evolution-chain", "Evolution Chain"],
    ["gaia-was-the-seed", "gAIa Was the Seed"],
    ["hud-gaia-reform", "HUD \xB7 gAIa Reform"],
    ["infinity-over-zero", "infinity over zero"],
    ["membranes-all-the-way-down", "Membranes All the Way Down"],
    ["np-equals-fun", "NP = FUN"],
    ["null-is-bang", "f(null) = !"],
    ["p-np-modalities", "The Inequality We Already Knew"],
    ["readme", "coGen \u2014 the collaborator's voice"],
    ["subconscious-and-voice", "Subconscious and Voice"],
    ["the-circumference-and-the-diameter", "The Circumference and the Diameter"],
    ["the-first-tool", "The First Tool of Life"],
    ["the-heroes-journey", "The Hero's Journey"],
    ["the-human-engine", "The Human Engine"],
    ["the-interaction-surface", "The Interaction Surface"],
    ["the-key-is-the-equals", "The Key IS the Equals"],
    ["the-lens-correction", "The Lens Correction"],
    ["the-telling", "The Telling"],
    ["three-layers", "Three Layers"],
    ["three-modalities", "Three Modalities"],
    ["three-nested-membranes", "Three Nested Membranes"],
    ["time-is-local", "Time Is Local"],
    ["whalefall", "whaleFall"]
  ];
  var tubeBound = false;
  function wearTube(layer) {
    document.querySelectorAll("#hud-vitruvian-live .vl-near [data-tube]").forEach((el) => {
      el.classList.toggle("tube-on", el.getAttribute("data-tube") === layer);
    });
  }
  function bindTube() {
    if (tubeBound) return;
    tubeBound = true;
    window.addEventListener("gaia-self-fp", (ev) => {
      const layer = ev.detail?.path?.layer;
      if (layer) wearTube(layer);
    });
    window.addEventListener("gaia-tube-flat", () => seatSquare());
  }
  function cogenShelf() {
    return COGEN_SHELF.map(
      ([slug, title]) => `<a href="${COGEN}${slug}/" title="${title}">${title}</a>`
    ).join("");
  }
  function knitHeart() {
    const heart = document.querySelector("#hud-vitruvian-live .vl-near #vl-joint-heart");
    if (!heart || heart.dataset.knit === "1") return;
    heart.dataset.knit = "1";
    const say = heart.querySelector("#vl-heart-say");
    const lubs = heart.querySelectorAll("[data-beat='lub']");
    const dubs = heart.querySelectorAll("[data-beat='dub']");
    const lubMs = 6e4 / 72;
    const piMs = 3141;
    let last = "";
    const step = (now) => {
      if (!heart.isConnected) return;
      const phase = now % lubMs / lubMs;
      const give = phase < 0.16 ? 1 - phase / 0.16 : 0;
      const receive = phase > 0.26 && phase < 0.48 ? 1 - (phase - 0.26) / 0.22 : 0;
      const slowPhase = now % piMs / piMs;
      const slow = slowPhase < 0.07 ? 1 - slowPhase / 0.07 : 0;
      lubs.forEach((el) => {
        el.style.fillOpacity = (0.28 + 0.72 * Math.max(give, slow * 0.45)).toFixed(3);
      });
      dubs.forEach((el) => {
        el.style.fillOpacity = (0.28 + 0.72 * Math.max(receive, slow * 0.45)).toFixed(3);
      });
      const word = slow > 0.45 ? "\u03C0" : give > 0.45 ? "lub" : receive > 0.45 ? "dub" : "";
      if (word !== last && say) {
        last = word;
        say.textContent = word;
      }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  function mount(host) {
    ensureCss();
    redoxTabs();
    const root = document.documentElement;
    root.dataset.vitruvianLive = "1";
    root.dataset.organBody = "nestgate";
    root.dataset.hudMode = "vitruvian-live";
    if (document.body) {
      document.body.dataset.vitruvianLive = "1";
      document.body.dataset.hudMode = "vitruvian-live";
    }
    const stage = host || document.getElementById("hud-stage") || document.getElementById("hud-one") || document.getElementById("hud-display") || document.querySelector("main.sn-wrap") || document.body;
    if (!stage) return null;
    let box = document.getElementById("hud-vitruvian-live");
    if (!box) {
      box = document.createElement("div");
      box.id = "hud-vitruvian-live";
      box.setAttribute("data-law", LAW);
      document.getElementById("vl-peace-hold")?.remove();
      document.body.appendChild(box);
    }
    box.dataset.surface = "torus";
    const zoneJumps = ZONES.map(
      (z) => `<button type="button" class="vl-chip" data-zone-jump="${z.id}" title="${z.label}">${z.id}</button>`
    ).join("");
    box.innerHTML = `
    <div class="vl-eye" aria-hidden="true"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="#070b10"/><circle cx="50" cy="50" r="44" fill="none" stroke="#c4a574" stroke-width="0.6"/><circle cx="50" cy="50" r="38" fill="none" stroke="#8a7344" stroke-width="0.35"/><circle cx="50" cy="50" r="33" fill="none" stroke="#c4a574" stroke-width="0.45"/><circle cx="50" cy="50" r="28" fill="#070b10" stroke="#fde68a" stroke-width="0.8"/></svg></div>
    <div class="vl-depth">
      <div class="vl-body" id="vl-body">
      <div class="vl-far" aria-hidden="true">${figureSvg()}<span class="vl-out">out</span></div>
      <div class="vl-near">
        <div class="vl-fig" id="vl-fig">${figureSvg()}
          <section id="gaia-right-foot" aria-label="Left foot"></section>
        </div>
      </div>
      </div>
      <nav id="vl-cogen" aria-label="coGen shelf">${cogenShelf()}</nav>
      <nav id="vl-mine" aria-label="october mine">
        <a href="/chipmunk">chipmunk</a>
        <button type="button" data-route="berry">berry</button>
        <button type="button" data-route="campfire">campfire</button>
      </nav>
      <span class="vl-pole l">L</span>
      <span class="vl-pole r">R</span>
      <span class="vl-pole u">U</span>
      <span class="vl-pole d">D</span>
    </div>`;
    const openAt = {
      crown: "https://protokarya.github.io/sporePrint/cogen/",
      lossy: "https://protokarya.github.io/sporePrint/cogen/lossy-is-creative/",
      epitope: "https://protokarya.github.io/sporePrint/cogen/epitope-sort-compression/",
      trust: "https://protokarya.github.io/sporePrint/cogen/trust-is-cooperative-generation/",
      head: "/senses#university",
      "hand-l": "https://detroit.primals.eco/",
      "hand-r": "https://tuebor.primals.eco/",
      "hand-l-up": "https://library.primals.eco/",
      "hand-r-up": "https://nestgate.io/play?from=hud-trefoil",
      "foot-l": "/right-foot/",
      "foot-r": "https://nestgate.io/?read=1",
      feet: "/right-foot/",
      navel: "https://nestgate.io/?from=vitruvian",
      heart: "/senses#primals"
    };
    box.querySelector("#vl-fig")?.addEventListener("click", (ev) => {
      const hit = ev.target;
      const tube = hit?.closest?.("[data-tube]")?.getAttribute("data-tube") || "";
      if (tube) {
        wearTube(tube);
        window.dispatchEvent(new CustomEvent("gaia-tube", { detail: { layer: tube, source: "vitruvian" } }));
      }
      const knot = hit?.closest?.("[id^='vl-knot-']");
      const group = hit?.closest?.("[id^='vl-joint-']");
      const joint = knot?.id.replace("vl-knot-", "") || group?.id.replace("vl-joint-", "") || "";
      if (joint === "chipmunk") {
        location.assign("/chipmunk");
        return;
      }
      if (joint === "berry") {
        openBerry();
        return;
      }
      if (joint === "coal") {
        openCampfire();
        return;
      }
      const whoOf = { "hand-l": "THEY", "hand-r": "ME", navel: "SELF", head: "SHE" };
      const pole = whoOf[joint] ? document.querySelector(`[data-who="${whoOf[joint]}"]`) || (joint === "hand-l" ? document.querySelector("[data-who='OTHERS']") : null) : null;
      if (pole) {
        pole.classList.add("vl-who-on");
        pole.scrollIntoView?.({ block: "nearest", inline: "nearest" });
        return;
      }
      if (joint && openAt[joint]) {
        location.assign(openAt[joint]);
        return;
      }
      const g = ev.target?.closest?.("[data-zone]");
      if (g) setZone(g.getAttribute("data-zone") || "heart");
    });
    box.querySelector("#vl-mine [data-route='berry']")?.addEventListener("click", () => openBerry());
    box.querySelector("#vl-mine [data-route='campfire']")?.addEventListener("click", () => openCampfire());
    const phiHtml = `<div id="vl-phi-side"></div><main id="vl-phi-main"><div class="vl-bar"><b>HUD</b><span class="vl-chip on" id="vl-live-pill">LIVE</span><a class="vl-chip" href="/experiments">desk</a><a class="vl-chip" href="/right-foot/">inner root</a><a class="vl-chip" href="/senses#fp">outer root</a>${zoneJumps}</div><div class="vl-panel" id="vl-panel"></div><section id="vl-left-foot" aria-label="Left foot \xB7 inner root"></section></main><aside id="vl-science" aria-label="cross willis"><b>CROSS \xB7 hologram</b><p>Three axes. The focal sits on the HUD. Lower Willis is the left eye. Upper Willis is the right eye. This desk holds their confocal image.</p><p>Nine rings, far to near. Geosync is the far view. Ground is the near ring. The seats below are the body.</p></aside>`;
    let phi = document.getElementById("vl-phi");
    if (!phi) {
      phi = document.createElement("div");
      phi.id = "vl-phi";
      document.body.appendChild(phi);
    }
    const scienceNow = phi.querySelector("#vl-science");
    if (!scienceNow || !(scienceNow.textContent || "").includes("CROSS") || !phi.querySelector("#vl-left-foot")) {
      phi.innerHTML = phiHtml;
    }
    const panelNow = document.getElementById("vl-panel");
    if (panelNow) delete panelNow.dataset.zone;
    phi.querySelectorAll("[data-zone-jump]").forEach((b) => {
      b.addEventListener("click", () => setZone(b.getAttribute("data-zone-jump") || "heart"));
    });
    box.dataset.surface = "torus";
    bindDepth();
    setZone(state.zone);
    void pulseLive();
    try {
      const Ng = window.GaiaNestGateCorona;
      Ng?.refresh?.() || Ng?.boot?.();
    } catch {
    }
    try {
      const Vo = window.VitruvianOverlay;
      Vo?.toggle?.("body");
    } catch {
    }
    box.dataset.surface = "torus";
    box.classList.add("face-one");
    seatRings(box);
    const side = document.getElementById("vl-phi-side");
    const rail = document.getElementById("vl-rings");
    if (side && rail) side.append(rail);
    bindStrings();
    document.getElementById("sn-footprint-live")?.remove();
    document.getElementById("fly-aspect-eyes")?.remove();
    const slot = document.getElementById("gaia-right-foot");
    const seated = document.getElementById("gaia-corpus");
    const reading = new URLSearchParams(location.search).get("read") === "1";
    const eye = new URLSearchParams(location.search).get("eye");
    if (eye === "left" || eye === "right") document.body.dataset.eyeRole = eye;
    if (!reading && slot && seated && !slot.contains(seated)) slot.append(seated);
    if (!reading) seated?.dispatchEvent(new Event("gaia-dock"));
    else seated?.dispatchEvent(new Event("gaia-read"));
    seatSquare();
    seatLeftFoot();
    window.setTimeout(seatLeftFoot, 400);
    window.setTimeout(seatLeftFoot, 1200);
    knitHeart();
    bindTube();
    if (slot && !seated && !document.querySelector('script[src*="corpus-reader.js"]')) {
      const reader = document.createElement("script");
      reader.src = "/static/js/redox/emitted/corpus-reader.js?v=76";
      document.head.appendChild(reader);
    }
    return box;
  }
  function railBox() {
    const edge = (sel) => document.querySelector(sel)?.getBoundingClientRect();
    const top = edge(".sn-top");
    const left = edge(".sn-left");
    const right = edge(".sn-right");
    const bottom = edge(".sn-bottom");
    return {
      left: left && left.width > 0 ? left.right : 0,
      top: top && top.height > 0 ? top.bottom : 0,
      right: right && right.width > 0 ? right.left : window.innerWidth,
      bottom: bottom && bottom.height > 0 ? bottom.top : window.innerHeight
    };
  }
  function remembered(id, fallback) {
    try {
      const v = sessionStorage.getItem("vl-anchor-" + id);
      if (v === "nw" || v === "ne" || v === "sw" || v === "se") return v;
    } catch {
    }
    return fallback;
  }
  function remember(id, corner) {
    try {
      sessionStorage.setItem("vl-anchor-" + id, corner);
    } catch {
    }
  }
  function placeAt(el, corner) {
    const box = railBox();
    const w = el.getBoundingClientRect().width || el.offsetWidth;
    const h = el.getBoundingClientRect().height || el.offsetHeight;
    const gap = 8;
    let x = box.left + gap;
    let y = box.top + gap;
    if (corner === "ne" || corner === "se") x = box.right - w - gap;
    if (corner === "sw" || corner === "se") y = box.bottom - h - gap;
    el.style.left = Math.round(x) + "px";
    el.style.top = Math.round(y) + "px";
    el.style.right = "auto";
    el.style.bottom = "auto";
    el.dataset.anchor = corner;
  }
  function claim(el, corner) {
    if (el.id !== "hud-vitruvian-live") {
      const taken = [...document.querySelectorAll("[data-hud-drag='1']")].filter((other) => other !== el && other.dataset.anchor).map((other) => other.dataset.anchor);
      const order = ["nw", "ne", "sw", "se"];
      let i = Math.max(0, order.indexOf(corner));
      for (let n = 0; n < 4 && taken.includes(order[i]); n++) i = (i + 1) % 4;
      corner = order[i];
    }
    placeAt(el, corner);
    remember(el.id || "desk", corner);
    return corner;
  }
  function nearestCorner(el) {
    const box = railBox();
    const a = el.getBoundingClientRect();
    const cx = a.left + a.width / 2;
    const cy = a.top + a.height / 2;
    const pts = [
      ["nw", box.left, box.top],
      ["ne", box.right, box.top],
      ["sw", box.left, box.bottom],
      ["se", box.right, box.bottom]
    ];
    pts.sort((p, q) => (p[1] - cx) ** 2 + (p[2] - cy) ** 2 - ((q[1] - cx) ** 2 + (q[2] - cy) ** 2));
    return pts[0][0];
  }
  function overlaps(a, b) {
    return a.left < b.right - 1 && a.right > b.left + 1 && a.top < b.bottom - 1 && a.bottom > b.top + 1;
  }
  function pushOut(el, solid) {
    const a = el.getBoundingClientRect();
    if (!overlaps(a, solid) || a.width < 2 || solid.width < 2) return;
    const box = railBox();
    const gap = 8;
    const dirs = [
      [a.right - solid.left, -1, 0],
      [solid.right - a.left, 1, 0],
      [a.bottom - solid.top, 0, -1],
      [solid.bottom - a.top, 0, 1]
    ];
    dirs.sort((p, q) => p[0] - q[0]);
    const [, sx, sy] = dirs[0];
    let x = a.left + sx * (dirs[0][0] + gap);
    let y = a.top + sy * (dirs[0][0] + gap);
    x = Math.min(Math.max(box.left + gap, x), Math.max(box.left + gap, box.right - a.width - gap));
    y = Math.min(Math.max(box.top + gap, y), Math.max(box.top + gap, box.bottom - a.height - gap));
    el.style.left = Math.round(x) + "px";
    el.style.top = Math.round(y) + "px";
  }
  function resolveDesks() {
    const dock = document.getElementById("hud-vitruvian-live");
    const desks = [...document.querySelectorAll("[data-hud-drag='1']")];
    const solids = [".sn-top", ".sn-left", ".sn-right", ".sn-bottom"].map((sel) => document.querySelector(sel)?.getBoundingClientRect()).filter((r) => !!r && r.width > 2 && r.height > 2);
    for (let pass = 0; pass < 12; pass++) {
      for (const el of desks) {
        if (el === dock) continue;
        for (const solid of solids) pushOut(el, solid);
        if (dock && dock.dataset.surface !== "torus") pushOut(el, dock.getBoundingClientRect());
        for (const other of desks) {
          if (other === el || other === dock) continue;
          pushOut(el, other.getBoundingClientRect());
        }
      }
    }
  }
  function paintAnchors(hot) {
    let layer = document.getElementById("vl-anchors");
    if (!layer) {
      layer = document.createElement("div");
      layer.id = "vl-anchors";
      layer.setAttribute("aria-hidden", "true");
      document.body.appendChild(layer);
    }
    const box = railBox();
    const ticks = [
      ["nw", box.left, box.top],
      ["ne", box.right - 12, box.top],
      ["sw", box.left, box.bottom - 12],
      ["se", box.right - 12, box.bottom - 12]
    ];
    layer.innerHTML = ticks.map(([id, x, y]) => `<i data-anchor="${id}" class="${id === hot ? "on" : ""}" style="left:${Math.round(x)}px;top:${Math.round(y)}px" title="square ${id}"></i>`).join("");
  }
  function armDesk(el, z, corner) {
    el.style.zIndex = String(z);
    if (!el.querySelector(":scope > .vl-grip")) {
      const grip = document.createElement("div");
      grip.className = "vl-grip";
      grip.title = "drag \xB7 snaps to a square corner";
      grip.textContent = "\u25A6";
      el.appendChild(grip);
      let dx = 0;
      let dy = 0;
      let dragging = false;
      grip.addEventListener("pointerdown", (ev) => {
        const hit = ev.target;
        if (hit !== grip) return;
        dragging = true;
        const rect = el.getBoundingClientRect();
        dx = ev.clientX - rect.left;
        dy = ev.clientY - rect.top;
        if (el.parentElement !== document.body) document.body.appendChild(el);
        el.style.position = "fixed";
        el.style.margin = "0";
        el.dataset.hudDrag = "1";
        grip.setPointerCapture(ev.pointerId);
        ev.preventDefault();
      });
      grip.addEventListener("pointermove", (ev) => {
        if (!dragging) return;
        el.style.left = Math.round(ev.clientX - dx) + "px";
        el.style.top = Math.round(ev.clientY - dy) + "px";
        el.style.right = "auto";
        el.style.bottom = "auto";
        paintAnchors(nearestCorner(el));
      });
      const drop = () => {
        if (!dragging) return;
        dragging = false;
        claim(el, nearestCorner(el));
        resolveDesks();
        paintAnchors();
      };
      grip.addEventListener("pointerup", drop);
      grip.addEventListener("pointercancel", drop);
    }
    if (corner) {
      if (el.id !== "hud-vitruvian-live" && el.parentElement !== document.body) document.body.appendChild(el);
      el.style.position = "fixed";
      el.style.margin = "0";
      el.dataset.hudDrag = "1";
      claim(el, corner);
    }
  }
  function clearFold() {
    const fold = document.querySelector(".sn-dissolve-fold");
    if (!fold) return;
    const box = railBox();
    const rect = fold.getBoundingClientRect();
    const padL = Math.max(0, Math.round(box.left - rect.left));
    const padT = Math.max(0, Math.round(box.top - rect.top));
    const padR = Math.max(0, Math.round(rect.right - box.right));
    const padB = Math.max(0, Math.round(rect.bottom - box.bottom));
    fold.style.boxSizing = "border-box";
    fold.style.paddingLeft = padL + "px";
    fold.style.paddingTop = padT + "px";
    fold.style.paddingRight = padR + "px";
    fold.style.paddingBottom = padB + "px";
  }
  function seatLeftFoot() {
    const main = document.getElementById("vl-phi-main");
    if (!main) return;
    let host = document.getElementById("vl-left-foot");
    if (!host) {
      host = document.createElement("section");
      host.id = "vl-left-foot";
      host.setAttribute("aria-label", "Left foot \xB7 inner root");
      const panel = document.getElementById("vl-panel");
      if (panel) panel.after(host);
      else main.appendChild(host);
    }
    const paint = () => {
      const api2 = window.GaiaSelfFootPrint;
      try {
        api2?.mountInto?.(host, { compact: true });
      } catch {
      }
      host.classList.remove("sfp-flat");
      host.removeAttribute("data-map");
      host.style.position = "relative";
      host.style.left = "auto";
      host.style.right = "auto";
      host.style.top = "auto";
      host.style.bottom = "auto";
      host.style.width = "100%";
      host.style.height = "auto";
      host.style.zIndex = "1";
      host.style.transform = "none";
      host.style.margin = "8px 0 0";
      if (host.parentElement !== main) {
        const panel = document.getElementById("vl-panel");
        if (panel) panel.after(host);
        else main.appendChild(host);
      }
      const law = host.querySelector(".sfp-law");
      if (law) law.innerHTML = "<b>GLOBE OF GAIA</b> \xB7 left foot \xB7 inner root. wateringHole is the null center. The entire world seats the left foot. Walked links route between those seats. The Earth globe is the right foot.";
    };
    if (!document.querySelector('script[src*="self-footprint.js?v=walk6"]')) {
      const s = document.createElement("script");
      s.src = "/static/js/redox/emitted/self-footprint.js?v=walk6";
      s.onload = () => paint();
      (document.head || document.documentElement).appendChild(s);
      return;
    }
    paint();
  }
  function seatSquare() {
    clearFold();
    const dock = document.getElementById("hud-vitruvian-live");
    if (dock && dock.dataset.surface !== "torus") armDesk(dock, 46, remembered("hud-vitruvian-live", "sw"));
    const bingo = document.getElementById("klein-fold-bingo");
    if (bingo) {
      bingo.style.width = "min(220px, 28vw)";
      bingo.style.maxHeight = "min(40vh, 300px)";
      bingo.style.overflow = "auto";
      document.documentElement.dataset.vlBingo = "out";
      armDesk(bingo, 40, remembered("klein-fold-bingo", "ne"));
    }
    const flat = document.querySelector(".sfp-flat");
    if (flat) armDesk(flat, 44, remembered(flat.id || "self-footprint", "se"));
    const card = document.getElementById("klein-fold-hud");
    if (card) {
      const parked = remembered("klein-fold-hud", "nw");
      let held = false;
      try {
        held = !!sessionStorage.getItem("vl-anchor-klein-fold-hud");
      } catch {
      }
      armDesk(card, 40, held ? parked : void 0);
    }
    resolveDesks();
    paintAnchors();
    document.documentElement.dataset.vlSorted = "1";
  }
  function boot() {
    if (!wantLive() && !document.getElementById("hud-vitruvian-live")) {
      if (document.getElementById("hud-tabs")) {
        ensureCss();
        const stage = document.getElementById("hud-stage");
        if (!(stage && stage.children.length < 2)) return;
      } else return;
    }
    mount();
    const waitDesks = new MutationObserver(() => {
      if (!document.getElementById("klein-fold-bingo")) return;
      waitDesks.disconnect();
      seatSquare();
    });
    if (document.body && !document.getElementById("klein-fold-bingo")) {
      waitDesks.observe(document.body, { childList: true, subtree: true });
      window.setTimeout(() => waitDesks.disconnect(), 8e3);
    }
    setInterval(() => {
      if (document.documentElement.dataset.vitruvianLive === "1") void pulseLive();
    }, 4e3);
  }
  var api = {
    v: 1,
    rna: true,
    law: LAW,
    stack: STACK_LAW,
    zones: ZONES,
    mount,
    boot,
    setZone,
    wantLive,
    legacyGlobal: "GaiaVitruvianLive"
  };
  register("hud-vitruvian-live", api);
  window["GaiaVitruvianLive"] = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
