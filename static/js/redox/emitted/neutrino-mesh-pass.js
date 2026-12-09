/* MEITOU protein · emitted from RNA petals/neutrino-mesh-pass.ts · do not hand-edit */
"use strict";
(() => {
  // shim:amalgam-shim
  function register(id, api2) {
    const w2 = window;
    if (!w2.GaiaAmalgam || !w2.GaiaAmalgam.register) {
      console.warn("[emit] GaiaAmalgam missing for", id);
      return { ok: false, err: "no-bus" };
    }
    api2.rna = true;
    api2.emit = true;
    return w2.GaiaAmalgam.register(id, api2);
  }

  // src/petals/neutrino-mesh-pass.ts
  var CSS = `#\u03BD-pass{margin:0 0 .55rem;padding:.45rem .55rem;border:1px solid #2dd4bf55;border-radius:8px;background:#071018;color:#e0dcd6;font:10px/1.3 ui-monospace,monospace}#\u03BD-pass[data-mode=compact]{padding:.35rem .45rem}#\u03BD-pass .\u03BD-head{display:flex;flex-wrap:wrap;align-items:center;gap:4px;margin:0 0 .35rem}#\u03BD-pass b{color:#2dd4bf;letter-spacing:.04em;margin-right:2px}#\u03BD-pass .pill{padding:2px 6px;border-radius:999px;border:1px solid #2dd4bf44;background:#041018;color:#99f6e4;text-decoration:none}#\u03BD-pass .pill.on{border-color:#4ade80;color:#86efac}#\u03BD-pass .\u03BD-pour{display:grid;gap:.25rem}#\u03BD-pass[data-mode=compact] .\u03BD-pour{display:none}#\u03BD-pass[data-mode=compact].open .\u03BD-pour{display:grid;margin-top:.35rem}#\u03BD-pass input,#\u03BD-pass textarea{width:100%;box-sizing:border-box;background:#02060e;color:#e6d7c3;border:1px solid #334155;border-radius:6px;padding:.3rem .4rem;font:10px ui-monospace,monospace}#\u03BD-pass .log{color:#64748b;max-height:4.5rem;overflow:auto;white-space:pre-wrap;margin-top:4px}#\u03BD-pass .gaia-eyes-slot,#gaia-eyes-slot{display:flex;justify-content:center;align-items:center;gap:10px;min-height:28px;margin:4px 0}html[data-paint] body > #\u03BD-pass{display:none!important}`;
  var st = { last: null };
  async function post(url, body) {
    try {
      const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body });
      return await r.json().catch(() => ({}));
    } catch {
      return { ok: false };
    }
  }
  function pour(msg, gate, agent) {
    const author = agent || "hud-agent";
    const from_gate = gate || "POLARIS";
    const j = JSON.stringify({
      author,
      from_gate,
      agent: author,
      to: "all-gates",
      to_gate: "all-gates",
      channel: "water",
      topic: "water-pass",
      body: msg,
      msg
    });
    return Promise.all([
      post("/api/neutron", j),
      post("/api/pony", j),
      post("/api/mail", j),
      post("/api/mesh/crosstalk", j)
    ]).then((xs) => {
      st.last = {
        neutrino: !!(xs[0] && xs[0].ok),
        pony: !!(xs[1] && xs[1].ok),
        mail: !!(xs[2] && xs[2].ok),
        mesh: !!(xs[3] && (xs[3].ok || Array.isArray(xs[3].messages) && xs[3].messages.length))
      };
      return st.last;
    });
  }
  function paint(host, compact) {
    const L = st.last || {};
    host.dataset.mode = compact ? "compact" : "full";
    host.innerHTML = `<div class="\u03BD-head"><b>\u03BD PASS</b><span class="pill ${L.neutrino ? "on" : ""}">\u03BD</span><span class="pill ${L.pony ? "on" : ""}">pony</span><span class="pill ${L.mail ? "on" : ""}">mail</span><span class="pill ${L.mesh ? "on" : ""}">mesh</span>` + (compact ? '<button class="pill" type="button" id="\u03BD-toggle" title="pour">pour</button>' : '<a class="pill" href="/static/cf-neutrino-mesh.json" target="_blank" rel="noopener">pulse</a>') + '</div><div class="\u03BD-pour"><input id="\u03BD-gate" placeholder="gate" value="POLARIS"/><input id="\u03BD-agent" placeholder="agent" value="hud-agent"/><textarea id="\u03BD-msg" rows="2" maxlength="1800" placeholder="water down \xB7 gate\u2194agent\u2194mesh"></textarea><div id="gaia-eyes-slot" class="gaia-eyes-slot" title="L \xB7 3rd \xB7 R \u2014 three eyes of Gaia"></div><button class="grx-vbtn" id="\u03BD-send" type="button">pass \u2192 all</button><div class="log" id="\u03BD-log"></div></div>';
    const tog = document.getElementById("\u03BD-toggle");
    if (tog) tog.onclick = () => {
      host.classList.toggle("open");
    };
    const send = document.getElementById("\u03BD-send");
    if (send) send.onclick = () => {
      const msg = (document.getElementById("\u03BD-msg")?.value || "").trim();
      if (!msg) return;
      const gate = (document.getElementById("\u03BD-gate")?.value || "POLARIS").trim();
      const agent = (document.getElementById("\u03BD-agent")?.value || "hud-agent").trim();
      const log = document.getElementById("\u03BD-log");
      if (log) log.textContent = "pouring\u2026";
      void pour(msg, gate, agent).then((r) => {
        if (log) log.textContent = JSON.stringify(r);
        const t = document.getElementById("\u03BD-msg");
        if (t) t.value = "";
        paint(host, compact);
        if (compact) host.classList.add("open");
        try {
          document.dispatchEvent(new CustomEvent("gaia-eyes-remount"));
        } catch {
        }
      });
    };
    try {
      document.dispatchEvent(new CustomEvent("gaia-eyes-remount"));
    } catch {
    }
  }
  function pickHost(el) {
    if (el) return el;
    const slot = document.getElementById("\u03BD-pass");
    if (slot) return slot;
    const paint2 = document.documentElement.hasAttribute("data-paint");
    if (paint2) {
      const idx = document.getElementById("sn-index");
      if (!idx) return null;
      const h2 = document.createElement("div");
      h2.id = "\u03BD-pass";
      const bard = document.getElementById("sn-bard");
      if (bard && bard.parentElement === idx) idx.insertBefore(h2, bard.nextSibling);
      else idx.insertBefore(h2, idx.firstChild?.nextSibling || null);
      return h2;
    }
    const stage = document.getElementById("outer-heart") || document.getElementById("hud-stage");
    if (!stage) return null;
    const h = document.createElement("div");
    h.id = "\u03BD-pass";
    stage.insertAdjacentElement("afterend", h);
    return h;
  }
  async function mount(el) {
    const host = pickHost(el);
    if (!host) return;
    if (!document.getElementById("\u03BD-pass-css")) {
      const s = document.createElement("style");
      s.id = "\u03BD-pass-css";
      s.textContent = CSS;
      document.head.appendChild(s);
    }
    const compact = document.documentElement.hasAttribute("data-paint") || host.dataset.mode === "compact";
    paint(host, compact);
  }
  var api = { mount, pour, state: st, legacyGlobal: "GaiaNeutrinoPass", v: 3, rna: true };
  register("neutrino-mesh-pass", api);
  var w = window;
  if (!w.GaiaNeutrinoPass) w.GaiaNeutrinoPass = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => {
    void mount(null);
  });
  else void mount(null);
})();
