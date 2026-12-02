# OUR RustDesk process — what we get wrong (lab-proven)

Sources: [RustDesk self-host](https://rustdesk.com/docs/en/self-host/), [client config](https://rustdesk.com/docs/en/self-host/client-configuration/), [FAQ Key mismatch](https://github.com/rustdesk/rustdesk/wiki/FAQ#key-mismatch), local docker alpha/beta lab.

## Docs (ground truth)

| Field | Meaning |
|-------|---------|
| **ID Server** | `hbbs` host (required) |
| **Key** | that hbbs `id_ed25519.pub` (encryption; not a license) |
| **Relay** | `hbbr` (often auto; set when non-default) |
| **hbbs ↔ hbbr** | must share the **same** key material (same data volume) |

FAQ: wrong Key → *Key mismatch* / *invalid public key from rendezvous* / *Please try later*.

## Failures we reproduced (test_our_process.py = 28/28)

1. **Retarget mouth, keep `[keys_confirmed]`** → mismatch class (alpha pin + beta key).
2. **Empty `key =` alone** does not heal — must clear confirmed pins.
3. **ID = `relay.primals.eco` while many hbbs** → split-brain (sporeGate did this).
4. **`/etc/hosts` swallow** relay → LAN → wrong rendezvous.
5. **House hbbs on 21116** = second signal vs Willis.

## Correct process (checklist)

- [ ] ID = **one** pin (`syd.relay.primals.eco`) — never the relay ring name
- [ ] Relay = ring (`relay.primals.eco`) — hbbr only on that name
- [ ] Prod KEYLESS: `key = ''` **and** after any mouth change wipe `[keys_confirmed]` then let `syd = true` reconfirm
- [ ] No house `hbbs`/`hbbr` (mask system + user units)
- [ ] No `relay.primals.eco` in `/etc/hosts`
- [ ] Inner DNS **forwards** relay to Willis (`relay-willis.conf`)
- [ ] Password inject hits the **user** that owns `--server` IPC (eastgate ≠ root)
- [ ] `hbbs`/`hbbr` share one key volume (compose alpha-data / beta-data)

## Commands

```powershell
docker compose -f runtime/rd-sandbox/docker-compose.yml up -d
python runtime/rd-sandbox/test_our_process.py
# manual feel:
#   experiment-mismatch.ps1 -Phase alpha
#   experiment-mismatch.ps1 -Phase beta-keep-pin   # feel bug
#   experiment-mismatch.ps1 -Phase beta-clear-pin  # heal
#   experiment-mismatch.ps1 -Phase restore         # Willis ORIGIN
```
