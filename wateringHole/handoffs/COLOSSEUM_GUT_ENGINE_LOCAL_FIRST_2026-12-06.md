# COLOSSEUM · GUT ENGINE · local-first arena — 2026-12-06

**Mortar:** [jesseduffield/ai-battlegrounds](https://github.com/jesseduffield/ai-battlegrounds)  
**Island:** `ingested/jesseduffield/ai-battlegrounds/`  
**Catalog:** `data/gut/colosseum-gut-engine.json` · `/api/colosseum`  
**Law:** Train on LAN GPUs · mirror full WAN mesh into **local LAN browser** for true offline · stabilize · radiate UP via **LARVAL + Willis + CF** · each Willis face = **archetype injector** into the live arena.

---

## Who / why / where

| | |
|--|--|
| **Who** | Jesse’s AI Battlegrounds — turn-based 2D grid · agents explore/fight/cooperate/deceive · imperfect info · blood contracts · level editor · human can enter |
| **Why** | Our coliseum was flavor + ELO + hippodrome *verdicts*. Their mortar makes it a **true battleground** (spatial constraints, iron rules, emergent agency) |
| **Where it binds** | **GUT ENGINE** (nestgate THROUGH / digest) · biomeOS **hippodrome** · `model-arena.py` · northGate/biomeGate tissues · gaia-hud local pore · later nestgate.io WAN |

Paper 97 already named it: *multiple models, same membrane, different flavors.*  
Hippodrome already asks: *who stands, and whether what they said is the answer.*  
Battlegrounds adds: *put them in an ACTUAL arena.*

---

## Architecture (cathedral mortar on bricks)

```
                    ┌── WAN (after stabilize) ──────────────────────┐
                    │  CF orange · LARVAL · dromedary · Willis faces │
                    │  each VPS = archetype generator → injects      │
                    │  new competitors into LIVE arena feed          │
                    └──────────────────▲─────────────────────────────┘
                                       │ mirror UP
┌─ LOCAL OFFLINE (phase 1 — NOW) ─────┴────────────────────────────┐
│  LAN browser = full mesh mirror (hud.gaia / localhost:8795)         │
│  GPUs: northGate / biomeGate tissues · ollama fleet                 │
│  Bricks: hippodrome.rs · model-arena.py · nestgate local            │
│  Mortar: ai-battlegrounds (vite) · OpenAI-compat → LOCAL base URL   │
│  Display: petalTongue / HUD pore · near-real-time local             │
└─────────────────────────────────────────────────────────────────────┘
```

**Drive law:** heavy arena state + model caches prefer **N: nest**, not C gate.

---

## Three phases

### 1 — LOCAL (start here · true offline)
1. Island already mirrored under `ingested/jesseduffield/ai-battlegrounds`
2. Point battlegrounds OpenAI client at **Gaia local fleet** (`GAIA_OPENAI_BASE` / `:11435` biomeGate heart) — BYOK becomes BYO-tissue
3. Run `npm run dev` on LAN only · browser at localhost
4. Wire hippodrome checkable tasks as *Great Judge* style constraints (iron rules, not DM meddling — matches Jesse’s stance)
5. Mirror WAN chrome into local gaia-hud (already sovereign) so offline ≠ empty mouth

### 2 — Stabilize
- Same arena rules offline and on-mouth
- Record/replay (Jesse’s WIP) + our `arena-history.jsonl`
- ELO + spatial win conditions both count

### 3 — WAN UP (LARVAL)
- Stamp arena face through LARVAL / CF · nestgate THROUGH
- **Each Willis VPS** hosts a different **archetype generator** (prompt/genome/tissue tag) that **injects** new competitors into the live arena when WAN is hosted
- Credit radiates: battlegrounds + Gaia hippodrome footer

---

## Brick map (do not birth a new primal)

| Brick | Job in colosseum |
|-------|------------------|
| biomeOS hippodrome | Verdicts · token checks · MoE routing |
| squirrel / tissues | Inference mouths (local GPU) |
| petalTongue | Paint arena state to modalities |
| gaia-hud | Local + WAN browser pore |
| LARVAL | Outer membrane UP to CF/Willis |
| nestgate | GUT / THROUGH gossip of live matches |

---

## Promote from prior skip list

Earlier mortar map marked `ai-battlegrounds` as **D — skip**. **Overturned** for GUT ENGINE: it is **A — arena mortar**. lazygit/lazydocker stay ops A; battlegrounds is colosseum A.

---

## Credit

When local arena page is playable on LAN: NOTICE in island + HUD/GUT footer.  
When WAN live: nestgate arena face names jesseduffield/ai-battlegrounds.

**One-liner:** Battlegrounds is the spatial GUT ENGINE mortar — LAN trains, local browser is the full mesh offline, Willis archetypes inject gladiators when we mirror UP.
