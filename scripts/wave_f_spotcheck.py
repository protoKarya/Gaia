#!/usr/bin/env python3
"""Wave F public spot checks — titles, canonicals, shell-vs-content. Read-only."""
from __future__ import annotations

import re
import ssl
import urllib.error
import urllib.request

CTX = ssl.create_default_context()
UA = {"User-Agent": "GaiaWaveF-SpotCheck/1.0"}


def fetch(url: str, limit: int = 250_000) -> tuple[int | None, str, str, str]:
    req = urllib.request.Request(url, headers=UA)
    try:
        with urllib.request.urlopen(req, timeout=25, context=CTX) as r:
            body = r.read(limit).decode("utf-8", "replace")
            return r.status, r.geturl(), body, ""
    except urllib.error.HTTPError as e:
        body = e.read(limit).decode("utf-8", "replace") if e.fp else ""
        return e.code, url, body, str(e)
    except Exception as e:  # noqa: BLE001
        return None, url, "", f"{type(e).__name__}: {e}"


def strip_tags(s: str) -> str:
    return re.sub(r"<[^>]+>", "", s).strip()


def meta(body: str) -> dict[str, str | None]:
    title = re.search(r"<title[^>]*>(.*?)</title>", body, re.I | re.S)
    h1 = re.search(r"<h1[^>]*>(.*?)</h1>", body, re.I | re.S)
    canon = re.search(
        r'rel=["\']canonical["\'][^>]*href=["\']([^"\']+)', body, re.I
    ) or re.search(r'href=["\']([^"\']+)["\'][^>]*rel=["\']canonical["\']', body, re.I)
    # crude shell signals
    shell = any(
        x in body.lower()
        for x in ("id=\"hud-stage\"", "gaia-dissolve", "loading…", "loading...", "gut fallback")
    )
    return {
        "title": strip_tags(title.group(1))[:120] if title else None,
        "h1": strip_tags(h1.group(1))[:100] if h1 else None,
        "canonical": canon.group(1) if canon else None,
        "shellish": "yes" if shell else "no",
        "snippet": strip_tags(body)[:160].replace("\n", " "),
    }


URLS = [
    "https://primals.eco/",
    "https://hud.primals.eco/",
    "https://nestgate.io/",
    "https://sporeprint.primals.eco/",
    "https://hypothesis.primals.eco/",
    "https://tuebor.primals.eco/",
    "https://kevin.primals.eco/",
    "https://me.primals.eco/",
    "https://water.primals.eco/",
    "https://kenshi.primals.eco/",
    "https://detroit.primals.eco/",
    "https://hud.primals.eco/senses",
    "https://primals.eco/llms.txt",
    "https://primals.eco/admin",
    "https://primals.eco/.env",
    "https://primals.eco/footprint",
    "https://hud.primals.eco/footprint",
    "https://nestgate.io/play",
    "https://sporeprint.primals.eco/sitemap.xml",
    "https://hypothesis.primals.eco/sitemap.xml",
]


def main() -> None:
    for u in URLS:
        status, final, body, err = fetch(u)
        print("====", u)
        print(" status", status, "final", final)
        if err and not body:
            print(" err", err)
            continue
        if u.endswith((".txt", ".xml")):
            print(" bytes", len(body))
            print(" head", body[:200].replace("\n", " | "))
            continue
        m = meta(body)
        for k, v in m.items():
            print(f" {k}", v)


if __name__ == "__main__":
    main()
