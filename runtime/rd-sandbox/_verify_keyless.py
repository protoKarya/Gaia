#!/usr/bin/env python3
import re
from pathlib import Path
for f in [
    Path("/home/eastgate/.config/rustdesk/RustDesk2.toml"),
    Path("/root/.config/rustdesk/RustDesk2.toml"),
]:
    if not f.exists():
        print("MISS", f)
        continue
    t = f.read_text(errors="replace")
    m = re.search(r"key\s*=\s*'([^']*)'", t)
    print(f.name, "key_len", len(m.group(1)) if m else -1)
    for line in t.splitlines():
        if "rendezvous" in line or "relay-server" in line or line.startswith("key"):
            print(" ", line)
