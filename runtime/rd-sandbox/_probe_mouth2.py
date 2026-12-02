#!/usr/bin/env python3
import hashlib
import re
from pathlib import Path

candidates = [
    Path("/home/eastgate/.config/rustdesk/RustDesk2.toml"),
    Path("/root/.config/rustdesk/RustDesk2.toml"),
]
for f in candidates:
    if not f.exists():
        print("MISS", f)
        continue
    try:
        t = f.read_text(errors="replace")
    except PermissionError:
        print("PERM", f)
        continue
    print("HAVE", f)
    for line in t.splitlines():
        if "rendezvous" in line or "relay-server" in line:
            print(" ", line.strip())
    m = re.search(r"key\s*=\s*'([^']*)'", t)
    k = m.group(1) if m else ""
    print(" key_len", len(k), "hash", hashlib.sha256(k.encode()).hexdigest()[:16])

for p in [
    Path("/root/id_ed25519.pub"),
    Path("/var/lib/rustdesk/id_ed25519.pub"),
    Path("/opt/rustdesk/id_ed25519.pub"),
    Path("/data/hbbs/id_ed25519.pub"),
]:
    if p.exists():
        k = p.read_text().strip()
        print("PUB", p, "len", len(k), "hash", hashlib.sha256(k.encode()).hexdigest()[:16])
