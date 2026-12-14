/* MEITOU protein · emitted from RNA petals/mendeleev-keyboard.ts · do not hand-edit */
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

  // src/petals/mendeleev-keyboard.ts
  (function() {
    "use strict";
    const LAW = "HUD KEYBOARD = Keyboard of Mendeleev \xB7 116 epitopes \xB7 14 groups \xB7 each cell a key \xB7 tap/click";
    const SOT = "/data/gut/mendeleev-keyboard.json";
    const D = document;
    const W = window;
    let data = null;
    let activeGroup = null;
    let open = false;
    const CSS = `
#mendel-kb-chip{
  appearance:none;display:inline-flex;align-items:center;justify-content:center;
  min-height:44px;min-width:44px;padding:0 10px;cursor:pointer;touch-action:manipulation;
  border:1px solid #d4af3788;border-radius:10px;background:#0c1220;color:#fde68a;
  font:700 11px/1 ui-monospace,monospace;-webkit-tap-highlight-color:transparent;
}
#hud-control-pad #mendel-kb-chip,.sn-bottom #mendel-kb-chip{
  border-radius:10px;
}
#mendel-kb{
  position:fixed;inset:auto 8px max(72px,calc(env(safe-area-inset-bottom,0px)+56px)) 8px;
  z-index:10055;display:none;max-height:min(78vh,720px);overflow:auto;
  background:rgba(7,9,12,.98);border:1px solid #d4af3766;border-radius:14px;
  padding:12px;color:#e8e4d9;box-shadow:0 18px 50px rgba(0,0,0,.7);
  font:12px/1.4 ui-monospace,monospace;touch-action:manipulation;
}
#mendel-kb.open{display:block}
#mendel-kb .mk-head{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;margin:0 0 10px}
#mendel-kb .mk-title{font:700 13px/1.2 ui-monospace,monospace;color:#d4af37;letter-spacing:.06em}
#mendel-kb .mk-sub{font:10px/1.3 ui-monospace,monospace;color:#8a857e;width:100%}
#mendel-kb .mk-close,#mendel-kb .mk-full{
  min-height:44px;min-width:44px;border:1px solid #334155;border-radius:10px;
  background:#0c1220;color:#e2e8f0;cursor:pointer;padding:0 12px;font:700 11px ui-monospace,monospace;
}
#mendel-kb .mk-legend{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}
#mendel-kb .mk-legend button{
  min-height:36px;padding:6px 10px;border-radius:8px;border:1px solid transparent;
  background:#0d1117;cursor:pointer;font:700 10px ui-monospace,monospace;touch-action:manipulation;
}
#mendel-kb .mk-legend button.active{border-color:currentColor;box-shadow:0 0 10px currentColor}
#mendel-kb .mk-table{
  display:grid;grid-template-columns:repeat(14,minmax(52px,1fr));gap:3px;
  min-width:min(100%,900px);width:100%;
}
@media(max-width:720px){
  #mendel-kb .mk-table{grid-template-columns:repeat(7,minmax(44px,1fr))}
}
#mendel-kb .mk-cell{
  appearance:none;border:1px solid #1a1a1a;border-radius:6px;background:#0d1117;
  min-height:56px;padding:6px 4px;cursor:pointer;touch-action:manipulation;
  display:flex;flex-direction:column;justify-content:center;align-items:center;
  position:relative;color:inherit;text-align:center;-webkit-tap-highlight-color:transparent;
}
#mendel-kb .mk-cell:hover,#mendel-kb .mk-cell:active{border-color:#d4af37;transform:scale(1.03);z-index:2}
#mendel-kb .mk-cell .num{position:absolute;top:2px;left:4px;font-size:8px;color:#484f58}
#mendel-kb .mk-cell .sym{font-size:11px;font-weight:700;letter-spacing:.4px}
#mendel-kb .mk-cell .nm{font-size:7px;color:#666;margin-top:2px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#mendel-kb .mk-cell.gap{border-style:dashed;opacity:.55}
#mendel-kb .mk-detail{
  display:none;margin-top:12px;padding:14px;border:1px solid #d4af37;border-radius:10px;background:#0d1117;position:relative;
}
#mendel-kb .mk-detail.show{display:block}
#mendel-kb .mk-detail .d-name{font-size:1.15rem;color:#d4af37;margin:4px 0}
#mendel-kb .mk-detail .d-close{
  position:absolute;top:8px;right:8px;min-height:44px;min-width:44px;border:0;background:transparent;
  color:#94a3b8;cursor:pointer;font-size:18px;
}
`;
    function ensureCss() {
      if (D.getElementById("mendel-kb-css")) return;
      const s = D.createElement("style");
      s.id = "mendel-kb-css";
      s.textContent = CSS;
      D.head.appendChild(s);
    }
    async function loadData() {
      if (data) return data;
      const r = await fetch(SOT, { cache: "no-store" });
      if (!r.ok) throw new Error("mendeleev SoT " + r.status);
      data = await r.json();
      return data;
    }
    function toggleGroup(g) {
      activeGroup = activeGroup === g ? null : g;
      const root = D.getElementById("mendel-kb");
      if (!root) return;
      root.querySelectorAll(".mk-legend button").forEach((b) => {
        b.classList.toggle("active", b.getAttribute("data-g") === activeGroup);
      });
      root.querySelectorAll(".mk-cell").forEach((cell) => {
        if (!activeGroup) {
          cell.style.opacity = "1";
          return;
        }
        cell.style.opacity = cell.getAttribute("data-group") === activeGroup ? "1" : "0.15";
      });
    }
    function showDetail(e) {
      const box = D.getElementById("mk-detail");
      if (!box || !data) return;
      const grp = data.groups[e.g] || { name: "?", color: "#94a3b8", desc: "" };
      D.getElementById("mk-d-num").textContent = `#${e.n} \xB7 Group ${e.g}`;
      D.getElementById("mk-d-name").textContent = String(e.nm || "").replace(/_/g, " ");
      D.getElementById("mk-d-group").innerHTML = `<span style="color:${grp.color}">${grp.name}</span> \u2014 ${grp.desc}`;
      D.getElementById("mk-d-detect").textContent = e.d || "";
      D.getElementById("mk-d-instance").textContent = e.i || "";
      box.classList.add("show");
      box.scrollIntoView({ behavior: "smooth", block: "nearest" });
      W.dispatchEvent(
        new CustomEvent("gaia-mendeleev-key", { detail: { element: e, group: grp, law: LAW } })
      );
    }
    function buildTable(host) {
      if (!data) return;
      const groups = data.groups || {};
      const elements = data.elements || [];
      const gaps = data.gaps || [];
      const order = "ABCDEFGHIJKLMN".split("");
      const grouped = {};
      order.forEach((g) => grouped[g] = []);
      elements.forEach((e) => {
        if (grouped[e.g]) grouped[e.g].push(e);
      });
      const maxRows = Math.max(1, ...Object.values(grouped).map((a) => a.length));
      const legend = host.querySelector(".mk-legend");
      legend.innerHTML = "";
      order.forEach((k) => {
        const v = groups[k];
        if (!v) return;
        const b = D.createElement("button");
        b.type = "button";
        b.setAttribute("data-g", k);
        b.style.color = v.color;
        b.textContent = `${k} ${v.name}`;
        b.title = v.desc;
        b.onclick = () => toggleGroup(k);
        legend.appendChild(b);
      });
      const table = host.querySelector(".mk-table");
      table.innerHTML = "";
      for (let row = 0; row < maxRows; row++) {
        order.forEach((g) => {
          const arr = grouped[g] || [];
          if (row < arr.length) {
            const e = arr[row];
            const cell = D.createElement("button");
            cell.type = "button";
            cell.className = "mk-cell";
            cell.setAttribute("data-group", e.g);
            cell.style.borderLeft = `2px solid ${groups[e.g] && groups[e.g].color || "#334155"}`;
            cell.innerHTML = `<span class="num">#${e.n}</span><span class="sym" style="color:${groups[e.g] && groups[e.g].color || "#e2e8f0"}">${e.s}</span><span class="nm">${String(e.nm || "").replace(/_/g, " ").slice(0, 18)}</span>`;
            cell.onclick = () => showDetail(e);
            table.appendChild(cell);
          } else {
            const gapIdx = row - arr.length;
            const gapsFor = gaps.filter((x) => x.g === g);
            if (gapIdx < gapsFor.length) {
              const gap = gapsFor[gapIdx];
              const cell = D.createElement("button");
              cell.type = "button";
              cell.className = "mk-cell gap";
              cell.setAttribute("data-group", gap.g);
              cell.innerHTML = `<span class="num">?</span><span class="sym">${gap.s}</span><span class="nm">${String(gap.nm || "").replace(/_/g, " ").slice(0, 18)}</span>`;
              cell.onclick = () => showDetail({ ...gap, n: "?", i: "PREDICTED \u2014 not yet observed" });
              table.appendChild(cell);
            } else {
              const cell = D.createElement("div");
              cell.className = "mk-cell";
              cell.style.visibility = "hidden";
              table.appendChild(cell);
            }
          }
        });
      }
    }
    function ensurePanel() {
      let panel = D.getElementById("mendel-kb");
      if (panel) return panel;
      panel = D.createElement("section");
      panel.id = "mendel-kb";
      panel.setAttribute("aria-label", "Keyboard of Mendeleev");
      panel.innerHTML = `<div class="mk-head"><div><div class="mk-title">\u269B KEYBOARD OF MENDELEEV</div><div class="mk-sub">unified table \xB7 epitope keys \xB7 tap/click \xB7 A\u2013N filter \xB7 Esc closes</div></div><div style="display:flex;gap:6px;flex-wrap:wrap"><a class="mk-full" href="/mendeleev">full page</a><button type="button" class="mk-close" id="mk-close" aria-label="Close keyboard">\u2715</button></div></div><div class="mk-legend"></div><div class="mk-table" role="grid" aria-label="Mendeleev epitope keys"></div><div class="mk-detail" id="mk-detail"><button type="button" class="d-close" id="mk-d-close" aria-label="Close detail">\u2715</button><div id="mk-d-num"></div><div class="d-name" id="mk-d-name"></div><div id="mk-d-group"></div><div id="mk-d-detect"></div><div id="mk-d-instance"></div></div>`;
      D.body.appendChild(panel);
      panel.querySelector("#mk-close").onclick = () => setOpen(false);
      panel.querySelector("#mk-d-close").onclick = () => panel.querySelector("#mk-detail").classList.remove("show");
      return panel;
    }
    function setOpen(on) {
      open = !!on;
      const panel = ensurePanel();
      panel.classList.toggle("open", open);
      D.documentElement.dataset.mendelKb = open ? "1" : "0";
      if (open) {
        loadData().then(() => buildTable(panel)).catch((err) => {
          panel.querySelector(".mk-sub").textContent = "SoT load failed \xB7 " + err;
        });
      }
    }
    function knitChip() {
      let chip = D.getElementById("mendel-kb-chip");
      if (!chip) {
        chip = D.createElement("button");
        chip.type = "button";
        chip.id = "mendel-kb-chip";
        chip.textContent = "Table";
        chip.title = LAW;
        chip.setAttribute("aria-label", "Open Keyboard of Mendeleev");
        chip.setAttribute("data-act", "mendel");
        chip.addEventListener("click", () => setOpen(!open));
      }
      const pad = D.getElementById("hud-control-pad");
      const bottom = D.querySelector(".sn-bottom");
      if (pad) {
        if (chip.parentElement !== pad) {
          const self = pad.querySelector('[data-act="self"]');
          if (self) pad.insertBefore(chip, self);
          else pad.appendChild(chip);
        }
      } else if (bottom) {
        if (chip.parentElement !== bottom) bottom.appendChild(chip);
      } else if (chip.parentElement !== D.body) {
        chip.style.position = "fixed";
        chip.style.right = "10px";
        chip.style.bottom = "120px";
        chip.style.zIndex = "10046";
        D.body.appendChild(chip);
      }
      return chip;
    }
    function mount() {
      ensureCss();
      knitChip();
      ensurePanel();
      W.addEventListener("keydown", (e) => {
        const k = e.key.toUpperCase();
        if (e.key === "Escape") {
          setOpen(false);
          return;
        }
        if (!open) return;
        if (k >= "A" && k <= "N" && !e.ctrlKey && !e.altKey && !e.metaKey) {
          if (D.activeElement && /INPUT|TEXTAREA/.test(D.activeElement.tagName)) return;
          e.preventDefault();
          toggleGroup(k);
        }
      });
      return { ok: true, law: LAW, sot: SOT };
    }
    const api = {
      law: LAW,
      sot: SOT,
      mount,
      open: () => setOpen(true),
      close: () => setOpen(false),
      toggle: () => setOpen(!open),
      isOpen: () => open,
      loadData,
      v: 1,
      legacyGlobal: "GaiaMendeleevKeyboard"
    };
    register("mendeleev-keyboard", api);
    W.GaiaMendeleevKeyboard = api;
    if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", () => mount());
    else mount();
  })();
})();
