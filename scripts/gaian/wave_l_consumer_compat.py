#!/usr/bin/env python3
"""Wave L P0 — consumer compatibility against live HUD (default :8095)."""
from __future__ import annotations

import json
import os
import sys
import urllib.error
import urllib.request

BASE = os.environ.get("GAIA_HUD_BASE", "http://127.0.0.1:8095").rstrip("/")
FAIL = 0


def get(path: str) -> dict:
    url = f"{BASE}{path}"
    req = urllib.request.Request(url, headers={"Accept": "application/json"})
    with urllib.request.urlopen(req, timeout=8) as r:
        return json.loads(r.read().decode("utf-8", errors="replace"))


def ok(msg: str) -> None:
    print(f"PASS  {msg}")


def bad(msg: str) -> None:
    global FAIL
    FAIL += 1
    print(f"FAIL  {msg}")


def main() -> int:
    checks = [
        ("/api/healthz", ("ok", "catalog_sha16", "production_pin")),
        ("/api/manifest", ("ok", "endpoints", "discovery")),
        ("/api/capabilities", ("ok", "items")),
        ("/api/models", ("ok", "production_pin")),
        ("/api/version", ("ok", "catalog_sha16")),
    ]
    for path, keys in checks:
        try:
            j = get(path)
            missing = [k for k in keys if k not in j]
            if j.get("ok") and not missing:
                ok(f"{path} keys={keys}")
            else:
                bad(f"{path} missing={missing} ok={j.get('ok')}")
        except Exception as e:
            bad(f"{path} {e}")

    # Auth negative: without token on a forged WAN-style call we can only check
    # envelope shape of deny when HUD reports unauthorized locally via header trick —
    # loopback is always authed; document that soak/WAN test is separate.
    try:
        m = get("/api/manifest")
        auth = m.get("auth", "")
        if "WAN" in auth or "wan" in auth.lower() or "Bearer" in auth:
            ok("manifest states WAN auth rule")
        else:
            bad("manifest auth rule incomplete")
    except Exception as e:
        bad(f"manifest auth {e}")

    print(f"\nconsumer_compat base={BASE} failures={FAIL}")
    return 1 if FAIL else 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except urllib.error.URLError as e:
        print(f"SKIP  HUD unreachable at {BASE}: {e}")
        sys.exit(2)
