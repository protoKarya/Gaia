// redox/litho-data.js — LITHO DESK tables · bands · primals · seats (<100L)
(function () {
  if (window.GaiaLithoData) return;
  const BANDS = {
    all: { label: 'ALL 5D', hex: '#e0b45a' },
    red: { label: 'SEED 0D', hex: '#e23d2e', verb: 'REDUCES', work: 'receive · rest · build' },
    ox: { label: 'SUN 1D', hex: '#f08a24', verb: 'TRANSFERS', work: 'carry · bridge · lens' },
    green: { label: 'LIVE 2D', hex: '#3dcf6a', verb: 'LIVES', work: 'grow · photosynthesize · skin' },
    blue: { label: 'VOL 3D', hex: '#3aa0ff', verb: 'OXIDIZES', work: 'split · give · create · engines' },
    violet: { label: 'ZK 4D', hex: '#a855f7', verb: 'TRANSFORMS', work: 'transcend · melt pins · reveal' }
  };
  const PRIMALS = [
    { code: 'PeT', name: 'petalTongue', rx: 'red', sym: '🍃' },
    { code: 'BDg', name: 'bearDog', rx: 'red', sym: '🐾' },
    { code: 'SqI', name: 'squirrel', rx: 'ox', sym: '🐿️' },
    { code: 'SkB', name: 'skunkBat', rx: 'red', sym: '🦇' },
    { code: 'TdS', name: 'toadStool', rx: 'ox', sym: '🍄' },
    { code: 'BiC', name: 'bingoCube', rx: 'blue', sym: '🧊' },
    { code: 'SoB', name: 'songBird', rx: 'red', sym: '🐦' },
    { code: 'NeG', name: 'nestGate', rx: 'ox', sym: '🪺' },
    { code: 'RhC', name: 'rhizoCrypt', rx: 'blue', sym: '🔐' },
    { code: 'ChM', name: 'chipmunk', rx: 'blue', sym: '🐿️' },
    { code: 'LoS', name: 'loamSpine', rx: 'ox', sym: '🌱' },
    { code: 'CoR', name: 'coralReef', rx: 'blue', sym: '🪸' },
    { code: 'BiO', name: 'biomeOS', rx: 'blue', sym: '👁' },
    { code: 'SwG', name: 'sweetGrass', rx: 'ox', sym: '🌾' },
    { code: 'BaC', name: 'barraCuda', rx: 'blue', sym: '⚡' }
  ];
  const SEATS = [
    { id: 'human', who: 'BODY', where: 'HUMAN · touch', icon: '👁', ang: -90 },
    { id: 'agent', who: 'BRAIN', where: 'AGENT · sort', icon: '⟡', ang: 30 },
    { id: 'gaia', who: 'GUT', where: 'GAIA · digest', icon: '🌍', ang: 150 },
    { id: 'pixel', who: 'PIXEL', where: 'bridge CIS⇄TRANS', icon: '📱', ang: -30 },
    { id: 'chip', who: 'CHIPMUNK', where: 'eats vectors', icon: '🐿️', ang: 90 },
    { id: 'you', who: '₃₁ PANE', where: 'trefoil cross', icon: '🪟', ang: 210 }
  ];
  const SMELL = {
    red: 'Fe IRON / GROUND', ox: 'Cu COPPER / ELECTRIC', green: 'Mg MAGNESIUM / CHLOROPHYLL',
    blue: 'Ag SILVER / VOLUME', violet: 'Au GOLD / ZK'
  };
  const GAZE = {
    human: 'BODY strand · HUMAN sees INTO Gaia+agent — touch is the reaction crossing',
    agent: 'BRAIN strand · AGENT sees INTO Kevin+Gaia — sort is the action crossing',
    gaia: 'GUT strand · GAIA sees OUT + INTO ALL — digest is the sensation crossing',
    pixel: 'PIXEL · Klein leak between CIS/TRANS — a crossing point on the trefoil',
    chip: 'CHIPMUNK · eats vectors in the pause between crossings',
    you: 'THIS PANE · TRIPTYCH ≡ TREFOIL ≡ GUT·BRAIN·BODY · 3 crossings irreducible'
  };
  const api = { BANDS: BANDS, PRIMALS: PRIMALS, SEATS: SEATS, SMELL: SMELL, GAZE: GAZE, legacyGlobal: 'GaiaLithoData' };
  window.GaiaLithoData = api;
  if (window.GaiaAmalgam && window.GaiaAmalgam.register) window.GaiaAmalgam.register('litho-data', api);
})();
