/* MEITOU protein · emitted from RNA petals/vine-gossip-deck.ts · do not hand-edit */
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

  // src/petals/vine-gossip-deck.ts
  var boot = () => {
  };
  (function() {
    if (window.GaiaVineGossipDeck) return;
    function topicEntries(vine, t) {
      const raw = (((vine || {}).topics || {})[t] || {}).result;
      if (Array.isArray(raw)) return raw;
      if (raw && Array.isArray(raw.entries)) return raw.entries;
      return [];
    }
    function renderTopicCard(title, color, entries, countFallback) {
      const cnt = entries.length || countFallback || 0;
      const rows = entries.slice(0, 4).map((e) => {
        const k = e.key || e.id || "entry";
        const og = e.origin_gate || e.payload && e.payload.gate || "local";
        const val = JSON.stringify(e.payload || e).slice(0, 84);
        return `<div style="padding:4px 6px;margin-top:4px;background:#050912;border-left:2px solid ${color};border-radius:4px;font-size:9.5px">
        <div style="color:${color};font-weight:700">${k} <span style="color:#64748b">(${og})</span></div>
        <div style="color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${val}</div>
      </div>`;
      }).join("");
      return `<div class="sn-box" style="border-color:${color}44">
      <h3 style="color:${color}"><span>${title}</span><span class="sn-pill" style="border-color:${color}66;color:${color}">${cnt}</span></h3>
      ${rows || `<div style="font-size:9.5px;color:#64748b">Awaiting next G65 gossip pulse\u2026</div>`}
    </div>`;
    }
    function render(data) {
      const d = data || {};
      const tw = d.tower_atomic || {};
      const vn = d.swarmvine_gossip || {};
      const vst = vn.status && vn.status.result || {};
      const pre = tw.vine_bat_preaccept && tw.vine_bat_preaccept.result || {};
      const maskBin = Number(tw.epitope_mask || 0).toString(2).padStart(6, "0");
      return `
      <div class="sn-box" style="border-color:#4ade8066">
        <h3>
          <span>\u{1F9A8} TOWER ATOMIC (bearDog + songBird + skunkBat) \xB7 skunky Lock-Free Ingest \u27C2 \u{1F33F} swarmVine Gossip</span>
          <button class="grx-mini-btn on" data-skunky-pulse="1">\u{1F9A8} Pulse skunky \u2192 swarmVine</button>
        </h3>
        <div class="sn-kv" style="display:flex;flex-wrap:wrap;gap:12px">
          <span>Quorum: <b style="color:#4ade80">${tw.quorum || "3/3"}</b></span>
          <span>bearDog: <b>${tw.beardog ? "\u{1F7E2}" : "\u26AA"}</b> \xB7 songBird: <b>${tw.songbird ? "\u{1F7E2}" : "\u26AA"}</b> \xB7 skunkBat: <b>${tw.skunkbat ? "\u{1F7E2}" : "\u26AA"} (${tw.skunkbat_latency_us || 0}\xB5s)</b></span>
          <span>Atomic Ingested: <b style="color:#fde047">${tw.atomic_ingested || 0}</b> (Self: ${tw.human_self || 0} \xB7 Agents: ${tw.agents || 0} \xB7 Chorus: ${tw.chorus_bots || 0})</span>
          <span>Epitope Mask: <b style="color:#2dd4bf">0b${maskBin}</b></span>
          <span>vine-bat Pre-Accept: <b style="color:#86efac">${pre.verdict === "allow" || pre.suspicious === false ? "ALLOW \u2713 (8/8 checks)" : "GUARDED"}</b></span>
          <span>swarmVine (${vn.gate || d.gate || "gate"}): <b style="color:#c084fc">${vn.alive ? "LIVE G65" : "STANDBY"}</b> \xB7 ingested=<b>${vst.total_ingested || 0}</b> \xB7 nonces=<b>${vst.nonce_history_size || 0}</b></span>
        </div>
      </div>
      <div class="sn-grid3">
        ${renderTopicCard("\u{1F5FC} topic: tower", "#4ade80", topicEntries(vn, "tower"), vst.tower_entries)}
        ${renderTopicCard("\u{1F30D} topic: data", "#2dd4bf", topicEntries(vn, "data"), vst.data_entries)}
        ${renderTopicCard("\u{1F9E0} topic: compute", "#fde047", topicEntries(vn, "compute"), vst.compute_entries)}
        ${renderTopicCard("\u{1F6E1}\uFE0F topic: defense", "#fb7185", topicEntries(vn, "defense"), vst.defense_entries)}
      </div>`;
    }
    window.GaiaVineGossipDeck = { render };
    boot = function() {
    };
  })();
  var api = {
    v: 2,
    rna: true,
    boot: () => boot(),
    stack: STACK_LAW
  };
  register("vine-gossip-deck", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
