# milkGate = Steam Frame wireless dongle · 2026-12-10

## Why

Valve Frame USB **wireless streaming adapter** is bricked/missing.  
OSINT (r/SteamFrame + Gentoo Steam Frame wiki): dongle = USB radio that joins Frame’s hotspot (`wlanap`, Steam SSID `frame_########`, or Custom SSID). Alternatives that work:

1. Host Wi‑Fi joins Frame Custom AP (single link)
2. **Dedicated Wi‑Fi AP on same L2 as Steam host** (best when dongle is gone)
3. Motherboard Wi‑Fi as fake dongle (often worse RF)

milkGate (Milk‑V Jupiter 2 · RISC‑V · **Wi‑Fi 6** · **wired to MikroTik**) = option **2**.

## Topology (superseded preference — Mesa VLAN)

Prefer **shared VLAN 40 · mesa** (Black Mesa + northGate + milkGate) over milkGate-as-solo AP.  
See `infra/MESA_VLAN_REDOX.md`.

```
VLAN 40 mesa (same L2 / Steam discovery)
  Black Mesa 5GHz ── northGate (Polaris Steam host)
  MikroTik port  ── milkGate .160 (wired peer / optional radio)
  Frame joins Black Mesa (or later milkGate radio)
VLAN 1 general = Aperture + IoT
```

Legacy solo-AP sketch (only if VLAN apply is blocked):

```
Polaris / eastGate (Steam client · GPU cast)
        │ wired
    MikroTik (.2)
        │ wired RJ45/SFP
    milkGate (.160) ── Wi‑Fi 6 AP ──► Steam Frame (only client)
```


## Live now (Polaris sense)

| Fact | Value |
|---|---|
| IP | `192.168.4.160` (ping OK · ARP `16-54-1F-80-DA-3F`) |
| SSH | **open** · `OpenSSH_10.2p1 Ubuntu` |
| Steam ports | closed (not host — bridge/AP role) |
| MikroTik | `.2` reachable |

Auth: password/pubkey not yet on Polaris keys — Kevin must add `~/.ssh/authorized_keys` once logged in locally.

## Bring-up (on milkGate console / first SSH)

```bash
# identity
sudo hostnamectl set-hostname milkgate
echo 'milkgate' | sudo tee /etc/hostname

# keep wired DHCP or pin .160 on MikroTik lease (MAC 16:54:1f:80:da:3f)

# install AP stack (Ubuntu)
sudo apt update
sudo apt install -y hostapd dnsmasq iw wireless-tools bridge-utils

# pick Wi‑Fi iface (usually wlan0)
ip -br link
```

### AP profile (edit iface names)

`/etc/hostapd/hostapd.conf` sketch:

```
interface=wlan0
driver=nl80211
ssid=gaia-frame
hw_mode=a
channel=36
ieee80211n=1
ieee80211ac=1
ieee80211w=1
wpa=2
wpa_passphrase=CHANGE_ME_LONG
wpa_key_mgmt=WPA-PSK
rsn_pairwise=CCMP
# country / 5 GHz only — disable 2.4 if board allows
```

Bridge `br0` = `eth0` (MikroTik) + forward; **do not** run a second DHCP if MikroTik/GL already does — AP mode only (Reddit law). Frame gets DHCP from house LAN through bridge, or use Static on Frame.

Simpler path if hostapd is painful: NetworkManager shared Wi‑Fi AP bridged to ethernet.

### Frame side

1. Dev Mode on.
2. Steam Settings → Remote Play → Wireless Streaming Adapter → **Custom** (optional) *or* join `gaia-frame` as house Wi‑Fi if using milkGate as the sole 5 GHz path.
3. Prefer: Frame Wi‑Fi → milkGate SSID; Steam PC stays on Black Mesa / wired same `192.168.4.0/24`.

### Organism connect

```text
ssh ubuntu@192.168.4.160
# after hostname + key:
ssh gaia@milkgate   # or ubuntu@milkgate
```

Add Polaris pubkey:

```bash
mkdir -p ~/.ssh && chmod 700 ~/.ssh
echo 'POLARIS_ED25519_PUBKEY' >> ~/.ssh/authorized_keys
chmod 600 ~/.ssh/authorized_keys
```

## Roles

| Seat | Job |
|---|---|
| milkGate | Frame Wi‑Fi AP / dongle stand‑in · SSH gate · octoPus arm host |
| Polaris / ironGate / biomeGate | Steam + GPU cast origin |
| frameGate | Sink / face |
| MikroTik | L2 wire between cast PC and milkGate |

## Not this

- Do **not** expect Steam x86 client on RISC‑V milkGate.
- Do **not** NAT Frame onto a different subnet (Steam discovery breaks).
- Do **not** plug RF-noisy USB radios into motherboard if a dongle returns — milkGate wire+AP is cleaner.
