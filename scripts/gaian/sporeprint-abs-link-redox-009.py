"""Redox sporePrint markdown root-absolute links → Zola @/ internals (dual-home safe).

github.io project base = /sporePrint · sovereign sporeprint.primals.eco base = /
Absolute /science/ works on sovereign, 404s on Pages. @/ resolves via base_url both places.
"""
from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(r"N:\Gaia\sporePrint\content")
# root path prefix → content dir relative to content/
SECTIONS = {
    "science": "science",
    "thesis": "thesis",
    "guidestone": "guidestone",
    "primals": "primals",
    "springs": "springs",
    "certification": "certification",
    "philosophy": "philosophy",
    "foundation": "foundation",
    "lab": "lab",
    "architecture": "architecture",
    "cogen": "cogen",
    "hypothesis": "hypothesis",
    "methodology": "methodology",
    "products": "products",
    "technical": "technical",
    "backstory": "backstory",
    "outreach": "outreach",
    "site-map": "site-map",
}

# ](/science/foo/) or ](/science/)
LINK_RE = re.compile(r"\]\((/(?:%s)(?:/[^)\s#]*)?)\)" % "|".join(SECTIONS.keys()))


def resolve_at(path: str) -> str | None:
    """'/science/01-anderson-qs/' → '@/science/01_anderson_qs.md' or section _index."""
    path = path.split("#", 1)[0].rstrip("/")
    parts = [p for p in path.split("/") if p]
    if not parts:
        return None
    sec = parts[0]
    if sec not in SECTIONS:
        return None
    base = ROOT / SECTIONS[sec]
    if len(parts) == 1:
        idx = base / "_index.md"
        if idx.exists():
            return f"@/{SECTIONS[sec]}/_index.md"
        return None
    slug = "/".join(parts[1:])
    # try exact file, then underscore/hyphen variants
    candidates = [
        base / f"{slug}.md",
        base / slug / "_index.md",
        base / f"{slug.replace('-', '_')}.md",
        base / f"{slug.replace('_', '-')}.md",
    ]
    # also numbered papers 01-anderson → 01_anderson
    if "-" in slug:
        candidates.append(base / f"{slug.replace('-', '_')}.md")
    for c in candidates:
        if c.exists():
            rel = c.relative_to(ROOT).as_posix()
            return f"@/{rel}"
    # taxonomy-only springs/primals term pages — leave as get_url-ish path via @ not possible;
    # map known lab springs
    if sec == "springs" and len(parts) == 2:
        lab = ROOT / "lab" / "springs" / f"{parts[1]}.md"
        if lab.exists():
            return f"@/lab/springs/{parts[1]}.md"
    return None


def redox_text(text: str) -> tuple[str, int]:
    n = 0

    def repl(m: re.Match) -> str:
        nonlocal n
        raw = m.group(1)
        at = resolve_at(raw)
        if not at:
            return m.group(0)
        n += 1
        return f"]({at})"

    return LINK_RE.sub(repl, text), n


def main() -> int:
    changed_files = 0
    total = 0
    unresolved: list[str] = []
    for p in ROOT.rglob("*.md"):
        text = p.read_text(encoding="utf-8")
        # collect unresolved for report
        for m in LINK_RE.finditer(text):
            if resolve_at(m.group(1)) is None:
                unresolved.append(f"{p.relative_to(ROOT)} :: {m.group(1)}")
        new, n = redox_text(text)
        if n:
            p.write_text(new, encoding="utf-8")
            changed_files += 1
            total += n
            print(f"OK {p.relative_to(ROOT)} · {n}")
    print(f"files={changed_files} links={total} unresolved={len(set(unresolved))}")
    for u in sorted(set(unresolved))[:40]:
        print(f"UNRESOLVED {u}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
