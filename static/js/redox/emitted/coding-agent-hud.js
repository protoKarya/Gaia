/* MEITOU protein · emitted from RNA petals/coding-agent-hud.ts · do not hand-edit */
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

  // src/petals/coding-agent-hud.ts
  (() => {
    const CSS = `#coding-agent-hud{margin:8px 0;padding:10px;border:1px solid #58a6ff66;border-radius:12px;background:#0a0c12;color:#e0dcd6;font:11px/1.35 ui-monospace,monospace}

#coding-agent-hud b{color:#58a6ff}#coding-agent-hud .law{color:#5aad72;margin:0 0 6px}

#coding-agent-hud .row{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}

#coding-agent-hud .pill{padding:3px 8px;border-radius:999px;border:1px solid #58a6ff55;background:#071018;color:#e0dcd6;text-decoration:none}

#coding-agent-hud .pill.on{border-color:#4ade80;color:#86efac}

#coding-agent-hud code{color:#fde047}`;
    const st = { card: null, atomic: false };
    function paint(host) {
      if (!host) return;
      const m = st.card || {};
      const mouths = m.mouths || {};
      host.innerHTML = '<div class="law"><b>CODING AGENT</b> \xB7 Continue + squirrel MCP \xB7 LEFT foot <code>:7780</code> \xB7 fleet + mesh</div><div class="row"><span class="pill ' + (st.atomic ? "on" : "off") + '">ATOMIC ' + (st.atomic ? "LIVE" : "dn") + '</span><span class="pill">' + (m.model || "gaia-tissue-code:2026-12-05") + '</span><a class="pill" href="/api/coding-agent" target="_blank" rel="noopener">/api/coding-agent \u2197</a><a class="pill" href="/api/fleet" target="_blank" rel="noopener">/api/fleet \u2197</a><a class="pill" href="/api/hud-ai" target="_blank" rel="noopener">/api/hud-ai \u2197</a></div><div>Gaia ATOMIC: <code>' + (mouths.atomic_gaia || mouths.atomic_lan || "http://hud.gaia:7780/v1") + "</code></div><div>Fleet: <code>" + (mouths.fleet_gaia || mouths.fleet_lan || "http://hud.gaia:11435/v1") + '</code> \xB7 key <code>ollama</code></div><div style="color:#8a857e;margin-top:4px">organism <code>o.69.0.96.O</code> \xB7 GAIA@HOME \xB7 shared mesh \xB7 no 127. \xB7 Cursor=BIG BROTHER</div>';
    }
    async function probe() {
      try {
        st.card = await fetch("/api/coding-agent", { cache: "no-store" }).then((r) => r.json());
      } catch (_) {
        st.card = null;
      }
      const mouths = st.card && st.card.mouths || {};
      const atomic = mouths.atomic_gaia || mouths.atomic_lan || "http://hud.gaia:7780/v1";
      try {
        const r = await fetch(atomic.replace(/\/v1\/?$/, "/v1/models"), {
          headers: { Authorization: "Bearer ollama" },
          signal: AbortSignal.timeout?.(2e3)
        });
        st.atomic = r.ok;
      } catch (_) {
        st.atomic = !!(st.card && st.card.ok);
      }
    }
    async function mount(el) {
      let host = el || document.getElementById("coding-agent-hud");
      if (!host) {
        host = document.createElement("div");
        host.id = "coding-agent-hud";
        const heart = document.getElementById("biome-heart");
        const stage = document.getElementById("hud-stage") || document.querySelector("main.sn-wrap") || document.body;
        if (heart && heart.parentNode) heart.insertAdjacentElement("afterend", host);
        else stage.insertBefore(host, stage.firstChild);
      }
      if (!document.getElementById("coding-agent-hud-css")) {
        const s = document.createElement("style");
        s.id = "coding-agent-hud-css";
        s.textContent = CSS;
        document.head.appendChild(s);
      }
      host.dataset.petal = "coding-agent-hud";
      paint(host);
      await probe();
      paint(host);
      setInterval(async () => {
        await probe();
        paint(host);
      }, 2e4);
      return { ok: true };
    }
    const api = { mount, legacyGlobal: "GaiaCodingAgent", v: 1 };
    const w = window;
    if (w.GaiaAmalgam && w.GaiaAmalgam.register) {
      try {
        w.GaiaAmalgam.register("coding-agent-hud", api);
      } catch (_) {
      }
    }
    w.GaiaCodingAgent = api;
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => mount(document.getElementById("coding-agent-hud")));
    } else {
      mount(document.getElementById("coding-agent-hud"));
    }
  })();
  try {
    register("coding-agent-hud", { rna: true, v: 1, kind: "petal" });
  } catch (e) {
  }
})();
