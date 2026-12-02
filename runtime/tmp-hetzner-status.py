#!/usr/bin/env python3
from pathlib import Path
import json, urllib.request
SERVER = 169212887

def token():
    for line in Path(r"C:\Users\mokke\Desktop\Gaia\runtime\librarian\hetzner.token.env").read_text(encoding="utf-8").splitlines():
        if line.startswith("HCLOUD_TOKEN="):
            return line.split("=", 1)[1].strip().strip('"')
    raise SystemExit("no token")

req = urllib.request.Request(f"https://api.hetzner.cloud/v1/servers/{SERVER}", headers={"Authorization": f"Bearer {token()}"})
with urllib.request.urlopen(req, timeout=20) as r:
    s = json.loads(r.read().decode()).get("server") or {}
rescue = s.get("rescue_enabled")
print("name", s.get("name"))
print("status", s.get("status"))
print("rescue_enabled", rescue)
print("ip", ((s.get("public_net") or {}).get("ipv4") or {}).get("ip"))
print("dc", (s.get("datacenter") or {}).get("name"))
print("locked", s.get("locked"))
