# Layered AI provider law · biomegate COLISEUM · 2026-12-07

Kevin’s doctrine, stamped as house law.

## We own the whole stack
```
Client (laptop / room / IDE)
    ↓
Cloudflare  (*.primals.eco · nestgate.io — OUR zones)
    ↓
Willis cloud (3–4 VPS) + Laravel / outerMembrane  (OUR metal)
    ↓
dromedary / songBird faces
    ↓
biomegate COLISEUM :11434/v1   ← AI PROVIDER (always-on 3090 heart)
    ↑
LAN fleet / chair forge (5090) dogfoods & injects winners UP into heart
```

eastGate CF nest stays sacred. WAN AI rides **Willis + owned faces**, not a random ferry.

## Lawyered layers (drink the nearest living mouth)

| Layer | Name tip | Who | When |
|---|---|---|---|
| **L0 local** | `http://ollama.gaia:11434/v1` | chair forge 5090 | desk / GaiaIDE / Cline on Polaris |
| **L1 atomic** | `http://atomic.gaia:7780/v1` | songBird → fleet | auto forge→heart failover |
| **L2 LAN heart** | `http://coliseum.gaia:11434/v1` | **biomegate** | any device on house LAN |
| **L3 WAN** | `https://ai.primals.eco/v1` | CF → Willis/Laravel → **biomegate** | MSU campus, travel, public mesh sites |
| **L4 mesh sites** | same WAN tip inside rooms | numinous / hud / outer | sites call Gaia backend, not OpenAI cloud |

**Failover:** L0 → L1 → L2 → L3. Never tip raw IPs in shared config.

## Campus test (the point)
On an MSU laptop, off LAN:

```
Cline / Cursor Override / room agent
  Base URL = https://ai.primals.eco/v1
  Model    = gaia-tissue-code:2026-12-07   (or qwen3.8:27b once injected)
  Key      = ollama (or house bearer later)
```

That request should land on **biomegate**, not Cursor cloud and not chair (chair may sleep).

## biomegate = AI provider FOR the mesh
Not only Cursor.

| Consumer | Drinks |
|---|---|
| GaiaIDE / Cline on desk | L0 / L1 |
| House LAN devices | L2 `coliseum.gaia` |
| Laptop on campus / café | L3 `ai.primals.eco` |
| Numinous / PLAY rooms | L3 (or room-local nestgate → L3) |
| hud.primals.eco agents | L3 `/v1` or `/api/hud-ai` backed by heart |
| outerMembrane | can proxy `/api/outer/ai` → L3 later |

## Current truth (redox status)
| Mouth | State |
|---|---|
| L0 `ollama.gaia` | **LIVE** · qwen3.8:27b + tissue |
| L1 `atomic.gaia` | **LIVE** · fleet |
| L2 `coliseum.gaia` | **LIVE** · 12 models · OpenAI `/v1` |
| L3 `ai.primals.eco/v1` | **HTML face only** — dromedary route stamped → `:7780`, CF/catch-all still serves gut page · **next redox** |
| Willis + Laravel outer | **owned** · outer.primals.eco grey path proven earlier |

## Next redox (ordered, no new cron)
1. **Heart drawbridge** on biomegate: songBird `:7780` bind `0.0.0.0`, `/v1` → local `:11434`
2. **Willis origin** for `ai.primals.eco` that can reach heart (reverse tunnel / LAN path via eastGate MASQ — not eastgate CF nest)
3. **CF DNS** for `ai.primals.eco` → that Willis origin (orange or grey per outer law)
4. Prove `GET https://ai.primals.eco/v1/models` returns **JSON**, then tip Cline campus
5. Inject `qwen3.8:27b` + tools tissue → biomegate (dogfood winners)
6. Numinous rooms: baseURL = `https://ai.primals.eco/v1`

## Twin compute (RAM/CPU + GDDR/GPU)
northGate = flagship (DDR5 + 5090). biomegate = Threadripper mirror (double RAM → add GPU → Akida).  
Split work across **host RAM/CPU** and **VRAM/GPU** — see `TWIN_COMPUTE_NORTHGATE_BIOMEGATE_2026-12-07.md`.

## Law in one line
**biomegate is the AI coliseum for home, LAN, WAN, and mesh sites; chair dogfoods; Willis+CF+Laravel are our owned membrane; names not IPs; cloud Cursor is optional turbo only.**
