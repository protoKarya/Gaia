#!/usr/bin/env python3
import re
import subprocess
from pathlib import Path

print("=== rg hits ===")
cmd = [
    "rg", "-l", "RustDesk2|id_ed25519",
    "/usr/local/bin",
    "/etc/systemd/system",
    "/opt/membrane",
]
# home Development can be huge — limit
for extra in ["/home/eastgate/bin", "/home/eastgate/.local/bin"]:
    if Path(extra).exists():
        cmd.append(extra)
r = subprocess.run(cmd, capture_output=True, text=True, timeout=60)
print(r.stdout or r.stderr or "(no rg or no hits)")

print("=== membrane rustdesk dir ===")
d = Path("/opt/membrane/rustdesk")
if d.exists():
    for p in sorted(d.iterdir()):
        print(p.name, p.stat().st_size)

print("=== current key lens ===")
for f in [
    Path("/home/eastgate/.config/rustdesk/RustDesk2.toml"),
    Path("/root/.config/rustdesk/RustDesk2.toml"),
]:
    if not f.exists():
        print("MISS", f)
        continue
    t = f.read_text(errors="replace")
    m = re.search(r"key\s*=\s*'([^']*)'", t)
    print(f, "key_len", len(m.group(1)) if m else -1)

print("=== systemd rustdesk dropins ===")
for p in Path("/etc/systemd/system").glob("rustdesk*"):
    print(p)
    if p.is_dir():
        for c in p.iterdir():
            print(" ", c.name)
            print(c.read_text()[:400])
