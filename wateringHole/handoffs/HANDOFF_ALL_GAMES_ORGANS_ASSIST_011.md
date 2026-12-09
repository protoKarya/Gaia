# Handoff 011 — All-games organs assist (live learning) · 2026-12-09

**For:** parallel gaming / ludoSpring / KenshiReborn desk agent  
**From:** Gaia chair (Northgate / Polaris) after Vitruvian local-AI beef  
**Parent:** `springs/ludoSpring/NEST_SSOT.md` · child desk `C:\Users\mokke\Desktop\KenshiReborn`

## Goal

Keep the **engine live and learning**: play → GPU envelope → absorb → local-tissue evolve → desk catalog. Organs **assist**; they do not replace the joules loop.

## Organs (lean on these)

| Organ | Live path | Assist role |
|---|---|---|
| Tongue | Ollama nest `N:\ollama\models` | Evolve briefs, planner language |
| Spine | Fleet `127.0.0.1:11435` → Polaris `:11434` | Prefer Fleet for evolve |
| Claws | OpenClaw / Aider vs Fleet `/v1` | Bounded edits on Kenshi / sourDough |
| Media | Comfy `:8188` · nest `N:\comfy\models` · Sulphur GGUF | Optional shadow-cast plates |
| Kitchen | `N:\unsloth-kitchen` | Hold until nestGate memory adapter |
| Envelope | `C:\ProgramData\Gaia\gpu-game-profile.jsonl` | Title-agnostic absorb feed |

Pulse script: `KenshiReborn\engine\sourDough\organs_assist.py` → `telemetry/organs-pulse.json`

## Wired loop

```text
play → gpu-game-profile.jsonl
  → absorb_all_games.py [--evolve]
  → evolve_game_desk.py   # Fleet then Polaris; tissue-code + hermes/qwen
  → telemetry/game-desk.json + evolutions/*.md
```

Helpers:
- `telemetry\absorb-now.ps1 [-Evolve] [-Title Name]`
- `telemetry\evolve-now.ps1`

## State stamped this beat

- Fleet `:11435` **up** (preferred evolve mouth)
- Polaris `:11434` **up** (failover)
- Absorb: **Satisfactory** samples refreshed on desk
- Comfy Desktop **restarted**; nest junctions live; Sulphur on `N:\comfy\models\diffusion_models\`
- `ComfyUI-GGUF` copied into active install `N:\LLama\ComfyUI (1)\ComfyUI\custom_nodes\` + `gguf` pip into venv/standalone — confirm `UnetLoaderGGUF` after reload

## Law for parallel agent

1. Science parent = `syntheticChemistry/ludoSpring` — do **not** fork a second engine into the parent.
2. Product / learning desk = `KenshiReborn` / `kenshi.reborn`.
3. Local-first mouths only for evolve (no silent cloud).
4. No biomeGate mutations from chair. Weights stay on **N:**.
5. Kitchen / Hermes Agent hold until nestGate memory adapter.

## Kevin one-liners

```powershell
python C:\Users\mokke\Desktop\KenshiReborn\engine\sourDough\organs_assist.py
python C:\Users\mokke\Desktop\KenshiReborn\engine\sourDough\absorb_all_games.py --evolve
# or
C:\Users\mokke\Desktop\KenshiReborn\telemetry\absorb-now.ps1 -Evolve
```

## Cross-refs

- `wateringHole/handoffs/ALL_GAMES_AI_ORGANS_FROM_PROTOKARYA_2026-12-09.md`
- `gaia/sovereign-local/VITRUVIAN_LOCAL_AI_BODY.md`
- `gaia/sovereign-local/adapters/comfy-sulphur-banana.md`
