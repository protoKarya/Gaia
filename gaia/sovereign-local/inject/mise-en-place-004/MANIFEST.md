# Mise-en-place 004 — inject kit

**Stamp:** 2026-12-08  
**Purpose:** Stage sovereign-local + primal binaries so Polaris can inject eastGate (and later biomeGate) without rediscovery.

## Canonical 17 primals (ecoPrimals bricks)

| # | Primal | GitHub org | nest `primals/` | plasmidBin (Win) | plasmidBin (Linux no-ext) | Role |
|---|---|---|---|---|---|---|
| 1 | biomeOS | yes | yes | exe+bin | yes | orchestrator |
| 2 | songBird | yes | yes | exe+bin | yes | mesh transport |
| 3 | bearDog | yes | yes | exe+bin | yes | crypto / BTSP |
| 4 | nestGate | yes | yes | exe+bin | yes | CAS / storage |
| 5 | petalTongue | yes | yes | exe+bin | yes | render |
| 6 | sweetGrass | yes | yes | exe+bin | yes | knowledge graph |
| 7 | rhizoCrypt | yes | yes | exe+bin | yes | ephemeral DAG |
| 8 | toadStool | yes | yes | exe+linux (from eastGate) | yes | discovery |
| 9 | barraCuda | yes | yes | exe+bin | yes | stream compute |
| 10 | coralReef | yes | yes | exe+bin | yes | distributed compute |
| 11 | loamSpine | yes | yes | exe+bin | yes | permanence ledger |
| 12 | squirrel | yes | yes | exe+bin | yes | agent MCP |
| 13 | skunkBat | yes | yes | exe+bin | yes | IDS |
| 14 | sourDough | **no org repo** | yes | exe+bin | yes | fermentation |
| 15 | swarmVine | yes | yes | exe+bin | yes | gossip |
| 16 | bingoCube | yes | yes | exe+bin | yes | coordination |
| 17 | dromedary | **no org repo** | yes | linux (from eastGate) | yes | TLS proxy |

**Org:** 15 brick repos. **Metal:** all 17 (sourDough + dromedary without separate GH repos).  
Also org: `wateringHole`, `hud`, `whitePaper`, `biomeGate`, `nestgate.io`, `.github`, pages.

Gaia nest extras (not in “17”): `amoeba`, `cellMembrane`, `esotericWebb`, `gaia-hud-rs`, `wateringHole`.

## Sovereign mouths (Polaris desk — already live)

| Mouth | Bind |
|---|---|
| Nest Ollama | 127.0.0.1:11434 |
| Fleet | 127.0.0.1:11435 |
| Squirrel | 127.0.0.1:7791 |
| NestGate | 127.0.0.1:9500 |
| Qdrant | 127.0.0.1:6333 |
| Comfy | 127.0.0.1:8188 |

## Inject targets

| Gate | IP | Notes |
|---|---|---|
| eastGate | .248 | Brain — inject linux bins + sovereign scripts; Akida leave alone |
| biomeGate | .114 | Parked casing — pack ready, do not force |
| others | — | same pack after SSH |

## Pack layout

```
inject/mise-en-place-004/
  MANIFEST.md
  PRIMALS_BOARD.json
  scripts/
    probe-eastgate-primals.sh
    stage-pack.ps1
    install-eastgate-core.sh
  staging/          # filled by stage-pack.ps1
```
