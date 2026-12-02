# RustDesk into Willis · LAN↔WAN validation

**When:** 2026-12-02  
**Why:** Pause gate thrash; use VPS as command relay; answer “if SSH inject works, why not RustDesk?”

## Can we RustDesk INTO a VPS?

**Yes.** SYD Willis now has a headless seat:

| | |
|--|--|
| Host | `170.64.190.68` (syd.relay / golgiSydney) |
| Seat unit | `rustdesk-willis-seat.service` (Xvfb `:99` + `rustdesk --server`) |
| **ID** | `250243124` |
| Display | Xvfb 1280×800 (enough to remoting in) |

## Path checks

| Path | Result |
|------|--------|
| northGate → SYD `:21116` / `:21117` | **TCP OK** (LAN→WAN ID/relay) |
| northGate → SYD `:21118`/`:21119` | timeout (direct/NAT punch filtered — relay path must carry) |
| northGate mouth | was KEYLESS empty key; **aligned to Willis `id_ed25519.pub`** |
| eastGate mouth | **aligned** to same Willis pub; `rs-ny` wiped to `syd` only |
| sporeGate | already visible in hbbs logs (`update_pk 154703700` from public IP) |

## Why SSH works but RustDesk didn’t

SSH = your key to OpenSSH. No RustDesk handshake.

RustDesk = **client Key must match hbbs `id_ed25519.pub`**. Willis hbbs runs **keyed** (`ExecStart=.../hbbs -r relay.primals.eco:21117` — **not** `-k _`). Empty client `key = ''` + confirmed pins (`syd` / `rs-ny`) = Key mismatch / please-try-later class.

Also found: eastGate `local-ip-addr` keeps drifting to `192.168.1.194` (wrong LAN); enforce script now writes `.248` + Willis key.

## Fun challenge sequence

1. **LAN→WAN:** northGate → connect `250243124` (Willis seat) — launched with vault password.
2. **WAN→LAN:** from Willis seat → connect eastGate `1053801921` (in progress / CLI).
3. **LAN→LAN via WAN:** northGate → eastGate once both share Willis key (blocker was key alignment, not “RustDesk can’t do LAN”).

## Docs reminder

ID = hbbs · Key = that pub · Relay = hbbr · same key on hbbs+hbbr volume · clear `[keys_confirmed]` when changing mouths.
