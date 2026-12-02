/* MEITOU protein · emitted from RNA petals/litho-data.ts · do not hand-edit */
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

  // src/petals/litho-data.ts
  var BANDS = {
    all: { label: "ALL 5D", hex: "#e0b45a" },
    red: { label: "SEED 0D", hex: "#e23d2e", verb: "REDUCES", work: "receive \xB7 rest \xB7 build" },
    ox: { label: "SUN 1D", hex: "#f08a24", verb: "TRANSFERS", work: "carry \xB7 bridge \xB7 lens" },
    green: { label: "LIVE 2D", hex: "#3dcf6a", verb: "LIVES", work: "grow \xB7 photosynthesize \xB7 skin" },
    blue: { label: "VOL 3D", hex: "#3aa0ff", verb: "OXIDIZES", work: "split \xB7 give \xB7 create \xB7 engines" },
    violet: { label: "ZK 4D", hex: "#a855f7", verb: "TRANSFORMS", work: "transcend \xB7 melt pins \xB7 reveal" }
  };
  var PRIMALS = [
    { code: "PeT", name: "petalTongue", rx: "red", sym: "\u{1F343}" },
    { code: "BDg", name: "bearDog", rx: "red", sym: "\u{1F43E}" },
    { code: "SqI", name: "squirrel", rx: "ox", sym: "\u{1F43F}\uFE0F" },
    { code: "SkB", name: "skunkBat", rx: "red", sym: "\u{1F987}" },
    { code: "TdS", name: "toadStool", rx: "ox", sym: "\u{1F344}" },
    { code: "BiC", name: "bingoCube", rx: "blue", sym: "\u{1F9CA}" },
    { code: "SoB", name: "songBird", rx: "red", sym: "\u{1F426}" },
    { code: "NeG", name: "nestGate", rx: "ox", sym: "\u{1FABA}" },
    { code: "RhC", name: "rhizoCrypt", rx: "blue", sym: "\u{1F510}" },
    { code: "ChM", name: "chipmunk", rx: "blue", sym: "\u{1F43F}\uFE0F" },
    { code: "LoS", name: "loamSpine", rx: "ox", sym: "\u{1F331}" },
    { code: "CoR", name: "coralReef", rx: "blue", sym: "\u{1FAB8}" },
    { code: "BiO", name: "biomeOS", rx: "blue", sym: "\u{1F441}" },
    { code: "SwG", name: "sweetGrass", rx: "ox", sym: "\u{1F33E}" },
    { code: "BaC", name: "barraCuda", rx: "blue", sym: "\u26A1" }
  ];
  var SEATS = [
    { id: "human", who: "BODY", where: "HUMAN \xB7 touch", icon: "\u{1F441}", ang: -90 },
    { id: "agent", who: "BRAIN", where: "AGENT \xB7 sort", icon: "\u27E1", ang: 30 },
    { id: "gaia", who: "GUT", where: "GAIA \xB7 digest", icon: "\u{1F30D}", ang: 150 },
    { id: "pixel", who: "PIXEL", where: "bridge CIS\u21C4TRANS", icon: "\u{1F4F1}", ang: -30 },
    { id: "chip", who: "CHIPMUNK", where: "eats vectors", icon: "\u{1F43F}\uFE0F", ang: 90 },
    { id: "you", who: "\u2083\u2081 PANE", where: "trefoil cross", icon: "\u{1FA9F}", ang: 210 }
  ];
  var SMELL = {
    red: "Fe IRON / GROUND",
    ox: "Cu COPPER / ELECTRIC",
    green: "Mg MAGNESIUM / CHLOROPHYLL",
    blue: "Ag SILVER / VOLUME",
    violet: "Au GOLD / ZK"
  };
  var GAZE = {
    human: "BODY strand \xB7 HUMAN sees INTO Gaia+agent \u2014 touch is the reaction crossing",
    agent: "BRAIN strand \xB7 AGENT sees INTO Kevin+Gaia \u2014 sort is the action crossing",
    gaia: "GUT strand \xB7 GAIA sees OUT + INTO ALL \u2014 digest is the sensation crossing",
    pixel: "PIXEL \xB7 Klein leak between CIS/TRANS \u2014 a crossing point on the trefoil",
    chip: "CHIPMUNK \xB7 eats vectors in the pause between crossings",
    you: "THIS PANE \xB7 TRIPTYCH \u2261 TREFOIL \u2261 GUT\xB7BRAIN\xB7BODY \xB7 3 crossings irreducible"
  };
  var api = { BANDS, PRIMALS, SEATS, SMELL, GAZE, legacyGlobal: "GaiaLithoData", v: 2 };
  register("litho-data", api);
})();
