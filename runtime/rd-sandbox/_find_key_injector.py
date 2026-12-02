#!/usr/bin/env python3
import os
import re
import subprocess
from pathlib import Path

print("=== search enforce/key writers ===")
roots = [
    Path("/usr/local/bin"),
    Path("/opt"),
    Path("/home/eastgate"),
    Path("/etc/systemd/system"),
    Path("/etc/cron.d"),
]
pat = re.compile(r"RustDesk2|id_ed25519|key\s*=|rustdesk", re.I)
for root in roots:
    if not root.exists():
        continue
    for p in root.rglob("*"):
        if not p.is_file():
            continue
        if p.stat().st_size > 2_000_000:
            continue
        if p.suffix not in {".py", ".sh", ".service", ".timer", ".toml", ".env", ""} and "cron" not in str(p):
            if p.suffix not in {".py", ".sh", ".service", ".timer"}:
                continue
        try:
            t = p.read_text(errors="ignore")
        except Exception:
            continue
        if "RustDesk2" in t or ("key =" in t and "rustdesk" in t.lower()):
            print("HIT", p)

print("=== timers ===")
r = subprocess.run(["systemctl", "list-timers", "--all"], capture_output=True, text=True)
for line in r.stdout.splitlines():
    if re.search(r"rust|key|mouth|enforce|hbbs", line, re.I):
        print(line.strip()[:140])

print("=== after start, who has key ===")
for f in [
    Path("/home/eastgate/.config/rustdesk/RustDesk2.toml"),
    Path("/root/.config/rustdesk/RustDesk2.toml"),
    Path("/var/lib/rustdesk/RustDesk2.toml"),
]:
    if not f.exists():
        print("MISS", f)
        continue
    t = f.read_text(errors="replace")
    m = re.search(r"key\s*=\s*'([^']*)'", t)
    k = m.group(1) if m else "NOKEYLINE"
    print(f, "key_len", len(k) if k != "NOKEYLINE" else -1)
