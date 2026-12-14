/* Wave I addendum · mesh advertises · HUD expresses · same surface as Gaia */
(() => {
  const CSS = `#capability-surface-hud{margin:8px 0;padding:10px;border:1px solid #4ade8055;border-radius:12px;background:#07140e;color:#e0dcd6;font:11px/1.35 ui-monospace,monospace}
#capability-surface-hud b{color:#86efac}#capability-surface-hud .row{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}
#capability-surface-hud .pill{padding:3px 8px;border-radius:999px;border:1px solid #4ade8055;text-decoration:none;color:#e0dcd6}
#capability-surface-hud .on{border-color:#4ade80;color:#86efac}#capability-surface-hud .off{border-color:#f87171;color:#fca5a5}
#capability-surface-hud .stale{border-color:#fbbf24;color:#fde68a}#capability-surface-hud .sec{margin-top:8px;opacity:.95}
#capability-surface-hud h4{margin:8px 0 4px;font:600 11px ui-monospace,monospace;color:#86efac}`;
  const st = { live: null, mesh: null, place: null, springs: null };

  function layerClass(layer) {
    if (layer === "validated" || layer === "reachable") return "on";
    if (layer === "stale" || layer === "degraded" || layer === "busy") return "stale";
    return "off";
  }

  function pill(name, aliveOrLayer) {
    const cls = typeof aliveOrLayer === "string" ? layerClass(aliveOrLayer) : aliveOrLayer ? "on" : "off";
    const tag = typeof aliveOrLayer === "string" ? aliveOrLayer : aliveOrLayer ? "ok" : "n/a";
    return '<span class="pill ' + cls + '">' + name + " · " + tag + "</span>";
  }

  function paint(host) {
    if (!host) return;
    const b = (st.live && st.live.backends) || {};
    const gates = (st.mesh && st.mesh.gates) || [];
    const byCap = (st.mesh && st.mesh.by_capability) || [];
    const gateRow = gates
      .slice(0, 16)
      .map((g) => pill(g.id, g.live_layer || g.advertised_layer || "unavailable"))
      .join("");
    const capRow = byCap
      .slice(0, 14)
      .map((c) => {
        const n = (c.providers || []).length;
        return '<span class="pill ' + (n ? "on" : "off") + '">' + c.capability + " ×" + n + "</span>";
      })
      .join("");
    const place = st.place
      ? "<div class=\"sec\">placement <code>" +
        (st.place.workload || "") +
        "</code> → <b>" +
        (st.place.provider_gate || "none") +
        "</b> · " +
        (st.place.capability || "") +
        "</div>"
      : "";
    const springsObj = (st.springs && st.springs.springs) || {};
    const springRow = Object.keys(springsObj)
      .slice(0, 12)
      .map((name) => {
        const s = springsObj[name] || {};
        const n = s.capability_count || 0;
        return '<span class="pill ' + (s.present ? "on" : "off") + '">' + name + " · " + n + "</span>";
      })
      .join("");
    host.innerHTML =
      "<div><b>MESH CAPABILITIES</b> · advertise ≠ proof · live /api/mesh-capabilities</div>" +
      '<div class="row">' +
      pill("ollama", b.ollama && b.ollama.alive) +
      pill("fleet", b.fleet && b.fleet.alive) +
      pill("atomic", b.atomic && b.atomic.alive) +
      pill("basalt", b.basalt && b.basalt.alive) +
      pill("qdrant", b.qdrant && b.qdrant.alive) +
      pill("comfy", b.comfyui && b.comfyui.alive) +
      pill("forgejo", b.forgejo && b.forgejo.alive) +
      pill("east", b.eastGate && b.eastGate.alive) +
      pill("biome", b.biomeGate && b.biomeGate.alive) +
      "</div>" +
      "<h4>gates</h4><div class=\"row\">" +
      (gateRow || pill("mesh", false)) +
      "</div>" +
      "<h4>capabilities → providers</h4><div class=\"row\">" +
      (capRow || pill("none", false)) +
      "</div>" +
      "<h4>springs (harvested registries)</h4><div class=\"row\">" +
      (springRow || pill("harvest", false)) +
      "</div>" +
      place +
      "<div class=\"sec\">preferred <code>" +
      ((st.live && st.live.preferred) || "hermes4:14b") +
      "</code> · " +
      '<a class="pill" href="/api/mesh-capabilities">mesh</a> ' +
      '<a class="pill" href="/api/spring-capabilities">springs</a> ' +
      '<a class="pill" href="/api/wave-j-deliverable">wave-j</a> ' +
      '<a class="pill" href="/api/lithium">LiTHIUM</a> ' +
      '<a class="pill" href="/api/local-ai">local-ai</a> ' +
      '<a class="pill" href="/api/capability-surface">surface</a> ' +
      '<a class="pill" href="/api/commercial-capabilities">public</a></div>';
  }

  async function probe() {
    try {
      st.live = await fetch("/api/local-ai", { cache: "no-store" }).then((r) => r.json());
    } catch (_) {
      st.live = null;
    }
    try {
      st.mesh = await fetch("/api/mesh-capabilities", { cache: "no-store" }).then((r) => r.json());
    } catch (_) {
      st.mesh = null;
    }
    try {
      st.place = await fetch("/api/capability-place", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ workload: "bioinformatics" }),
        cache: "no-store",
      }).then((r) => r.json());
    } catch (_) {
      st.place = null;
    }
    try {
      st.springs = await fetch("/api/spring-capabilities", { cache: "no-store" }).then((r) => r.json());
    } catch (_) {
      st.springs = null;
    }
  }

  async function mount(el) {
    let host = el || document.getElementById("capability-surface-hud");
    if (!host) {
      host = document.createElement("div");
      host.id = "capability-surface-hud";
      const stage = document.getElementById("hud-stage") || document.querySelector("main.sn-wrap") || document.body;
      const ca = document.getElementById("coding-agent-hud");
      if (ca && ca.parentNode) ca.insertAdjacentElement("afterend", host);
      else stage.insertBefore(host, stage.firstChild);
    }
    if (!document.getElementById("capability-surface-hud-css")) {
      const s = document.createElement("style");
      s.id = "capability-surface-hud-css";
      s.textContent = CSS;
      document.head.appendChild(s);
    }
    await probe();
    paint(host);
    setInterval(async () => {
      await probe();
      paint(host);
    }, 15000);
    return { ok: true, v: 2 };
  }

  const w = window;
  w.GaiaCapabilitySurface = { mount, v: 2 };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => mount());
  else mount();
})();
