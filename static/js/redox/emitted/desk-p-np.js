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
  var LAW = "DESK = HUD EDGE = P \xB7 NP \xB7 \u2212i \xB7 +90";
  var CORNERS = [
    { sel: ".sn-angle", desk: "p", label: "P", title: "P \xB7 acute \xB7 DESK hangs here \xB7 HUD EDGE" },
    { sel: ".sn-obtuse", desk: "np", label: "NP", title: "NP \xB7 obtuse \xB7 DESK EDGE \xB7 info corner" },
    { sel: ".sn-sw", desk: "not", label: "\u2212i", title: "\u2212i \xB7 \u221290 \xB7 DESK EDGE south-west" },
    { sel: ".sn-ne", desk: "np-hang", label: "+90", title: "+90 \xB7 +i \xB7 DESK EDGE north-east" }
  ];
  function lockCorners() {
    for (const c of CORNERS) {
      const el = document.querySelector(c.sel);
      if (!el) continue;
      el.setAttribute("data-desk", c.desk);
      el.setAttribute("data-hud-edge", "1");
      el.setAttribute("title", c.title);
      el.textContent = c.label;
    }
  }
  function gotoDesk(from = "desk") {
    document.documentElement.dataset.hudEdge = "1";
    document.documentElement.dataset.hudEdgeFrom = from;
    const cam = window.GaiaHudCam;
    if (cam?.goto) cam.goto("desk");
    else if (location.hash !== "#desks") location.hash = "desks";
  }
  var api = { lockCorners, gotoDesk, law: LAW, legacyGlobal: "GaiaDeskPNP", v: 3 };
  register("desk-p-np", api);
  var w = window;
  if (!w.GaiaDeskPNP) w.GaiaDeskPNP = api;
})();
