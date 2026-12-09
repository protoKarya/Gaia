# HANDOFF — CF self-heal via LARVAL (outerMembrane)
## 2026-12-08 · Northgate chair · Willis

**TO:** Kevin / next chair turn  
**FROM:** Northgate chair  
**RE:** Cloudflare weather heals itself through Laravel-shaped Rust (LARVAL), not manual purge

### Law
- **CF = weather** (edge cache). Origin truth = Willis dromedary → hud `:8095`.
- LARVAL `outerMembrane` owns the heal door. Token stays on Willis `.env` — never browser / never git.

### Shipped
| Door | Method | Job |
|---|---|---|
| `/api/outer/cf` | GET | pulse + heal door metadata |
| `/api/outer/cf/heal` | GET/POST | edge vs origin probe → purge sick HIT → recheck |

**Live:** `https://outer.primals.eco/api/outer/cf/heal`  
**Local bind:** `http://127.0.0.1:8105/api/outer/cf/heal` (Willis)  
**Log:** `/opt/FORGE/ecoPrimals/outerMembrane/storage/cf-heal.jsonl`

### Behavior
1. Watch URLs (default remakes 124–127; override with `CF_HEAL_URLS` or `storage/cf-heal-watch.json`).
2. HEAD edge (hud.primals.eco) vs origin (`127.0.0.1:8095`).
3. Sick if: origin OK + edge fail · edge HTML while origin image/json · edge bytes ≪ origin.
4. Purge CF files for sick URLs (`CF_API_TOKEN` + `CF_ZONE_PRIMALS`).
5. Sleep 2s · re-probe · stamp jsonl.

### Prove (2026-12-09T01:20Z)
```text
ok=true watched=4 sick=0 purge.attempted=false
edge remakes 124–127 = image/png (1.4–1.8MB) · origin match
```
Stamp: `gaia/sovereign-local/results/cf-heal-wan.json`

### Env (Willis only)
- `CF_API_TOKEN` — from personal store `portal-keys.json` → `cloudflare.api_token`
- `CF_ZONE_PRIMALS` — `cloudflare.zone_id`
- systemd `EnvironmentFile=-/opt/FORGE/ecoPrimals/outerMembrane/.env`

### Nest mirror
- `FORGE/ecoPrimals/outerMembrane/src/http/handlers/outer.rs` (`cf_heal`)
- `FORGE/ecoPrimals/outerMembrane/src/routes/api.rs`
- `FORGE/ecoPrimals/outerMembrane/Cargo.toml` (tokio `time`)
- scripts: `gaia/sovereign-local/scripts/inject-cf-heal-willis.py` · `build-outer-heal-willis.sh`

### Next (optional)
- Cron/timer on Willis calling POST `/api/outer/cf/heal` every N minutes (no new mushroom — systemd timer only if Kevin wants).
- Expand watch list beyond gallery remakes.
- Wire nest gate / eastGate HUD button → heal door (read-only status + one-shot POST).
