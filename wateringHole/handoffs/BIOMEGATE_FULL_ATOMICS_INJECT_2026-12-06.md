# BIOMEGATE FULL ATOMICS INJECT — 2026-12-06

**organ:** inject-full-atomics  
**host:** biomegate (NUCLEUS heart)  
**stamp:** `/opt/Gaia/data/gut/inject-full-atomics.json`  
**script:** `/opt/Gaia/runtime/mise_en_place_biomegate/inject_full_atomics.sh`

## Law
systemd owns primals · membrane bridges Tower · biomeos api discovers · **no dual nucleus spawn** (`gaia-nucleus-full` disabled/inactive)

## Layers ACTIVE
| layer | units |
|---|---|
| Tower | beardog · songbird · skunkbat |
| Node | toadstool · barracuda |
| Nest | nestgate |
| Squirrel | squirrel |
| FOUNDATION | loamspine · rhizocrypt · sweetgrass |
| Mouths | petaltongue · coralreef · swarmvine · bingocube · gaia-hud |
| Bus | gaia-membrane-bridge · biomeos |

## Membrane (`/run/membrane`)
beardog · songbird · skunkbat · toadstool · nestgate · barracuda · rhizocrypt · sweetgrass · petaltongue · swarmvine · (+ loamspine bridged from `/run/user/0/biomeos`)

## Ports
- nestgate `:8080`
- petaltongue `:8090`
- songbird `:8091` / `7700` / `127.0.0.1:7780`
- gaia-hud `:8095`

## Note — loamspine socket dir
loamspine appends `/biomeos` under `$XDG_RUNTIME_DIR` (ignores `BIOMEOS_SOCKET_DIR` alone).
Drop-in: `/etc/systemd/system/biomeos-loamspine.service.d/socket-dir.conf`
```
[Service]
Environment=XDG_RUNTIME_DIR=/run
ExecStartPre=/bin/mkdir -p /run/biomeos
```
→ listens `/run/biomeos/loamspine.sock` · membrane alias `loamspine-biomegate.sock`
