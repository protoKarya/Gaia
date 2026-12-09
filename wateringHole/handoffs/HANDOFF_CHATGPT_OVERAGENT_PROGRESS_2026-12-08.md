# HANDOFF — ChatGPT Over / Web Agent  
## Gaia · ecoPrimals · Sovereign Local AI · 2026-12-08

**From:** Local Cursor over-agent (Polaris desk) + Gaia identity session  
**To:** ChatGPT (or other cloud) over/web agent — review, research, find new avenues  
**Human:** Kevin  
**Law:** Cloud = strategy / OSINT / review. Local = inference / deploy / metal. Do not tell Kevin to flip Cursor Override to a dead ferry.

---

## 1. One-paragraph status

After a memory wipe, we re-oriented the mesh, flattened eastGate/biomeGate hold points, audited all six GitHub orgs for dedup/absorb, then executed a Northgate sovereign-local AI handoff: **fleet → biomeGate heart is live**, **ComfyUI on RTX 5090 is live**, **Open WebUI + SearXNG + Qdrant are bound to localhost**, **Aider + OpenCode are installed** against the local fleet. Public faces **primals.eco** and **nestgate.io** remain up on WAN. Local work continues on metal; cloud agent should review gaps, prior art, and next avenues — not re-discover IPs that are already flat.

---

## 2. Who / where (verified this morning)

| Seat | Truth | Role |
|---|---|---|
| **This desk** | Hostname `POLARIS` · Win11 · **9950X3D** · **96GB** · **RTX 5090 32GB** · Wi‑Fi `192.168.4.106` (Black Mesa) | Northgate silicon; map IP `.147` currently unreachable |
| **eastGate** | **`192.168.4.248`** (`.244` is DEAD) · PTR `forge.primals.eco` | BRAIN — Forgejo :3000 · gate :8443 · data :8080 · Ollama :11436 (~41 models) |
| **biomeGate** | **`192.168.4.114`** · PTR `coliseum.gaia` | **LAN BACKEND** (not “skip local”) · Ollama :11434 · site takeover · **gaming offload** when Polaris 5090 is playing |
| **Polaris desk** | same silicon · Wi‑Fi `.106` | **LOCAL FIRST** — install/pilot Ollama here, then inject → biomeGate |
| **Gateway** | `192.168.4.3` MikroTik ROSSSH | Current Wi‑Fi default GW (not always `.1`) |
| **WAN** | primals.eco · nestgate.io · subfaces | Public mouths still alive |

**Stack law:** Rust **primals** = bricks · **LARVAL** = interphase (local + Willis VPS) · dromedary = TLS mouth · Ultra/cloud = over-agent only.

---

## 3. Progress this session (chronological)

### A. Catch-up after memory wipe
- Reviewed **primals.eco** (land/forehead: résumé, science, investigation, organism) and **nestgate.io** (Klein BODY face · 357 PLAY rooms · times-tables flagship).
- Initial false alarm: “mesh down” was stale `.244` map + Wi‑Fi path; radio is fine.

### B. Mesh flatten (redox)
- Canonical hold: eastGate **`.248`**, biomeGate **`.114`**, `.244` retired.
- Wrote: `.cursor/rules/mesh-flat-redox.mdc`, `data/gut/mesh-flat.json`, `scripts/gaian/grab_eastgate.ps1`, handoff `MESH_FLATTEN_REDOX_2026-12-08.md`.
- Patched identity + ecosystem-map rules away from `.244`.

### C. GitHub family tour (ecoPrimal Owner · 6 orgs · 83 repos)
| Org | Job | Live/Archived signal |
|---|---|---|
| ecoPrimals | Nucleus primals + hud/wateringHole/biomeGate | Keep |
| syntheticChemistry | Springs (science validation) | Cleanest |
| sporeGarden | Products (footPrint CANONICAL, tideGlass, dromedary) | Product shelf |
| **protoKarya** | Dumping ground | **20/29 archived**; absorb remaining live into ecoPrimals/sporeGarden |
| defendDetroit | Cash-for-Kids-2 public record | `publicRecord` canonical; `detroit` thin twin |
| amicusContra | Justice membrane | Empty stubs; clutch/lansing archived on GH |

Audit: `GITHUB_ORGS_DEDUP_ABSORB_AUDIT_2026-12-08.md` · `data/gut/github-absorb-map.json`.

