#!/usr/bin/env python3
"""Stop rustdesk, clear immutables, rewrite KEYLESS mouth as eastgate, start, connect north."""
import os
import subprocess
import time
from pathlib import Path

def sh(cmd):
    print("+", cmd)
    return subprocess.run(cmd, shell=True, capture_output=True, text=True)

MOUTH = """rendezvous_server = 'syd.relay.primals.eco:21116'
nat_type = 1
serial = 0
unlock_pin = ''
trusted_devices = ''

[options]
custom-rendezvous-server = 'syd.relay.primals.eco'
relay-server = 'relay.primals.eco'
key = ''
verification-method = 'use-permanent-password'
allow-remote-config-modification = 'Y'
enable-lan-discovery = 'Y'
direct-server = 'Y'
"""

ENFORCE = r'''#!/bin/sh
# KEYLESS open relay — mouth pinned to Willis syd
python3 - <<'PY'
from pathlib import Path
import os, subprocess
p = Path("/home/eastgate/.config/rustdesk/RustDesk2.toml")
p.parent.mkdir(parents=True, exist_ok=True)
subprocess.run(["chattr", "-i", str(p)], check=False, capture_output=True)
body = (
    "rendezvous_server = 'syd.relay.primals.eco:21116'\n"
    "nat_type = 1\n"
    "serial = 0\n"
    "unlock_pin = ''\n"
    "trusted_devices = ''\n"
    "\n"
    "[options]\n"
    "custom-rendezvous-server = 'syd.relay.primals.eco'\n"
    "relay-server = 'relay.primals.eco'\n"
    "key = ''\n"
    "verification-method = 'use-permanent-password'\n"
    "allow-remote-config-modification = 'Y'\n"
    "enable-lan-discovery = 'Y'\n"
    "direct-server = 'Y'\n"
)
p.write_text(body)
try:
    os.chown(p, 1000, 1000)
except PermissionError:
    pass
os.chmod(p, 0o600)
print("enforce_ok")
PY
'''

sh("systemctl stop rustdesk")
time.sleep(1)
sh("pkill -9 -f /usr/share/rustdesk/rustdesk || true")
time.sleep(1)

cfg_dir = Path("/home/eastgate/.config/rustdesk")
mouth = cfg_dir / "RustDesk2.toml"
peers = cfg_dir / "peers"

sh(f"chattr -i {mouth} || true")
sh(f"chattr -i {cfg_dir} || true")
sh(f"setfacl -b {mouth} || true")

mouth.write_text(MOUTH)
os.chown(mouth, 1000, 1000)
os.chmod(mouth, 0o600)
print("mouth_written_ok")

if peers.exists():
    for p in peers.glob("*132831540*"):
        p.unlink()
        print("removed", p.name)

root_cfg = Path("/root/.config/rustdesk/RustDesk2.toml")
if root_cfg.parent.exists():
    root_cfg.write_text(MOUTH)
    print("root_mouth_aligned")

hosts = Path("/etc/hosts")
t = hosts.read_text()
lines = []
for line in t.splitlines():
    if "syd.relay.primals.eco" in line or (
        "relay.primals.eco" in line and not line.strip().startswith("#")
    ):
        continue
    lines.append(line)
hosts.write_text(
    "\n".join(lines).rstrip()
    + "\n# RustDesk KEYLESS Willis pin\n"
    + "170.64.190.68 syd.relay.primals.eco\n"
    + "170.64.190.68 relay.primals.eco\n"
)

enforce = Path("/usr/local/sbin/rustdesk-enforce-willis.sh")
enforce.write_text(ENFORCE)
os.chmod(enforce, 0o755)

sh("systemctl start rustdesk")
time.sleep(2)
print("active", sh("systemctl is-active rustdesk").stdout.strip())
print("id", sh("rustdesk --get-id").stdout.strip())
r = sh("sudo -u eastgate -H env DISPLAY=:0 XDG_RUNTIME_DIR=/run/user/1000 rustdesk --password eastgate")
print("pass_rc", r.returncode, (r.stdout or "")[:120], (r.stderr or "")[:120])
sh("sudo -u eastgate -H env DISPLAY=:0 XDG_RUNTIME_DIR=/run/user/1000 /usr/share/rustdesk/rustdesk --connect 132831540 --password northgate >/tmp/rd-e2n3.log 2>&1 &")
print("east_to_north_launched")
print("lsattr", sh(f"lsattr {mouth}").stdout.strip())
print("mouth", mouth.read_text())
