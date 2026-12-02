#!/usr/bin/env python3
import re
import subprocess
from pathlib import Path

for cmd in (
    ["rustdesk", "--get-id"],
    ["/usr/share/rustdesk/rustdesk", "--get-id"],
    ["/usr/bin/rustdesk", "--get-id"],
):
    try:
        r = subprocess.run(cmd, capture_output=True, text=True, timeout=8)
        out = (r.stdout or r.stderr or "").strip()
        if out:
            print("GET_ID", cmd[0], out)
    except Exception as e:
        print("GET_ID_FAIL", cmd[0], e)

p2 = Path("/root/.config/rustdesk/RustDesk2.toml")
if p2.exists():
    t = p2.read_text(errors="replace")
    print("HAVE RustDesk2.toml")
    for line in t.splitlines():
        if any(x in line for x in ("rendezvous", "relay-server", "key =", "local-ip")):
            if line.strip().startswith("key"):
                m = re.search(r"key\s*=\s*'([^']*)'", line)
                k = m.group(1) if m else ""
                print(f" key_len={len(k)}")
            else:
                print(" ", line.strip())

# peer files / options
cfg = Path("/root/.config/rustdesk")
if cfg.exists():
    for p in sorted(cfg.iterdir()):
        print("cfg", p.name, p.stat().st_size if p.is_file() else "dir")

# seat unit
r = subprocess.run(["systemctl", "status", "rustdesk-willis-seat", "--no-pager", "-l"], capture_output=True, text=True, timeout=8)
print("SEAT_STATUS")
print((r.stdout or r.stderr or "")[:1200])

# DISPLAY env for server?
r = subprocess.run(["ps", "e", "-u", "root"], capture_output=True, text=True, timeout=8)
for line in r.stdout.splitlines():
    if "rustdesk --server" in line or "Xvfb :99" in line:
        print("ENVLINE", line[:220])