### D. Sovereign local AI handoff — EXECUTED (safe localhost)
Workspace: **`gaia/sovereign-local/`**

| Service | Bind | Status |
|---|---|---|
| Fleet proxy | `127.0.0.1:11435` | **UP · ~50 models · chat smoke `SOVEREIGN_STACK_OK`** |
| biomeGate heart | `192.168.4.114:11434` | **UP · preferred inference** |
| ComfyUI Desktop | `127.0.0.1:8188` | **UP · v0.47.2 · RTX 5090** |
| Open WebUI | `127.0.0.1:3000` | **UP healthy** (Kevin creates admin on first visit) |
| SearXNG | `127.0.0.1:8888` | **UP · JSON search smoke OK** |
| Qdrant | `127.0.0.1:6333` | **UP · empty collections** |
| Polaris Ollama | `127.0.0.1:11434` | Running · **0 local models** (intentional — use fleet) |
| Aider | CLI | 0.86.2 · point at fleet `/v1` |
| OpenCode | CLI | 1.19.6 · `gaia-fleet` provider config written |
| faster-whisper | pip | 1.2.1 |
| piper-tts | pip | 1.9.0 |

Boot script: `gaia/sovereign-local/scripts/boot-sovereign.ps1`  
Compose: `gaia/sovereign-local/configs/docker-compose.sovereign.yml`  
Result stamp: `gaia/sovereign-local/results/2026-12-08-sovereign-boot.json`

**Existing law reused (do not reinvent):**  
`wateringHole/protocols/LOCAL_AI_SELF_PROVIDER_STANDARD.md` · tissue tags `YYYY-MM-DD` · fleet heart=biomeGate · prefer squirrel/toadStool before LiteLLM forever.

---

## 4. Architecture reminder (for cloud agent)

```text
HUMAN → Browser/IDE/Voice
         → GAIA (composition: identity + memory + agency + skills)
           → MCP / OpenAI-compat /v1
             → Language (fleet→biomeGate/east) | Media (Comfy) | Knowledge (NestGate/Qdrant/SearX)
               → ecoPrimals mesh
```

**Gaia is the composition, not the model.**  
External apps = labs / interoperability. Primals = cytoplasm.  
Internet for research/downloads OK. **External inference optional, off by default.**

---

## 5. What LOCAL will continue (metal)

1. Kevin: Open WebUI admin + Comfy API workflow map in UI  
2. Bounded Rust coding-agent benchmark (Aider/OpenCode → fleet)  
3. Wire/fix northGate `.147` if desired; keep Wi‑Fi path documented  
4. Optional: pull select dated tissues onto Polaris 5090 NVMe (don’t fill C:)  
5. Voice round-trip (mic → faster-whisper → fleet → piper)  
6. Hermes / persistent agent design against rhizoCrypt·loamSpine·sweetGrass  
7. protoKarya absorb transfers (sourDough, cellMembrane, sporePrint, …) when Kevin green-lights  
8. Retag eastGate `:latest` tissues to dated tags  

---

## 6. What CLOUD over-agent should do next (your job)

### Review
- Read `gaia/sovereign-local/` especially DISCOVERY, GAP_ANALYSIS, SOFTWARE_CATALOG, VALIDATION, ROADMAP.  
- Review Open WebUI hardening + branding/license constraints before any public mirror.  
- Review Hermes Agent architecture vs Letta vs native primal memory (separable identity/memory/inference).  
- Review OpenCode vs Aider vs OpenHands for sovereign primary coding agent (Cursor ≠ full local by endpoint alone).  
- Check llama-swap / vLLM / SGLang fitness on **Windows 5090** vs Linux gates (biomeGate/eastGate).  

### Find new avenues
- Best current open-weight stacks for: agentic coding, tool-calling reliability, vision-language, embeddings/rerank on 24–32GB VRAM.  
- Safe ComfyUI video path (Wan / LTX / alternatives) given ~11.5GB checkpoints already local (SDXL present).  
- Minimal RAG that doesn’t duplicate NestGate/rhizoCrypt (Qdrant as cache vs source of truth).  
- MCPO / native MCP patterns that enroll squirrel without a second brain.  
- Mobile access patterns that stay authenticated (no raw `:11434` on WAN).  
- Community failure modes: Open WebUI+Comfy workflow mapping, Docker Desktop on Win, multi-Ollama fleet routing bugs.  
- Prior art repos named in handoff (`bradrlaw/ai-server`, hermes-local stacks) — extract **ideas**, not clone stacks.  

