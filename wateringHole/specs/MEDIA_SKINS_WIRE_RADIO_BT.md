# Media Skins — WIRE · RADIO · Blue Wave (BT)

**Date**: 2026-12-04 · **Gate**: eastGate · **Status**: CANONICAL (ops + doctrine)  
**Peers**: `TRANSPORT_MATRIX.md` (primal IPC) · `LAN_FIRST_TOWER_TRANSPORT_SPEC.md` (path priority) ·  
`runtime/BLUE-WAVE-BT-PROFILE.md` · `runtime/bt-cross-gate-failover.md` · `runtime/eastgate-bt-nap.sh`

---

## Law

IP does not care how the bits arrived. **SSH, RustDesk, Cursor, songBird, BTSP** all ride
whatever media still has a route. We name the skins so the organism can prefer them.

```
APPLICATION   SSH / MCP / songBird / RustDesk / FootPrint proximity
CRYPTO        BTSP / BearDog / TLS          ← real "high security"
NETWORK       IPv4/IPv6 routes + metrics
LINK/PHY      WIRE  |  RADIO
```

**High security ≠ “use Bluetooth.”** High security = short physical radius *plus* BTSP/BearDog
(or equivalent) on the session. BT shrinks who can *hear* the handshake; crypto binds who may *speak*.

---

## Two kingdoms (then the rest)

### WIRE (guided media)

Anything that is not free-space RF as the primary hop:

| Carrier | Examples | Organism role |
|---------|----------|---------------|
| Copper | Cat5e/6, CRS, Tik ether | Bone / L2–L3 spine |
| Fiber | SFP, Omada, milk midbrain | Long bone / house bridge |
| USB | Pixel↔Flint7, scanners, serial | Umbilical / gadget |
| Thunderbolt / DP alt | dock paths | High-rate umbilical |
| UDS / Virtio | `/run/membrane/*.sock` | Intra-host “wire” |

### RADIO (free-space)

| Carrier | Band / flavor | Organism role |
|---------|---------------|---------------|
| **Wi‑Fi** | 2.4 / 5 / 6 GHz IP LAN | Ears / fog / house roam |
| **Bluetooth Classic + BLE** | 2.4 GHz FHSS / LE | **Intra-gate near-field** / blue wave |
| Cellular | LTE/5G (Pixel) | Outer membrane when WAN copper/wifi fail |
| Future | LoRa, optical, ham | Long / exotic outer |

Same 2.4 GHz air for Wi‑Fi and BT ≠ same protocol. Do not conflate them in FootPrint or routing.

---

## Path priority (LAN-first extended)

Extends songBird / LAN-first tower with **physical skins**:

| Priority | Skin | When | Typical RTT / rate |
|----------|------|------|--------------------|
| 0 | WIRE copper/fiber | Link up | ~0.2–1 ms · Gbps |
| 1 | RADIO Wi‑Fi | Eth down or metric standby | ~2–20 ms · tens–hundreds Mbps |
| 2 | RADIO **BT PAN** (intra-gate) | Eth+Wi‑Fi dead or deliberate near-field | higher jitter · ~1–3 Mbps |
| 3 | RADIO cellular / WAN | Off-LAN | WAN |
| 4 | Tor / relay | Outer opacity | slow |

**Intra-gate comms layer = BT PAN** between bonded gates (and Pixel↔gate) when wire/wifi are dark
or when we *choose* proximity as the trust radius.

---

## SSH (and everything else) over BT

| Question | Answer |
|----------|--------|
| SSH if both NICs (eth+wifi) dead? | **Yes**, if BT PAN still has IP (PANU↔NAP) — SSH is TCP to that address |
| Vice versa (BT dead, eth up)? | **Yes** — normal LAN SSH |
| Both radio+wire dead? | No IP SSH — need serial/console/physical |
| Faster on BT? | No — use for control plane / failover, not bulk |
| More secure alone? | Smaller RF footprint + pairing; **not** a crypto substitute |
| High-security workloads? | Prefer BT *or* airgapped wire **and** BTSP/BearDog; never BT plaintext as the security story |

Example failover:

```
northGate eth DOWN, wifi DOWN
  → BT PANU → eastGate NAP (br-btpan 192.168.47.0/24)
  → MASQ/route out enp3s0 .248
  → ssh Gaia@192.168.47.x   OR   Cursor Remote via that IP
```

Do **not** L2-bridge bnep into `192.168.4.0/22` while gate eth is also up (loop).

---

## Blue wave (multi-gate)

BT is not a Wi‑Fi mesh repeater. Hops are **buoys**:

1. Device bonds to nearest trusted gate (Pixel → northGate or eastGate).
2. That gate already has WIRE/RADIO to the organism.
3. Trust / FootPrint proximity = last buoy + RSSI — π-body “who is in the room.”

Codename: **blue wave** = near-field RADIO skin for presence + intra-gate IP failover.

**TERRA** = BT NAP alias for the personal PAN (planet). **GAIA** = whole organism.
See `TERRA_PERSONAL_PAN.md`. Do not advertise the NAP face as a sound device.

---

## Ops wiring (codified)

| Artifact | Role |
|----------|------|
| `runtime/eastgate-bt-nap.sh` | eastGate NAP + `br-btpan` + MASQ to `enp3s0` |
| `runtime/bt-cross-gate-failover.md` | northGate↔eastGate theory |
| `runtime/northgate-bt-pan-lan.ps1` | POLARIS ICS eth→BT for Pixel |
| `runtime/BLUE-WAVE-BT-PROFILE.md` | Human profile |
| `systemd` (planned) `gaia-bt-nap.service` | Persist NAP on eastGate |

### Verify checklist

```
bluetoothctl info <peer>          # Connected + PANU/NAP
ip -br link | grep bnep           # PAN up
ping 192.168.47.1                 # from PANU
ssh user@<pan-ip>                 # proves “SSH via Bluetooth”
```

---

## Relation to primal TRANSPORT_MATRIX

`TRANSPORT_MATRIX.md` = how **primals** speak (UDS/TCP/HTTP + BTSP).  
This doc = how **gates and bodies** carry IP between rooms.  
Both layers stack: BTSP over SSH over BT PAN is valid and encouraged for sensitive intra-gate work.

---

## House of many rooms (not dual-home)

atlasHugged **09** / sporePrint `the_many_rooms` — **one house, many rooms**.  
Bedroom vs living room are **rooms** (interfaces + metrics), not dual-home / dual-IP on one face.

What locked northGate was **dual-mouth** (two IPv4s on one NIC, or two defaults at metric 0).  
Correct pattern: **one IP per room**, metrics as door preference (Wi‑Fi living room primary, BT bedroom last-meter).  
PLUTO plate: `runtime/PLUTO-many-rooms-redox.md` · stabilize `runtime/pluto-many-rooms-stabilize.ps1`.
