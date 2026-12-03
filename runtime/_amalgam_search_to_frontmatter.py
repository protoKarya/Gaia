#!/usr/bin/env python3
"""Search a TARGET across plasmids/dumps, amalgamate hits, migrate to Zola +++ frontMatter.

Usage:
  python runtime/_amalgam_search_to_frontmatter.py LOVELL
  python runtime/_amalgam_search_to_frontmatter.py LOVELL --write
"""
from __future__ import annotations

import argparse
import json
import re
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SCAN_ROOTS = [
    ROOT / "plasmids",
]
MAX_BYTES = 2_000_000
OUT_DIR = ROOT / "sporePrint" / "content" / "science"
CATALOG = ROOT / "data" / "gut" / "amalgam-frontmatter-targets.json"


def iter_files():
    for base in SCAN_ROOTS:
        if not base.exists():
            continue
        for p in base.rglob("*"):
            if not p.is_file():
                continue
            if p.suffix.lower() not in {".json", ".md", ".txt", ".html"}:
                continue
            if any(x in p.parts for x in (".git", "node_modules", "target")):
                continue
            try:
                if p.stat().st_size > MAX_BYTES:
                    continue
            except OSError:
                continue
            yield p


def read_text(p: Path) -> str:
    try:
        raw = p.read_text(encoding="utf-8-sig", errors="replace")
        if p.suffix.lower() == ".json":
            j = json.loads(raw)
            if isinstance(j, dict):
                for k in ("fullText", "text", "extract", "body", "content"):
                    if isinstance(j.get(k), str) and len(j[k]) > 40:
                        return j[k]
                return json.dumps(j, ensure_ascii=False)
            return json.dumps(j, ensure_ascii=False)
        return raw
    except Exception:
        return ""


def slugify(s: str) -> str:
    s = re.sub(r"[^a-zA-Z0-9]+", "-", s.strip().lower()).strip("-")
    return s[:72] or "target"


def _norm(s: str) -> str:
    return re.sub(r"\s+", " ", s).strip(" .;")


def bibliography_block(text: str, needle: str) -> list[str]:
    """Pull short bibliography-ish cite snippets that mention the target.

    Plasmid fullText is often one long paragraph — do not rely on newlines.
    Prefer Author, Name (YYYY)...ISBN windows; also [n] See Target YYYY, p. N.
    """
    out: list[str] = []
    n = re.escape(needle)
    patterns = [
        # full bib: Lovell, Julia (2006). Title ... ISBN ...
        rf"(?i){n}\s*,\s*[A-Z][a-zA-Z.\- ]{{1,40}}\(\d{{4}}\)\.?.{{0,160}}ISBN\s*[\d\-Xx]{{10,17}}",
        # footnote: [19] Lovell 2006 , p. 15
        rf"(?i)\[\d+\]\s*(?:See\s+)?{n}\s+\d{{4}}\s*,?\s*p{{1,2}}\.?\s*[\d\-–]+",
        # compact: See Lovell 2006, p. 25
        rf"(?i)See\s+{n}\s+\d{{4}}\s*,?\s*p{{1,2}}\.?\s*[\d\-–]+",
    ]
    for pat in patterns:
        for m in re.finditer(pat, text):
            clean = _norm(m.group(0))
            if 16 <= len(clean) <= 280 and clean not in out:
                out.append(clean)
            if len(out) >= 8:
                return out
    # fallback: short line scan (for real markdown dumps)
    for line in text.splitlines():
        if needle.lower() not in line.lower():
            continue
        clean = _norm(line)
        if len(clean) < 24 or len(clean) > 280:
            continue
        if not (
            "ISBN" in clean
            or re.search(r"\(\d{4}\)", clean)
            or re.search(r"\bp\.?\s*\d", clean, flags=re.I)
        ):
            continue
        if clean not in out:
            out.append(clean)
        if len(out) >= 8:
            break
    return out


def contexts(text: str, needle: str, window: int = 90) -> list[str]:
    """Tight cite windows around the needle — prefer footnote/bib neighborhoods."""
    out: list[str] = []
    for m in re.finditer(re.escape(needle), text, flags=re.I):
        a = max(0, m.start() - window)
        b = min(len(text), m.end() + window)
        # snap outward to nearby bracket/cite edges when present
        left = text[a:m.start()]
        br = left.rfind("[")
        if br >= 0 and (m.start() - a - br) < 40:
            a = a + br
        snip = _norm(text[a:b])
        # drop junk-heavy windows (URLs, archive noise)
        if snip.count("http") > 1 or "Archived from the original" in snip:
            # still keep if it has a page cite
            if not re.search(r"\bp\.?\s*\d", snip, flags=re.I):
                continue
        if len(snip) > 220:
            snip = snip[:217] + "…"
        if snip and snip not in out:
            out.append(snip)
        if len(out) >= 8:
            break
    return out


