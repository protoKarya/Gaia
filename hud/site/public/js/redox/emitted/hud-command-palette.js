/* MEITOU protein · emitted from RNA petals/hud-command-palette.ts · do not hand-edit */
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

  // src/petals/hud-command-palette.ts
  (() => {
    function register2(id, api2) {
      const w = window;
      if (!w.GaiaAmalgam || !w.GaiaAmalgam.register) return { ok: false };
      api2.rna = true;
      api2.emit = true;
      return w.GaiaAmalgam.register(id, api2);
    }
    const state = { open: false, q: "", items: [], sel: 0, loaded: false };
    function esc(s) {
      return String(s == null ? "" : s).replace(
        /[&<>"']/g,
        (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]
      );
    }
    function host() {
      let el = document.getElementById("hud-cmdk");
      if (!el) {
        el = document.createElement("div");
        el.id = "hud-cmdk";
        el.setAttribute("data-petal", "hud-command-palette");
        el.hidden = true;
        document.body.appendChild(el);
      }
      return el;
    }
    async function loadIndex() {
      if (state.loaded) return;
      const items = [];
      const push = (label, href, group, say) => {
        items.push({ label, href, group, say: say || "", key: (label + " " + group + " " + (say || "")).toLowerCase() });
      };
      try {
        const [man, pages, labs, caps, tombs] = await Promise.all([
          fetch("/api/manifest", { cache: "no-store" }).then((r) => r.json()).catch(() => null),
          fetch("/api/lithium/pages", { cache: "no-store" }).then((r) => r.json()).catch(() => null),
          fetch("/api/experiments", { cache: "no-store" }).then((r) => r.json()).catch(() => null),
          fetch("/api/capabilities", { cache: "no-store" }).then((r) => r.json()).catch(() => null),
          fetch("/api/tombstones", { cache: "no-store" }).then((r) => r.json()).catch(() => null)
        ]);
        push("LiTHIUM suite", "/lithium", "primary", "science desk");
        push("Experiments desk", "/experiments", "primary", "ledger");
        push("Redox doors", "/gps#redox", "primary", "cross-system");
        push("Manifest (agents)", "/api/manifest", "agent", "machine discovery");
        push("Healthz", "/api/healthz", "agent", "ops");
        (man && man.endpoints ? man.endpoints : []).forEach((e) => {
          push(e.method + " " + e.path, e.path, "api", e.auth || "");
        });
        (pages && pages.science || []).forEach((p) => push(p.title || p.id, p.href || "/lithium#page-science-" + p.id, "science", "featured"));
        (pages && pages.methodology || []).forEach((p) => push(p.title || p.id, p.href || "/lithium#page-methodology-" + p.id, "methodology", "featured"));
        (pages && pages.all && pages.all.science || []).slice(0, 80).forEach((p) => {
          if (!(pages.science || []).some((f) => f.id === p.id)) push(p.title || p.id, p.href, "science-all", "discover");
        });
        ["lithium-suite", "lithium-thesis", "lithium-pages", "tideglass-redox", "anderson-lab"].forEach((id) => {
          const lab = (labs && labs.labs || []).find((l) => l.id === id);
          push(lab && lab.title || id, lab && lab.href || "/experiments", "lab", id);
        });
        (caps && caps.items || []).filter((c) => c.state === "blocked").forEach((c) => {
          push("blocked \xB7 " + c.id, "/api/capabilities", "blocked", c.reason || c.next_action || "");
        });
        (tombs && tombs.archived || []).forEach((t) => {
          push("tomb \xB7 " + (t.label || t.id), t.href || "/api/tombstones", "tombstone", t.why || "archived");
        });
      } catch (_) {
      }
      state.items = items;
      state.loaded = true;
    }
    function filtered() {
      const q = state.q.trim().toLowerCase();
      if (!q) return state.items.slice(0, 40);
      return state.items.filter((it) => it.key.indexOf(q) >= 0).slice(0, 40);
    }
    function go(it) {
      if (!it || !it.href) return;
      close();
      if (it.href.startsWith("/api/")) {
        location.href = it.href;
        return;
      }
      location.href = it.href;
    }
    function paint() {
      const el = host();
      const rows = filtered();
      if (state.sel >= rows.length) state.sel = Math.max(0, rows.length - 1);
      el.hidden = !state.open;
      if (!state.open) return;
      el.innerHTML = `<div class="cmdk-backdrop" data-cmdk="x"></div><div class="cmdk-panel" role="dialog" aria-label="Command palette"><input id="cmdk-q" type="search" autocomplete="off" placeholder="Go \xB7 LiTHIUM \xB7 science \xB7 API \xB7 blocked\u2026" value="${esc(state.q)}" /><ul class="cmdk-list">${rows.map(
        (it, i) => `<li class="cmdk-item${i === state.sel ? " on" : ""}" data-i="${i}"><b>${esc(it.label)}</b><em>${esc(it.group)}</em><span>${esc(it.say)}</span></li>`
      ).join("") || "<li class='cmdk-empty'>no match</li>"}</ul><p class="cmdk-hint">Ctrl/\u2318+K \xB7 \u2191\u2193 \xB7 Enter \xB7 Esc \xB7 Wave L unified entry</p></div>`;
      const inp = document.getElementById("cmdk-q");
      if (inp) {
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
        inp.oninput = () => {
          state.q = inp.value;
          state.sel = 0;
          paint();
          const again = document.getElementById("cmdk-q");
          if (again) again.focus();
        };
      }
      el.querySelectorAll("[data-i]").forEach((li) => {
        li.addEventListener("click", () => go(rows[+li.getAttribute("data-i")]));
      });
      el.querySelector('[data-cmdk="x"]')?.addEventListener("click", close);
    }
    async function open() {
      state.open = true;
      await loadIndex();
      paint();
    }
    function close() {
      state.open = false;
      paint();
    }
    function onKey(ev) {
      const meta = ev.ctrlKey || ev.metaKey;
      if (meta && (ev.key === "k" || ev.key === "K")) {
        ev.preventDefault();
        if (state.open) close();
        else void open();
        return;
      }
      if (!state.open) return;
      const rows = filtered();
      if (ev.key === "Escape") {
        ev.preventDefault();
        close();
      } else if (ev.key === "ArrowDown") {
        ev.preventDefault();
        state.sel = Math.min(rows.length - 1, state.sel + 1);
        paint();
        document.getElementById("cmdk-q")?.focus();
      } else if (ev.key === "ArrowUp") {
        ev.preventDefault();
        state.sel = Math.max(0, state.sel - 1);
        paint();
        document.getElementById("cmdk-q")?.focus();
      } else if (ev.key === "Enter") {
        ev.preventDefault();
        go(rows[state.sel]);
      }
    }
    const css = document.createElement("style");
    css.id = "hud-cmdk-css";
    css.textContent = `
#hud-cmdk{position:fixed;inset:0;z-index:99999}
#hud-cmdk[hidden]{display:none!important}
.cmdk-backdrop{position:absolute;inset:0;background:rgba(4,10,8,.72)}
.cmdk-panel{position:relative;margin:12vh auto 0;width:min(640px,92vw);background:#0e1412;border:1px solid #2a4034;border-radius:14px;box-shadow:0 24px 80px rgba(0,0,0,.45);overflow:hidden}
#cmdk-q{width:100%;box-sizing:border-box;border:0;border-bottom:1px solid #24352c;background:#07100c;color:#f5f0e8;font:600 16px/1.4 system-ui,sans-serif;padding:16px 18px;outline:none}
.cmdk-list{list-style:none;margin:0;padding:8px;max-height:48vh;overflow:auto}
.cmdk-item{display:grid;grid-template-columns:1fr auto;gap:2px 12px;padding:10px 12px;border-radius:10px;cursor:pointer;color:#e0dcd6}
.cmdk-item em{grid-column:2;grid-row:1/3;align-self:center;font-style:normal;font-size:11px;color:#7dd3a0;text-transform:uppercase;letter-spacing:.06em}
.cmdk-item span{grid-column:1;font-size:12px;color:#9a958d}
.cmdk-item.on,.cmdk-item:hover{background:#13201a}
.cmdk-empty{padding:16px;color:#9a958d}
.cmdk-hint{margin:0;padding:8px 14px 12px;font-size:11px;color:#6b7280}`;
    if (!document.getElementById("hud-cmdk-css")) document.head.appendChild(css);
    function boot() {
      if (document.documentElement.dataset.cmdkBound === "1") return;
      document.documentElement.dataset.cmdkBound = "1";
      window.addEventListener("keydown", onKey);
    }
    const api = { v: 1, rna: true, open, close, boot, law: "Ctrl/\u2318+K \xB7 consume discovery \xB7 no new doors" };
    register2("hud-command-palette", api);
    window.GaiaCommandPalette = api;
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
    else boot();
  })();
  try {
    register("hud-command-palette", { rna: true, v: 1, kind: "petal" });
  } catch (e) {
  }
})();
