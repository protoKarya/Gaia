#!/usr/bin/env python3
"""Diagnose + heal Willis RustDesk seat so ID 250243124 can accept connections."""
import os
import re
import subprocess
import time
from pathlib import Path

def run(cmd, timeout=30):
    r = subprocess.run(cmd, capture_output=True, text=True, timeout=timeout)
    return r.returncode, (r.stdout or ""), (r.stderr or "")

print("=== server DISPLAY? ===")
code, out, err = run(["ps", "e", "-u", "root"])
for line in out.splitlines():
    if "rustdesk --server" in line or "Xvfb :99" in line:
        has_d = "DISPLAY=" in line
        print("line_has_DISPLAY", has_d)
        m = re.search(r"DISPLAY=([^\s]+)", line)
        print(" DISPLAY", m.group(1) if m else "MISSING")
        print(" cmd", " ".join(line.split()[10:14]))

print("=== seat unit file ===")
unit = Path("/etc/systemd/system/rustdesk-willis-seat.service")
if unit.exists():
    print(unit.read_text()[:1500])

print("=== key hash vs expected presence ===")
t = Path("/root/.config/rustdesk/RustDesk2.toml").read_text()
m = re.search(r"key\s*=\s*'([^']*)'", t)
k = m.group(1) if m else ""
import hashlib
print("key_len", len(k), "hash", hashlib.sha256(k.encode()).hexdigest()[:16])

# permanent password option?
for f in [Path("/root/.config/rustdesk/RustDesk.toml"), Path("/root/.config/rustdesk/RustDesk2.toml")]:
    tt = f.read_text(errors="replace")
    for line in tt.splitlines():
        if "verification-method" in line or "approve-mode" in line or "allow-remote" in line:
            print(f.name, line.strip())
        if re.match(r"^\s*password\s*=", line):
            v = line.split("=", 1)[1].strip().strip("'\"")
            print(f.name, "password_len", len(v))

print("=== restart seat cleanly ===")
# ensure Xvfb + server on :99 via the unit
run(["systemctl", "daemon-reload"])
run(["systemctl", "stop", "rustdesk-willis-seat"])
# kill stray seat bits carefully? leave hbbs alone
code, out, err = run(["systemctl", "start", "rustdesk-willis-seat"])
print("start", code, err.strip()[:300])
time.sleep(2)
code, out, err = run(["systemctl", "is-active", "rustdesk-willis-seat"])
print("seat_active", out.strip())

code, out, err = run(["rustdesk", "--get-id"])
print("id_after", out.strip() or err.strip())

# re-check DISPLAY on server process
code, out, err = run(["ps", "e", "-u", "root"])
for line in out.splitlines():
    if "rustdesk --server" in line:
        m = re.search(r"DISPLAY=([^\s]+)", line)
        print("server_DISPLAY_after", m.group(1) if m else "MISSING")
