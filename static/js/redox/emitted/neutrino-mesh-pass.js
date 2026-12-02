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
  var CSS = `#\u03BD-pass{margin:8px 0;padding:10px;border:1px solid #2dd4bf66;border-radius:12px;background:#071018;color:#e0dcd6;font:11px/1.35 ui-monospace,monospace}#\u03BD-pass b{color:#2dd4bf}#\u03BD-pass .row{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}#\u03BD-pass .pill{padding:3px 8px;border-radius:999px;border:1px solid #2dd4bf55;background:#041018;color:#99f6e4}#\u03BD-pass .pill.on{border-color:#4ade80;color:#86efac}#\u03BD-pass input,#\u03BD-pass textarea{width:100%;box-sizing:border-box;background:#02060e;color:#e6d7c3;border:1px solid #334155;border-radius:8px;padding:.35rem .45rem;margin:.2rem 0;font:11px ui-monospace,monospace}#\u03BD-pass .log{color:#94a3b8;max-height:7rem;overflow:auto;white-space:pre-wrap;margin-top:6px}`;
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
  function paint(host) {
    const L = st.last || {};
    host.innerHTML = `<b>\u03BD PASS \xB7 gate \xB7 agent \xB7 mesh \xB7 WATER \xB7 SMTP</b><div class="row"><span class="pill ${L.neutrino ? "on" : ""}">neutrino</span><span class="pill ${L.pony ? "on" : ""}">pony</span><span class="pill ${L.mail ? "on" : ""}">smtp/mail</span><span class="pill ${L.mesh ? "on" : ""}">mesh</span><a class="pill" href="/static/cf-neutrino-mesh.json" target="_blank" rel="noopener">pulse \u2197</a></div><input id="\u03BD-gate" placeholder="from_gate (POLARIS / eastGate / Willis)" value="POLARIS"/><input id="\u03BD-agent" placeholder="agent" value="hud-agent"/><textarea id="\u03BD-msg" rows="2" maxlength="1800" placeholder="pour gate\u2194agent\u2194mesh \xB7 water down"></textarea><button class="grx-vbtn" id="\u03BD-send" type="button">pass \u2192 all</button><div class="log" id="\u03BD-log"></div>`;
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
        paint(host);
      });
    };
  }
  async function mount(el) {
    let host = el || document.getElementById("\u03BD-pass");
    if (!host) {
      host = document.createElement("div");
      host.id = "\u03BD-pass";
      const stage = document.getElementById("outer-heart") || document.getElementById("sn-hibiscus") || document.getElementById("hud-stage") || document.body;
      if (stage && stage.id === "outer-heart") stage.insertAdjacentElement("afterend", host);
      else stage.appendChild(host);
    }
    if (!document.getElementById("\u03BD-pass-css")) {
      const s = document.createElement("style");
      s.id = "\u03BD-pass-css";
      s.textContent = CSS;
      document.head.appendChild(s);
    }
    paint(host);
  }
  var api = { mount, pour, state: st, legacyGlobal: "GaiaNeutrinoPass", v: 2, rna: true };
  register("neutrino-mesh-pass", api);
  var w = window;
  if (!w.GaiaNeutrinoPass) w.GaiaNeutrinoPass = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => {
    void mount(null);
  });
  else void mount(null);
})();
