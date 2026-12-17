# HANDOFF · Mesa VLAN LIVE soft · BT TERRA interphase · 2026-12-10

## Done

- CRS310: VLAN **40** staged · ether4 PVID 40 · milkGate seat labeled · filtering still **off**
- **TERRA** = eastgate BT NAP (`br-btpan` `192.168.47.1`) · Polaris already BT-connected · hosts `terra`→`.249`
- Trio already same L2 today (Black Mesa + Polaris + milkGate via CRS309 path)

## Kevin physical

1. Plug milkGate into CRS310 **ether4** (midbrain copper).
2. Optional: Windows → TERRA → Access point (BT onboard).
3. When ready for hard isolation: give CRS309 `.3` password → tag VLAN 40 on Wi‑Fi uplink → flip CRS310 `vlan-filtering=yes`.

Law: `infra/MESA_VLAN_REDOX.md` · gut `mesa-vlan-live.json`
