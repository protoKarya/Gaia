#!/usr/bin/env python3
import re
from pathlib import Path
for f in [
    Path("/home/eastgate/.config/rustdesk/RustDesk.toml"),
    Path("/root/.config/rustdesk/RustDesk.toml"),
]:
    if not f.exists():
        print("MISS", f)
        continue
    t = f.read_text(errors="replace")
    print("HAVE", f)
    for key in ("id", "enc_id"):
        m = re.search(rf"^{key}\s*=\s*'([^']*)'", t, re.M)
        if m:
            v = m.group(1)
            print(key, f"{v[:3]}…{v[-3:]} len={len(v)}")
