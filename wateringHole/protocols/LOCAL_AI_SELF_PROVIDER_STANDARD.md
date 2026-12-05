# LOCAL AI · SELF provider standard

**Status:** living  
**Authority:** wateringHole consensus · polaris desk stamp 2026-12-05  
**Audience:** every gate that wants inference without a vendor brain  
**Handoff:** `handoffs/SELF_PROVIDER_COMMUNITY_MESH_2026-12-05.md`

---

## 1. Purpose

Define how a gate **offers** and **consumes** local AI so mesh is seamless:

- Dogfooded **primals** remain the organism.
- **Externals** (Ollama, Forge, Comfy, Cursor) are enrolled mouths with stable URLs.
- Gaia acts as a **community member / SELF provider**, not a cloud client.

---

## 2. Required text mouth

Every participating desk SHOULD expose:

| Field | Value |
|---|---|
| Protocol | OpenAI Chat Completions compatible |
| Base URL | `http://127.0.0.1:11434/v1` (loopback) and/or LAN `http://<gate-π>:11434/v1` |
| Auth | Bearer token ignored or any non-empty key (`ollama`) |
| Discovery | `GET /v1/models` and/or `GET /api/tags` |
| Health | `GET /api/tags` → 200 |

### Tag law (HARD)

**Tissue tags are ISO dates: `YYYY-MM-DD`. Never `:latest`.**  
`:latest` is mutable mush — the date *is* the version.

Preferred model IDs when present:

- `gaia-tissue-code:2026-11-13` — agents / Cursor
- `gaia-tissue-reason:2026-11-13` — planning
- `gaia-tissue-forge:2026-11-13` — pixel prompt expand
- `gaia-tissue-gut:2026-11-13` — water / digest voice
- `gaia-tissue-hands:2026-11-16` — craft / tools

Create/rebuild: `ollama create gaia-tissue-code:$(date +%F) -f Modelfile`  
Retag helper: `runtime/_tissue_tag_date.ps1`  
Gates without tissue MAY advertise any local **dated** tag; clients MUST pick from `/v1/models`.

---

## 3. Optional pixel mouths

| Engine | Probe | Generate |
|---|---|---|
| Forge / A1111 | `GET /internal/ping` or `/` | `POST /sdapi/v1/txt2img` |
| ComfyUI | `GET /system_stats` | `POST /prompt` |

Law: LOCAL pixels = full freedom (provider content rules ≠ desk). Adult / anthro R34 OK when the operator opts in. No cub/loli.

---

## 4. HUD / water discovery

Gates running `gaia-hud` SHOULD expose:

- `GET /api/local-ai` — live backend probe
- `GET /api/tissue` — tissue roster
- `GET /api/fleet` — multi-gate Ollama map (if implemented)
- `GET /api/wateringhole` — shared handoffs + gut

Clients SHOULD prefer HUD discovery on LAN, then fall back to well-known ports.

---

## 5. Join checklist (other gates)

1. Run or tunnel Ollama; confirm `curl -fsS http://127.0.0.1:11434/api/tags`
2. Point Cursor / agent OpenAI base → `/v1`
3. Disable cloud fallback for dogfood sessions
4. Drop a handoff under `wateringHole/handoffs/` naming the gate + ports
5. Optional: register URLs in pony/neutron note for the day

---

## 6. Anti-patterns

- Hard-coding a single cloud model as the only brain
- Assuming `:8080` is Ollama (that port is legacy webpi / gate folklore)
- Inventing a second undocumented proxy per gate without a wateringHole note
- Treating externals as “not Gaia” — they are membrane; primals are cytoplasm

---

## 7. Versioning

Bump the handoff date when ports or preferred tissue IDs change.  
Keep this protocol stable: **OpenAI-compat `/v1` + tissue names + HUD `/api/local-ai`**.

---

## 8. Gaian Cursor footprint (IDE wrap)

Three seats, one organism:

1. **i0 metal** — `gaia-ide` `http://127.0.0.1:3142` (sovereign Monaco)
2. **i1 shell** — Cursor / VS Code with `openAIBaseUrl=http://127.0.0.1:11434/v1` · preferred `gaia-tissue-*:YYYY-MM-DD`
3. **i2 HUD desk** — `http://127.0.0.1:8795/senses` + `/api/local-ai` · `/api/tissue` · `/api/desks`

Roll: `runtime/_gaian_cursor_roll.ps1` · docs: `data/local-ai/GAIAN_CURSOR.md`
Handoff: `handoffs/GAIAN_CURSOR_FOOTPRINT_2026-12-05.md`
