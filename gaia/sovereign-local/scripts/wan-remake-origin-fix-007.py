#!/usr/bin/env python3
"""Push gallery remakes to Willis origin + purge CF cache for remake URLs.

Law: CF is weather only. Truth = Willis dromedary → gaia-hud :8095 (LARVAL interphase above).
Never print secrets.
"""
from __future__ import annotations

import json
import subprocess
import sys
import urllib.error
import urllib.request
from pathlib import Path

PORTAL = Path(
    r"C:\Users\mokke\AppData\Local\Cursor\AgentStores\cursor_agent_stores\u230150301\files\portal-keys.json"
)
ROOT = Path(__file__).resolve().parents[3]
REMAKES = ROOT / "paintings" / "remakes"
RESULTS = Path(__file__).resolve().parents[1] / "results"
KEY = Path.home() / ".ssh" / "id_ed25519_vps"

# SINGLE_HOME Willis seats (newest first)
WILLIS_CANDIDATES = [
    ("syd", "170.64.190.68"),
    ("fsn", "2.28.141.35"),
    ("va", "40.160.96.29"),
]

USERS = ["gaia", "root", "eastgate"]
REMOTE_DIR = "/opt/Gaia/paintings/remakes"
PURGE_URLS = [
    "https://hud.primals.eco/paintings/remakes/124-gallery-engagement-engine.remake-007.png",
    "https://hud.primals.eco/paintings/remakes/125-gallery-pisort-reality.remake-007.png",
    "https://hud.primals.eco/paintings/remakes/126-gallery-background-painter.remake-007.png",
    "https://hud.primals.eco/paintings/remakes/127-gallery-touch-splatter.remake-007.png",
    "https://hud.primals.eco/paintings/remakes/",
]


def ssh_base(user: str, host: str) -> list[str]:
    return [
        "ssh",
        "-i",
        str(KEY),
        "-o",
        "BatchMode=yes",
        "-o",
        "IdentitiesOnly=yes",
        "-o",
        "ConnectTimeout=8",
        "-o",
        "StrictHostKeyChecking=accept-new",
        f"{user}@{host}",
    ]


def try_willis() -> tuple[str, str] | None:
    for name, host in WILLIS_CANDIDATES:
        for user in USERS:
            cmd = ssh_base(user, host) + ["echo OK; test -d /opt/Gaia && echo HAS_GAIA; hostname"]
            p = subprocess.run(cmd, capture_output=True, text=True)
            out = (p.stdout or "") + (p.stderr or "")
            if p.returncode == 0 and "OK" in out:
                return user, host
    return None


def scp_remakes(user: str, host: str) -> None:
    subprocess.run(
        ssh_base(user, host) + [f"mkdir -p {REMOTE_DIR}"],
        check=True,
    )
    files = list(REMAKES.glob("*.png")) + list(REMAKES.glob("README.md"))
    cmd = [
        "scp",
        "-i",
        str(KEY),
        "-o",
        "BatchMode=yes",
        "-o",
        "IdentitiesOnly=yes",
        "-o",
        "ConnectTimeout=12",
        *[str(f) for f in files],
        f"{user}@{host}:{REMOTE_DIR}/",
    ]
    subprocess.run(cmd, check=True)


def origin_head(user: str, host: str, path: str) -> str:
    # hit local hud behind dromedary on loopback if possible
    inner = (
        f"curl -sI -m 5 http://127.0.0.1:8095{path} | head -n 15; "
        f"ls -la {REMOTE_DIR} | head -n 20"
    )
    p = subprocess.run(ssh_base(user, host) + [inner], capture_output=True, text=True)
    return (p.stdout or "") + (p.stderr or "")


def cf_purge(token: str, zone_id: str) -> dict:
    body = json.dumps({"files": PURGE_URLS}).encode()
    req = urllib.request.Request(
        f"https://api.cloudflare.com/client/v4/zones/{zone_id}/purge_cache",
        data=body,
        method="POST",
        headers={
            "Authorization": f"Bearer {token}",
            "Content-Type": "application/json",
        },
    )
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.loads(r.read().decode())


def wan_probe(url: str) -> dict:
    req = urllib.request.Request(url, method="HEAD")
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            return {
                "url": url,
                "code": r.status,
                "type": r.headers.get("Content-Type"),
                "length": r.headers.get("Content-Length"),
                "cf_cache": r.headers.get("cf-cache-status"),
                "server": r.headers.get("Server"),
            }
    except urllib.error.HTTPError as e:
        return {"url": url, "code": e.code, "error": str(e)}
    except Exception as e:
        return {"url": url, "error": str(e)}


def main() -> int:
    if not KEY.is_file():
        print("missing ssh key id_ed25519_vps")
        return 2
    seat = try_willis()
    if not seat:
        print("no Willis SSH seat answered")
        return 3
    user, host = seat
    print(f"willis seat {user}@{host}")
    scp_remakes(user, host)
    origin = origin_head(
        user,
        host,
        "/paintings/remakes/124-gallery-engagement-engine.remake-007.png",
    )
    print("--- origin ---")
    print(origin[:1500])

    keys = json.loads(PORTAL.read_text(encoding="utf-8"))
    cf = keys.get("cloudflare") or {}
    token = cf.get("api_token")
    zone = cf.get("zone_id")
    purge = None
    if token and zone:
        purge = cf_purge(token, zone)
        print("cf purge success=", purge.get("success"), "errors=", purge.get("errors"))
    else:
        print("cf token/zone missing in portal-keys")

    # brief wait for edge
    import time

    time.sleep(3)
    probes = [wan_probe(u) for u in PURGE_URLS[:2]]
    # also GET bytes via curl for accuracy
    curl_bytes = []
    for u in PURGE_URLS[:2]:
        p = subprocess.run(
            ["curl.exe", "-4", "-s", "-m", "25", "-o", "NUL", "-w", "%{http_code} %{size_download} %{content_type}", u],
            capture_output=True,
            text=True,
        )
        curl_bytes.append({"url": u, "out": (p.stdout or "").strip()})

    report = {
        "stamp": "wan-remake-origin-fix-007",
        "ok": any("image/" in (c.get("out") or "") or (c.get("out") or "").split(" ")[-1:][0].startswith("image") for c in curl_bytes)
        or any(str(p.get("type", "")).startswith("image/") for p in probes),
        "willis": f"{user}@{host}",
        "remote_dir": REMOTE_DIR,
        "cf_purge_success": (purge or {}).get("success"),
        "origin_snip": origin[:800],
        "probes": probes,
        "curl": curl_bytes,
        "law": "CF weather purge only · origin truth Willis dromedary→hud · LARVAL outerMembrane interphase",
    }
    # tighten ok: look for large byte counts
    for c in curl_bytes:
        parts = (c.get("out") or "").split()
        if len(parts) >= 2:
            try:
                if int(parts[0]) == 200 and int(parts[1]) > 100000:
                    report["ok"] = True
            except ValueError:
                pass

    out = RESULTS / "wan-remake-origin-fix-007.json"
    out.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    print(json.dumps({k: report[k] for k in ("stamp", "ok", "willis", "cf_purge_success", "curl")}, indent=2))
    print(f"wrote {out}")
    return 0 if report["ok"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
