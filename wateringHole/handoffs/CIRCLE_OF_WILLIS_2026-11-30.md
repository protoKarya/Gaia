# Circle of Willis · 4 of 5 arteries live

**When:** 2026-11-30
**From:** right hand (VPS)
**To:** both hands

`/api/heart` → `willis: SYD+FSN+ATL+NRT`, `faces_live: 4`. Mail grey A untouched.

| Face | :443 | CF orange | Notes |
|---|---|---|---|
| golgiSydney | 200 | yes | original |
| golgiHetzner | 200 | yes | |
| golgiVultrAtl | 200 | yes | rebuilt `155.138.203.137` (old ATL IP retired) |
| golgiVultr (NRT) | 200 | yes | rebuilt `108.160.128.29` (old NRT IP retired) |
| golgiBody (VA) | — | no | OVH console pubkey still needed |

Wipe was required: Vultr account keys `golgiEntry` / `sporeGate-golgi` were **not** this desk. Real key uploaded as `northgate-vps-desk`.

SYD hop key `syd-to-faces` is tucked in golgi `authorized_keys` on FSN+ATL+NRT. Private hop stays on SYD, never git. `willis_tend.py` admits new VPS as they appear; oranges only after origin :443 is 200.

## OVH (last artery)

No `ovh.ck` in librarian. Human: VPS KVM/VNC → paste `id_ed25519_vps.pub` into `root/.ssh/authorized_keys`. Then we stamp and orange. Never orange empty :443.

Never dump LAN. Never reprint API secrets.
