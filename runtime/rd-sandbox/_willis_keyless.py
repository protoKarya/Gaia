#!/usr/bin/env python3
"""Willis: KEYLESS mouth + ensure hbbs is open (-k _)."""
import hashlib
import re
import subprocess
import time
from pathlib import Path

MOUTH = """rendezvous_server = 'syd.relay.primals.eco:21116'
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
av1-test = 'N'
enable-lan-discovery = 'Y'
allow-remote-config-modification = 'Y'
verification-method = 'use-permanent-password'
codec-preference = 'vp9'
"""

cfg = Path("/root/.config/rustdesk")
cfg.mkdir(parents=True, exist_ok=True)
(cfg / "RustDesk2.toml").write_text(MOUTH)
print("wrote mouth key_empty", "key = ''" in (cfg / "RustDesk2.toml").read_text())

tpath = cfg / "RustDesk.toml"
if tpath.exists():
    t = tpath.read_text(errors="replace")
    if "[keys_confirmed]" in t:
        head, _, rest = t.partition("[keys_confirmed]")
        nxt = rest.find("\n[")
        tail = rest[nxt:] if nxt >= 0 else ""
        tpath.write_text(head.rstrip() + "\n\n[keys_confirmed]\n" + tail.lstrip("\n"))
    else:
        tpath.write_text(t.rstrip() + "\n\n[keys_confirmed]\n")
    print("cleared keys_confirmed")

# What is hbbs running with?
ps = subprocess.run(["ps", "aux"], capture_output=True, text=True).stdout
for line in ps.splitlines():
    if "hbbs" in line and "grep" not in line:
        print("HBBS_PS", " ".join(line.split()[10:])[:200])
    if "hbbr" in line and "grep" not in line:
        print("HBBR_PS", " ".join(line.split()[10:])[:200])

# Prefer open relay: restart membrane hbbs with -k _ if unit exists
for unit in ("hbbs-membrane", "hbbs", "rustdesk-hbbs"):
    r = subprocess.run(["systemctl", "cat", unit], capture_output=True, text=True)
    if r.returncode == 0:
        print("UNIT", unit)
        print(r.stdout[:800])

# If hbbs process lacks -k _, try to find compose/service and report — do not invent keys
# Check for id_ed25519 in common places
for p in [
    Path("/opt/membrane/id_ed25519.pub"),
    Path("/root/id_ed25519.pub"),
    Path("/var/lib/rustdesk/id_ed25519.pub"),
    Path("/data/hbbs/id_ed25519.pub"),
]:
    if p.exists():
        k = p.read_text().strip()
        print("FOUND_PUB", p, "len", len(k), "hash", hashlib.sha256(k.encode()).hexdigest()[:16])

subprocess.run(["systemctl", "restart", "rustdesk-willis-seat"], check=False)
subprocess.run(["systemctl", "restart", "rustdesk"], check=False)
time.sleep(3)
print("seat", subprocess.run(["systemctl", "is-active", "rustdesk-willis-seat"], capture_output=True, text=True).stdout.strip())
print("id", subprocess.run(["rustdesk", "--get-id"], capture_output=True, text=True).stdout.strip())
