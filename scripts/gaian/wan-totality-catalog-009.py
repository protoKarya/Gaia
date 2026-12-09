#!/usr/bin/env python3
"""WAN totality catalog — breadth/width/depth · pin to gut + HUD.
Uses portal CF keys + HTTP probes. Never prints secrets.
"""
from __future__ import annotations

import json
import re
import ssl
import time
import urllib.error
import urllib.parse
import urllib.request
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(r"N:\Gaia")
PORTAL = Path(
    r"C:\Users\mokke\AppData\Local\Cursor\AgentStores\cursor_agent_stores\u230150301\files\portal-keys.json"
)
OUT_GUT = ROOT / "data" / "gut" / "wan-totality-catalog.json"
OUT_HUD = ROOT / "infra" / "hud" / "site" / "public" / "data" / "wan-totality.json"
OUT_STAMP = ROOT / "data" / "gut" / "wan-totality-stats.json"
OUT_MD = ROOT / "wateringHole" / "handoffs" / "WAN_TOTALITY_CATALOG_2026-12-09.md"
RESULTS = ROOT / "gaia" / "sovereign-local" / "results" / "wan-totality-catalog-009.json"

UA = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 GaiaTotality/009"
)

# Core path sample per host — depth probe (not exhaustive crawl)
PROBE_PATHS = [
    "/",
    "/senses",
    "/pulse",
    "/api/senses/capability",
    "/api/pulse",
    "/footprint/",
    "/footprint/?view=orrery",
    "/play",
    "/atlas",
    "/rss",
    "/manifest.webmanifest",
    "/robots.txt",
    "/llms.txt",
    "/static/js/gaia-orrery.js",
]

# Known faces from mesh law / prior handoffs (seed; CF+dromedary expand)
SEED_HOSTS = [
    "primals.eco",
    "www.primals.eco",
    "hud.primals.eco",
    "senses.primals.eco",
    "water.primals.eco",
    "outer.primals.eco",
    "footprint.primals.eco",
    "ai.primals.eco",
    "gaia.primals.eco",
    "kevin.primals.eco",
    "detroit.primals.eco",
    "tuebor.primals.eco",
    "library.primals.eco",
    "nestgate.io",
    "www.nestgate.io",
    "primal.eco",
]


