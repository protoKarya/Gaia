/* MEITOU protein · emitted from RNA petals/guidestone-spectrum.ts · do not hand-edit */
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

  // src/petals/guidestone-spectrum.ts
  function playTone(hz, dur = 0.4) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      const ac = new AC();
      const o = ac.createOscillator(), g = ac.createGain();
      o.frequency.value = Math.max(40, Math.min(1760, hz));
      g.gain.value = 0.08;
      o.connect(g);
      g.connect(ac.destination);
      o.start();
      o.stop(ac.currentTime + dur);
    } catch {
    }
  }
  function mount(host) {
    if (host) host.dataset.petal = "guidestone-spectrum";
  }
  var api = { playTone, mount, ensure: mount, legacyGlobal: "GaiaSpectrum", v: 2 };
  register("guidestone-spectrum", api);
  var w = window;
  if (!w.GaiaSpectrum) w.GaiaSpectrum = api;
})();
