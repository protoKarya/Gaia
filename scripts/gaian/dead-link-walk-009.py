"""Fast crown + face dead-link walk. Fixed seed list + 1-hop github.io only."""
from __future__ import annotations

import json
import re
import ssl
import time
import urllib.error
import urllib.request
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor, as_completed
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlparse

ROOT = Path(r"N:\Gaia")
OUT = ROOT / "gaia" / "sovereign-local" / "results" / "dead-link-walk-009.json"
GUT = ROOT / "data" / "gut" / "dead-link-walk.json"
HUD = ROOT / "infra" / "hud" / "site" / "public" / "data" / "dead-link-walk.json"
HANDOFF = ROOT / "wateringHole" / "handoffs" / "DEAD_LINK_REDOX_WALK_2026-12-09.md"

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
CTX = ssl.create_default_context()
TIMEOUT = 12

SEEDS = [
    "https://protokarya.github.io/sporePrint/",
    "https://protokarya.github.io/sporePrint/cogen/",
    "https://protokarya.github.io/sporePrint/cogen/null-is-bang/",
    "https://protokarya.github.io/sporePrint/cogen/the-key-is-the-equals/",
    "https://protokarya.github.io/sporePrint/cogen/accumulation-not-growth/",
    "https://protokarya.github.io/sporePrint/cogen/time-is-local/",
    "https://protokarya.github.io/sporePrint/cogen/three-nested-membranes/",
    "https://protokarya.github.io/sporePrint/cogen/declaration-protocol/",
    "https://protokarya.github.io/sporePrint/cogen/p-np-modalities/",
    "https://protokarya.github.io/sporePrint/cogen/epitope-sort-compression/",
    "https://protokarya.github.io/sporePrint/cogen/hud-gaia-reform/",
    "https://protokarya.github.io/sporePrint/science/",
    "https://protokarya.github.io/sporePrint/springs/",
    "https://protokarya.github.io/sporePrint/springs/hotspring/",
    "https://protokarya.github.io/sporePrint/primals/",
    "https://protokarya.github.io/sporePrint/primals/barracuda/",
    "https://protokarya.github.io/sporePrint/thesis/",
    "https://protokarya.github.io/sporePrint/guidestone/",
    "https://protokarya.github.io/sporePrint/vision/thermal-sovereignty-building/",
    "https://protokarya.github.io/sporePrint/architecture/",
    "https://ecoprimals.github.io/",
    "https://ecoprimals.github.io/nestgate.io",
    "https://ecoprimals.github.io/nestgate.io/",
    "https://defenddetroit.github.io/publicRecord/",
    "https://defenddetroit.github.io/publicRecord/maze-honeypots.json",
    "https://sporeprint.primals.eco/",
    "https://sporeprint.primals.eco/hypothesis/",
    "https://sporeprint.primals.eco/cogen/",
    "https://nestgate.io/",
    "https://primals.eco/",
    "https://kevin.primals.eco/",
    "https://gaia.primals.eco/",
    "https://detroit.primals.eco/",
    "https://tuebor.primals.eco/",
    "https://library.primals.eco/",
    "https://water.primals.eco/",
    "https://outer.primals.eco/",
    "https://ai.primals.eco/v1/models",
    "https://footprint.primals.eco/footprint/",
    "https://hud.primals.eco/",
    "https://hud.primals.eco/api/shape-totality",
    "https://nestgate.io/api/shape-totality",
    "https://nestgate.io/api/wan-totality",
    "https://nestgate.io/play",
    "https://github.com/defendDetroit/publicRecord",
    "https://github.com/protoKarya/Gaia",
]

# hard-coded crown URLs from active petals
CODE_SCAN = [
    ROOT / "static" / "js" / "redox" / "emitted",
    ROOT / "static" / "js" / "redox" / "hud-aperture-cross.js",
    ROOT / "static" / "js" / "redox" / "hud-cogen-reform.js",
    ROOT / "static" / "js" / "redox" / "hud-crosswire-faces.js",
    ROOT / "static" / "nestgate.html",
    ROOT / "primals" / "gaia-hud-rs" / "src" / "living_shells.rs",
    ROOT / "static" / "js" / "redox" / "emitted" / "epitope-sort.js",
    ROOT / "static" / "js" / "redox" / "emitted" / "tube-feet.js",
]
HREF_RE = re.compile(r"""https?://[^\s"'<>)\\]+""")


class LinkParser(HTMLParser):
    def __init__(self, base: str):
        super().__init__()
        self.base = base
        self.hrefs: list[str] = []

    def handle_starttag(self, tag, attrs):
        if tag != "a":
            return
        d = dict(attrs)
        href = d.get("href")
        if href:
            self.hrefs.append(urljoin(self.base, href.strip()))


def normalize(u: str) -> str:
    u = (u or "").strip().rstrip(").,;'\"")
    u = u.split("#", 1)[0]
    # Bare org-root crown paths → project Pages base (same rewrite chrome-wire applies)
    m = re.match(
        r"^https://protokarya\.github\.io/(springs|science|thesis|primals|guidestone|certification)(/.*)?$",
        u,
        re.I,
    )
    if m:
        return f"https://protokarya.github.io/sporePrint/{m.group(1)}{m.group(2) or '/'}"
    return u


