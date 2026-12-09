"""Fix @/ internal links to match real on-disk paths (case / underscore)."""
from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(r"N:\Gaia\sporePrint\content")
AT_RE = re.compile(r"\]\(@/([^)]+)\)")


def index_files() -> dict[str, str]:
    """lower-path -> real relative posix path from content/."""
    idx: dict[str, str] = {}
    for p in ROOT.rglob("*"):
        if not p.is_file():
            continue
        rel = p.relative_to(ROOT).as_posix()
        idx[rel.lower()] = rel
        # also key without .md for dirs? skip
    return idx


def fix_target(raw: str, idx: dict[str, str]) -> str | None:
    raw = raw.split("#", 1)[0].strip()
    key = raw.lower()
    if key in idx:
        return idx[key]
    # try hyphen/underscore swap
    alt = key.replace("-", "_")
    if alt in idx:
        return idx[alt]
    alt = key.replace("_", "-")
    if alt in idx:
        return idx[alt]
    # basename search within section
    parts = key.split("/")
    if len(parts) >= 2:
        sec = parts[0]
        base = parts[-1]
        for k, v in idx.items():
            if k.startswith(sec + "/") and k.endswith("/" + base):
                return v
            if k.startswith(sec + "/") and k.split("/")[-1] == base:
                return v
    return None


def main() -> int:
    idx = index_files()
    files = 0
    links = 0
    bad: list[str] = []
    for p in ROOT.rglob("*.md"):
        text = p.read_text(encoding="utf-8")
        changed = False

        def repl(m: re.Match) -> str:
            nonlocal changed, links
            target = m.group(1)
            fixed = fix_target(target, idx)
            if not fixed:
                bad.append(f"{p.relative_to(ROOT)} :: @/{target}")
                return m.group(0)
            if fixed != target:
                changed = True
                links += 1
                return f"](@/{fixed})"
            return m.group(0)

        new = AT_RE.sub(repl, text)
        if changed:
            p.write_text(new, encoding="utf-8")
            files += 1
            print(f"OK {p.relative_to(ROOT)}")
    print(f"files={files} fixed_links={links} still_bad={len(set(bad))}")
    for b in sorted(set(bad))[:40]:
        print(f"BAD {b}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
