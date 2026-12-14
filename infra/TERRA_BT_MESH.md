# TERRA · BT mesh for Mesa VLAN · 2026-12-10

## Law

**Every Gaia gate’s Bluetooth face is named TERRA.**  
One mesh identity for onboard / interphase when Ethernet or Wi‑Fi VLAN flaps.

| Rule | Detail |
|---|---|
| Alias | `bluetoothctl` / adapter **Alias = TERRA** (hostname may stay gate-local) |
| Role | Onboard + interphase for **VLAN 40 · mesa** |
| NAP | Prefer `bt-network -s nap br-btpan` · `192.168.47.0/24` (eastGate seed) |
| VLAN | BT path is **control-plane**, not Steam cast RF — cast stays Black Mesa / milkGate wire |
| Steam | Do **not** leave Windows BT PAN fighting Frame wireless adapter (disable PAN if dongle returns) |

## Seed (LIVE)

| Seat | BT | NAP | Note |
|---|---|---|---|
| **eastGate** | Alias **TERRA** · `C8:5E:A9:C9:6F:84` | `br-btpan` `192.168.47.1` · `bt-network -d -s nap` | Seed / chair of BT mesh |
| **northGate / Polaris** | Connected to TERRA as `POLARIS` | Client | Windows BT → TERRA Access point when needed |
| **frameGate** | Pair as TERRA peer later | — | ADB/SSH primary; BT optional |
| **milkGate** | Set Alias TERRA when SSH green | Optional NAP | Midbrain copper → ether4 mesa |
| **Other gates** | On first BT bring-up: `bluetoothctl system-alias TERRA` | Optional | Same mesh name everywhere |

## Onboard recipe (VLAN flap)

1. Polaris ↔ TERRA (eastGate NAP) → `192.168.47.x`
2. From that path SSH `eastgate@192.168.4.248` (or `.249`) and repair Mesa / MikroTik
3. Cast plane (Black Mesa / Frame / milkGate) stays separate from BT control plane

## Commands (Linux gate)

```bash
bluetoothctl system-alias TERRA
# or: bluetoothctl <<< $'system-alias TERRA\n'
sudo ip link set br-btpan up
sudo bt-network -d -s nap br-btpan   # once per boot if not systemd'd
```

## Windows (Polaris)

Settings → Bluetooth → **TERRA** → Connect / Access point.  
Hosts: `terra` / `terra.gaia` → `192.168.4.249`.
