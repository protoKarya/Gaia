/* MEITOU protein · emitted from RNA petals/kevin-desk.ts · do not hand-edit */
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

  // src/petals/kevin-desk.ts
  var OUTER_TRIAD = [
    { id: "kevin", href: "https://kevin.primals.eco/", card: "I AM MY OWN NULL CENTER", role: "NULL CENTER" },
    { id: "hud", href: "https://hud.primals.eco/senses", card: "hud \xB7 Earth", role: "instrument" },
    { id: "water", href: "https://water.primals.eco/", card: "water \xB7 Faithful", role: "GUT" }
  ];
  var BEATS = [
    { k: "WHO", href: "https://kevin.primals.eco/#who" },
    { k: "WHAT", href: "https://thesis.primals.eco/" },
    { k: "WHY", href: "https://sporeprint.primals.eco/philosophy/" },
    { k: "WHERE", href: "https://hud.primals.eco/senses#watering" },
    { k: "HOW", href: "https://kevin.primals.eco/#metal" },
    { k: "NULL", href: "https://cogen.primals.eco/NULL_IS_BANG/" },
    { k: "WALK", href: "https://hud.primals.eco/webb" },
    { k: "SCIENCE", href: "https://sporeprint.primals.eco/science/" }
  ];
  function mount(host) {
    if (!host) return;
    host.dataset.petal = "kevin-desk";
    host.innerHTML = "<b>∅ NULL CENTER</b> " + OUTER_TRIAD.map((t) => `<a class="grx-vbtn" href="${t.href}">${t.card}</a>`).join(" ") + "<div>" + BEATS.map((b) => `<a class="grx-vbtn" href="${b.href}">${b.k}</a>`).join(" ") + "</div>";
  }
  var api = { mount, OUTER_TRIAD, BEATS, legacyGlobal: "GaiaKevinDesk", v: 6, rna: true };
  register("kevin-desk", api);
  var w = window;
  if (!w.GaiaKevinDesk) w.GaiaKevinDesk = api;
  else Object.assign(w.GaiaKevinDesk, api);
})();
