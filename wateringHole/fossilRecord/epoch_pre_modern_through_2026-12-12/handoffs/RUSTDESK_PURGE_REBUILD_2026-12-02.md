# RustDesk purge + rebuild · KEYLESS named mouth

**When:** 2026-12-02
**Why:** Key mismatch, then rendezvous "please try later". Two different pins.

## Pins

1. **Key mismatch** lives in `RustDesk.toml` `[keys_confirmed]` (old rendezvous host:port = true). Emptying `key =` is not enough. After a purge, vanilla defaults to `rs-ny.rustdesk.com` and pins `rs-ny = true`.
2. **Please try later** is split-brain hbbs. Five plasmids share `relay.primals.eco` on 21116. Each hbbs has its own ID sqlite. DNS RR sends the two peers to different ID servers.

## Process this time

1. Stop the service and every `rustdesk` process.
2. Purge all config homes (Windows: user / LocalAppData / ProgramData / LocalService; Linux: `/root/.config/rustdesk` for the systemd unit, plus the user copy).
3. Start vanilla once so a new ID is born. It will pin rs-ny. Stop it.
4. Write the mouth by file, not `--option` (Windows `--option` does not stick; Linux `--option` needs the service):
   - ID server = `syd.relay.primals.eco` (one hbbs)
   - Relay = `relay.primals.eco` (all five hbbr)
   - `key =` empty
   - LAN discovery on, direct-server on
5. Clear `[keys_confirmed]` and `key_confirmed = false`.
6. Start vanilla. It will confirm `syd = true`. That is the live pin. Leave it.
7. Password: **grandma-safe agent inject** from `runtime/librarian/rd.pass.env` (`RD_PASS`, gitignored). Not hand. ZK/librarian vault holds it — never commit.
   - sporeGate: `rustdesk --password` via root IPC works (`Done!`).
   - eastGate: `--server` runs as **eastgate** (IPC `/tmp/RustDesk-1000`); root `--password` is rejected. Write password into `/home/eastgate/.config/rustdesk/RustDesk.toml` then restart; keep `RustDesk2.toml` owned by eastgate (root-owned blocks tray).
8. Link by ID once. Address book remembers. Agent connect: `rustdesk --connect <id> --password <RD_PASS>`.

northGate script: `runtime/_rd_purge_rebuild.ps1` then `runtime/_rd_mouth.ps1`.
eastGate: systemd unit is **root**. User-home toml is not the service.

## Three paths

- **Wire / LAN** — name `eastgate`. SSH (linux user = gate name lowercase). RustDesk 21115–21118 open on the lot. Direct IP access uses 21118.
- **VPS / named mouth** — ID `syd.relay.primals.eco:21116`. Relay `relay.primals.eco:21117`. Key empty. Grey public A. Do not put ID and relay on the same round-robin name. Inner lot DNS must **forward** `relay.primals.eco` to Willis (`/etc/dnsmasq.d/relay-willis.conf`). Drop `relay.primals.eco` from `/etc/hosts`. A swallow makes rendezvous say "please try later".
- **RustDesk session** — Kevin starts a session on each computer to unlock it.

## House relay is a second signal

eastGate was running membrane-recipe `hbbs`/`hbbr` on 21115–21119, KEYLESS, with `-r` aimed at the lot WAN. That steals 21116/21118 from vanilla, tells peers to NAT-punch a homestead address, and Key-mismatches Willis on reconnect. Handshake over LAN can still work (clipboard + mouse). Video stays frozen because `rustdesk.service.d/display.conf` pinned `DISPLAY=:1` while the seat is Wayland.

Stopped and disabled house `hbbs`/`hbbr`. **They came back after reboot** via system `WantedBy=multi-user.target` AND `/home/eastgate/.config/systemd/user/` units. Must `mask` both system and user units (`ln -sf /dev/null`) or Key mismatch returns. Address book LAN-IP peer files are a pin — wipe `config/peers` and link by ID once.

## X11 lock on eastGate (until Wayland/rustdesk mature)

Pop 24 COSMIC is Wayland-only (no xsessions). Locked autologin to **Ubuntu on Xorg** (`ubuntu-xorg`), GDM `WaylandEnable=false`. rustdesk captures `DISPLAY=:2`. This is a rustdesk-wide Wayland gap, not just Pop — COSMIC is only special because it has no X11 seat to fall back to.

## Do not

- Inject IPs or numeric IDs
- Restore USB / Desktop fossil `RustDesk2.toml`
- Type the zk blob
- Use `relay.primals.eco` as the ID server while five hbbs are live
- Paint homestead WAN into public A
- Commit the shared password

## Follow-up 2 Dec · sporeGate (golgi ear)

Found still sick while northGate/eastGate were KEYLESS:

1. **Wrong ID mouth** — `custom-rendezvous-server = relay.primals.eco` (ring, not pin) + `keys_confirmed` had `relay = true` and `"192.168.4.248:21116" = true` (eastGate LAN swallow).
2. **`/etc/hosts`** had `192.168.4.248 relay.primals.eco` — classic please-try-later / Key mismatch class.
3. Service is **root** (`HOME=/root`) — user-home toml alone does not steer the daemon.

Fixed: wrote KEYLESS mouth on `/root` + user; wiped peer pins; dropped hosts swallow; added `/etc/dnsmasq.d/relay-willis.conf`; hbbs/hbbr stay masked. Password still typed by hand on sporeGate if session asks.

eastGate: X11 seat live, house hbbs masked, mouth syd, `DISPLAY=:0`. northGate: syd pin + empty key. SYD hbbs/hbbr listening 21115–21119.
