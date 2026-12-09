"""CF purge nestgate.io SHAPE self-sort surface. Never print token."""
from __future__ import annotations

import json
import ssl
import urllib.error
import urllib.request
from pathlib import Path

PORTAL = Path(r"C:\Users\mokke\AppData\Local\Cursor\AgentStores\cursor_agent_stores\u230150301\files\portal-keys.json")
OUT = Path(r"N:\Gaia\gaia\sovereign-local\results\cf-nestgate-shape-purge-009.json")
CTX = ssl.create_default_context()

PURGE_FILES = [
    "https://nestgate.io/",
    "https://nestgate.io/index.html",
    "https://nestgate.io/static/nestgate.html",
    "https://nestgate.io/static/js/redox/emitted/nestgate-shape-sort.js",
    "https://nestgate.io/static/js/redox/emitted/nestgate-shape-sort.js?v=1",
    "https://nestgate.io/static/css/senses-redox.css",
    "https://nestgate.io/static/css/senses-redox.css?v=47",
    "https://nestgate.io/api/shape-totality",
    "https://nestgate.io/api/wan-totality",
    "https://www.nestgate.io/",
]


def api(token: str, method: str, path: str, body: dict | None = None):
    req = urllib.request.Request(
        f"https://api.cloudflare.com/client/v4{path}",
        data=(json.dumps(body).encode() if body is not None else None),
        method=method,
        headers={
            "Authorization": f"Bearer {token}",
            "Content-Type": "application/json",
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        },
    )
    try:
        with urllib.request.urlopen(req, context=CTX, timeout=30) as r:
            raw = r.read().decode("utf-8", "replace")
            return r.status, json.loads(raw)
    except urllib.error.HTTPError as e:
        raw = e.read().decode("utf-8", "replace")
        try:
            j = json.loads(raw)
        except Exception:
            j = {"raw": raw[:400]}
        return e.code, j


def main() -> int:
    keys = json.loads(PORTAL.read_text(encoding="utf-8"))
    token = ((keys.get("cloudflare") or {}).get("api_token") or "").strip()
    report: dict = {"stamp": "cf-nestgate-shape-purge-009", "token_present": bool(token)}
    if not token:
        report["ok"] = False
        report["error"] = "missing token"
        OUT.parent.mkdir(parents=True, exist_ok=True)
        OUT.write_text(json.dumps(report, indent=2), encoding="utf-8")
        print(json.dumps(report, indent=2))
        return 1

    code, zones = api(token, "GET", "/zones?name=nestgate.io")
    zlist = (zones or {}).get("result") or []
    if not zlist:
        code, zones = api(token, "GET", "/zones?per_page=50")
        zlist = [z for z in ((zones or {}).get("result") or []) if z.get("name") == "nestgate.io"]
    if not zlist:
        report["ok"] = False
        report["error"] = "nestgate.io zone missing"
        report["zones_status"] = code
        OUT.parent.mkdir(parents=True, exist_ok=True)
        OUT.write_text(json.dumps(report, indent=2), encoding="utf-8")
        print(json.dumps(report, indent=2))
        return 2

    zid = zlist[0]["id"]
    report["zone"] = "nestgate.io"
    report["zone_id_prefix"] = (zid or "")[:8] + "…"

    code, purge = api(token, "POST", f"/zones/{zid}/purge_cache", {"files": PURGE_FILES})
    report["purge_files_status"] = code
    report["purge_files_ok"] = (purge or {}).get("success")
    report["purge_files_errors"] = (purge or {}).get("errors")

    code2, purge2 = api(token, "POST", f"/zones/{zid}/purge_cache", {"hosts": ["nestgate.io", "www.nestgate.io"]})
    report["purge_hosts_status"] = code2
    report["purge_hosts_ok"] = (purge2 or {}).get("success")
    report["purge_hosts_errors"] = (purge2 or {}).get("errors")

    report["ok"] = bool(report.get("purge_files_ok"))
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(report, indent=2), encoding="utf-8")
    print(json.dumps(report, indent=2))
    return 0 if report["ok"] else 3


if __name__ == "__main__":
    raise SystemExit(main())
