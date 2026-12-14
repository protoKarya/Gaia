#!/usr/bin/env python3
"""Freeze-truth: every `mod name;` in main.rs must have src/name.rs (or name/mod.rs)."""
from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MAIN = ROOT / "src" / "main.rs"
SRC = ROOT / "src"
MOD_RE = re.compile(r"^\s*mod\s+([a-zA-Z0-9_]+)\s*;", re.M)


def main() -> int:
    mods = MOD_RE.findall(MAIN.read_text(encoding="utf-8"))
    # also split `mod a; mod b;` same line already handled by findall
    missing = []
    for m in mods:
        if (SRC / f"{m}.rs").is_file() or (SRC / m / "mod.rs").is_file():
            continue
        missing.append(m)
    print({"ok": not missing, "mod_count": len(mods), "missing": missing})
    return 1 if missing else 0


if __name__ == "__main__":
    sys.exit(main())
