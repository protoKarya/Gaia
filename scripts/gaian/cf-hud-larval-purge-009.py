#!/usr/bin/env python3
"""CF redox for hud LARVAL Wave F — inspect DNS, purge senses/static. Never print token."""
from __future__ import annotations

import json
import urllib.error
import urllib.request
from pathlib import Path

PORTAL = Path(
    r"C:\Users\mokke\AppData\Local\Cursor\AgentStores\cursor_agent_stores\u230150301\files\portal-keys.json"
)
OUT = Path(r"N:\Gaia\gaia\sovereign-local\results\cf-hud-larval-purge-009.json")

PURGE_FILES = [
    "https://hud.primals.eco/senses",
    "https://hud.primals.eco/api/senses/capability",
    "https://hud.primals.eco/static/js/gaia-orrery.js",
    "https://hud.primals.eco/static/js/gaia-globe-core.js",
    "https://hud.primals.eco/static/js/gaia-globe-core.legacy.js",
    "https://hud.primals.eco/static/js/redox/emitted/senses-larval-gate.js",
    "https://hud.primals.eco/static/js/redox/emitted/senses-boot.js",
    "https://hud.primals.eco/static/js/redox/emitted/biomegate-footprint-bridge.js",
    "https://hud.primals.eco/static/js/redox/emitted/orrery-orbits.js",
    "https://hud.primals.eco/static/js/redox/orrery-orbits.js",
    "https://hud.primals.eco/static/js/redox/footprint-relief.js",
    "https://senses.primals.eco/senses",
    "https://primals.eco/senses",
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
        with urllib.request.urlopen(req, timeout=45) as r:
            return r.status, json.loads(r.read().decode())
    except urllib.error.HTTPError as e:
        raw = e.read().decode(errors="replace")
        try:
            j = json.loads(raw)
        except Exception:
            j = {"raw": raw[:400]}
        return e.code, j


def main() -> int:
    keys = json.loads(PORTAL.read_text(encoding="utf-8"))
    cf = keys.get("cloudflare") or {}
    token = (cf.get("api_token") or "").strip()
    report: dict = {
        "stamp": "cf-hud-larval-purge-009",
        "token_present": bool(token),
        "token_len": len(token),
    }
    if not token:
        report["ok"] = False
        report["error"] = "missing token"
        OUT.parent.mkdir(parents=True, exist_ok=True)
        OUT.write_text(json.dumps(report, indent=2), encoding="utf-8")
        print(json.dumps(report, indent=2))
        return 1

    code, verify = api(token, "GET", "/user/tokens/verify")
    report["verify_status"] = code
    report["verify_ok"] = (verify or {}).get("success")

    # Prefer account-scoped verify if user verify fails
    if not report["verify_ok"] and cf.get("account_id"):
        code, verify = api(token, "GET", f"/accounts/{cf['account_id']}/tokens/verify")
        report["account_verify_status"] = code
        report["verify_ok"] = (verify or {}).get("success")

    code, zones = api(token, "GET", "/zones?per_page=50")
    zlist = []
    if (zones or {}).get("success"):
        for z in zones.get("result") or []:
            zlist.append({"id": z.get("id"), "name": z.get("name"), "status": z.get("status")})
    report["zones"] = [{"name": z["name"], "id": (z["id"] or "")[:8] + "…", "status": z["status"]} for z in zlist]

    primals = next((z for z in zlist if z.get("name") == "primals.eco"), None)
    if not primals:
        report["ok"] = False
        report["error"] = "primals.eco zone missing"
        OUT.parent.mkdir(parents=True, exist_ok=True)
        OUT.write_text(json.dumps(report, indent=2), encoding="utf-8")
        print(json.dumps(report, indent=2))
        return 2

    zid = primals["id"]
    report["zone"] = "primals.eco"

    # DNS for hud / senses
    code, dns = api(token, "GET", f"/zones/{zid}/dns_records?per_page=100")
    interesting = []
    if (dns or {}).get("success"):
        for rec in dns.get("result") or []:
            name = rec.get("name") or ""
            if any(x in name for x in ("hud.", "senses.", "footprint.", "outer.", "primals.eco")):
                interesting.append(
                    {
                        "name": name,
                        "type": rec.get("type"),
                        "content": rec.get("content"),
                        "proxied": rec.get("proxied"),
                        "id": (rec.get("id") or "")[:8] + "…",
                    }
                )
    report["dns_interesting"] = interesting

    # Purge file list first (safer than everything)
    code, purge = api(token, "POST", f"/zones/{zid}/purge_cache", {"files": PURGE_FILES})
    report["purge_files_status"] = code
    report["purge_files_ok"] = (purge or {}).get("success")
    report["purge_files_errors"] = (purge or {}).get("errors")

    # Also purge by prefix/host if API allows (Enterprise); ignore failure
    code2, purge2 = api(
        token,
        "POST",
        f"/zones/{zid}/purge_cache",
        {"hosts": ["hud.primals.eco", "senses.primals.eco"]},
    )
    report["purge_hosts_status"] = code2
    report["purge_hosts_ok"] = (purge2 or {}).get("success")
    report["purge_hosts_errors"] = (purge2 or {}).get("errors")

    report["ok"] = bool(report.get("verify_ok") and report.get("purge_files_ok"))
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(report, indent=2), encoding="utf-8")
    print(json.dumps(report, indent=2))
    return 0 if report["ok"] else 3


if __name__ == "__main__":
    raise SystemExit(main())
