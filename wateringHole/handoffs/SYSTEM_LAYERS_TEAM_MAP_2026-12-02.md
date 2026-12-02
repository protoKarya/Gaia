# Gaia · ecoPrimals — system layers map (team)

**Date:** 2026-12-02  
**Audience:** any IDE / gate agent working in parallel  
**Stance:** living map. Laws first. Doors second. Secrets never in git.

---

## 0. Laws (do not violate)

| Law | Meaning |
|-----|---------|
| **SINGLE_HOME** | One living origin per brand face. Pages ≠ second home. |
| **ANCHOR_TRIAD** | A+B locked: Science/Tube on Pages where stamped; **Earth/HUD free-float** on `hud.primals.eco`. |
| **HUD out** | Fool / card 0 — not forced onto github.io as the organism. |
| **No CF Pages orange CNAME loop** | Never point a Pages project through orange CF CNAME games. |
| **No secrets in git** | Tokens in `runtime/librarian/*.env` (gitignored). |
| **House hbbs masked** | Lot RustDesk rendezvous off; KEYLESS mouth on Willis. |
| **NRT hold** | Do not re-admit NRT as CF origin until stamped. |

---

## 1. Layer cake (new + old)

```
┌─────────────────────────────────────────────────────────────┐
│  Cloudflare edge (primals.eco / nestgate.io zones)          │
│  Flexible SSL · purge · GraphQL analytics (ingest snapshot) │
└────────────┬───────────────────────────────┬────────────────┘
             │                               │
             ▼                               ▼
┌────────────────────────┐     ┌─────────────────────────────┐
│ OUTER MEMBRANE         │     │ HUD / GATE (organism)       │
│ ecoPrimals/outerMembrane│     │ gaia-hud :8095 on Willis    │
│ Laravel Rust :8105     │     │ dromedary → :8095           │
│ visit↔live chiasm · CF │     │ Dual IDE · chipmunk · @HOME │
└────────────┬───────────┘     └──────────────┬──────────────┘
             │                                 │
             ▼                                 ▼
┌────────────────────────┐     ┌─────────────────────────────┐
│ GitHub Pages (visit)   │     │ FORGE / Desk                │
│ ecoprimals.github.io/  │     │ C:\DEVELOPMENT\FORGE        │
│ hud = visit Dual doors │     │ wateringHole handoffs       │
│ nestgate / sporePrint  │     │ Desktop Gaia working tree   │
└────────────────────────┘     └─────────────────────────────┘
```

**Remoting (orthogonal mouth):** RustDesk KEYLESS — ID `syd.relay.primals.eco` · relay `relay.primals.eco` · lot hbbs **masked**. North↔East both-ways live (see `RUSTDESK_BOTH_WAYS_2026-12-02.md`).

---

## 2. Named shelves (who owns what)

| Shelf | Path / host | Job | Owner agent notes |
|-------|-------------|-----|-------------------|
| **Organism HUD** | `hud.primals.eco` → Willis dromedary → `gaia-hud :8095` | Living senses, Dual IDE, chipmunk, @HOME | Stamp `static/` to faces; avoid `.html` (use `.htm`) |
| **Outer membrane** | Willis `127.0.0.1:8105` · systemd `outer-membrane` · FORGE `ecoPrimals/outerMembrane` | Between HUD↔GitHub + Willis↔CF probes | Laravel Rust; **not** HUD home |
| **Pages visit** | `ecoprimals.github.io/hud/` | Visit + Dual IDE doors only | gh-pages; hoist law set |
| **Tube** | `nestgate.io` → Pages nestgate | Klein / MCP / snaps | Do not merge into HUD gossip |
| **Science** | sporePrint Pages | Zola science home | May stay on github.io |
| **CF pulse** | `static/cf-nestgate.json` + outer `/api/outer/cf` | Edge what/how/why snapshot | Ingest script; no token in browser. **Note:** `static/data` is a poison *file* on Gaia — never use it as a directory. |

---

## 3. Doors cheat-sheet

### HUD (live)
- `/senses` · `/ide` · `/static/dual-ide.htm` · `/static/chipmunk-face.htm`
- `#dual` / `/dual` → Dual IDE (senses-boot)
- Stereo: `static/js/stereo-chiasm.js` + `static/js/redox/chiasm-core.js`

### Outer membrane
- `/` desk · `/visit` · `/live` · `/dual`
- `/api/outer/law` · `/chiasm` · `/willis` · **`/cf`**
- Health: `/up`

### CF ingest (run back)
```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File C:\Users\mokke\Desktop\Gaia\runtime\_cf_nestgate_ingest.ps1
# writes static/cf-nestgate.json (+ cf-edge.json) + outerMembrane/storage/
# stamp → Willis /opt/Gaia/static/cf-nestgate.json
```
Then: `https://hud.primals.eco/static/cf-nestgate.json` or Willis outer `http://127.0.0.1:8105/api/outer/cf`.

