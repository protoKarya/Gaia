# House 2 · swiftGate cast seat · 2026-12-10

Kevin: two adjacent houses — which moves to House 2 and wires to **swiftGate**?

## Verdict: move **Flint7** · keep **milkGate** on House 1

| Device | Goes to | Why |
|---|---|---|
| **Flint7** | **House 2 → wired to swiftGate** | Designed Steam dongle / dedicated cast AP. Small, copper, AP-mode. Reddit pattern = GL AP eth↔PC. |
| **milkGate** | **Stay House 1** (CRS310 fiber / Mesa) | Midbrain · MikroTik/Jupiter · 10G SFP+ · Mesa VLAN peer · octoPus deploy host. Not the RF dongle. |

## HARDWARE.md map

- **swiftGate** = House 2 heart · NZXT H1 V2 · Ryzen 5800X · **RTX 3070 FE** · WiFi-only today (AX200)
- Spine = **10G fiber** House 1 ↔ House 2 (JetStream / Omada)
- Frame face often lives LAN 2 / House 2 side — cast host should be the local GPU tower

## Wire recipe (Flint7 @ House 2)

```
JetStream / House2 switch ──cat── Flint7 LAN (AP mode)
                                      │
                                      └──cat── swiftGate NIC
Frame ──5G/6G── SSID gaia-frame (Flint7 only; 2.4 off)
```

- Flint7 = **Access Point** (no DHCP/NAT)
- swiftGate = Steam / Sunshine host (3070)
- Same L2 as Frame · prefer no second subnet
- milkGate stays CRS310 `sfp-sfpplus2` Mesa midbrain in House 1

## Do not

- Do not park milkGate as the House 2 dongle (wrong job, wastes fiber midbrain)
- Do not leave Flint7 on House 1 CRS310 ether5 if Frame play space is House 2
