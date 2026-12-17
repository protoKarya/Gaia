# HANDOFF · Frame octoPus + Gaia inject LIVE · 2026-12-10

## Injected (safe · no root unlock)

| Piece | State |
|---|---|
| Nest | `/home/steamos/.gaia` · **29 MB** / 200 GB budget |
| Tower | `beardog` **active** · `songbird` **active** (listens 7700/8091/7780) |
| octoPus | `inkfish/` src + `octopus/` laws + manifest |
| Vision | `/dev/video0` OK |
| BT | Alias **TERRA** |
| Dongle | Flint7 Mesa seat |

## Prove

```
ssh steamos@192.168.4.105
systemctl --user status gaia-beardog gaia-songbird
curl http://192.168.4.105:7700/health
```

## Law

Userland only. QDL pack stays on Desktop. Next: Flint7 AP `gaia-frame` pair + QoL bitrate dials.
