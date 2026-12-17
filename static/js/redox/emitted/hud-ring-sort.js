/* MEITOU protein · emitted from RNA petals/hud-ring-sort.ts · do not hand-edit */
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
#vl-orbits{position:absolute;top:56%;left:50%;transform:translate(-50%,-50%);width:min(68vh,74vw);height:auto;pointer-events:none;z-index:2}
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
}`;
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
    <circle cx="50" cy="50" r="30.3" fill="#070b10" fill-opacity=".45" stroke="#fde68a" stroke-width=".65"/>
    ${paths.join("")}
    <circle cx="17" cy="50" r=".85" fill="#67e8f9"><title>Earth \xB7 ground</title></circle>
    <text x="50" y="16" font-size="2.2" fill="#fde68a" text-anchor="middle">torus</text></svg>`);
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
})();