def amalgamate(target: str) -> dict:
    needle = target.strip()
    hits = []
    for p in iter_files():
        text = read_text(p)
        if not text or needle.lower() not in text.lower():
            continue
        hits.append(
            {
                "path": str(p.relative_to(ROOT)).replace("\\", "/"),
                "bytes": len(text),
                "count": len(re.findall(re.escape(needle), text, flags=re.I)),
                "contexts": contexts(text, needle),
                "bib": bibliography_block(text, needle),
            }
        )
    hits.sort(key=lambda h: -h["count"])
    return {
        "ts": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "type": "AMALGAM-FRONTMATTER-TARGET",
        "target": needle,
        "law": "search dump → amalgamate cites → migrate living md with +++ frontMatter · UPPER/HUD catch stays separate",
        "hits": hits,
        "hit_n": len(hits),
    }


def render_md(report: dict) -> str:
    target = report["target"]
    title = f"{target} · amalgamated cite trail"
    desc = f"Search-amalgam of {target} from plasmids/dumps, migrated to Zola frontMatter for living sporePrint science."
    bib = []
    ctx = []
    for h in report["hits"]:
        for b in h.get("bib") or []:
            if b not in bib:
                bib.append(b)
        for c in h.get("contexts") or []:
            if c not in ctx:
                ctx.append(c)
    sources = "\n".join(f"- `{h['path']}` · hits={h['count']}" for h in report["hits"][:20]) or "- (none)"
    # de-dupe near-identical footnotes (e.g. See X vs [14] See X)
    deduped: list[str] = []
    for b in bib:
        key = re.sub(r"^\[\d+\]\s*", "", b, flags=re.I).lower()
        if any(key in re.sub(r"^\[\d+\]\s*", "", x, flags=re.I).lower() for x in deduped):
            continue
        deduped.append(b)
    bib = deduped
    # light italicize full Author, Name (YYYY). Title … ISBN entries
    bib_fmt = []
    for b in bib[:12]:
        m = re.match(r"^(.+?\(\d{4}\)\.\s+)(.+?)(\.\s+(?:.+?,\s+)?.+?ISBN\s*[\d\-Xx]+)$", b)
        if m:
            bib_fmt.append(f"- {m.group(1)}*{m.group(2).rstrip(' .')}*{m.group(3)}")
        else:
            bib_fmt.append(f"- {b}")
    bib_md = "\n".join(bib_fmt) or f"- (no ISBN/year lines for {target})"
    ctx_md = "\n\n".join(f"> {c}" for c in ctx[:8]) or f"> No contexts for {target}."
    return f"""+++
title = "{title}"
description = "{desc}"
+++

## FAMILY · sporePrint science

Search target **{target}**. Amalgamated from plasmids/dumps, migrated into living frontMatter so Pages/Zola can eat it.

Siblings: [science](@/science/_index.md) · [thesis](@/thesis/_index.md) · [hypothesis](@/hypothesis/_index.md). Back into HUD: [hud.primals.eco/senses#mesh](https://hud.primals.eco/senses#mesh).

## Why this page

Dumps cite. Living organs need `+++` doors. This page is the CATCH from raw search → written spore.

## Bibliography · amalgam

{bib_md}

## Context windows

{ctx_md}

## Source dumps

{sources}

## Law

1. Search the target (`python runtime/_amalgam_search_to_frontmatter.py {target} --write`).
2. Amalgamate cite trails (no fossil force-push).
3. Migrate to frontMatter so UPPER github.io / gaia-hud can serve it.
"""


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("target", help="search needle, e.g. LOVELL")
    ap.add_argument("--write", action="store_true", help="write md + catalog")
    args = ap.parse_args()
    report = amalgamate(args.target)
    print("target", report["target"], "hit_n", report["hit_n"])
    for h in report["hits"][:12]:
        print(f"  {h['count']:3} {h['path']}")
    if not args.write:
        print("dry-run · pass --write to migrate")
        return
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    slug = slugify(args.target)
    out = OUT_DIR / f"{slug}-amalgam.md"
    out.write_text(render_md(report), encoding="utf-8")
    print("wrote", out.relative_to(ROOT))
    # merge into catalog
    cat = {"targets": []}
    if CATALOG.exists():
        try:
            cat = json.loads(CATALOG.read_text(encoding="utf-8"))
        except Exception:
            pass
    targets = [t for t in (cat.get("targets") or []) if t.get("target", "").lower() != args.target.lower()]
    targets.insert(
        0,
        {
            "target": report["target"],
            "ts": report["ts"],
            "hit_n": report["hit_n"],
            "page": f"https://protokarya.github.io/sporePrint/science/{slug}-amalgam/",
            "src": str(out.relative_to(ROOT)).replace("\\", "/"),
        },
    )
    cat = {
        "ts": report["ts"],
        "type": "AMALGAM-FRONTMATTER-TARGETS",
        "law": report["law"],
        "targets": targets,
    }
    CATALOG.parent.mkdir(parents=True, exist_ok=True)
    CATALOG.write_text(json.dumps(cat, indent=2) + "\n", encoding="utf-8")
    static = ROOT / "static" / "amalgam-frontmatter-targets.json"
    static.parent.mkdir(parents=True, exist_ok=True)
    static.write_text(json.dumps(cat, indent=2) + "\n", encoding="utf-8")
    print("catalog", CATALOG.relative_to(ROOT))


if __name__ == "__main__":
    main()
