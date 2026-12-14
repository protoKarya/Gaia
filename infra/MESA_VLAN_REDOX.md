# Mesa VLAN redox · milkGate + northGate + Black Mesa · 2026-12-10

Kevin ask: stop treating milkGate as a lone AP island — put **milkGate · northGate (Polaris) · Black Mesa** on one shared VLAN.

## Why this is better than “milkGate as dongle AP”

Steam Frame discovery hates split subnets. northGate is **already on Black Mesa** (`192.168.4.106`, GW `192.168.4.3`). milkGate is wired on the same L2 (`192.168.4.160`). Formalize that as **VLAN 40 · mesa** so IoT/Aperture stay out of the cast domain.

## Target

| VLAN | Name | Purpose |
|---|---|---|
| **1** | general | Aperture (2.4) · IoT · phones · default LAN |
| **10** | hpc | (old Wave 120 design — compute fiber; optional later) |
| **40** | **mesa** | **Black Mesa 5 GHz · northGate · milkGate · Frame cast path** |

Subnet options (pick one when applying):

**A — Keep `.4` addresses (soft):** VLAN 40 is L2-only isolation; DHCP still `192.168.4.0/24` on mesa bridge. Least churn.  
**B — Clean slice (hard):** `192.168.40.0/24` · GW `192.168.40.1` · DHCP on GL · static milkGate `.40.160` · Polaris DHCP. Needs Frame + Steam host on 40.

Recommend **A first** (same IPs, shared VLAN), then B if you want hard isolation.

## Members

| Seat | How it joins VLAN 40 |
|---|---|
| **Black Mesa** (GL-MT6000 5 GHz) | SSID network = `mesa` (not `lan`) |
| **northGate / Polaris** | Stays associated to Black Mesa → auto on mesa |
| **milkGate** `.160` | MikroTik **access port** → VLAN 40 untagged (wire already to MikroTik) |
| **Frame** | Joins Black Mesa (or milkGate only if we still run a secondary radio — prefer Black Mesa first) |
| **eastGate** (optional later) | Trunk 1+40 if cast GPU moves there |

## Live sense (2026-12-10)

```
Polaris: Wi‑Fi Black Mesa · 192.168.4.106 · GW 192.168.4.3
MikroTik .2 ping OK · milkGate .160 ping OK · eastGate .248 OK
GL .1 not answering ping from Polaris (manage via .3 / UI)
```

## Apply order (GL → MikroTik → prove)

### 1) GL-MT6000 (OpenWrt / GL UI)

1. Network → Interfaces → Add **`mesa`**
   - Protocol: Static (or Bridge like lan)
   - Device: `br-mesa` / VLAN `eth1.40` (exact name depends on firmware — use Switch/DSA VLAN 40)
2. Firewall zone: copy `lan` or allow forward mesa↔wan; optional mesa↔lan for Forgejo.
3. Wireless → **Black Mesa** → Network: **`mesa`** (detach from `lan`).
4. DHCP on `mesa` if using option B; option A = keep existing DHCP serving that bridge.

### 2) MikroTik CRS310

```
/interface bridge vlan
# ensure bridge1 has vlan-filtering=yes
/interface bridge vlan add bridge=bridge1 vlan-ids=40 tagged=bridge1,TRUNK_PORTS untagged=MILKGATE_PORT
/interface bridge port set [find interface=MILKGATE_PORT] frame-types=admit-only-untagged-and-priority-tagged pvid=40
```

Replace `MILKGATE_PORT` with the ether/SFP milkGate is on. Trunk to GL must **tag 40**.

### 3) Prove

```
# from Polaris (on Black Mesa)
ping 192.168.4.160          # milkGate
ping 192.168.4.3            # GW
arp -a | findstr 160
# Frame on Black Mesa → Steam host on Polaris same L2 → discovery OK
```

### 4) milkGate role after VLAN

milkGate becomes **peer on mesa**, not a second NAT AP. Optional: still host a 6 GHz client radio later; default = wire + same VLAN as Black Mesa.

## Connect

| Name | Address |
|---|---|
| milkgate | `192.168.4.160` / `milkgate` / `milkgate.gaia` |
| northGate | Black Mesa DHCP (now `.106`) |
| mesa GW | `.3` today (confirm after redox) |

## Law

- Aperture ≠ mesa (IoT stays VLAN 1).
- No second DHCP on milkGate while GL/MikroTik own mesa.
- Steam cast host + Frame + milkGate + Black Mesa = **one broadcast domain**.
- HPC VLAN 10 remains separate (compute fiber); don’t mix cast RF with HPC.

## LIVE (2026-12-10 redox)

CRS310 `.2` (portal-keys API):

- VLAN **40** `mesa-steam-cast` staged: tagged `bridge,sfp-sfpplus1` · untagged **`ether4`**
- **`ether4` PVID=40** · comment = milkGate midbrain seat
- **`vlan-filtering=false`** (safe — house stays flat until milkGate plugs ether4)

**LIVE fiber:** milkGate on CRS310 **`sfp-sfpplus2`** · VLAN40 untagged · PVID 40 · CRS310 ping ~0.4 ms · Polaris 1 ms · Frame~40 ms.  
**LIVE dongle:** Flint7 on CRS310 **`ether5`** · VLAN40 untagged · PVID 40 · MAC `94:83:C4:ED:06:BB` · ARP `.104` (ICMP may filter).  
`ether4` = midbrain copper spare. `sfp-sfpplus1` remains tagged trunk toward CRS309 / Black Mesa.  
See `infra/FLINT7_STEAM_DONGLE.md`.

### BT TERRA = onboard / interphase

| Fact | Value |
|---|---|
| Alias | **TERRA** (`bluetoothctl` on eastgate) |
| NAP | `bt-network -d -s nap br-btpan` · `192.168.47.1/24` |
| Polaris BT | `AC:F2:3C:25:FC:C2` Connected |
| SSH face | `eastgate@192.168.4.249` (Wi‑Fi) / `.248` (wire) |
| Hosts | `terra` / `terra.gaia` → `.249` |

When Mesa Ethernet flaps: Polaris → BT NAP → TERRA → eastGate → rest of mesh.

Windows: Settings → Bluetooth → TERRA → Connect / Access point (bnep may flap; wire SSH `.249` is backup).

## Blockers

- CRS309 `.3` API password unknown (Black Mesa radio lives there) — need Winbox once.
- Plug milkGate into **ether4**, then enable `vlan-filtering=yes` + CRS309 tag 40.
- GL `.1` unreachable from Polaris Wi‑Fi (path is `.3`).