**Read of 14.86M nestgate:** high requests, low uniques, ~98% **502** on `www` / Livewire — bot/retry storm, not 14M humans (`CF_NESTGATE_14M_READ_2026-12-02.md`).

---

## 4. Faces (stamp targets) — the **CUBE / SQUARE**

`hud.primals.eco` CF RR = **4 living faces**. From the side that looks like a **SQUARE**. In the round it is the start of a **CUBE** (6 seats when NRT + next are stamped). Miss one corner of the square → Catch&Release HTML (the square lies).

**Geometry law:** **OUTER = CUBE** · **INNER = ☮ PEACE = TESSERACT** (`rr-cube.js` v2 · peace-trefoil FOV knot on GIS).

| Face | IP (ops) | Role |
|------|----------|------|
| Willis | `170.64.190.68` | Primary HUD + outer + KEYLESS ID · square corner |
| SYD | `2.28.141.35` | Face + hbbr ring · square corner |
| FSN | `155.138.203.137` | Face · square corner |
| ATL | `40.160.96.29` | Face · square corner (host key rotated 2026-12-02) |
| NRT | `108.160.128.29` | **Hold** — cube seat not open until stamped |

SSH key (desk): `~/.ssh/id_ed25519_vps` · sporeGate LAN alias `sporegate`.

---

## 5. Parallel IDE contract

1. **Dual IDE** = litho ‖ chipmunk on gate; Pages only visit.
2. **Don’t force-push** fossils / Kenshi 96.
3. **Write handoffs** in `wateringHole/handoffs/` dated — other IDE reads these.
4. **Redox** = stamp static → **all 4 corners of the square** (Willis+SYD+FSN+ATL) → purge CF → verify WAN → note in handoff.  
   Miss one corner = Catch&Release HTML — the square lies (looks like “CF poison”). Cube seat NRT stays dark until stamped.
5. If both IDEs touch same file: prefer `.htm` / redox JS inject over waiting on `gaia-hud` rebuild when possible.
6. **`static/data` is a FILE** on Gaia — use `static/cf-nestgate.json` (or `static/edge/`) for JSON pulses.

---

## 6. Index of today’s layer handoffs

| Doc | Topic |
|-----|-------|
| `SYSTEM_LAYERS_TEAM_MAP_2026-12-02.md` | **This map** |
| `RR_CUBE_SQUARE_HUD_2026-12-02.md` | ▣ square→cube living in Dual IDE + senses |
| `OUTER_CUBE_INNER_PEACE_TESSERACT_2026-12-02.md` | OUTER cube · INNER ☮ = tesseract |
| `DESK_P_NP_TOP_HANG_2026-12-02.md` | Desk UP TOP off P/NP · SW is −i not desk |
| `CAMPFIRE_WIDE_BARS_2026-12-02.md` | Campfire = WIDE bars · not corner list |
| `TERNARY_1_000_0_2026-12-02.md` | `1 > .000 < 0` · returns 0 is FALSE |
| `BIOMEGATE_POWERHOUSE_HEART_2026-12-02.md` | biomeGate heart · Node Atomic full render |
| `WILLIS_OUTER_HEART_ENMESH_2026-12-02.md` | Willis OUTER heart · ask/ack DOWN · data backend later |
| `WATER_DOWN_LAN_FANOUT_2026-12-02.md` | UP GitHub → DOWN water → LAN + POLARIS |
| `NEUTRINO_SMTP_MESH_PASS_2026-12-02.md` | WATER ↔ neutrino ↔ SMTP ↔ gate/agent/mesh |
| `OUTER_MEMBRANE_LARAVEL_RUST_2026-12-02.md` | Laravel Rust outer shelf |
| `EXTERNAL_LARAVEL_RUST_PROFILE_2026-12-02.md` | Why Laravel Rust / lean-on |
| `DUAL_IDE_ANCHOR_TRIAD_2026-12-02.md` | Dual IDE + triad |
| `CF_NESTGATE_14M_READ_2026-12-02.md` | CF 14M decode |
| `RUSTDESK_KEYLESS_EXECUTE_2026-12-02.md` | KEYLESS mouth |
| `RUSTDESK_BOTH_WAYS_2026-12-02.md` | North↔East H265 |
| `GITHUB_IO_TAXONOMY_TRIAD_REVIEW_2026-12-02.md` | Pages taxonomy |
| `GAIA_ATHOME_HUD_LIVE_2026-12-02.md` | @HOME |

---

## 7. Still open

- Stamp DNS `outer.primals.eco` grey → Willis :8105 (optional)
- Fix `www.nestgate.io` Livewire **502** magnet + Managed Rules
- Rebuild `gaia-hud` when free (living_shells chiasm-core + rr-cube list; boot inject already live)
- NRT re-admit only after stamp
- Full east `:8080` amalgamate into HUD