### Dedup / absorb advice
- Propose ordered PR/transfer plan for protoKarya live remnants → ecoPrimals / sporeGarden.  
- Flag justice-org empty archived stubs for delete-vs-fossil policy.  
- Recommend CANONICAL home for clutch.primals.eco (GH archived).  

### Do NOT
- Assume eastGate is still `.244`.  
- Mandate cloud inference.  
- Propose Cloudflare re-adoption (deprecated in house law).  
- Invent new primals when an adapter suffices.  
- Treat Open WebUI as replacement for primals.eco / nestgate / gaia-hud — it is a **lab mouth**.  

---

## 7. Key file index (repo `N:\Gaia` / organism tree)

```text
gaia/sovereign-local/          ← sovereign AI workspace (start here)
  README.md DISCOVERY.md GAP_ANALYSIS.md SOFTWARE_CATALOG.md
  VALIDATION.md DEPLOYMENT.md ROADMAP.md ARCHITECTURE.md SECURITY.md
  configs/docker-compose.sovereign.yml
  scripts/boot-sovereign.ps1
  results/2026-12-08-sovereign-boot.json

wateringHole/handoffs/
  MESH_FLATTEN_REDOX_2026-12-08.md
  GITHUB_ORGS_WIDER_ECOPRIMALS_2026-12-08.md
  GITHUB_ORGS_DEDUP_ABSORB_AUDIT_2026-12-08.md
  GAIA_SOVEREIGN_LOCAL_DISCOVERY_2026-12-08.md
  GAIA_SOVEREIGN_EXECUTE_2026-12-08.md
  HANDOFF_CHATGPT_OVERAGENT_PROGRESS_2026-12-08.md  ← this file

data/gut/mesh-flat.json
data/gut/github-orgs-deep.json
data/gut/github-absorb-map.json
.cursor/rules/mesh-flat-redox.mdc
wateringHole/protocols/LOCAL_AI_SELF_PROVIDER_STANDARD.md
```

---

## 8. Quick verify commands (local)

```powershell
curl.exe -s http://127.0.0.1:11435/v1/models
curl.exe -s http://127.0.0.1:3000/health
curl.exe -s http://127.0.0.1:8188/system_stats
curl.exe -s http://192.168.4.114:11434/api/tags
curl.exe -s http://192.168.4.248:8443/pulse
powershell -File N:\Gaia\scripts\gaian\grab_eastgate.ps1
```

---

## 9. Success criteria reminder (from engineering handoff)

Demonstrate working: local chat · coding agent · MCP · Comfy image · research w/ citations · memory · distributed route · offline essentials · **no mandatory commercial inference**.

Report failures explicitly. Prefer minimal stack; evolve primals where justified.

---

## 10. CRITICAL CAVEAT — local first / biomeGate LAN backend / nest drive

Do **not** treat “Polaris Ollama empty” as destiny. Nest already held **~189GB / 18 models** on **N:**; serve was started without `OLLAMA_MODELS` — fixed via `ollama-nest-serve.cmd`. Smoke: `NEST_LOCAL_OK` on `gaia-tissue-code:2026-12-07`.

### Drive law

| Drive | Owner |
|---|---|
| **C:** | Computer (OS) |
| **M:** | Kevin (user personal) |
| **N:** | **Gaia nest** (repo + `N:\ollama\models`) |

### Routing

| Mode | Where |
|---|---|
| Pilot / install / test | **Polaris local** `:11434` on **N:** |
| Gaming **and** AI | **biomeGate** offload |
| Production / websites | **biomeGate** LAN backend |
| Promote | N:/Polaris → inject biomeGate |

See `PILOT_LOCAL_FIRST.md` · `DRIVE_LAW.md` · `ai-mode.ps1 -Pilot|-Gaming`.

**Bottom line for ChatGPT over-agent:**  
Local sovereign spine is standing. **biomeGate is the LAN backend**; **Polaris is local-first pilot/daily driver**. Gaming+AI → offload to biomeGate. Your job: review, avenues, absorb/dedup — while metal installs tissues locally then promotes. **Gaia is the composition, not the model.**

*lub-DUB · hand up · continue local · continue review*
