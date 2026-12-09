# Hermes MemoryProvider — ITERATION_003 status

**Stamp:** 2026-12-08  
**Vitruvian slot (2026-12-09):** Hermes Agent = **optional limb** on nestgate.io BODY — not tongue. Tongue flavor = Hermes-4 weights in Ollama. See `VITRUVIAN_LOCAL_AI_BODY.md`.

**Decision:** Hermes remains a **replaceable agent runtime**. Native memory = NestGate / rhizoCrypt / loamSpine / sweetGrass. Qdrant = derived.

## Desk probe

- No `hermes` CLI on Polaris PATH this session.
- No Hermes install tree under `N:\Gaia` (only unrelated gut JSON).
- Adapter **not installed** — cannot dogfood upstream MemoryProvider hooks until Kevin installs Hermes or points at a known binary.

## Proposed thin adapter (when Hermes present)

Map hooks → Gaia:

| Hook | Gaia |
|---|---|
| `initialize` | family/session scope + `NESTGATE_FAMILY_ID` |
| `prefetch` / `queue_prefetch` | `retrieve-cas-003` path (embed→Qdrant active→NestGate get) via Squirrel orchestration |
| `sync_turn` / `on_memory_write` | authorized NestGate `content.put` + index upsert |
| `on_pre_compress` | fail-closed: require CAS ack before drop |
| `on_session_end` / `shutdown` | flush pending puts; no Hermes DB as authority |

## Continuity experiment (blocked on install)

Restart Hermes · swap model · retrieve via Squirrel path · rebuild Qdrant · tombstone — all require Hermes present.

## Do not

- Treat Hermes `MEMORY.md` / session DB as canonical.
- Silent-discard evidence on compress.
