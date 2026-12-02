#!/usr/bin/env python3
"""Find Willis/rustdesk seat IDs mentioned on eastGate without dumping secrets."""
import re
import subprocess
from pathlib import Path

print("=== services ===")
for unit in (
    "rustdesk",
    "rustdesk-willis-seat",
    "hbbs",
    "hbbr",
):
    try:
        r = subprocess.run(
            ["systemctl", "is-active", unit],
            capture_output=True,
            text=True,
            timeout=5,
        )
        print(unit, (r.stdout or r.stderr or "").strip() or r.returncode)
    except Exception as e:
        print(unit, "err", e)

print("=== local rustdesk ids (redacted) ===")
for f in [
    Path("/home/eastgate/.config/rustdesk/RustDesk.toml"),
    Path("/root/.config/rustdesk/RustDesk.toml"),
]:
    if not f.exists():
        continue
    t = f.read_text(errors="replace")
    for key in ("id", "enc_id"):
        m = re.search(rf"^{key}\s*=\s*'([^']*)'", t, re.M)
        if m:
            v = m.group(1)
            print(f, key, f"{v[:3]}…{v[-3:]} len={len(v)}")

print("=== journal hints for seat/id (last lines) ===")
try:
    r = subprocess.run(
        ["journalctl", "-u", "rustdesk", "-n", "40", "--no-pager"],
        capture_output=True,
        text=True,
        timeout=10,
    )
    text = r.stdout or ""
    for line in text.splitlines():
        if re.search(r"\b\d{8,12}\b|seat|willis|key mismatch|handshake|250243124|1053801921", line, re.I):
            # redact long tokens
            line = re.sub(r"[A-Za-z0-9+/]{20,}={0,2}", "***", line)
            print(line[:240])
except Exception as e:
    print("journal", e)

print("=== address book peers if present ===")
for f in [
    Path("/home/eastgate/.config/rustdesk/peers"),
    Path("/root/.config/rustdesk/peers"),
]:
    if f.exists() and f.is_dir():
        for p in sorted(f.glob("*"))[:30]:
            print("peer", p.name)
