#!/usr/bin/env python3
from pathlib import Path
import subprocess, time, re

ident = Path("/home/eastgate/.config/rustdesk/RustDesk.toml")
print("ident_exists", ident.exists(), "size", ident.stat().st_size if ident.exists() else 0)
if ident.exists():
    t = ident.exists() and ident.read_text()
    m = re.search(r"(?m)^id\s*=\s*'(.*)'", t)
    print("plain_id", m.group(1) if m else "none")
    for line in t.splitlines():
        low = line.lower()
        if any(k in low for k in ("enc_id", "password", "salt", "hash", "key_confirmed")):
            print(line.split("=")[0].strip(), "= <redacted>" if "password" in low or "salt" in low or "hash" in low or "enc" in low else line.split("=", 1)[-1].strip()[:40])

subprocess.run(["systemctl", "stop", "rustdesk"], check=False)
time.sleep(1)
subprocess.run("pkill -9 -f /usr/share/rustdesk/rustdesk || true", shell=True)
time.sleep(1)

r = subprocess.run(["rustdesk", "--password", "eastgate"], capture_output=True, text=True)
print("pass_stopped", r.returncode, (r.stdout or "")[:200], (r.stderr or "")[:200])

# ensure mouth still has pub
mouth = Path("/home/eastgate/.config/rustdesk/RustDesk2.toml")
PUB = "C6ms4dZrjWPEXDmBbucG1HwTLy5ZO4R3zEhkWnVKGAU="
if PUB not in mouth.read_text():
    mouth.write_text(
        "rendezvous_server = 'syd.relay.primals.eco:21116'\n"
        "nat_type = 1\nserial = 0\nunlock_pin = ''\ntrusted_devices = ''\n\n"
        "[options]\n"
        "custom-rendezvous-server = 'syd.relay.primals.eco'\n"
        "relay-server = 'relay.primals.eco'\n"
        f"key = '{PUB}'\n"
        "verification-method = 'use-permanent-password'\n"
        "allow-remote-config-modification = 'Y'\n"
        "enable-lan-discovery = 'Y'\n"
        "direct-server = 'Y'\n"
    )
    print("mouth_rewritten")

subprocess.run(["systemctl", "start", "rustdesk"], check=False)
time.sleep(3)
eid = subprocess.run(["rustdesk", "--get-id"], capture_output=True, text=True).stdout.strip()
print("id_now", eid)
print("active", subprocess.run(["systemctl", "is-active", "rustdesk"], capture_output=True, text=True).stdout.strip())

subprocess.Popen(
    [
        "sudo", "-u", "eastgate", "-H", "env",
        "DISPLAY=:0", "XDG_RUNTIME_DIR=/run/user/1000",
        "/usr/share/rustdesk/rustdesk", "--connect", "132831540", "--password", "northgate",
    ],
    stdout=open("/tmp/rd-e2n7.log", "w"),
    stderr=subprocess.STDOUT,
)
print("east_to_north")
# write id for north to read
Path("/tmp/east_rd_id.txt").write_text(eid)
