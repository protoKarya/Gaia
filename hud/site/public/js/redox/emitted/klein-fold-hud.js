/* klein-fold-hud — dissolve singular HUD into GAIA@HOME browser · v1 */
"use strict";
(() => {
  const CSS = `#klein-fold-hud{margin:8px 0;padding:10px;border:1px solid #c084fc66;border-radius:12px;background:#0a0812;color:#e8e0f0;font:11px/1.35 ui-monospace,monospace}
#klein-fold-hud b{color:#d8b4fe}#klein-fold-hud .law{color:#a78bfa;margin:0 0 6px}
#klein-fold-hud .row{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}
#klein-fold-hud .pill{padding:3px 8px;border-radius:999px;border:1px solid #c084fc55;background:#12081a;color:#e8e0f0;text-decoration:none}
#klein-fold-hud .pill.on{border-color:#4ade80;color:#86efac}
#klein-fold-hud code{color:#fde047}
#klein-fold-hud .loc{display:grid;grid-template-columns:repeat(auto-fill,minmax(11rem,1fr));gap:4px;margin-top:6px}
#klein-fold-hud .card{border:1px solid #3b2460;border-radius:8px;padding:4px 6px;background:#06040c}
#klein-fold-hud .card a{color:#86efac;text-decoration:none}
#klein-fold-hud .card em{color:#c4b5fd;font-style:normal;font-size:10px;display:block}`;
  const st = { card: null, cats: null };

  function locs(host) {
    const list = (st.card && st.card.localities) || (st.cats && st.cats.localities) || [];
    if (!list.length) return "<div>loading localities…</div>";
    return (
      '<div class="loc">' +
      list
        .map((L) => {
          const tubes = (L.tube || L.tubes || []).join(" · ") || "—";
          return (
            '<div class="card"><a href="' +
            (L.face || "#") +
            '">' +
            (L.id || "?") +
            '</a><em>fold · ' +
            (L.fold || "") +
            "</em><em>tubes · " +
            tubes +
            "</em></div>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  function paint(host) {
    if (!host) return;
    const d = st.card || {};
    const dns = d.dns_safe || {};
    const fp = d.footprint || {};
    host.innerHTML =
      '<div class="law"><b>KLEIN FOLD</b> · symbolic <code>GAIA@HOME</code> · DNS <code>hud.home.primals.eco</code> · singular hud.primals.eco dissolves</div>' +
      '<div class="row">' +
      '<span class="pill ' +
      (d.ok ? "on" : "") +
      '">' +
      (d.ok ? "API LIVE" : "API …") +
      "</span>" +
      '<a class="pill" href="/api/klein-fold" target="_blank" rel="noopener">/api/klein-fold ↗</a>' +
      '<a class="pill" href="/static/klein-fold-localities.json" target="_blank" rel="noopener">localities ↗</a>' +
      '<a class="pill on" href="#body">BODY orrery+desk</a>' +
      '<a class="pill" href="#corona">orrery</a>' +
      '<a class="pill" href="#klein">Klein flip</a>' +
      '<a class="pill" href="https://nestgate.io/#shape-1" rel="noopener">nestgate BODY ↗</a>' +
      '<a class="pill" href="' +
      (dns.hud_fold || "https://hud.home.primals.eco/senses") +
      '">fold WAN</a>' +
      '<a class="pill" href="https://detroit.primals.eco/">detroit face</a>' +
      '<a class="pill" href="https://tuebor.primals.eco/">tuebor tube</a>' +
      "</div>" +
      '<div class="row"><span class="pill on">nestgate BODY Klein-folded into HUD SKIN</span></div>' +
      "<div>pattern <code>" +
      (dns.pattern || "{locality}.hud.home.primals.eco") +
      "</code></div>" +
      "<div>FootPrint · " +
      (fp.may || "touch detroit · spawn tubes as needed") +
      " · <em style=color:#8a857e>" +
      (fp.hold || "mesh HOLD") +
      "</em></div>" +
      locs(host);
  }

  async function probe() {
    try {
      st.card = await fetch("/api/klein-fold", { cache: "no-store" }).then((r) => r.json());
      if (!st.card || st.card.ok === false) st.card = null;
    } catch (_) {
      st.card = null;
    }
    try {
      st.cats = await fetch("/static/klein-fold-localities.json", { cache: "no-store" }).then((r) => r.json());
    } catch (_) {
      st.cats = null;
    }
  }

  function wantFold() {
    const h = (location.hash || "").replace(/^#/, "").toLowerCase();
    return ["klein-fold", "klein", "fold", "gaia-home", "home", "athome"].includes(h);
  }

  async function mount(el) {
    let host = el || document.getElementById("klein-fold-hud");
    if (!host) {
      host = document.createElement("div");
      host.id = "klein-fold-hud";
      const coding = document.getElementById("coding-agent-hud");
      const heart = document.getElementById("biome-heart");
      const stage = document.getElementById("hud-stage") || document.querySelector("main.sn-wrap") || document.body;
      if (coding && coding.parentNode) coding.insertAdjacentElement("afterend", host);
      else if (heart && heart.parentNode) heart.insertAdjacentElement("afterend", host);
      else stage.insertBefore(host, stage.firstChild);
    }
    if (!document.getElementById("klein-fold-hud-css")) {
      const s = document.createElement("style");
      s.id = "klein-fold-hud-css";
      s.textContent = CSS;
      document.head.appendChild(s);
    }
    host.dataset.petal = "klein-fold-hud";
    if (wantFold()) host.scrollIntoView({ block: "nearest", behavior: "smooth" });
    paint(host);
    await probe();
    paint(host);
    setInterval(async () => {
      await probe();
      paint(host);
    }, 25000);
    window.addEventListener("hashchange", () => {
      if (wantFold()) host.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
    return { ok: true };
  }

  const api = { mount, legacyGlobal: "GaiaKleinFold", v: 1 };
  const w = window;
  if (w.GaiaAmalgam && w.GaiaAmalgam.register) {
    try {
      w.GaiaAmalgam.register("klein-fold-hud", api);
    } catch (_) {}
  }
  w.GaiaKleinFold = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => mount());
  else mount();
})();
