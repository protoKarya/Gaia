/* MEITOU protein · emitted from RNA petals/mic-petaltongue.ts · do not hand-edit */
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

  // src/petals/mic-petaltongue.ts
  var NOTES = ["C", "C#", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B"];
  var st = { active: false, hz: 130.8, note: "C3", bpm: 102 };
  function hzToNote(hz) {
    const m = Math.round(12 * Math.log2(Math.max(hz, 55) / 440) + 69);
    return `${NOTES[(m % 12 + 12) % 12]}${Math.floor(m / 12) - 1}`;
  }
  function detectPitch(buf, sr) {
    let rms = 0;
    for (let i = 0; i < buf.length; i++) rms += buf[i] * buf[i];
    if (Math.sqrt(rms / buf.length) < 0.018) return None();
    let bestK = -1, bestC = 0;
    for (let k = Math.floor(sr / 520); k < Math.floor(sr / 75); k++) {
      let c = 0;
      for (let i = 0; i < 512; i++) c += buf[i] * buf[i + k];
      if (c > bestC) {
        bestC = c;
        bestK = k;
      }
    }
    return bestK > 0 ? Some(sr / bestK) : None();
  }
  async function converse(text) {
    const w = window;
    const v = w.GaiaRedoxBus?.state?.vantage || "local";
    try {
      const r = await fetch("/api/voice/converse", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ text, note: st.note, pitch_hz: st.hz, bpm: st.bpm, vantage: v })
      }).then((x) => x.json());
      return Ok(r);
    } catch {
      return Err({ kind: "fetch" });
    }
  }
  function lockPitch(hz, nowMs, lastBeat) {
    st.hz = hz;
    st.note = hzToNote(hz);
    const dt = nowMs - lastBeat.t;
    if (dt > 290) {
      if (dt < 1400) st.bpm = Math.max(72, Math.min(164, 6e4 / dt));
      lastBeat.t = nowMs;
    }
  }
  var api = {
    st,
    converse,
    hzToNote,
    detectPitch,
    lockPitch,
    legacyGlobal: "GaiaPetalMic",
    v: 2
  };
  register("mic-petaltongue", api);
  var win = window;
  if (!win.GaiaPetalMic) win.GaiaPetalMic = api;
})();
