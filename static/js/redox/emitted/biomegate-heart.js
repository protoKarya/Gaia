/* biomegate-heart — HUD AI backend = biomeGate HEART · v3 */
"use strict";
(() => {
  const HEART = "http://192.168.4.114:11434";
  const FLEET = "http://127.0.0.1:11435";
  const PREF = "gaia-tissue-code:2026-12-05";
  const CSS = `#biome-heart{margin:8px 0;padding:10px;border:1px solid #f08a2466;border-radius:12px;background:#0a0c10;color:#e0dcd6;font:11px/1.35 ui-monospace,monospace}
#biome-heart b{color:#f08a24}#biome-heart .law{color:#5aad72;margin:0 0 6px}
#biome-heart .row{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}
#biome-heart .pill{padding:3px 8px;border-radius:999px;border:1px solid #f08a2455;background:#071018;color:#e0dcd6;text-decoration:none}
#biome-heart .pill.on{border-color:#4ade80;color:#86efac}
#biome-heart .pill.off{opacity:.55;border-style:dashed}
#biome-heart .atom{margin-top:6px;padding:8px;border:1px solid #58a6ff55;border-radius:8px;background:#05080e}
#biome-heart .q{color:#fde047;font-weight:700}`;

  const st = { heart: false, fleet: false, models: 0, tissue: [], seat: null };

  function paint(host) {
    if (!host) return;
    const live = st.heart || st.fleet;
    host.innerHTML =
      '<div class="law"><b>biomeGate · HUD AI BACKEND</b> · HEART .114:11434 · fleet :11435 · GAIA@HOME o.69.0.96.O</div>' +
      '<div class="row">' +
      '<span class="pill ' + (st.heart ? "on" : "off") + '">HEART ' + (st.heart ? "LIVE" : "dn") + "</span>" +
      '<span class="pill ' + (st.fleet ? "on" : "off") + '">fleet ' + (st.fleet ? "LIVE" : "dn") + "</span>" +
      '<span class="pill">' + st.models + " models</span>" +
      '<span class="pill">' + PREF + "</span>" +
      '<a class="pill" href="/api/local-ai" target="_blank" rel="noopener">/api/local-ai ↗</a>' +
      '<a class="pill" href="/api/fleet" target="_blank" rel="noopener">/api/fleet ↗</a>' +
      "</div>" +
      '<div class="atom"><div class="q">HUD TEXT → ' + (st.heart ? "biomeGate HEART" : st.fleet ? "fleet→heart" : "seeking…") + "</div>" +
      "<div>openai " + (st.fleet ? FLEET : HEART) + "/v1 · key ollama · tissues " + (st.tissue.slice(0, 4).join(" · ") || "—") + "</div>" +
      '<div style="color:#8a857e;margin-top:4px">Cursor + HUD drink the same mouth · Ultra stays BIG BROTHER only when chosen</div></div>';
  }

  async function probeMouth(url) {
    try {
      const r = await fetch(url + "/api/tags", { cache: "no-store", mode: "cors", signal: AbortSignal.timeout?.(2500) });
      if (!r.ok) return null;
      return await r.json();
    } catch (_) {
      return null;
    }
  }

  async function probe() {
    const h = await probeMouth(HEART);
    st.heart = !!(h && h.models);
    if (st.heart) {
      st.models = h.models.length;
      st.tissue = h.models.map((m) => m.name).filter((n) => /gaia-tissue/.test(n));
      st.seat = "biomeGate";
    }
    try {
      const f = await fetch(FLEET + "/health", { cache: "no-store", signal: AbortSignal.timeout?.(1500) });
      st.fleet = f.ok;
    } catch (_) {
      st.fleet = false;
    }
    if (!st.heart) {
      try {
        const j = await fetch("/api/local-ai", { cache: "no-store" }).then((r) => r.json());
        if (j && j.hud_ai) {
          st.heart = !!j.hud_ai.alive;
          st.seat = j.hud_ai.backend;
        }
      } catch (_) {}
    }
    if (st.heart || st.fleet) {
      document.documentElement.setAttribute("data-heart", "biomegate");
      document.documentElement.setAttribute("data-hud-ai", "biomeGate");
      document.documentElement.setAttribute("data-hud-ai-url", st.fleet ? FLEET + "/v1" : HEART + "/v1");
    }
    const hrt = document.getElementById("sn-heart");
    if (hrt) {
      hrt.textContent = st.heart
        ? "♥ biomeGate · " + st.models + " · AI"
        : st.fleet
          ? "♥ fleet→heart"
          : "♥ seeking heart";
      hrt.title = (st.fleet ? FLEET : HEART) + "/v1 · " + PREF;
    }
    return st.heart || st.fleet;
  }

  async function mount(el) {
    let host = el || document.getElementById("biome-heart");
    if (!host) {
      host = document.createElement("div");
      host.id = "biome-heart";
      const stage = document.getElementById("hud-stage") || document.getElementById("sn-campfire") || document.querySelector("main.sn-wrap") || document.body;
      stage.insertBefore(host, stage.firstChild);
    }
    if (!document.getElementById("biome-heart-css")) {
      const s = document.createElement("style");
      s.id = "biome-heart-css";
      s.textContent = CSS;
      document.head.appendChild(s);
    }
    host.dataset.petal = "biomegate-heart";
    paint(host);
    await probe();
    paint(host);
    setInterval(async () => {
      await probe();
      paint(host);
    }, 20000);
    return { ok: true, value: undefined };
  }

  const api = { mount, legacyGlobal: "GaiaBiomeHeart", v: 3, heart: HEART, fleet: FLEET, preferred: PREF };
  const w = window;
  if (w.GaiaAmalgam && w.GaiaAmalgam.register) {
    try {
      w.GaiaAmalgam.register("biomegate-heart", api);
    } catch (_) {}
  }
  w.GaiaBiomeHeart = api;
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      const el = document.getElementById("biome-heart");
      if (el) mount(el);
    });
  } else if (document.getElementById("biome-heart")) {
    mount(document.getElementById("biome-heart"));
  }
})();
