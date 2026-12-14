# Flint7 · remote Steam dongle · 2026-12-10

## Topology (Kevin wire)

```
Polaris (northGate)
   │ USB-C  (tether / power / mgmt — see note)
Flint 7 (GL.iNet)
   │ RJ45
CRS310 ether5  ── Mesa VLAN 40 (PVID 40)
```

Role: **OUR remote Steam dongle** — dedicated LAN radio/AP seat on the same Mesa domain as milkGate fiber + Black Mesa + Frame, replacing the missing Valve USB wireless adapter path.

## LIVE CRS310 binding

| Fact | Value |
|---|---|
| Port | **ether5** |
| MAC seen | `94:83:C4:ED:06:BB` (GL.iNet OUI) |
| ARP / DHCP hint | `192.168.4.104` |
| PVID | **40** (mesa) |
| VLAN 40 untagged | `sfp-sfpplus2` (milkGate fiber) + **`ether5` (Flint7)** |
| VLAN 40 tagged | `bridge`, `sfp-sfpplus1` (CRS309 / Black Mesa trunk) |

## Note · UsbNcm on Polaris

`Ethernet 5` / `UsbNcm` `VID_28DE&PID_2460` @ `10.86.200.234` is **Valve Frame USB NCM** (pairs with Frame `usb0` `.233`), not Flint7. Don’t confuse with the dongle seat.

## Soft vs hard

- `vlan-filtering` still **off** → Flint7 + milkGate + Black Mesa already share L2; PVID/vlan rows are ready for hard isolation.
- ICMP to `.104` may be filtered; L2 host entry on ether5 is the proof of wire.

## Cast law

Steam host = Polaris (GPU). Frame joins Black Mesa / Mesa. Flint7 = RF/dongle stand-in on Mesa copper. milkGate = midbrain fiber peer on Mesa.

## Pair with Frame (LIVE next)

1. Flint7 **AP mode** · 5 GHz only · SSID `gaia-frame` · Frame-only client  
2. Frame joins that SSID (same `192.168.4.0/22` as Polaris)  
3. Steam on Polaris → Remote Play / SteamVR stream  
4. QoL dials: `infra/FRAME_QOL_REDOX.md`

Mgmt IP `.104` may stay quiet (AP mode ICMP/HTTP filter) — L2 on ether5 is enough while cast works.
