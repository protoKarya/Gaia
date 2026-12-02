#!/usr/bin/env python3
import re
import subprocess
from pathlib import Path

print("hostname", Path("/etc/hostname").read_text().strip() if Path("/etc/hostname").exists() else "?")

for unit in ("rustdesk-willis-seat", "rustdesk", "hbbs", "hbbr", "xvfb"):
    try:
        r = subprocess.run(["systemctl", "is-active", unit], capture_output=True, text=True, timeout=5)
        print("unit", unit, (r.stdout or "").strip() or "unknown")
    except Exception as e:
        print("unit", unit, e)

for f in [
    Path("/root/.config/rustdesk/RustDesk.toml"),
    Path("/home/rustdesk/.config/rustdesk/RustDesk.toml"),
    Path("/var/lib/rustdesk/RustDesk.toml"),
]:
    if not f.exists():
        continue
    t = f.read_text(errors="replace")
    print("HAVE", f)
    for key in ("id", "enc_id"):
        m = re.search(rf"^{key}\s*=\s*'([^']*)'", t, re.M)
        if m:
            v = m.group(1)
            print(" ", key, f"{v[:3]}…{v[-3:]} len={len(v)}")
            if key == "id" and v.isdigit():
                print("  FULL_ID", v)

# service file presence
for p in Path("/etc/systemd/system").glob("*rustdesk*"):
    print("svc", p.name)

# processes
try:
    r = subprocess.run(["ps", "aux"], capture_output=True, text=True, timeout=5)
    for line in r.stdout.splitlines():
        if "rustdesk" in line.lower() or "Xvfb" in line or "hbbs" in line or "hbbr" in line:
            # trim
            print("ps", " ".join(line.split()[10:])[:160])
except Exception as e:
    print("ps", e)
