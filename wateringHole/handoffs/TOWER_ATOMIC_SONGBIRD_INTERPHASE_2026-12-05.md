# Refine · Tower ATOMIC + songBird interphase (replace loca.lt) · 2026-12-05

**Law:** eastgate CF nest tunnels = SACRED (untouched). Nanowire loca.lt = temporary Cursor mouth only.  
**Direction (Kevin):** further refine · use **Tower ATOMIC** from projectNUCLEUS · **songBird** handles tunnel **interphase**.

---

## What Tower ATOMIC is (NUCLEUS)

Composition: **bearDog + songBird + skunkBat**  
Graph: `primals/biomeOS/graphs/tower_atomic_bootstrap.toml`  
Neural signals: `tower.health` · `tower.mesh_status` · `tower.publish` · `tower.discover` · `tower.enroll` · …

songBird already exposes:
| mouth | port | role |
|---|---|---|
| federation | `:7700` | family mesh |
| **drawbridge** | `127.0.0.1:7780` | **inner membrane / port solver** · HTTP→capability→backend |
| IPC | songbird.sock / named pipe | Tower Atomic JSON-RPC |

Drawbridge env (already in DNA):
- `SONGBIRD_DRAWBRIDGE_ROUTES` — `path=capability` pairs  
- `SONGBIRD_PROXY_ROUTES` — `capability=url` backends  
- `SONGBIRD_DRAWBRIDGE_PUBLIC_PATHS` / auth tokens / trusted peers  

Live probe this desk: drawbridge answers on `:7780` (502 bare `/` = no fleet route yet) · fleet threaded `:11435` healthy.

---

## Target stack (Cursor dogfood)

```
Kevin Composer / Cursor Override
        │
        ▼
  songBird DRAWBRIDGE  :7780   ← Tower ATOMIC interphase (NOT loca.lt)
        │  route /v1 → fleet capability
        ▼
  polaris fleet :11435         (ThreadingHTTPServer · native gates.json)
        │  priority 0
        ▼
  biomeGate HEART :11434
```

**Intraphase identity stays:** `GAIA@HOME` · `o.69.0.96.O` · fleet `/fleet/intraphase`  
**WAN HUD skin stays:** hud / nestgate / footprint (not AI dogfood)

---

## Phases

### A · Local interphase (now-safe)
1. Add drawbridge route: `/v1` → capability `gaia-fleet` → `http://127.0.0.1:11435`  
2. Public paths: `/v1` (or bearer `ollama`)  
3. Prove: `GET :7780/v1/models` · `POST :7780/v1/chat/completions`  
4. Script: `scripts/gaian/water_tower_interphase.ps1` (set env · restart songBird drawbridge only · write tip if LAN-only)

### B · Cursor-visible mouth (needs Kevin pick)
Cursor cloud forbids `127/10/192.168`. So Override still needs a **public HTTPS** face that is **not** eastgate nest CF:
| option | note |
|---|---|
| **B1** dromedary path → drawbridge → fleet | tower TLS SAN already used on faces; eastgate nest CF untouched |
| **B2** songBird durable TLS / onion mouth | Tower Atomic native; more work |
| **B3** separate named CF tunnel (non-eastgate-nest) | later; still not nest workflows |

Until B lands: keep loca.lt as **fallback only**; tip file prefers drawbridge URL when Cursor can use LAN/override exceptions.

### C · Retire loca.lt
- `water_nanowire.ps1` → thin wrapper calling tower interphase  
- tip file = durable drawbridge/dromedary URL  
- stamp dogfood green on Tower path

### HOLD
- FootPrint eastGate mesh JSON until Composer green  
- eastgate CF nest edits  
- part swaps  

---

## Immediate ask
Confirm **Phase A** (wire drawbridge → fleet locally) now, and which **B** mouth for Cursor Override public HTTPS.
