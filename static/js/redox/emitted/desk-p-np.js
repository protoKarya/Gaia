/* MEITOU protein · emitted from RNA petals/desk-p-np.ts · do not hand-edit */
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

  // src/petals/desk-p-np.ts
  var LAW = "desk-up-top-p-np";
  function lockCorners() {
    const p = document.querySelector(".sn-angle");
    if (p) {
      p.setAttribute("data-desk", "p");
      p.setAttribute("title", "P \xB7 acute \xB7 --rad-p \xB7 DESK hangs here");
      p.textContent = "P";
    }
    const np = document.querySelector(".sn-obtuse");
    if (np) {
      np.setAttribute("data-desk", "np");
      np.setAttribute("title", "NP \xB7 obtuse \xB7 --rad-np \xB7 info corner");
    }
    const sw = document.querySelector(".sn-sw");
    if (sw) {
      sw.setAttribute("data-desk", "not");
      sw.setAttribute("title", "\u221290 = \u2212i \xB7 NOT the desk");
    }
  }
  var api = { lockCorners, law: LAW, legacyGlobal: "GaiaDeskPNP", v: 2 };
  register("desk-p-np", api);
  var w = window;
  if (!w.GaiaDeskPNP) w.GaiaDeskPNP = api;
})();
