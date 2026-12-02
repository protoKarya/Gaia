#!/usr/bin/env python3
import os, subprocess, time
from pathlib import Path

def sh(cmd):
    print("+", cmd)
    r = subprocess.run(cmd, shell=True, capture_output=True, text=True)
    if r.stdout: print(r.stdout[:500])
    if r.stderr: print("ERR", r.stderr[:300])
    return r

MOUTH = (
    "rendezvous_server = 'syd.relay.primals.eco:21116'\n"
    "nat_type = 1\n"
    "serial = 0\n"
    "unlock_pin = ''\n"
    "trusted_devices = ''\n\n"
    "[options]\n"
    "custom-rendezvous-server = 'syd.relay.primals.eco'\n"
    "relay-server = 'relay.primals.eco'\n"
    "key = ''\n"
    "verification-method = 'use-permanent-password'\n"
    "allow-remote-config-modification = 'Y'\n"
    "enable-lan-discovery = 'Y'\n"
    "direct-server = 'Y'\n"
)

ENFORCE = """#!/bin/sh
python3 - <<'PY'
from pathlib import Path
import os, subprocess
p = Path("/home/eastgate/.config/rustdesk/RustDesk2.toml")
p.parent.mkdir(parents=True, exist_ok=True)
subprocess.run(["chattr", "-i", str(p)], check=False, capture_output=True)
body = (
    "rendezvous_server = 'syd.relay.primals.eco:21116'\\n"
    "nat_type = 1\\n"
    "serial = 0\\n"
    "unlock_pin = ''\\n"
    "trusted_devices = ''\\n\\n"
    "[options]\\n"
    "custom-rendezvous-server = 'syd.relay.primals.eco'\\n"
    "relay-server = 'relay.primals.eco'\\n"
    "key = ''\\n"
    "verification-method = 'use-permanent-password'\\n"
    "allow-remote-config-modification = 'Y'\\n"
    "enable-lan-discovery = 'Y'\\n"
    "direct-server = 'Y'\\n"
)
p.write_text(body)
try: os.chown(p, 1000, 1000)
except PermissionError: pass
os.chmod(p, 0o600)
print("enforce_ok")
PY
"""

# clear root immutable if any
for p in [
    Path("/root/.config/rustdesk/RustDesk2.toml"),
    Path("/home/eastgate/.config/rustdesk/RustDesk2.toml"),
]:
    sh(f"chattr -i {p} 2>/dev/null || true")

mouth = Path("/home/eastgate/.config/rustdesk/RustDesk2.toml")
mouth.write_text(MOUTH)
os.chown(mouth, 1000, 1000)
os.chmod(mouth, 0o600)

root_cfg = Path("/root/.config/rustdesk/RustDesk2.toml")
try:
    root_cfg.parent.mkdir(parents=True, exist_ok=True)
    root_cfg.write_text(MOUTH)
    print("root_mouth_ok")
except Exception as e:
    print("root_mouth_skip", e)

Path("/usr/local/sbin/rustdesk-enforce-willis.sh").write_text(ENFORCE)
os.chmod("/usr/local/sbin/rustdesk-enforce-willis.sh", 0o755)

# wipe keys_confirmed in identity
for ident in [
    Path("/home/eastgate/.config/rustdesk/RustDesk.toml"),
    Path("/root/.config/rustdesk/RustDesk.toml"),
]:
    if not ident.exists():
        continue
    try:
        t = ident.read_text()
        t = t.replace("key_confirmed = true", "key_confirmed = false")
        if "[keys_confirmed]" in t:
            import re
            t = re.sub(r"(?s)\[keys_confirmed\][^\[]*", "[keys_confirmed]\n", t)
        ident.write_text(t)
        print("cleared", ident)
    except Exception as e:
        print("ident_skip", ident, e)

sh("systemctl restart rustdesk")
time.sleep(3)
print("active", sh("systemctl is-active rustdesk").stdout.strip())
print("id", sh("rustdesk --get-id").stdout.strip())
print("mouth", mouth.read_text())
r = sh("sudo -u eastgate -H env DISPLAY=:0 XDG_RUNTIME_DIR=/run/user/1000 rustdesk --password eastgate")
print("pass", r.returncode)
sh("sudo -u eastgate -H env DISPLAY=:0 XDG_RUNTIME_DIR=/run/user/1000 /usr/share/rustdesk/rustdesk --connect 132831540 --password northgate >/tmp/rd-e2n4.log 2>&1 &")
print("east_to_north")
time.sleep(4)
print("log", Path("/tmp/rd-e2n4.log").read_text()[-800:] if Path("/tmp/rd-e2n4.log").exists() else "none")
# also check rustdesk user log
logdir = Path("/home/eastgate/.config/rustdesk/log")
if logdir.exists():
    logs = sorted(logdir.glob("*"), key=lambda p: p.stat().st_mtime, reverse=True)
    for L in logs[:2]:
        print("===", L.name, "===")
        try:
            print(L.read_text()[-600:])
        except Exception as e:
            print(e)
