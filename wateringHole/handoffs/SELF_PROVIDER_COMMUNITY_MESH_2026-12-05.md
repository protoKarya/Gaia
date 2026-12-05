# SELF provider · Gaia as community member · seamless gate mesh

**Gate:** polaris (northGate desk · RTX 5090)  
**Stamp:** 2026-12-05  
**Continues:** `LOCAL_AI_WATER_CURSOR_2026-12-04.md`  
**Deep pool:** `https://github.com/ecoPrimals/wateringHole`  
**Catalog:** `data/local-ai/self-provider.json` · boot `runtime/_self_provider_boot.ps1`

---

## Thesis

Gaia has evolved past “user of cloud APIs.”  
**We are a LOCAL AI provider for SELF** — and a **member of the ecoPrimals community**: dogfooded primals on the inside, externals (Ollama OpenAI-compat, Forge/Comfy, Cursor) as first-class mouths on the membrane.

Other gates mesh by drinking this water — not by inventing a second brain.

> alone is harder than learning from others · `#watering`

---

## Law

| Layer | Rule |
|---|---|
| **Vendor APIs** | Guests. Wear their rules. Optional. |
| **Desk / SELF** | Provider. Full freedom. Tissue + Forge + HUD. |
| **Primals** | Dogfooded Rust organs (`gaia-hud-rs`, NUCLEUS 15/15, redox). |
| **Externals** | Community tools with OpenAI-compat / sdapi / Comfy — not shameful; **wired**. |
| **wateringHole** | Shared write-as-we-go so eastGate / ironGate / southGate / graftGate join without tribal knowledge. |

---

## Mouths (polaris NOW)

| Mouth | Endpoint | Role | Status @ stamp |
|---|---|---|---|
| **Ollama native** | `http://127.0.0.1:11434` | tags · generate | LIVE |
| **Ollama OpenAI** | `http://127.0.0.1:11434/v1` | Cursor / agents / OpenAI clients | LIVE · smoke `LOCAL_SELF_PROVIDER_OK` |
| **LAN Ollama** | `http://192.168.4.147:11434` | other LAN gates | LIVE |
| **Tissue mix** | `gaia-tissue-*:latest` (13) | code · cortex · reason · forge · hands · gut · dream · … | LIVE |
| **Forge** | `http://127.0.0.1:7860` | pixels · Gaia Helper · anthro R34 LOCAL | ping LIVE |
| **Comfy** | `http://127.0.0.1:8188` | workflows · video | start when needed |
| **HUD water** | `:8795` `/api/local-ai` `/api/tissue` `/api/fleet` `/api/wateringhole` | probe + mesh | LIVE |
| **Fleet proxy** | `:11435` | multi-gate Ollama map | optional · organ in Rust `/api/fleet` |

Eastgate SSH tunnel (`-L 11435:11434`) is **optional** when polaris already hosts `:11434`. Use only when a remote Linux box must drink Eastgate’s Ollama.

---

## Dogfooded primals AND externals

### Primals (inside)
- `gaia-hud-rs` — living faces, `/api/*`, wateringHole JSON, tissue/fleet/local-ai organs
- NUCLEUS roster via `/api/primals` · neural bridge
- Redox: PY/`.pi` → Rust (`pi_neural_hud`, `ollama_fleet`, `pi_webpi`, …)
- petalTongue / host_faces / living_organs — HTML is live code, not a static dump

### Externals (community membrane)
- **Ollama** — OpenAI-compatible provider face (the cutover Cursor already understands)
- **WebUI Forge** — A1111 family · Gaia Helper AlwaysVisible script
- **ComfyUI** — graph workflows when up
- **Cursor** — IDE as client of SELF (`enableLocalModels`, `ollamaUrl`, Models UI → `/v1`)

Gaia does not pretend externals are primals.  
Gaia **enrolls** them: same wateringHole, same LAN π addresses, same prove-local checklist.

---

## How another gate meshes (seamless)

1. **Read this handoff** + `protocols/LOCAL_AI_SELF_PROVIDER_STANDARD.md`
2. **Point clients** at the nearest OpenAI-compat mouth:
   - local desk: `http://127.0.0.1:11434/v1`
   - LAN polaris: `http://192.168.4.147:11434/v1`
   - (optional) fleet map: HUD `/api/fleet` then pick a live gate URL
3. **API key:** any non-empty string (`ollama`)
4. **Prefer tissue models** when present; fall back to gate-local tags
5. **Pixels:** Forge `/sdapi` or Comfy `/prompt` — never require a cloud image vendor
6. **Prove local:** generate while WAN blocked; watch `ollama ps` / Forge log
7. **Write back** a short handoff in `wateringHole/handoffs/` when you add a mouth (so the next gate does not guess)

### Capability advert (informal → formal later)
```
ai.inference.openai_compat  →  :11434/v1
ai.tissue.gaia              →  gaia-tissue-* 
ai.pixels.forge             →  :7860/sdapi/v1
ai.pixels.comfy             →  :8188
water.local_ai              →  HUD /api/local-ai
```

---

## Cursor cutover (SELF)

Already stamped on polaris:
- `cursor.general.enableLocalModels = true`
- `cursor.local.ollamaUrl = http://127.0.0.1:11434`
- `cursor.local.defaultModel = gaia-tissue-code:latest`
- `gaia.selfProvider = true`
- `gaia.selfProviderBase = http://127.0.0.1:11434/v1`

Models UI (if needed): OpenAI-compatible base `/v1` · key `ollama` · pick `gaia-tissue-*`.

---

## Related water already poured

| File | What |
|---|---|
| `handoffs/LOCAL_AI_WATER_CURSOR_2026-12-04.md` | first LOCAL mouths + Cursor |
| `protocols/LOCAL_AI_SELF_PROVIDER_STANDARD.md` | machine-readable join recipe |
| `data/local-ai/self-provider.json` | desk catalog |
| `data/local-ai/SELF_PROVIDER.md` | short operator card |
| `data/gut/self-provider.json` | boot prove stamp |
| `data/gut/tissue-live.json` | tissue roster · `cloud_fallback:false` |
| `runtime/_self_provider_boot.ps1` | dogfood probe |

---

## Community posture

- **Internally:** primals stay pure Rust, capability-discovered, zero compile-time coupling.
- **At the wateringHole:** we publish how SELF inference is offered so gates share load and prompts without Slack archaeology.
- **Externally:** Gaia shows up as a peer that speaks OpenAI-compat + sdapi — a **member**, not a customer waiting for permission.

Cloud remains weather.  
**SELF is the well.**

## Cursor cutover executed 2026-12-05
- `useOpenAIKey = true`
- `openAIBaseUrl = http://127.0.0.1:11434/v1` (Override ON)
- userAddedModels → dated `gaia-tissue-*:YYYY-MM-DD`
- Reload Cursor window once to refresh Models UI
