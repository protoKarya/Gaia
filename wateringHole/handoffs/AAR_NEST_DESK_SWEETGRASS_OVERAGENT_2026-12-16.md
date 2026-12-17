# Overagent AAR — nest attribution, mobile desk, sweetGrass binary

16 Dec 2026, evening. The experiment science note is `AAR_LIVE_EXPERIMENTS_OVERAGENT_2026-12-16.md`. The desk hash in that note is stale. This note is the nest and the desk that is actually served. It rides with the desk commit.

## Nest Atomic on biomeGate

The live nest is biomeGate `192.168.4.114`, user `root`, key `id_ed25519_vps`. The chair is not the nest. On the chair, only toadStool is up. Ports 9500, 9601, 9700, 9850, 7780, and 8095 are closed there.

Units are `biomeos-*.service`. Binaries live in `/opt/biomeOS/primals/`. `FAMILY_ID=biomegate`. Sockets are under `/run/biomeos/`. The neural API is `/tmp/membrane/neural-api-biomegate.sock`. Calls that the router marks for riboCipher send bytes `0xEC 0x01` before the JSON line. sweetGrass rejects a raw `{` with `-32002`.

`nest.health` after the sweetGrass install:

| Domain | Status |
|---|---|
| attribution | ok, sweetgrass healthy |
| dag | ok, rhizocrypt healthy |
| discovery | ok, songbird and network healthy |
| ledger | ok, loamspine healthy |
| security | ok, beardog healthy |
| storage | ok, nestgate healthy |

`healthy` true. `pipeline_ready` true. `domains_ok` 6/6.

rhizoCrypt answers plain JSON on `/run/biomeos/rhizocrypt-biomegate.sock` because `/opt/biomeOS/.family.seed.env` now also sets `FAMILY_SEED` and `RHIZOCRYPT_FAMILY_SEED` from the existing bearDog value, and `biomeos-rhizocrypt.service` loads that file. Do not print the seed. Do not put a new CAS object. `content.exists` on nestGate still returns `-32604` (BTSP required). The 14 Dec session `01a276eb-74cb-7873-af11-bf72325c1654` is not in this DAG.

Both the DAG and the braid store are in memory. A restart of rhizoCrypt or sweetGrass drops what that process holds. The braid count was already 0. nestGate and loamSpine were not restarted.

## sweetGrass binary

The neural API requires `socket` as a string. The old binary sent `endpoint` as an object and was rejected: `Invalid primal.announce payload`.

Source now sends the socket string:

- `primals/sweetGrass/crates/sweet-grass-service/src/neural_announce.rs` — `announce_socket()`, plus a `&_` arm because `TransportEndpoint` is `non_exhaustive`.
- `primals/sweetGrass/Cargo.toml` — `cellmembrane-types` path is `../../cellMembrane/crates/cellmembrane-types`. `gardens/cellMembrane` is an empty gitlink (`08beb001`). The crate that compiles is `N:\Gaia\cellMembrane`.

Built on biomeGate, rustc 1.100.1, tree `/var/tmp/gaia-redox-2026-12-16/`. Release tests `test_build_announce_payload` passed, 3 of 3. Installed over `/opt/biomeOS/primals/sweetgrass` (12,672,992 bytes, 16 Dec 20:14). Previous binary: `/var/tmp/gaia-nav-2026-12-16/sweetgrass.pre-socket.bak` (6 Dec, 12,670,624 bytes).

The new process pid 3207284 bound `/run/biomeos/sweetgrass-biomegate.sock` and logged `primal.announce: registered` with 3 capabilities and 50 methods. A one-shot Python announce is no longer what is holding the domain. The process announces itself.

biomeGate cargo is `/root/.cargo/bin/cargo`. A non-login ssh does not put it on `PATH`.

## Experiment desk

Static files on Willis `root@170.64.190.68` under `/opt/Gaia/static`. No `gaia-hud` rebuild. No service restart. Hard reload is Ctrl+F5 on `https://hud.primals.eco/experiments`.

| File | SHA-256 | Seat |
|---|---|---|
| `static/js/redox/emitted/experiments-desk.js` | `c974819865d085466721a2b03b195c996adbc9ed4d7d30d4245b57280b3d8bba` | `?v=11`, 47591 bytes |
| `static/css/experiments-desk.css` | `fbdac892dbd077ac7eae7421b70ba23f3cda7b84efb5234344f58227da842774` | `?v=4` on `/experiments`, `?v=6` on `/gps`, 14135 bytes |
| `static/js/redox/emitted/gps-preprint-lab.js` | `ef5637ebfd2082dbd3db61a05d9b7198bdd78f1e6bfa7896c71bc7c68c82458e` | `?v=2`, 8863 bytes |
| `static/experiments/suite-band.json` | `d4523666578679fab6e03043544243178897835f3e3d9fb577ea7f214b798ef2` | band cards, 7796 bytes |
| `static/experiments/suite-wide.json` | `0423b7d781e428b03cac77ec01a0ab56636d1ef9f59200e3dc46a485e69aaa7b` | unchanged thousand |

Backups of the pre-mobile desk, CSS, and GPS script are on Willis at `/var/tmp/gaia-nav-2026-12-16/*.pre-mobile.bak`.

The desk keeps the band cards. Fresh runs are gold marks beside the frozen blue reference. Each receipt expands to inputs, the result, the run id, the comparison, and Heard / Unconfirmed / Rejected. The page keeps the last 20 receipts per lab until reload. One POST per run. A lab with no instrument refuses and does not POST. Page load does not POST.

Checked live at 390 px: scroll width equals client width, zero posts on load, then one LiTHIUM catalog run. Receipt: Heard, value 6. That row is in the ledger.

`gps-preprint-lab.js` no longer posts on page view or on link click. The stamp button remains. The GPS petal source is on hold. Do not emit `gps-preprint-lab`. The served file is the authority. `experiments-desk` was emitted from the petal with `node scripts/emit-protein.mjs experiments-desk`. Do not full-emit.

Under 860 px the campfire rail is in the document flow, not a fixed 220 px bar. At 1456 the left rail still applies.

## Do not

- Print the family seed, the Cloudflare token, or router passwords.
- Create another CAS. Do not disable BTSP to make `content.exists` return.
- Restart sweetGrass or rhizoCrypt unless the binary or the seed file is the thing being changed. The stores are memory.
- Rebuild `gaia-hud` to publish static desk files. The HTML still requests `?v=11` and `?v=4`.
- Open `/senses` in the IDE browser.
- Start Anderson lattice trials or a longer MolSearch unless Kevin points at that gap.
- Stage the wateringHole deletions or `runtime/` and `data/gut` stamps. Those were left out of this commit.

## Next over-agent

The composition is live. The remaining nest gap is persistence: the DAG and the braid are memory, and nestGate content calls still require a BTSP client. Disk-backed stores and a BTSP `content.get` are the next backend step. The desk gaps named in the experiment AAR are unchanged: Anderson's empty top slice and MolSearch's empty top are instrument ceilings, not missing plot code.
