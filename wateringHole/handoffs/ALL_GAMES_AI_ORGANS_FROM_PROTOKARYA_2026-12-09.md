# All-games × protoKarya/Gaia AI organs · 2026-12-09

Parallel agent beefed **Vitruvian local-AI** on the Gaia chair (`N:\Gaia` / protoKarya/Gaia lineage).  
We now **lean those organs** into the ludoSpring → Kenshi → all-games mantle.

## What we can use (local, already live)

| Organ | Stamp | Use for ludo/kenshi |
|---|---|---|
| **Tongue** | Ollama nest `N:\ollama\models` — qwen3.6/qwen4, `gaia-tissue-code`, Hermes-4, Moonlight, RPMax | Masticate game profiles · evolve briefs · planner language |
| **Spine** | Fleet `:11435` (loopback) → Polaris / biomeGate / east | Route evolve jobs; prefer tissue-code for engine/desk code |
| **Claws** | OpenClaw / Aider / OpenCode vs Fleet `/v1` | Bounded agent edits on `kenshi-reborn` / sourDough |
| **Kitchen** | Unsloth `N:\unsloth-kitchen` | Future: finetune tissues on game-session digests |
| **Media hand** | Comfy nest · Sulphur | Shadow-cast stills / title plates (not required for joules loop) |
| **Gut** | nestGate · Qdrant derived | Store evolution briefs as CAS later |
| **GPU envelope** | `gpu-game-profile.jsonl` | Already title-agnostic feed into absorb |

Law: `gaia/sovereign-local/VITRUVIAN_LOCAL_AI_BODY.md` · STATUS · MODEL_CATALOG  
Parent science: `syntheticChemistry/ludoSpring` · Child desk: `Desktop\KenshiReborn`  
Assist handoff: `HANDOFF_ALL_GAMES_ORGANS_ASSIST_011.md`

## Wired today

```text
play → gpu-game-profile.jsonl
  → organs_assist.py             # pulse Fleet / Polaris / Comfy
  → absorb_all_games.py [--evolve]
  → evolve_game_desk.py          # local tissue → evolutions/*.md
  → game-desk.json               # catalog + evolution pointers
```

- Absorber + desk: **Satisfactory** (221+ samples)
- Evolve prefers **Fleet `:11435`** then Polaris `:11434`; models include tissue-code + hermes/qwen flavors
- Comfy Desktop restarted; Sulphur on nest; `ComfyUI-GGUF` + `gguf` pip on active install (`N:\LLama\ComfyUI (1)`)

## Next evolutionary moves

1. Confirm `UnetLoaderGGUF` lists `Sulphur-3-Q4_K_M.gguf` after Comfy reload
2. Habit: `absorb-now.ps1 -Evolve` after play sessions (or every N envelope writes)
3. Point Aider at `kenshi-reborn` with `openai/gaia-tissue-code:2026-12-07` + Fleet `/v1` for desk code
4. sourDough digests → Unsloth kitchen only after nestGate memory adapter (no parasite DBs)
5. Cross-title: next Steam launch auto-absorbs → same evolve path

## Kevin

```powershell
python C:\Users\mokke\Desktop\KenshiReborn\engine\sourDough\organs_assist.py
python C:\Users\mokke\Desktop\KenshiReborn\engine\sourDough\absorb_all_games.py --evolve
# or
C:\Users\mokke\Desktop\KenshiReborn\telemetry\absorb-now.ps1 -Evolve
```
