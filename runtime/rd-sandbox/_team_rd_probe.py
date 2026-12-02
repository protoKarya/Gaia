#!/usr/bin/env python3
"""Team probe: eastGate RustDesk ID, KEYLESS mouth, peers, ports."""
import re
import subprocess
from pathlib import Path

print("=== eastGate rustdesk ===")
print("active", subprocess.run(["systemctl", "is-active", "rustdesk"], capture_output=True, text=True).stdout.strip())

for cmd in (["rustdesk", "--get-id"], ["/usr/share/rustdesk/rustdesk", "--get-id"]):
    try:
        r = subprocess.run(cmd, capture_output=True, text=True, timeout=8)
        out = (r.stdout or r.stderr or "").strip()
        if out:
            print("ID", out)
            break
    except Exception as e:
        print("get-id fail", e)

for f in [
    Path("/home/eastgate/.config/rustdesk/RustDesk2.toml"),
    Path("/root/.config/rustdesk/RustDesk2.toml"),
]:
    if not f.exists():
        continue
    t = f.read_text(errors="replace")
    m = re.search(r"key\s*=\s*'([^']*)'", t)
    print(f.name, "key_len", len(m.group(1)) if m else -1)
    for line in t.splitlines():
        if any(x in line for x in ("rendezvous", "relay-server", "local-ip", "verification")):
            print(" ", line.strip())

print("=== peers ===")
peers = Path("/home/eastgate/.config/rustdesk/peers")
if peers.exists():
    for p in sorted(peers.glob("*.toml")):
        print("peer", p.stem)

print("=== listen 2111x ===")
r = subprocess.run(["ss", "-ltn"], capture_output=True, text=True)
for line in r.stdout.splitlines():
    if "2111" in line:
        print(line.strip())

print("=== enforce script keyline ===")
enf = Path("/usr/local/sbin/rustdesk-enforce-willis.sh")
if enf.exists():
    t = enf.read_text(errors="replace")
    for line in t.splitlines():
        if line.strip().startswith("key"):
            print("enforce", "key = ''" if "key = ''" in line else "key=(nonempty)")
