#!/usr/bin/env python3
from pathlib import Path
import json, os, urllib.request

def token():
    for line in Path(r"C:\Users\mokke\Desktop\Gaia\runtime\librarian\hetzner.token.env").read_text(encoding="utf-8").splitlines():
        if line.startswith("HCLOUD_TOKEN="):
            return line.split("=", 1)[1].strip().strip('"')
    raise SystemExit("no token")

req = urllib.request.Request("https://api.hetzner.cloud/v1/ssh_keys", headers={"Authorization": f"Bearer {token()}"})
with urllib.request.urlopen(req, timeout=20) as r:
    d = json.loads(r.read().decode())
for k in d.get("ssh_keys") or []:
    pk = (k.get("public_key") or "").split()
    comment = pk[2] if len(pk) > 2 else ""
    fp = (k.get("fingerprint") or "")[:24]
    print(f"{k.get('id')}|{k.get('name')}|{comment}|{fp}")
