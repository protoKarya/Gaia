# HANDOFF · Frame + TERRA + Mesa LIVE · 2026-12-10

## LIVE

| Piece | State |
|---|---|
| **frameGate** | ADB `frame` · SSH `steamos@192.168.4.105` · Black Mesa · cameras `/dev/video*` · nest `/home/steamos/.gaia` · BT **Alias TERRA** |
| **TERRA BT mesh** | Law: all gate BT = TERRA · eastGate NAP `gaia-terra-nap.service` · Frame alias TERRA · Polaris client |
| **Mesa VLAN 40** | CRS310 staged · ether4 PVID 40 · filtering still off until milkGate plugs ether4 |

## Do not

- `steamos-readonly disable` / re-run old `deck` eat path
- Fill >200 GB under `.gaia`

## Next

1. Plug milkGate → CRS310 **ether4** → flip filtering when CRS309 known  
2. Cross-compile aarch64 tower → `FRAME_VISION_OK=1 framegate-eat.sh tower`  
3. Other gates: `bluetoothctl system-alias TERRA` on first BT up

Docs: `infra/TERRA_BT_MESH.md` · `infra/MESA_VLAN_REDOX.md` · `infra/FRAMEGATE_INJECT_LAW.md`
