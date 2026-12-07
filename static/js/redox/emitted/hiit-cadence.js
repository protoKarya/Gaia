/* MEITOU protein · emitted from RNA petals/hiit-cadence.ts · do not hand-edit */
"use strict";
(() => {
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

  // ../../../../../../Development/FORGE/sporeGarden/rustscript/src/option.ts
  var NONE = Object.freeze({ some: false });

  // src/types/common.ts
  var STACK_LAW = "github>hud-skin>nest-body~primals";

  // src/petals/hiit-cadence.ts
  var EDGES = [
    {
      id: "lara-lattice",
      label: "LARA entity lattice",
      membranes: ["lara"],
      zone: "RECOVERY",
      score: 0.22,
      record: "https://detroit.primals.eco/"
    },
    {
      id: "otis-ichat",
      label: "OTIS / ICHAT criminal search",
      membranes: ["criminal"],
      zone: "RECOVERY",
      score: 0.28,
      record: "https://detroit.primals.eco/"
    },
    {
      id: "pac-board",
      label: "Campaign finance \xD7 board seat",
      membranes: ["campaign", "governance"],
      zone: "TEMPO",
      score: 0.55,
      record: "https://tuebor.primals.eco/"
    },
    {
      id: "lara-governance",
      label: "LARA \xD7 school/governance board",
      membranes: ["lara", "governance"],
      zone: "SPRINT",
      score: 0.82,
      record: "https://detroit.primals.eco/network/"
    },
    {
      id: "money-board",
      label: "990 / money flow \xD7 board capture",
      membranes: ["money", "governance"],
      zone: "SPRINT",
      score: 0.91,
      record: "https://clutch.primals.eco/"
    },
    {
      id: "wilk-vehicles",
      label: "Dark-money vehicle formation (Wilk/Dykema pattern)",
      membranes: ["lara", "campaign", "power"],
      zone: "SPRINT",
      score: 0.94,
      record: "https://detroit.primals.eco/"
    },
    {
      id: "enforcement-bridge",
      label: "Detroit actor \u2194 tuebor enforcement bridge",
      membranes: ["criminal", "enforcement", "detroit", "tuebor"],
      zone: "SPRINT",
      score: 0.88,
      record: "https://tuebor.primals.eco/"
    }
  ];
  var ZONE_COLOR = {
    RECOVERY: "#67e8f9",
    TEMPO: "#fde047",
    SPRINT: "#f87171"
  };
  function scoreEdge(membranes) {
    const m = new Set((membranes || []).map((x) => String(x).toLowerCase()));
    const cross = m.size >= 2;
    const low = ["money", "power", "enforcement"].some((k) => m.has(k));
    if (cross && low) return { zone: "SPRINT", score: 0.9 };
    if (cross) return { zone: "TEMPO", score: 0.6 };
    if (m.has("lara") || m.has("criminal") || m.has("docket")) return { zone: "RECOVERY", score: 0.25 };
    return { zone: "TEMPO", score: 0.45 };
  }
  function nextBurst(n = 3) {
    return EDGES.slice().sort((a, b) => b.score - a.score).slice(0, Math.max(1, n));
  }
  function paint(host) {
    const el = host || document.getElementById("sn-hiit") || document.getElementById("sn-clutch-pane");
    if (!el) return null;
    let box = document.getElementById("sn-hiit");
    if (!box) {
      box = document.createElement("div");
      box.id = "sn-hiit";
      box.setAttribute("data-petal", "hiit-cadence");
      box.setAttribute("data-game", "living");
      if (el.id === "sn-clutch-pane") el.appendChild(box);
      else el.insertBefore(box, el.firstChild);
    }
    const bursts = nextBurst(4);
    box.innerHTML = `
    <div style="margin:6px 0 4px;font:10px/1.3 ui-monospace,monospace;color:#99f6e4">
      <b style="color:#5eead4">HIIT \xB7 living game</b>
      <span style="color:#64748b"> burst \u2192 rest \u2192 burst \xB7 epitope sort feeds zones \xB7 ${STACK_LAW}</span>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:4px;margin:4px 0 8px">
      ${["RECOVERY", "TEMPO", "SPRINT"].map(
      (z) => `<span style="border:1px solid ${ZONE_COLOR[z]}66;color:${ZONE_COLOR[z]};border-radius:999px;padding:1px 8px;font:9px ui-monospace,monospace">${z}</span>`
    ).join("")}
    </div>
    <ol style="margin:0;padding-left:1.1rem;font:10.5px/1.35 ui-monospace,monospace;color:#cbd5e1">
      ${bursts.map(
      (e) => `<li style="margin:3px 0"><span style="color:${ZONE_COLOR[e.zone]}">${e.zone}</span> \xB7 <b>${e.label}</b>
            <span style="color:#64748b">[${e.membranes.join("\xD7")}]</span>
            ${e.record ? `<a href="${e.record}" style="color:#7dd3fc;margin-left:4px">record \u2197</a>` : ""}</li>`
    ).join("")}
    </ol>
    <p style="margin:6px 0 0;font:9.5px ui-monospace,monospace;color:#64748b">
      epitope-sort \xB7 investigation-game \xB7 detroit/tuebor/publicRecord \xB7 no PII \xB7 journal stays local
    </p>`;
    return box;
  }
  function boot() {
    try {
      if (new URLSearchParams(location.search).get("pane") === "1") return;
      if (window !== window.top) return;
    } catch {
    }
    paint();
    try {
      window.dispatchEvent(
        new CustomEvent("gaia-hiit", { detail: { bursts: nextBurst(4), law: "HIIT cadence \xB7 living game" } })
      );
    } catch {
    }
  }
  var api = {
    v: 2,
    rna: true,
    EDGES,
    scoreEdge,
    nextBurst,
    paint,
    boot,
    stack: STACK_LAW,
    legacyGlobal: "GaiaHiit"
  };
  register("hiit-cadence", api);
  window.GaiaHiit = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(boot, 700));
  else setTimeout(boot, 700);
})();
