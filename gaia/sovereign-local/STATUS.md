# Status — 2026-12-08 · mise-en-place + primals live

## LOCAL AI LIVE · shipped for any-gate pull
- **Stand-up:** `STANDUP.md` · `scripts/standup-local-ai.ps1|.sh` → protoKarya/Gaia
- Qwen3.6 LIVE · GCB-10 10/10 · Aider **PASS** (~33s) · Ollama **0.40.21**
- Qwen4 `35b-a3b` **LIVE** · full VRAM · ~65 tok/s · Aider **PASS** (~23s)
- **Comfy UP** · gallery remake smoke **PASS** (~22s) · `paintings/remakes/124-…remake-007.png`
- Evidence: `results/qwen4-bench-007.json` · `aider-qwen4-007.json` · `gallery-remake-007.json`
- Fleet `:11435` hold · biomeGate left to eastGate
- Handoffs: `HANDOFF_LOCAL_AI_STANDUP_001.md` · `HANDOFF_GALLERY_REMAKE_MEDIA_007.md`

## ITERATION_004 sealed + REVISED chair
- Progress / chair / eastgate / discovery handoffs under `wateringHole/handoffs/`
- Open: loamSpine outbox · mesh-auth provider · Akida SDK on eastGate · Hermes hold

## Mise-en-place
Pack: `gaia/sovereign-local/inject/mise-en-place-004/mise-en-place-004.tgz` (~52MB)  
- **17/17** linux primal bins staged (toadstool+dromedary pulled from eastGate)  
- Sovereign scripts + Fleet proxy + evidence samples  
- On eastGate: `/home/eastgate/gaia-inject/` extracted + `~/.local/gaia/primals/` synced  

## ecoPrimals org
**15** brick repos on GitHub. Full **17** bricks on metal include **sourDough** + **dromedary** (not separate org repos).

## eastGate — primals already LIVE (membrane)
**16/17** process-live via `/run/user/1000/biomeos/*.sock`  
Forgejo `:3000` · data `:8080` · gate `:8443` · ollama `:11436` · nestgate http `:8092`  
Akida: **do not touch**  
Board: `inject/mise-en-place-004/eastgate-primals-live-004.json`

## Polaris desk
Nest/Fleet/Squirrel/NestGate/Qdrant/Comfy — local AI path up.

## biomeGate
Parked casing — inject when SSH stable; pack ready.

## Next inject
```text
# other gates
scp mise-en-place-004.tgz peer:~/gaia-inject/
# then eastgate-apply.sh pattern (musl sync + local install)
```