def harvest_code() -> list[str]:
    found: set[str] = set()
    files: list[Path] = []
    for p in CODE_SCAN:
        if p.is_file():
            files.append(p)
        elif p.is_dir():
            files.extend(p.glob("*.js"))
    for p in files:
        try:
            text = p.read_text(encoding="utf-8", errors="ignore")
        except Exception:
            continue
        for m in HREF_RE.findall(text):
            u = normalize(m)
            h = urlparse(u).hostname or ""
            if h.endswith("github.io") or "sporeprint" in h or "publicrecord" in u.lower():
                found.add(u)
    return sorted(found)


def fetch(url: str) -> dict:
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "*/*"})
    t0 = time.time()
    try:
        with urllib.request.urlopen(req, context=CTX, timeout=TIMEOUT) as r:
            body = r.read(1_500_000)
            ct = (r.headers.get("Content-Type") or "").split(";")[0].strip().lower()
            text = body.decode("utf-8", "replace") if ("html" in ct or "json" in ct or "text" in ct or not ct) else ""
            return {
                "url": url,
                "ok": True,
                "status": int(r.status),
                "final": r.geturl(),
                "ct": ct,
                "bytes": len(body),
                "ms": int((time.time() - t0) * 1000),
                "body": text,
            }
    except urllib.error.HTTPError as e:
        return {
            "url": url,
            "ok": False,
            "status": int(e.code),
            "final": url,
            "ct": "",
            "bytes": 0,
            "ms": int((time.time() - t0) * 1000),
            "body": "",
            "err": str(e.reason),
        }
    except Exception as e:
        return {
            "url": url,
            "ok": False,
            "status": 0,
            "final": url,
            "ct": "",
            "bytes": 0,
            "ms": int((time.time() - t0) * 1000),
            "body": "",
            "err": str(e)[:180],
        }


def same_crown(url: str) -> bool:
    h = urlparse(url).hostname or ""
    return h.endswith("github.io") or "sporeprint" in h


def main() -> int:
    seeds = list(dict.fromkeys(SEEDS + harvest_code()))
    print(f"seeds={len(seeds)}", flush=True)
    probed: dict[str, dict] = {}
    hop2: list[str] = []

    def run_batch(urls: list[str]) -> None:
        with ThreadPoolExecutor(max_workers=12) as ex:
            futs = {ex.submit(fetch, u): u for u in urls}
            for fut in as_completed(futs):
                hit = fut.result()
                url = hit["url"]
                probed[url] = {k: hit[k] for k in hit if k != "body"}
                st = hit.get("status")
                mark = "OK" if hit.get("ok") else "DEAD"
                print(f"{mark} {st} {url}", flush=True)
                if hit.get("ok") and "html" in (hit.get("ct") or "") and same_crown(url):
                    p = LinkParser(hit.get("final") or url)
                    try:
                        p.feed(hit.get("body") or "")
                    except Exception:
                        pass
                    for href in p.hrefs:
                        n = normalize(href)
                        if same_crown(n) and n not in probed and n not in hop2 and n not in urls:
                            hop2.append(n)

    run_batch(seeds)
    # one hop only, cap
    hop2 = hop2[:80]
    print(f"hop2={len(hop2)}", flush=True)
    run_batch([u for u in hop2 if u not in probed])

    dead = [v for v in probed.values() if (not v.get("ok")) or int(v.get("status") or 0) >= 400]
    by_host: dict[str, dict] = defaultdict(lambda: {"ok": 0, "dead": 0, "dead_urls": []})
    for v in probed.values():
        h = urlparse(v["url"]).hostname or "?"
        if (not v.get("ok")) or int(v.get("status") or 0) >= 400:
            by_host[h]["dead"] += 1
            by_host[h]["dead_urls"].append({"url": v["url"], "status": v.get("status"), "err": v.get("err")})
        else:
            by_host[h]["ok"] += 1

    report = {
        "id": "dead-link-walk",
        "ts": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "law": "CROWN github.io + faces · walk 404/dead · redox redirects or retire",
        "probed": len(probed),
        "dead_n": len(dead),
        "dead": sorted(dead, key=lambda x: (x.get("status") or 0, x.get("url") or "")),
        "by_host": {k: dict(v) for k, v in sorted(by_host.items())},
        "seeds_n": len(seeds),
        "hop2_n": len(hop2),
    }

    for path in (OUT, GUT):
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(json.dumps(report, indent=2), encoding="utf-8")
    HUD.parent.mkdir(parents=True, exist_ok=True)
    HUD.write_text(
        json.dumps(
            {
                "id": "dead-link-walk",
                "ts": report["ts"],
                "probed": report["probed"],
                "dead_n": report["dead_n"],
                "dead": [{"url": d["url"], "status": d.get("status"), "err": d.get("err")} for d in report["dead"][:100]],
            },
            indent=2,
        ),
        encoding="utf-8",
    )

    lines = [
        "# Dead-link walk · crown + faces · 2026-12-09",
        "",
        f"Probed **{report['probed']}** · dead **{report['dead_n']}**",
        "",
        "## Dead",
        "",
    ]
    for d in report["dead"]:
        lines.append(f"- `{d.get('status')}` {d.get('url')}{((' · ' + d['err']) if d.get('err') else '')}")
    lines += ["", "## By host", ""]
    for h, st in report["by_host"].items():
        lines.append(f"- **{h}** ok={st['ok']} dead={st['dead']}")
    lines += ["", "Artifacts: `data/gut/dead-link-walk.json` · HUD `data/dead-link-walk.json`", ""]
    HANDOFF.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(json.dumps({"probed": report["probed"], "dead_n": report["dead_n"]}, indent=2), flush=True)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
