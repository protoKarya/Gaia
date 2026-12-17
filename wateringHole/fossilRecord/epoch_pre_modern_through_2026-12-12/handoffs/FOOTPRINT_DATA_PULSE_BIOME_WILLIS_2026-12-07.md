# FootPrint JSON pulse · biomegate UP · Willis DOWN · 2026-12-07

## Law

```
east / tip / local edits
        │ absorb
        ▼
biomegate :8096          = TRANS DOWN owner (LAN SoT for GIS JSON)
        │ pulse UP (pack fp-pulse/latest.tgz every ~10m)
        ▼
eastGate ferry           = LAN→WAN jump (only node with Willis SSH)
        │
        ▼
Willis thin :8097        = TRANS UP mirror · closer to website
        │ pulse DOWN (extract into /opt/Gaia/thin-public/footprint/data)
        ▼
footprint.primals.eco    = CF weather → dromedary → :8097 data/
```

**biomegate absorbs & pulses up. Willis pulses down onto the WAN docroot.**  
Website drinks Willis, not eastGate artifact.

## Scripts

| Script | Where | Job |
|---|---|---|
| `scripts/gaian/fp_data_pulse_up.sh` | biomegate `/usr/local/bin` | absorb core JSON from east `:3002` · tar `data/` → `fp-pulse/latest.tgz` |
| `scripts/gaian/fp_data_ferry_willis.sh` | eastGate `/usr/local/bin` | curl biome pulse · scp Willis · extract |
| `scripts/gaian/fp_data_pulse_down.sh` | Willis `/usr/local/bin` | apply staged tarball (repair / ferry remote) |

## Timers

| Unit | Host | Period |
|---|---|---|
| `fp-data-pulse-up.timer` | biomegate | every 10 min |
| `fp-data-ferry-willis.timer` | eastGate | every 10 min (offset) |

Not mushrooms — FootPrint owner-mouth heartbeat for WAN data locality.

## Prove

```
curl -sS http://192.168.4.114:8096/footprint/fp-pulse/stamp.json
curl -sS -o /dev/null -w '%{http_code}\n' http://192.168.4.114:8096/footprint/fp-pulse/latest.tgz
# on Willis:
cat /opt/Gaia/thin-public/fp-pulse/last-down.txt
curl -sS -o /dev/null -w '%{http_code}\n' http://127.0.0.1:8097/footprint/data/reality/site-atlas.geojson
curl -sS -o /dev/null -w '%{http_code}\n' https://footprint.primals.eco/footprint/data/reality/site-atlas.geojson
```

## One line

**JSON lives near the website on Willis because biomegate packs UP and the ferry lays it DOWN — absorb local, serve WAN.**
