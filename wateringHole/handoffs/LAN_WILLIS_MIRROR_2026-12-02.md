# LAN Willis · mirror the VPS ring

**When:** 2026-12-02  
**Why:** We can already pass messages on LAN with RustDesk down (SSH / footPrint plates / Desktop notes). The lot should Willis-circle the same way the VPS ring does — many mouths, one named face, no single house drip as the only brain.

## Law (same as WAN)

- **Named mouth** on the lot: gossip by gate name (`eastgate`, `sporegate`, `northgate`…) — not by painting homestead WAN.
- **Outer / inner split:** Tik + dnsmasq = outer for the lot. Each gate’s last-octet = capillary.
- **No second signal:** do not run a house `hbbs` that steals Willis. Remoting stays KEYLESS on `syd.relay` / `relay.primals.eco`.
- **Message bus without RustDesk:** SSH hop, footPrint reality JSON, Desktop handoff files, later a small LAN gossip (neutrons / SMTP path already in the organism).

## Mirror map

| WAN Willis | LAN mirror |
|---|---|
| plasmid VPS (SYD/FSN/ATL/NRT/VA) | family gates (spore / east / north / iron / …) |
| `relay.primals.eco` grey multi-A | gate-name DNS on Tik + dnsmasq |
| `syd.relay` ID pin | one “desk” pin if needed — not five hbbs |
| thymus coat | lot firewall + named mouths only |
| HUD `/book` | footPrint LAN illuminate + reality plates |

## First moves

1. **sporeGate reached** — live Linux last-octet **.132** (Ubuntu OpenSSH). **.3 is Tik (`ROSSSH`)**. eastGate dnsmasq + ssh config updated; northGate `~/.ssh/config` HostName → `.132`, User `sporegate`, ProxyJump eastgate.
2. Tik split DNS: `relay.primals.eco` → Willis forward (eastGate has Tik access).
3. Stand up a **LAN gossip plate** (JSON in footPrint `public/data/reality/`) that every gate can read/write — messages when remoting is down. Desktop notes already work.
4. Inventory sporeGate depot; ferry what still matters into Gaia without USB secrets.

## sporeGate corpus (first pass)

| Path | ~Size | Notes |
|---|---|---|
| `/home/sporegate/Development` | 78G | main left-behind worktree |
| `/home/sporegate/.config` | 21G | |
| `/home/sporegate/.rustup` + `.cargo` | ~20G | toolchain |
| `/opt/Gaia` | 4.7G | Gaia tree + 1.9G data + golgi plasmids |
| `/opt/forgejo-mirror` | 3.7G | ecoprimals / sporegarden / syntheticchemistry |
| `/opt/ecoPrimals` | 740M | |
| `/opt/membrane` | 206M | includes `golgi-mirror` |
| `/opt/depot` | 187M | |
| `/home/sporegate/wateringHole` | 83M | git |
| disk | 929G total / 190G used | nvme |

Auth from eastGate: key `~/.ssh/id_ed25519` as user `sporegate`.

## Do not

- Put homestead WAN in public A
- Resurrect membrane-recipe house hbbs as the named mouth
- Force-push main / commit vaults
