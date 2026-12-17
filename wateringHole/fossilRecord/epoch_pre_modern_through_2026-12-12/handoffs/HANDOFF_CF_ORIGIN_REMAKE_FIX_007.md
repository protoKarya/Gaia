# HANDOFF — CF/origin remake lag fix · 007
## 2026-12-08 · Northgate chair · EXECUTED

### Law
**CF = weather.** Truth = **Willis** `dromedary` → `gaia-hud :8095`.  
**LARVAL** (`outerMembrane` / `outer.primals.eco`) = interphase · not HUD home.  
Keys already in mesh: `portal-keys.json` → `cloudflare.*` · SSH `id_ed25519_vps`.

### Root cause
Gallery remakes were on **eastGate** `/opt/Gaia/paintings/remakes` only.  
WAN `hud.primals.eco` → CF → **Willis** lacked files → HUD HTML catch-all **5812 B** · `cf-cache-status: HIT`.

### Fix executed
1. SCP remakes → Willis `root@170.64.190.68:/opt/Gaia/paintings/remakes/`
2. Origin loopback `:8095` → `image/png` · 1.4MB+ · `Cache-Control: no-store`
3. CF purge zone **`primals.eco`** (portal token; discover zones — stored `zone_id` was stale)
4. WAN bare URLs now **200 · image/png · full bytes** (124–127)

### Evidence
- `gaia/sovereign-local/results/wan-remake-origin-fix-007.json`
- `gaia/sovereign-local/results/cf-purge-remakes-007.json`
- Scripts: `wan-remake-origin-fix-007.py` · `cf-purge-remakes-007.py`

### Ops rule
New `paintings/remakes/*` → sync **Willis** (and eastGate) → purge `primals.eco` files if CF HIT shows wrong type/size.

### Follow-on (008)
LARVAL self-heal door live: `HANDOFF_CF_SELF_HEAL_LARVAL_008.md` · `GET|POST https://outer.primals.eco/api/outer/cf/heal`