def cf_api(token: str, method: str, path: str, body=None):
    data = None if body is None else json.dumps(body).encode()
    req = urllib.request.Request(
        f"https://api.cloudflare.com/client/v4{path}",
        data=data,
        method=method,
        headers={
            "Authorization": f"Bearer {token}",
            "Content-Type": "application/json",
            "User-Agent": UA,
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
            j = {"raw": raw[:300]}
        return e.code, j


def load_dromedary_hosts() -> list[str]:
    hosts: set[str] = set()
    # eastGate copy via prior SCP path if present locally
    candidates = [
        ROOT / "runtime" / "dromedary.eastgate.toml",
        ROOT / "runtime" / "dromedary.toml",
        ROOT / "runtime" / "dromedary.vps.toml",
        ROOT / "primals" / "dromedary" / "dromedary.toml",
    ]
    seed = ROOT / "data" / "gut" / "dromedary-hosts-seed.txt"
    if seed.exists():
        hosts.update(
            ln.strip().lower()
            for ln in seed.read_text(encoding="utf-8").splitlines()
            if ln.strip() and not ln.strip().startswith("#")
        )
    for p in candidates:
        if not p.exists():
            continue
        t = p.read_text(encoding="utf-8", errors="replace")
        for m in re.finditer(r"hostnames\s*=\s*\[(.*?)\]", t, re.S):
            hosts.update(re.findall(r'"([^"]+)"', m.group(1)))
    # gut / seo seeds
    for rel in (
        "data/seo.json",
        "data/gut/head-totality.json",
        "data/gut/larval-stage.json",
        "data/gut/outer-layers-sovereign.json",
        "address-book.json",
    ):
        p = ROOT / rel
        if not p.exists():
            continue
        try:
            raw = p.read_text(encoding="utf-8", errors="replace")
            hosts.update(re.findall(r"https?://([a-zA-Z0-9._-]+\.(?:primals\.eco|primal\.eco|nestgate\.io))", raw))
            hosts.update(re.findall(r'"([a-zA-Z0-9._-]+\.(?:primals\.eco|primal\.eco|nestgate\.io))"', raw))
        except Exception:
            pass
    hosts.update(SEED_HOSTS)
    return sorted(h.lower().rstrip(".") for h in hosts if h and "*" not in h)


def probe(url: str) -> dict:
    t0 = time.time()
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": UA,
            "Accept": "*/*",
            "Cache-Control": "no-cache",
        },
        method="GET",
    )
    ctx = ssl.create_default_context()
    try:
        with urllib.request.urlopen(req, timeout=12, context=ctx) as r:
            body = r.read(65536)
            text = body.decode("utf-8", "replace")
            ctype = (r.headers.get("Content-Type") or "").split(";")[0].strip().lower()
            title = None
            m = re.search(r"<title[^>]*>(.*?)</title>", text, re.I | re.S)
            if m:
                title = re.sub(r"\s+", " ", m.group(1)).strip()[:120]
            kind = "html" if "html" in ctype or text.lstrip().startswith("<!") else (
                "json" if "json" in ctype or text.lstrip().startswith("{") else (
                    "js" if "javascript" in ctype or url.endswith(".js") else (
                        "text" if "text" in ctype else "bin"
                    )
                )
            )
            return {
                "url": url,
                "ok": True,
                "status": r.status,
                "ms": int((time.time() - t0) * 1000),
                "bytes": len(body),
                "ctype": ctype or None,
                "kind": kind,
                "title": title,
                "cf_cache": r.headers.get("CF-Cache-Status"),
                "server": r.headers.get("Server"),
            }
    except urllib.error.HTTPError as e:
        return {
            "url": url,
            "ok": False,
            "status": e.code,
            "ms": int((time.time() - t0) * 1000),
            "bytes": 0,
            "ctype": None,
            "kind": "http_error",
            "title": None,
            "cf_cache": None,
            "server": None,
            "error": str(e.code),
        }
    except Exception as e:
        return {
            "url": url,
            "ok": False,
            "status": 0,
            "ms": int((time.time() - t0) * 1000),
            "bytes": 0,
            "ctype": None,
            "kind": "fail",
            "title": None,
            "cf_cache": None,
            "server": None,
            "error": type(e).__name__,
        }


