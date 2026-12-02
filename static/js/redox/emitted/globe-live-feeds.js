/* MEITOU protein · emitted from RNA petals/globe-live-feeds.ts · do not hand-edit */
"use strict";
(() => {
  // ../../../../../../Development/FORGE/sporeGarden/rustscript/src/result.ts
  function Ok(value) {
    return { ok: true, value };
  }
  function Err(error) {
    return { ok: false, error };
  }

  // ../../../../../../Development/FORGE/sporeGarden/rustscript/src/option.ts
  function Some(value) {
    return { some: true, value };
  }
  var NONE = Object.freeze({ some: false });
  function None() {
    return NONE;
  }
  function isSome(opt) {
    return opt.some;
  }
  function fromNullable(value) {
    return value != null ? Some(value) : None();
  }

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

  // src/petals/globe-live-feeds.ts
  function setText(id, v) {
    const el = document.getElementById(id);
    if (el) el.textContent = v;
  }
  function fmt(n) {
    if (n == null || n === "") return "\u2014";
    try {
      return Number(n).toLocaleString();
    } catch {
      return String(n);
    }
  }
  function paint(host) {
    host.innerHTML = `<div class="sn-grid2"><div class="sn-box" style="border-color:#5ab87a66"><h3><span>MEMBRANE \xB7 live</span></h3><div class="sn-kv"><div>humans: <b id="lm-humans">\u2014</b> \xB7 sessions: <b id="lm-sessions">\u2014</b></div><div>fleet: <b id="lm-fleet">\u2014</b> \xB7 ghosts: <b id="lm-ghosts">\u2014</b></div><div>S/N: <b id="lm-sn">\u2014</b> \xB7 selectivity: <b id="lm-sel">\u2014</b></div><div>braids: <b id="lm-braids">\u2014</b> \xB7 shifters: <b id="lm-shift">\u2014</b> \xB7 passages: <b id="lm-pass">\u2014</b></div><div>wake: <b id="lm-wake">\u2014</b> \xB7 perturb: <b id="lm-perturb">\u2014</b></div></div></div><div class="sn-box" style="border-color:#58a6ff66"><h3><span>GEOGRAPHY \xB7 who's where</span><span style="display:flex;gap:6px;flex-wrap:wrap"><a class="grx-vbtn" href="/atlas">atlas \u2197</a><a class="grx-vbtn" href="/senses#membrane">membrane</a></span></h3><div class="sn-kv"><div><b style="color:#3fb950">Michigan</b> \u2014 sovereign home</div><div id="glf-geo-dyn" style="color:#8b949e">polling faces\u2026</div></div></div></div>`;
  }
  async function json(url) {
    try {
      const r = await fetch(url, { cache: "no-store" });
      if (!r.ok) return Err({ kind: "fetch", where: url });
      return Ok(await r.json());
    } catch {
      return Err({ kind: "fetch", where: url });
    }
  }
  async function tick() {
    const chip = await json("/chipmunk");
    const human = await json("/human");
    let senses = await json("/api/senses");
    if (!senses.ok) senses = await json("/senses");
    const c = chip.ok ? chip.value : {};
    const h = human.ok ? human.value : {};
    const b = senses.ok ? senses.value : {};
    const e = h.energy || {};
    const g = b.graph || {};
    const m = h.membrane || {};
    const w = window;
    setText("lm-humans", fmt(h.unique_ips ?? h.humans_genuine ?? "\u2014"));
    setText("lm-sessions", fmt(e.total_sessions ?? "\u2014"));
    const fleet = h.fleet?.total_requests ?? w._liveFleetCount;
    setText("lm-fleet", fmt(fleet ?? "\u2014"));
    setText("lm-ghosts", w._liveBannedNow != null ? `${w._liveBannedNow} banned` : fmt(h.fleet?.deep_classified ?? "\u2014"));
    setText("lm-sn", String(Math.round(Number(e.signal_to_noise) || 0) || "\u2014"));
    setText("lm-sel", m.selectivity != null ? String(m.selectivity) : "\u2014");
    setText("lm-braids", fmt(g.active_routes ?? "\u2014"));
    setText("lm-shift", fmt(g.shifters ?? 0));
    setText("lm-pass", fmt(g.total_passages ?? "\u2014"));
    setText("lm-wake", c.wake_level != null ? Number(c.wake_level).toFixed(3) : "\u2014");
    setText("lm-perturb", m.perturbation != null ? Number(m.perturbation).toFixed(3) : "\u2014");
    const geo = fromNullable(document.getElementById("glf-geo-dyn"));
    if (isSome(geo)) {
      const heart = b.heart;
      const bpm = heart?.bpm ?? heart?.rate ?? "\u2014";
      const tower = b.tower_atomic?.quorum ?? "\u2014";
      geo.value.textContent = `heart ${bpm} \xB7 tower ${tower}`;
    }
  }
  function mount(host) {
    const h = fromNullable(host);
    if (!isSome(h)) return Err({ kind: "no_host" });
    paint(h.value);
    void tick();
    const w = window;
    if (!w._glfTimer) w._glfTimer = window.setInterval(() => {
      void tick();
    }, 3e4);
    return Ok(void 0);
  }
  var api = {
    mount: (host) => {
      mount(host);
    },
    tick,
    legacyGlobal: "GaiaGlobeLiveFeeds"
  };
  register("globe-live-feeds", api);
})();
