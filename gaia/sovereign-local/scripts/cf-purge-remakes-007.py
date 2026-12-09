#!/usr/bin/env python3
"""Purge CF cache for remake URLs using portal-keys; never print token."""
from __future__ import annotations

import json
import urllib.error
import urllib.request
from pathlib import Path

PORTAL = Path(
    r"C:\Users\mokke\AppData\Local\Cursor\AgentStores\cursor_agent_stores\u230150301\files\portal-keys.json"
)
RESULTS = Path(__file__).resolve().parents[1] / "results"

FILES = [
    "https://hud.primals.eco/paintings/remakes/124-gallery-engagement-engine.remake-007.png",
    "https://hud.primals.eco/paintings/remakes/125-gallery-pisort-reality.remake-007.png",
    "https://hud.primals.eco/paintings/remakes/126-gallery-background-painter.remake-007.png",
    "https://hud.primals.eco/paintings/remakes/127-gallery-touch-splatter.remake-007.png",
    "https://hud.primals.eco/paintings/remakes/",
    "https://primals.eco/paintings/remakes/",
]


def api(token: str, method: str, path: str, body=None):
    data = None if body is None else json.dumps(body).encode()
    req = urllib.request.Request(
        f"https://api.cloudflare.com/client/v4{path}",
        data=data,
        method=method,
        headers={
            "Authorization": f"Bearer {token}",
            "Content-Type": "application/json",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return r.status, json.loads(r.read().decode())
    except urllib.error.HTTPError as e:
        raw = e.read().decode(errors="replace")
        try:
            j = json.loads(raw)
        except Exception:
            j = {"raw": raw[:300]}
        return e.code, j


def main() -> int:
    keys = json.loads(PORTAL.read_text(encoding="utf-8"))
    cf = keys.get("cloudflare") or {}
    token = cf.get("api_token") or ""
    zone = cf.get("zone_id") or ""
    report = {"stamp": "cf-purge-remakes-007", "token_present": bool(token), "zone_configured": zone[:6] + "…" if zone else None}

    code, verify = api(token, "GET", "/user/tokens/verify")
    report["verify_status"] = code
    report["verify_ok"] = (verify or {}).get("success")

    code, zones = api(token, "GET", "/zones?per_page=50")
    report["zones_status"] = code
    zlist = []
    if (zones or {}).get("success"):
        for z in zones.get("result") or []:
            zlist.append({"id": z.get("id"), "name": z.get("name"), "status": z.get("status")})
    report["zones"] = zlist

    # prefer primals.eco zone if listed
    target = zone
    for z in zlist:
        if z.get("name") in {"primals.eco", "primal.eco", "nestgate.io"}:
            if z.get("name") == "primals.eco":
                target = z["id"]
                break
            target = target or z["id"]

    report["purge_zone"] = (target[:6] + "…") if target else None
    if not target:
        report["ok"] = False
        report["error"] = "no zone"
    else:
        code, purge = api(token, "POST", f"/zones/{target}/purge_cache", {"files": FILES})
        report["purge_status"] = code
        report["purge_success"] = (purge or {}).get("success")
        report["purge_errors"] = (purge or {}).get("errors")
        report["ok"] = bool(report["purge_success"])

    out = RESULTS / "cf-purge-remakes-007.json"
    out.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(report, indent=2))
    print(f"wrote {out}")
    return 0 if report.get("ok") else 1


if __name__ == "__main__":
    raise SystemExit(main())
