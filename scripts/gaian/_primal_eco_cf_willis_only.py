#!/usr/bin/env python3
"""Set primal.eco CF DNS origin to Willis only. Keep proxied=true (Origin CA cert).

Never prints the API token.
"""
from __future__ import annotations

import json
import urllib.error
import urllib.request
from pathlib import Path

WILLIS_A = "170.64.190.68"
WILLIS_AAAA = "2400:6180:10:200::fba2:a000"
DOMAIN = "primal.eco"
# Hostnames we manage for this cutover
NAMES = {DOMAIN, f"www.{DOMAIN}"}


def load_token() -> str:
    # Optional override (desk / CI) — never log this env
    import os

    env = (os.environ.get("CF_API_TOKEN") or "").strip()
    if env:
        return env
    ini = Path("/root/.secrets/cloudflare.ini")
    if ini.exists():
        for line in ini.read_text(encoding="utf-8", errors="replace").splitlines():
            if "api_token" in line and "=" in line:
                return line.split("=", 1)[1].strip()
    for p in Path("/opt/Gaia/runtime").glob("*.env"):
        for line in p.read_text(encoding="utf-8", errors="replace").splitlines():
            if line.startswith("CF_API_TOKEN="):
                return line.split("=", 1)[1].strip().strip("\"'")
    # Desk personal store (Windows nest)
    for cand in (
        Path.home() / "AppData/Local/Cursor/AgentStores/cursor_agent_stores/u230150301/files/portal-keys.json",
        Path("/home/eastgate/.local/state/cursor/agent-stores/cursor_agent_stores/u230150301/files/portal-keys.json"),
    ):
        if cand.exists():
            try:
                data = json.loads(cand.read_text(encoding="utf-8"))
                t = ((data.get("cloudflare") or {}).get("api_token") or "").strip()
                if t:
                    return t
            except Exception:
                pass
    raise SystemExit("NO_TOKEN")


def api(tok: str, method: str, path: str, body=None):
    data = None if body is None else json.dumps(body).encode()
    req = urllib.request.Request(
        "https://api.cloudflare.com/client/v4" + path,
        data=data,
        method=method,
        headers={"Authorization": f"Bearer {tok}", "Content-Type": "application/json"},
    )
    try:
        with urllib.request.urlopen(req, timeout=45) as r:
            return json.loads(r.read().decode())
    except urllib.error.HTTPError as e:
        return {"success": False, "http": e.code, "body": e.read().decode()[:600]}


def main():
    tok = load_token()
    # Account-scoped tokens often 401 on /user/tokens/verify but work on zones + account verify.
    aid = "5a7d7fef1355b283ad8b3a8a6582e291"
    v = api(tok, "GET", f"/accounts/{aid}/tokens/verify")
    status = (v.get("result") or {}).get("status") if isinstance(v.get("result"), dict) else None
    print("verify", v.get("success"), status or v.get("http"))
    if not v.get("success"):
        # Fall through to zone probe — still may work
        print("account_verify_soft_fail continuing")

    z = api(tok, "GET", f"/zones?name={DOMAIN}")
    if not z.get("success") or not z.get("result"):
        print("zone_fail", z)
        raise SystemExit(3)
    zid = z["result"][0]["id"]
    print("zone", DOMAIN, zid)

    recs = api(tok, "GET", f"/zones/{zid}/dns_records?per_page=100")
    if not recs.get("success"):
        print("list_fail", recs)
        raise SystemExit(4)

    before = []
    for r in recs["result"]:
        before.append(
            {
                "id": r["id"],
                "type": r["type"],
                "name": r["name"],
                "content": r.get("content"),
                "proxied": r.get("proxied"),
                "ttl": r.get("ttl"),
            }
        )
        print("BEFORE", r["type"], r["name"], "->", r.get("content"), "proxied=", r.get("proxied"))

    backup_candidates = [
        Path("/tmp/primal-eco-dns-before.json"),
        Path(__file__).resolve().parents[2] / "data" / "gut" / "primal-eco-dns-before.json",
        Path.cwd() / "primal-eco-dns-before.json",
    ]
    backup = None
    for cand in backup_candidates:
        try:
            cand.parent.mkdir(parents=True, exist_ok=True)
            cand.write_text(json.dumps(before, indent=2), encoding="utf-8")
            backup = cand
            break
        except OSError:
            continue
    print("backup", backup)

    # Desired: apex + www A → Willis (proxied), AAAA → Willis IPv6 (proxied). Delete other A/AAAA for those names.
    desired = [
        ("A", DOMAIN, WILLIS_A),
        ("A", f"www.{DOMAIN}", WILLIS_A),
        ("AAAA", DOMAIN, WILLIS_AAAA),
        ("AAAA", f"www.{DOMAIN}", WILLIS_AAAA),
    ]

    # Index existing by (type, name)
    by = {}
    for r in before:
        if r["name"] in NAMES and r["type"] in ("A", "AAAA"):
            by.setdefault((r["type"], r["name"]), []).append(r)

    for typ, name, content in desired:
        existing = by.get((typ, name), [])
        keep = None
        for e in existing:
            if e["content"] == content:
                keep = e
                break
        if keep is None and existing:
            # Retarget first sibling instead of proliferating records
            e0 = existing[0]
            out = api(
                tok,
                "PATCH",
                f"/zones/{zid}/dns_records/{e0['id']}",
                {"type": typ, "name": name, "content": content, "ttl": 1, "proxied": True},
            )
            print("PATCH", typ, name, content, "ok=", out.get("success"), out.get("errors") or out.get("http"))
            if out.get("success"):
                keep = {"id": e0["id"], "content": content}
            else:
                continue
        elif keep is None:
            body = {
                "type": typ,
                "name": name,
                "content": content,
                "ttl": 1,  # auto
                "proxied": True,
            }
            out = api(tok, "POST", f"/zones/{zid}/dns_records", body)
            print("CREATE", typ, name, content, "ok=", out.get("success"), out.get("errors") or out.get("http"))
            if out.get("success"):
                keep = {"id": out["result"]["id"], "content": content}
            else:
                continue
        else:
            # ensure proxied
            if keep.get("proxied") is not True:
                out = api(
                    tok,
                    "PATCH",
                    f"/zones/{zid}/dns_records/{keep['id']}",
                    {"proxied": True, "ttl": 1, "content": content},
                )
                print("PATCH_PROXY", typ, name, "ok=", out.get("success"))
            else:
                print("KEEP", typ, name, content)

        # delete siblings of same type/name with wrong content
        for e in existing:
            if e["id"] == keep["id"]:
                continue
            out = api(tok, "DELETE", f"/zones/{zid}/dns_records/{e['id']}")
            print("DELETE_FOSSIL", typ, name, e["content"], "ok=", out.get("success"))

    # purge
    purge = api(tok, "POST", f"/zones/{zid}/purge_cache", {"purge_everything": True})
    print("purge", purge.get("success"), purge.get("errors") or "")

    after = api(tok, "GET", f"/zones/{zid}/dns_records?per_page=100")
    print("--- AFTER ---")
    for r in after.get("result") or []:
        if r["name"] in NAMES or r["name"].endswith("." + DOMAIN):
            print(r["type"], r["name"], "->", r.get("content"), "proxied=", r.get("proxied"))


if __name__ == "__main__":
    main()
