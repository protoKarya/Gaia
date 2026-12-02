#!/usr/bin/env python3
from pathlib import Path
import json, urllib.request
vault = Path(r"C:\Users\mokke\Desktop\Gaia\runtime\librarian")
raw = (vault / "vultr.api").read_text(encoding="utf-8", errors="replace").strip()
req = urllib.request.Request("https://api.vultr.com/v2/instances", headers={"Authorization": f"Bearer {raw}"})
try:
    with urllib.request.urlopen(req, timeout=20) as r:
        d = json.loads(r.read().decode())
    for i in d.get("instances") or []:
        print(f"  {i.get('label')}|{i.get('region')}|{i.get('main_ip')}|{i.get('status')}")
    if not d.get("instances"):
        print("  (none)")
except Exception as e:
    print("raw_key", type(e).__name__, str(e)[:80])
