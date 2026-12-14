# Frame QoL redox · Flint7 dongle + OSINT · 2026-12-10

## Yes — Flint7 is OUR Steam dongle

| Seat | Job |
|---|---|
| **Flint7** | Dedicated cast AP (copper → CRS310 `ether5` · Mesa VLAN40) |
| **milkGate** | Midbrain fiber peer on Mesa (`sfp-sfpplus2`) |
| **Polaris** | Steam / GPU host (same L2) |
| **Frame** | Sink · currently Black Mesa `192.168.4.105` ch52 160 MHz |

Missing Valve USB wireless adapter → Flint7 = Reddit’s “dedicated Wi‑Fi 6 AP, AP mode, Frame-only SSID” pattern.

## Pair Flint7 ↔ Frame (do this)

1. **Flint7 → Access Point mode** (not Router — no second NAT/DHCP).  
   GL UI: Network Mode → Access Point. Ethernet stays on CRS310 ether5.
2. **Wi‑Fi:** 5 GHz only · disable 2.4 · width ≥80 (160 if clean) · power max · SSID e.g. `gaia-frame` · WPA2/WPA3.  
   Frame should be the **only** client on that SSID.
3. **Frame:** join `gaia-frame` (or keep Black Mesa for house + use multi-link later).  
   Same subnet as Polaris (`192.168.4.0/22` today) — Steam discovery dies across subnets.
4. **Polaris Steam:** Remote Play defaults reset if weird · hardware encode ON · prioritize network traffic ON.
5. **In-stream Steam Link VR settings** (hidden): VR Settings → Video → **Remote settings** → Steam Link tab:  
   bitrate manual (~200–250 Mbps start) · foveated region · multi-link on/off · CAS sharpen.

Optional second path (dongle-like direct): Frame Remote Play → Connection Management **Custom** → Polaris joins Frame hotspot. Prefer Flint7 AP for our house (cleaner than motherboard Wi‑Fi).

## Reddit / OSINT QoL to redox into Frame

### Streaming (do first)

| QoL | Action |
|---|---|
| Hidden Steam Link menu | Video → Remote settings → Steam Link tab |
| Resolution | SteamVR ~150–250% (default often too low) |
| Refresh | 90 Hz sweet spot for sharpness |
| Bitrate | Manual; start ~200–250 Mbps @ 90 |
| Multi-link | Enable only if Flint7 + Black Mesa both clean; else disable |
| HDR | Off on PC if washed out |
| Host Wi‑Fi | Don’t let Polaris onboard Wi‑Fi steal cast (BT PAN / stray adapters) |

### System / organism (safe)

| QoL | Action |
|---|---|
| Dev Mode + password | Already path · SSH `steamos@frame` / `.105` |
| SCP/SFTP | File in/out without USB stick |
| RDP | Frame desktop via Dev Mode |
| Perf overlay | QAM → Performance → VR Settings |
| Tracking capture | Only when diagnosing · Dev → Record Tracking Data |
| Nest | `/home/steamos/.gaia` ≤200 GB · **no** `steamos-readonly disable` |
| BT | Alias **TERRA** (mesh law) · don’t leave Windows BT PAN fighting cast |
| QDL pack | Keep `Desktop\FRAME_REDOX_FACTORY` forever |

### Avoid

| Trap | Why |
|---|---|
| Menu factory reset | Bricked units · use QDL |
| Root unlock + dump | Our vision brick |
| Dotfile shotgun | Soft-brick boot |
| Second DHCP on Flint7 | Breaks Steam discovery |
| Motherboard Wi‑Fi as dongle | Often worse latency than dedicated AP |

## Prove order

1. Flint7 AP + Frame on `gaia-frame`  
2. Polaris Steam → Frame appears → stream test  
3. Dial bitrate / res / 90 Hz  
4. Only then tower primals under `.gaia`
