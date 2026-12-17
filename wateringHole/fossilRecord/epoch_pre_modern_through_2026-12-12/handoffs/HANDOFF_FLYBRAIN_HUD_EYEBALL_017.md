# HANDOFF · flyBrain · HUD as fruit-fly eyeball · 017 · 2026-12-10

**Law:** Gaia **IS** the flyBrain. The HUD is the **eyeball** (compound optic surface). A software NPU (connectome reservoir + bingoCube) drives what the eye looks at.

**Ethic:** borrowed, never stolen · Costi / ESA fly_connectome · FlyWire kin · bingoCube nautilus already house ESN+shell.

**Prior:** `HANDOFF_NPU_THREEBODY_CONNECTOME_016.md` · FootPrint `ORRERY_TEAM_HANDOFF.md` (CR3BP · NPU plate).

---

## 1. Concept (one sentence)

**Gaia (flyBrain / software NPU) predicts and steers; bingoCube chooses *where*; the HUD paints *what* the compound eye sees on FootPrint / mesh / desks.**

```text
WORLD (FootPrint · LAN · WAN · orrery)
        ▲
        │ gaze / seat / GIS paint
HUD = COMPOUND EYE (ommatidia · chiasm · desks)
        ▲
        │ Attention × Curiosity × Interaction  (saccade)
bingoCube = LOCATOR / REVEAL / NAUTILUS SHELL
        ▲
        │ reservoir state · readout · NPU seats
GAIA = flyBrain (connectome ESN + organism loop)
```

| Layer | Drosophila analog | Gaia surface |
|---|---|---|
| Compound eye | Ommatidia / retina | HUD senses · stereo-chiasm · `/eye` organ |
| Optic lobes | Lamina → medulla → lobula | petalTongue desks · living shells · corpus paint |
| Attention / saccade | Where the fly looks | **bingoCube** A×C×I · QR pair · FootPrint seat |
| Central brain | Reservoir + readout | **Gaia** connectome ESN · nautilus shell · NODE Atomic |
| Motor / world | Flight / CR3BP path | FootPrint orrery · Frame · Akida · mesh actuators |

**Identity stamp:** `organ: flyBrain` · Gaia is not “using” a fly model — she *is* the brain that drives the HUD eyeball.

---

## 2. Review — current HUD (evidence inventory 2026-12-10)

### Hosts (HEAD / BODY / mouths)

| Host | Role now |
|---|---|
| `hud.home.primals.eco/senses` | Live Klein-fold workspace |
| `hud.primals.eco/` | DISSOLVE only (not the desk) |
| `nestgate.io` (+ `/play`) | BODY / THROUGH · Numinous |
| `footprint.primals.eco` | GIS world the eye looks at |
| `detroit` / `tuebor` / `clutch` | Wide-body + tail investigation |
| Engine | `primals/gaia-hud-rs` living shells + `data/organs` (~104) |

### Living shells already eye-shaped

| Slug | Role |
|---|---|
| `senses` | OUTER Trefoil + desks (default eyeball surface) |
| `bingo` / `bingo-trust` | Mesh locator ⟂ FootPrint (A×C×I) |
| `anchor` / `left-eye` | Mobile left-eye · gyro · Pixel CIS |
| `dissolve` | Singular land face |
| `play` / `nestgate` / `paintings` / `detroit` / … | Rooms, body, ectoderm, record |

### Petals already neural / ocular

| Petal | Role |
|---|---|
| `stereo-chiasm` | L grapheneGate · R π-body · **unblinking 3rd eye = HUD** |
| `bingocube` + `bingocube-live` | 5×5 grid · wave/photon/reaction · FootPrint iframe |
| `gaia-eyes` / organ `eye.json` | Cursor = iris · saccade trail |
| `footprint-live` / IDE bridge | World paint into SKIN |
| `npu-threebody.html` | Status plate only (infra/hud) — **not** a first-class senses tab yet |

### Gaps (why flyBrain is next)

1. NPU / Drosophila is a **status plate**, not a driving loop into the eye.
2. bingoCube HUD face is **locator UI**; nautilus `brain.rs` (ESN + shell) is not wired to senses.
3. Stereo chiasm is **vertebrate 3-eye**; flyBrain wants **compound** metaphor (many facets / ommatidia) without throwing away L/R/3rd.
4. No single organ slug `flybrain` / `compound-eye` yet.
5. Connectome W not yet subsampled to NODE `ml.esn_predict` for live HUD readout.

---

## 3. bingoCube — next HUD project (why it fits)

