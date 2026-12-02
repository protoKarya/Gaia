#!/usr/bin/env python3
"""Make Willis hbbs an OPEN KEYLESS relay (-k _) and clear mouths."""
import subprocess
import time
from pathlib import Path

unit = Path("/etc/systemd/system/hbbs-membrane.service")
text = unit.read_text()
print("BEFORE ExecStart line:")
for line in text.splitlines():
    if "ExecStart" in line:
        print(" ", line)

# Force open relay: -k _
new = """[Unit]
Description=Commensal Relay Beacon (outer membrane) KEYLESS open
After=network-online.target
Wants=network-online.target
[Service]
Type=simple
User=root
WorkingDirectory=/opt/membrane/rustdesk
ExecStart=/opt/membrane/hbbs -r relay.primals.eco:21117 -k _
Restart=on-failure
RestartSec=10
StartLimitBurst=5
StartLimitIntervalSec=120
[Install]
WantedBy=multi-user.target
"""
unit.write_text(new)
print("WROTE hbbs-membrane with -k _")

# hbbr usually needs matching; check its unit
for name in ("hbbr-membrane", "hbbr"):
    p = Path(f"/etc/systemd/system/{name}.service")
    if p.exists():
        print("HBBR_UNIT", name)
        print(p.read_text()[:500])

subprocess.run(["systemctl", "daemon-reload"], check=False)
subprocess.run(["systemctl", "restart", "hbbs-membrane"], check=False)
# hbbr unit name?
r = subprocess.run(["systemctl", "list-units", "--type=service", "--all"], capture_output=True, text=True)
for line in r.stdout.splitlines():
    if "hbbr" in line.lower() or "hbbs" in line.lower():
        print("UNITLIST", line.strip()[:120])

time.sleep(2)
ps = subprocess.run(["ps", "aux"], capture_output=True, text=True).stdout
for line in ps.splitlines():
    if "/opt/membrane/hbbs" in line:
        print("HBBS_NOW", " ".join(line.split()[10:])[:180])
    if "/opt/membrane/hbbr" in line:
        print("HBBR_NOW", " ".join(line.split()[10:])[:180])

# Clear mouth key again
mouth = Path("/root/.config/rustdesk/RustDesk2.toml")
mouth.write_text(
    """rendezvous_server = 'syd.relay.primals.eco:21116'
nat_type = 1
serial = 0
unlock_pin = ''
trusted_devices = ''

[options]
custom-rendezvous-server = 'syd.relay.primals.eco'
relay-server = 'relay.primals.eco'
key = ''
local-ip-addr = '170.64.190.68'
direct-server = 'Y'
enable-lan-discovery = 'Y'
allow-remote-config-modification = 'Y'
verification-method = 'use-permanent-password'
"""
)
print("mouth_key_empty", "key = ''" in mouth.read_text())

subprocess.run(["systemctl", "restart", "rustdesk-willis-seat"], check=False)
subprocess.run(["systemctl", "restart", "rustdesk"], check=False)
time.sleep(2)
print("seat", subprocess.run(["systemctl", "is-active", "rustdesk-willis-seat"], capture_output=True, text=True).stdout.strip())
print("id", subprocess.run(["rustdesk", "--get-id"], capture_output=True, text=True).stdout.strip())