def main() -> int:
    now = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    keys = json.loads(PORTAL.read_text(encoding="utf-8"))
    cf = keys.get("cloudflare") or {}
    token = (cf.get("api_token") or "").strip()

    dns_by_zone: dict[str, list[dict]] = {}
    all_dns_hosts: set[str] = set()
    if token:
        _, zones = cf_api(token, "GET", "/zones?per_page=50")
        for z in (zones or {}).get("result") or []:
            zid, zname = z.get("id"), z.get("name")
            if not zid:
                continue
            _, dns = cf_api(token, "GET", f"/zones/{zid}/dns_records?per_page=200")
            rows = []
            for rec in (dns or {}).get("result") or []:
                name = (rec.get("name") or "").lower()
                if name.startswith("*"):
                    continue
                rows.append(
                    {
                        "name": name,
                        "type": rec.get("type"),
                        "content": rec.get("content"),
                        "proxied": rec.get("proxied"),
                    }
                )
                if rec.get("type") in {"A", "AAAA", "CNAME"}:
                    all_dns_hosts.add(name)
            dns_by_zone[zname] = rows

    dromedary = load_dromedary_hosts()
    # Prefer probing: union of SEED + dromedary + CF A/CNAME apex-ish names
    probe_hosts = sorted(set(dromedary) | set(SEED_HOSTS) | {h for h in all_dns_hosts if h.count(".") <= 3})
    # Cap runaway DNS explosion — keep faces that look like site mouths
    face_re = re.compile(
        r"^(?:www\.)?(?:[a-z0-9-]+\.)?(?:primals\.eco|primal\.eco|nestgate\.io)$"
    )
    probe_hosts = [h for h in probe_hosts if face_re.match(h)]
    # Always include interesting CF names even if deeper
    for h in sorted(all_dns_hosts):
        if any(
            h.startswith(p)
            for p in (
                "hud.",
                "water.",
                "outer.",
                "footprint.",
                "ai.",
                "gaia.",
                "kevin.",
                "detroit.",
                "tuebor.",
                "library.",
                "senses.",
                "relay.",
            )
        ):
            if "*" not in h:
                probe_hosts.append(h)
    probe_hosts = sorted(set(probe_hosts))

    jobs = []
    for host in probe_hosts:
        for path in PROBE_PATHS:
            # skip silly combos
            if path.startswith("/footprint") and "footprint" not in host and host not in {
                "hud.primals.eco",
                "primals.eco",
                "www.primals.eco",
            }:
                continue
            if path == "/play" and "nestgate" not in host and host not in {"hud.primals.eco"}:
                continue
            jobs.append(f"https://{host}{path}")

    results: list[dict] = []
    with ThreadPoolExecutor(max_workers=24) as ex:
        futs = {ex.submit(probe, u): u for u in jobs}
        for fut in as_completed(futs):
            results.append(fut.result())

    by_host: dict[str, list[dict]] = defaultdict(list)
    for r in results:
        host = urllib.parse.urlparse(r["url"]).hostname or "?"
        by_host[host].append(r)

    sites = []
    live_hosts = 0
    total_ok_pages = 0
    kinds = defaultdict(int)
    for host in sorted(by_host):
        pages = sorted(by_host[host], key=lambda x: x["url"])
        ok_pages = [p for p in pages if p.get("ok") and p.get("status") == 200]
        if ok_pages:
            live_hosts += 1
        total_ok_pages += len(ok_pages)
        for p in ok_pages:
            kinds[p.get("kind") or "other"] += 1
        # breadth = distinct path prefixes that answered
        paths = sorted({urllib.parse.urlparse(p["url"]).path or "/" for p in ok_pages})
        sites.append(
            {
                "host": host,
                "live": bool(ok_pages),
                "ok_pages": len(ok_pages),
                "probed": len(pages),
                "paths": paths,
                "titles": sorted({p["title"] for p in ok_pages if p.get("title")}),
                "pages": pages,
            }
        )

    # Breadth / width / depth metrics
    zones = list(dns_by_zone.keys())
    dns_record_count = sum(len(v) for v in dns_by_zone.values())
    stats = {
        "id": "wan-totality-stats",
        "ts": now,
        "law": "WAN totality · CF weather · Willis/eastGate mouths · LARVAL interphase",
        "breadth": {
            "zones": len(zones),
            "zone_names": zones,
            "dns_records": dns_record_count,
            "dns_hosts": len(all_dns_hosts),
            "dromedary_hosts": len(dromedary),
            "probed_hosts": len(probe_hosts),
            "live_hosts": live_hosts,
        },
        "width": {
            "probe_paths_per_host": len(PROBE_PATHS),
            "total_probes": len(jobs),
            "ok_pages": total_ok_pages,
            "fail_or_non200": len(jobs) - total_ok_pages,
            "content_kinds": dict(kinds),
        },
        "depth": {
            "note": "Sampled path lattice — not full spider. Depth = answered path diversity + titles.",
            "avg_ok_paths_per_live_host": round(total_ok_pages / live_hosts, 2) if live_hosts else 0,
            "max_ok_paths": max((s["ok_pages"] for s in sites), default=0),
            "deepest_hosts": sorted(
                (
                    {"host": s["host"], "ok_pages": s["ok_pages"], "paths": s["paths"]}
                    for s in sites
                    if s["live"]
                ),
                key=lambda x: -x["ok_pages"],
            )[:12],
        },
        "faces": {
            "hud": "https://hud.primals.eco/senses",
            "body": "https://nestgate.io/",
            "land": "https://primals.eco/",
            "water": "https://water.primals.eco/",
            "outer": "https://outer.primals.eco/",
            "gis": "https://footprint.primals.eco/footprint/",
            "ai": "https://ai.primals.eco/v1",
        },
    }

    catalog = {
        "id": "wan-totality-catalog",
        "ts": now,
        "stage": "TOTALITY",
        "law": "catalogue ALL WAN mouths · pin stats to HUD + local gut · CF=weather",
        "stats": stats,
        "dromedary_hosts": dromedary,
        "dns_by_zone": {
            z: [
                {k: r[k] for k in ("name", "type", "content", "proxied")}
                for r in rows
                if r.get("type") in {"A", "AAAA", "CNAME"}
            ]
            for z, rows in dns_by_zone.items()
        },
        "sites": [
            {
                "host": s["host"],
                "live": s["live"],
                "ok_pages": s["ok_pages"],
                "probed": s["probed"],
                "paths": s["paths"],
                "titles": s["titles"],
            }
            for s in sites
        ],
        "pages": results,
    }

    for path in (OUT_GUT, OUT_HUD, OUT_STAMP, RESULTS):
        path.parent.mkdir(parents=True, exist_ok=True)

    OUT_GUT.write_text(json.dumps(catalog, indent=2), encoding="utf-8")
    OUT_STAMP.write_text(json.dumps(stats, indent=2), encoding="utf-8")
    # HUD pin — compact
    hud_pin = {
        "id": "wan-totality",
        "ts": now,
        "breadth_live_hosts": live_hosts,
        "breadth_dns_hosts": len(all_dns_hosts),
        "breadth_zones": len(zones),
        "width_ok_pages": total_ok_pages,
        "width_probes": len(jobs),
        "depth_avg_paths": stats["depth"]["avg_ok_paths_per_live_host"],
        "depth_max_paths": stats["depth"]["max_ok_paths"],
        "faces": stats["faces"],
        "top": stats["depth"]["deepest_hosts"][:8],
        "source": "data/gut/wan-totality-catalog.json",
    }
    OUT_HUD.write_text(json.dumps(hud_pin, indent=2), encoding="utf-8")
    # also pin under data/ for HUD static servers that serve /data/
    (ROOT / "data" / "wan-totality.json").parent.mkdir(parents=True, exist_ok=True)
    (ROOT / "data" / "wan-totality.json").write_text(json.dumps(hud_pin, indent=2), encoding="utf-8")
    (ROOT / "infra" / "hud" / "site" / "public" / "data" / "wan-totality-stats.json").write_text(
        json.dumps(stats, indent=2), encoding="utf-8"
    )
    RESULTS.write_text(json.dumps({"ok": True, "stats": stats, "sites_n": len(sites)}, indent=2), encoding="utf-8")

    # Markdown handoff
    lines = [
        f"# WAN Totality Catalog · {now[:10]}",
        "",
        "## Stats pinned",
        "",
        f"- **Breadth:** {live_hosts} live hosts / {len(probe_hosts)} probed · {len(all_dns_hosts)} DNS names · {len(zones)} zones",
        f"- **Width:** {total_ok_pages} OK pages / {len(jobs)} probes · kinds={dict(kinds)}",
        f"- **Depth:** avg {stats['depth']['avg_ok_paths_per_live_host']} OK paths/live host · max {stats['depth']['max_ok_paths']}",
        "",
        "## Artifacts",
        "",
        "- `data/gut/wan-totality-catalog.json` — full catalog",
        "- `data/gut/wan-totality-stats.json` — B/W/D stats",
        "- `infra/hud/site/public/data/wan-totality.json` — HUD pin",
        "- `data/wan-totality.json` — local pin twin",
        "",
        "## Deepest live hosts",
        "",
    ]
    for h in stats["depth"]["deepest_hosts"]:
        lines.append(f"- `{h['host']}` · {h['ok_pages']} paths · {', '.join(h['paths'][:8])}")
    lines += ["", "## All live hosts", ""]
    for s in sites:
        if s["live"]:
            lines.append(f"- `{s['host']}` · {s['ok_pages']}/{s['probed']} · titles={s['titles'][:2]}")
    OUT_MD.write_text("\n".join(lines) + "\n", encoding="utf-8")

    print(json.dumps(hud_pin, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
