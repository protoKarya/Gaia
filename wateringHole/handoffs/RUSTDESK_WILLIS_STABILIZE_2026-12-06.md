# RustDesk Willis stabilize — 2026-12-06

## Mouths (live)

| Node | ID | lip | rendezvous | key |
|------|-----|-----|------------|-----|
| eastGate | `19091278` | `192.168.4.248` | `relay.primals.eco` | Willis pub |
| biomeGate | `1744569415` | `192.168.4.114` | `syd.relay.primals.eco` | Willis pub |
| local (Wi‑Fi 3) | `132831540` | `192.168.4.106` | `syd.relay.primals.eco` | Willis pub |
| Willis seat | `250243124` | VPS | membrane | — |

Willis membrane: `hbbs-membrane` + `hbbr-membrane` KEYLESS (`-k _`) @ `170.64.190.68` ports 21115–21117.
Published client key: `C6ms4dZrjWPEXDmBbucG1HwTLy5ZO4R3zEhkWnVKGAU=`

All four IDs present in `/opt/membrane/db_v2.sqlite3` peer table (house WAN `162.226.225.148`).

## Root causes of “went dark”

1. **eastGate enforce-willis.sh** preferred `192.168.4.3:21116` inner relay with a **different key** when that port was open → WAN path broke. **Fixed:** willis-only pin (no inner-key swap). ExecStartPre + `rustdesk-enforce-eastgate.timer` (2 min).
2. **eastGate lip drift** to Wi‑Fi `192.168.1.194` — locked `local-ip-addr = 192.168.4.248` + `chattr +i`.
3. **biomeGate** used `/home/biomegate/...` (not root). Config had **IPv6 lip**; DNS for `relay.primals.eco` returned **poisoned AAAA** (foreign V6). **Fixed:** home+root cfg, hosts pin to Willis, scrub `keys_confirmed`.
4. **biomeGate WAN blackhole** via MikroTik `192.168.4.3` (`No route to host` / 100% loss to 1.1.1.1). **Fixed:** `ip route 170.64.190.68/32 via 192.168.4.248` (eastGate already MASQUERADEs `192.168.4.0/22` out `wlp0s20f3`). Persisted: `willis-via-eastgate.service` + NM dispatcher.

## Enforce / persist

- eastGate: `/usr/local/sbin/rustdesk-enforce-willis.sh` + `rustdesk-enforce-eastgate.timer`
- biomeGate: `/usr/local/sbin/rustdesk-enforce-biomegate.sh` + `rustdesk-enforce-biomegate.timer` + `willis-via-eastgate.service`
- local align: `runtime/_rustdesk_local_align.ps1`

## Still open (non-blocking)

- Public DNS `relay.primals.eco` AAAA clutter — hosts pins hide it; clean CF records when convenient.
- Clients SYN to `:21114` (not served on membrane) — ignore unless we add a listener.
- biomeGate GUI `--server` may log `cannot open display: :0` when no seat session; ID/register path still up.
- MikroTik `.3` WAN path for biomeGate remains broken for general internet — only Willis is routed via eastGate today.

## Quick verify

```text
ssh eastgate 'sudo -u eastgate rustdesk --get-id'   # 19091278
ssh biomegate 'rustdesk --get-id'                   # 1744569415
ssh -i ~/.ssh/id_ed25519_vps root@170.64.190.68 \
  'systemctl is-active hbbs-membrane hbbr-membrane'
```
