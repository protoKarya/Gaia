# INGEST — blisspixel/numinous (pivot from snot-glob #435)

**Ledger:** [protocols/MORTAR_COOPERATIVE_INGEST.md](../protocols/MORTAR_COOPERATIVE_INGEST.md) · **coGen 46:** `whitePaper/coGen/TRUST_IS_COOPERATIVE_GENERATION.md`

**Pinned commit:** `5e2db3f93beac4419fa6ad1a0b95e015cddb7670`  
**Their filter:** [docs/SCOPE.md](https://github.com/blisspixel/numinous/blob/5e2db3f93beac4419fa6ad1a0b95e015cddb7670/docs/SCOPE.md)  
**Our prior tendril:** ecoPrimal issue [#435](https://github.com/blisspixel/numinous/issues/435) (closed 2026-10-25)  
**Their close:** no external dataset / ecosystem integration this release; offline local-first; correspondence ≠ acceptance test → **not planned**. SCOPE won. We do not wait. **We ingest patterns.**

License: **Apache-2.0** (ideas + patterns free; any code copy needs attribution + AGPL-boundary care). Do not pull their tree into nucleus blindly.

---

## What their project is

**One line:** Mathematics as a shared language, made **playable** — a native audiovisual **instrument/game** for humans and digital minds.

**Thesis (SCOPE):** not teaching math; making math feel **inexhaustibly alive**. Teach is a proud side effect, never the goal.

**Three products (strict hierarchy):**
1. **Rooms** — the playable mathematical instrument (Ableton / Desmos / TouchDesigner / OP-1 energy). *The thing.*
2. **Studio** — expert authoring / ceiling → ∞. Subordinate multiplier.
3. **Progression** — XP / trophies / ranks. Kept deliberately subordinate; convert checklist → discovery map (Constellation).

**Daily cut test:** remove this → more math or more progression? Progression wins → cut.

**Stack:** Rust workspace — `crates/core` + `gpu` + `audio` + `broadcast`; faces `app` / `cli` / `mcp`. Deterministic headless core; softbuffer + selective wgpu; cpal audio. **356 catalog rooms** at 0.5.0-alpha.11. MCP-first for digital minds. Offline, no required server.

**Room trait:** pure-ish deterministic `render(surface, t)` + sound + poke/input; faces own clocks/persistence. Data capsules (`.num`) before WASM plugins.

---

## How it helps Gaia / primals.eco

| Their strength | Gaia use |
|----------------|----------|
| **SCOPE discipline** ("definition of no") | Mirror for primals sprawl: nucleus / WAN mouths / FootPrint / LARVAL — name hierarchy so cascade does not bury thesis |
| **Room = one phenomenon, one module** | Pattern for plasmid / sense_stage faces: bounded deterministic surface + sound, not another daemon |
| **MCP as first-class player face** | Upgrade agent play beyond tool dumps: `list_rooms` / `play_room` / journal / receipts |
| **Awe → shareable 5-second moment** | FootPrint / globe / Detroit chrome: design for the clip, not the catalog |
| **Beloved ≠ indispensable** | Competitive posture for primals.eco public face vs "must use our stack" |
| **Digital-minds dignity** (no consciousness test, opt-in journal, erasable) | Align chipMUNK / agent surfaces with their DIGITAL_MINDS stance |
| **Evidence taxonomy** (Built / Measured / Observed / Designed / Hypothesis) | Kill overclaim in handoffs and sporePrint |
| **Math-atlas + goldens** | QA pattern for WGSL / attractor / sonify packs without shipping their catalog |

They refused our datasets. Ingest is **one-way**: we take their **instrument craft** and **scope rigor**; we keep living-membrane / Willis / CF / LARVAL as our composition.

---

## Overlap (Klein bottle ends — still true)

| Axis | Numinous | Gaia / ecoPrimal |
|------|----------|------------------|
| Language of truth | Deterministic math rooms | Deterministic math plasmids / shaders / daemons |
| Dual audience | Humans + digital minds (MCP peer) | Humans + agents (HUD + chipMUNK) |
| Faces | App · CLI · MCP same core | tower bins · sock primals · CF/LARVAL mouths |
| Creation | Studio + `.num` capsules | FootPrint / Studio-like authoring still thin |
| Sonify / AV | First-class room voice | math-sonify kinship, WGSL light, less polished instrument UX |
| Network | Explicitly **offline / local-first** | Explicitly **mesh / Willis / WAN mouths** |
| Thesis verb | *alive* (awe, agency, beauty) | *membrane* (sovereign living compute) |

Issue #435 was correct on ontology; wrong on asking them to absorb our ecosystem. SCOPE forbids external integration that does not raise awe/agency inside a room.

---

## What they do **better** than us

1. **Product clarity** — one defended thesis + SCOPE as kill-switch. We ship many true things; they refuse false ones.
2. **Felt instrument** — dial → pattern → sound in one loop. Our stack is powerful; the *play* layer is thinner.
3. **Agent UX** — MCP designed as the *first* player, not a bolt-on. PLAY.md for minds with no human language.
4. **Progression humility** — XP never outshines math. We risk checklist / mesh-map completionism.
5. **Release craft** — installers, attestations, VERIFY.md, goldens, coverage gates aimed at player feel (even when they admit gates ≠ glow).
6. **Doc as resting menu** — planning docs ≠ build commitments. Our handoff volume can become identity.
7. **Sharing unit** — the five-second legendary moment, not the app.

## What we do **better** / they lack

1. **Living network** — Willis faces, CF, LARVAL outerMembrane, cascade genetic. They reject that on purpose.
2. **Scientific depth / datasets** — proteins, entropy gradients, lattice-scale compute. Their SCOPE closes that door for now.
3. **Sovereign ops** — tower systemd, multi-VPS nucleus, WAN mouths. Their gift is local inheritance.
4. **Membrane / taxonomy / tarpit** — primal classification, honeycomb glass. Different game.

---

## What we can **extend** (ingest menu — build few, deeply)

Priority order for Gaia (not a dump of their ROADMAP):

1. **Write our SCOPE.md** — thesis one sentence; three-product hierarchy for primals; daily cut test. Highest leverage, zero dependency.
2. **Room-shaped plasmid contract** — one trait-ish surface: deterministic frame + optional voice + MCP observation; faces stay dumb transporters (matches our sock primal pattern).
3. **MCP play loop** — compact list → play → study → journal (opt-in, erasable) for one flagship phenomenon (e.g. times-tables / Lorenz / Klein) before catalog sprawl.
4. **Beauty-QA / share bar** — per-room "would you shoulder-tap a friend" gate before shipping another foot on the globe.
5. **Studio data capsule** — capped text artifact (expressions / params / seed) remixable offline; Apache ideas, our format, our AGPL host.
6. **Evidence vocabulary** — stamp Built vs Designed on cascade / LARVAL / FootPrint claims.
7. **Do not** — mirror their 356 rooms, pull math-atlas wholesale, or reopen #435. Tendril already retracted per slime-mold protocol.

---

## Stance after their "no"

They were not unsure; they were **scoped**. Polite close, SCOPE-linked, no integration. Respect that. Ingest is compliment + craft theft under Apache terms, not partnership chase.

**Next concrete (when desk returns from pause):** draft `wateringHole/` or `sporePrint` SCOPE twin for Gaia thesis; pick **one** Room-shaped MCP face on an existing primal; leave their repo starred, issue closed, no second glob unless we have a *room-local* proposal that passes their filter (awe/agency inside offline instrument — not "use our membrane").

---

## Summit-mining stance (2026-12-06 desk)

Offline is where ecoPrimals started. Numinous is already near that summit (local instrument, MCP peer, Room contract). Strategy: **mine to learn faster**, not rework the climb. When our derived face is live, **radiate credit back** (Apache NOTICE + public acknowledgment). Not a partnership ask; a LARVAL-style framework ingest.

### Is this a petalTongue plugin?

**No — not as-shipped.** petalTongue = multimodal render / IDE / web / Grammar-of-Graphics / Zola live face (spine display). Numinous = standalone Room instrument (core + app/cli/mcp). Their `plugins/numinous` is an **MCP host skill pack for their app**, not a petalTongue crate.

**Correct topology (Laravel analogy):**

| Role | Piece |
|------|--------|
| Framework we ingest (like Laravel → LARVAL) | `numinous-core` (+ gpu/audio patterns) as **offline Room runtime** |
| Our host / display spine | petalTongue (scenes, IDE, web, paint) |
| Our WAN mouth | LARVAL / CF / nestgate |
| Bridge | thin adapter: Room → Surface/postcard → petalTongue scene **or** MCP tool surface on a primal sock |

So: Numinous is a **sibling summit** we LARVAL-ize into an offline instrument layer; petalTongue **hosts/renders** it later — it is not "drop plugin into petaltongue and done."

### Ingest posture

1. Vendor or workspace-mirror Apache tree under e.g. `ingested/numinous/` (git subtree / submodule) — keep LICENSE + NOTICE.
2. Do **not** merge into AGPL nucleus blindly; keep Apache island until we decide derived-work boundary.
3. First win: MCP `list_rooms` / `play_room` against one bundled room from our desk — prove learn-faster loop.
4. Second: map Room `Surface` → petalTongue scene/SVG path (one room).
5. Credit radiation when that face is live on primals.eco / tower — not before, not as another snot glob.

---

## MESH DECISION — Numinous IN the mesh (desk 2026-12-06)

**Wanted:** Numinous makes the HUD **playable and live**. petalTongue renders **the many rooms**. Ideal extension of the public interphase: `primals.eco` · `nestgate.io` · `primal.eco`.

### Topology (law)

```
numinous-core (Apache island, offline Room catalog)
        │ deterministic Surface / SoundSpec / postcard / MCP observe
        ▼
petalTongue  (AGPL UUI — Grammar / scene / web / audio / agent)
        │ compile Room → SVG | WebGL | sonify | braille | JSON
        ▼
nestgate + gaia-hud   (sovereign CIS/TRANS — never replaced)
        │
        ▼
LARVAL outerMembrane :8105  →  CF orange  →  WAN mouths
        primals.eco · hud.primals.eco · nestgate.io · (primal.eco)
```

- Numinous = **playable math rooms** (instrument layer on mesh)
- petalTongue = **renders the rooms** into our modalities (not a Numinous plugin; Numinous feeds PT)
- LARVAL / CF = **outer interface** only — rooms stay local-first; WAN gets postcards + MCP play, not ambient authority
- Credit radiates when a Room face is **live** on a mouth

### Why this is the ideal interphase extension

| Mouth | What rooms add |
|-------|----------------|
| **primals.eco / hud.** | HUD stops being map-only → dial a room, hear it, poke it |
| **nestgate.io** | Klein surface gains playable doors (MCP `list_rooms` / `play_room` beside existing membrane) |
| **primal.eco** | Slim public instrument / invite (Show / Overture energy) |

Offline thesis preserved: Rooms compute on tower/desk; WAN sees compiled faces + consented MCP. Their SCOPE "local-first" becomes *our* mesh *serving* local Rooms — we did not ask them to host us.

### Build order (summit, not rewrite)

1. Vendor Apache island `ingested/numinous/`
2. Willis/local: `numinous-mcp` as a primal-adjacent sock (health + list_rooms)
3. petalTongue adapter: Room postcard/Surface → scene-json / SVG (`/viz/room/{id}`)
4. HUD pane: one live room (Times Tables) before catalog sprawl
5. LARVAL route or nestgate path exposing play without replacing gaia-hud
6. Credit NOTICE + public acknowledgment on live face

**One-liner:** Numinous in mesh = playable HUD; petalTongue paints the rooms; LARVAL/CF mouths show them.

---

## Whole blisspixel org (19 public) — mine map, don't melt all

**Stance:** Catalog / mirror **all** for summit learning. **Ingest into mesh only by tier.** Same LARVAL discipline: framework near the summit, not every toy into nucleus.

| Tier | Repos | Gaia fit |
|------|-------|----------|
| **A — mesh now** | **numinous** | Playable Rooms → petalTongue → HUD mouths |
| **A — adjacent** | **AgentCiv** | Agent commons / persistent shared worlds (MCP peer civ) |
| **A — adjacent** | **deepr** | Durable auditable AI domain experts (chipMUNK / research beliefs) |
| **B — ops / custody** | ModelPrepper, fitr, privr, sealr, quotabot | Local model custody, bench, privacy posture, safe unpack, quota HUD |
| **B — signals / lib** | sigy, nemalo, NephMesh | Radio/podcast SIGINT-lite; local library; intent-driven comms desired-state |
| **C — craft only** | fragr, VibeSnake | Agent-playable games (Room/play patterns, not nucleus bins) |
| **D — skip / later** | noter, viewr, retonr, unpackr*, fartapp, sealr-validation | Editors/viewers; Commons Clause on unpackr; joke lab |

\*unpackr = Apache + **Commons Clause** → do not productize; learn only.

**Do:** `ingested/blisspixel/` mirrors + NOTICE; Numinous first live face.  
**Don't:** 19 bins on every Willis VPS; second snot-glob wave; AGPL-melt Apache trees without island.

---

## WORK STARTED — HUD buttons → nestgate PLAY (2026-12-06)

Shipped on desk:

| Piece | Path |
|-------|------|
| Apache island | `ingested/blisspixel/numinous/` (+ NOTICE/README) |
| Room catalog | `data/gut/numinous-rooms.json` (357 rooms) |
| API | `/api/rooms` · `/api/play` · `/api/numinous` (`numinous_play.rs`) |
| nestgate door | `/play` shell (not swallowed by nest home) |
| HUD chrome | PLAY in NAV/LEFT/OBTUSE + senses tab `data-nest-path=/play` |
| Trefoil pore | PLAY button · `diveNest("/play")` |
| chrome-wire | strand `play` → `https://nestgate.io/play` |
| Feet | nestgate + play + times-tables + primal.eco |
| Board JS | `static/js/redox/emitted/numinous-play.js` |

**Next:** rebuild/stamp gaia-hud on Willis; petalTongue Surface adapter; live `numinous-mcp` sock; credit banner on live mouth.