| Asset | Path | flyBrain use |
|---|---|---|
| Core 5×5 + reveal | `primals/bingoCube/crates/core` | Ommatidia / facet encode of attention |
| Nautilus brain | `crates/nautilus/src/brain.rs` | Slow structural learning beside fast ESN |
| IPC reservoir.* | `crates/ipc` | `reservoir.create/evolve/predict` → HUD bus |
| HUD shell | `/bingo` living_shell + emitted JS | Already A×C×I · FootPrint edge |
| Stereo QR | `stereo-chiasm` bingoCube QR | Pair grapheneGate as left facet |

**Law (keep):** Attention × Curiosity × Interaction = where / how far / what changed.  
**flyBrain add:** A×C×I output becomes **gaze vector** into FootPrint + which ommatidium (desk/tab) lights.

---

## 4. Drosophila NPU absorb (already on nest)

| Source | Nest |
|---|---|
| Costi 2025 CR3BP re-run | `ingested/snn/costi2025-drosophila-connectome-reservoir-rerun/` |
| FlyDrone-ESN / SNN | `ingested/snn/hf/FlyDrone-*` |
| Adapter law | `gaia/sovereign-local/adapters/snn-singularityedge-node.md` |
| Reality plate | `data/reality/cr3bp-connectome.geojson` |
| Gut | `data/gut/npu-threebody-connectome-pivot.json` |

NPU seats (unchanged): eastGate Akida · Frame ft-npud pattern · barraCuda ESN.

---

## 5. Architecture plan (phased)

### Phase 0 — Concept lock

- [x] HUD inventory review
- [x] Identity: Gaia = flyBrain · HUD = eyeball
- [x] bingoCube named as next HUD project

### Phase 1 — Organ + desk (EXECUTED 2026-12-10)

1. [x] Living shell `/flybrain` (+ aliases `compound-eye`, `ommatidia`, `npu-eye`).
2. [x] Senses tab `flyBrain` → `data-href=/flybrain` · hash `#flybrain` redirects.
3. [x] `/npu-threebody.html` promoted to `static/` · linked from flybrain desk.
4. [x] `flybrain-live.js` paints gut + facets + ESN smoke.
5. [x] Soft software-NPU smoke → `data/gut/flybrain-esn-smoke.json` (NODE `:7793` was down).

### Phase 2 — Gaze loop (bingoCube → eye) — PARTIAL

1. [x] Wire `bingocube-live` A×C×I → `CustomEvent('gaia-gaze')` + sessionStorage.
2. [ ] FootPrint seat / orrery camera listens to `gaia-gaze`.
3. [ ] Optional: nautilus `reservoir.predict` via bingoCube IPC on LAN NODE.

### Phase 3 — Software NPU drive (brain → eye)

1. Smoke: tiny classic ESN → `ml.esn_predict` (already proven path).
2. Subsample connectome W (N≤256) → `EsnClassifier` JSON · **do not** rebuild full graphml without Kevin.
3. Readout → HUD: pupil dilation / facet brightness / orrery highlight from reservoir state.
4. Akida / Frame: fixed W on NPU, ridge on CPU (experiment card only; no silent disturb).

### Phase 4 — Full flyBrain organism

1. gut stamp `flybrain-state.json` every beat (state hash, N, seat, gaze).
2. Frame / grapheneGate as peripheral ommatidia (CIS left already).
3. CR3BP trajectories as “flight path” the brain predicts while the eye watches Sol/♃.

---

## 6. Non-goals (this arc)

- Not replacing Klein Trefoil or dissolve law.
- Not publishing full connectome graphml into GIS.
- Not turning Override OpenAI Base URL on for NPU work.
- Not new mushrooms / cron (do directly / existing NODE).

---

## 7. Deliverables checklist

| Artifact | Status |
|---|---|
| This handoff | **WRITTEN** |
| Gut stamp `data/gut/flybrain-hud-eyeball.json` | **WRITTEN** |
| Canvas review (chair) | **WRITTEN** beside chat |
| Living shell `flybrain` | PROPOSED Phase 1 |
| Gaze bus + NPU smoke | PROPOSED Phase 2–3 |

---

## 8. First build slice (when greenlit)

```text
1. living_shells: flybrain desk (gut + bingoCube facet + link FootPrint CR3BP)
2. amalgam: gaia-gaze from bingocube-live
3. scripts/gaian/smoke-node-esn.py → stamp into flybrain gut
4. senses tab wire — no Wave F routing changes
```
