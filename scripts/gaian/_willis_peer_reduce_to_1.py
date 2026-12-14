#!/usr/bin/env python3
"""Comment peers out of willis_tend KNOWN map — reversible reduce-to-1 (Syd only).

Does not delete peer VPS machines. Writes HOLD stamp with 7-day observe window.
"""
from __future__ import annotations

import json
import re
import time
from pathlib import Path

ROOT = Path("/opt/Gaia")
TEND = ROOT / "runtime" / "willis_tend.py"
HOLD = ROOT / "data" / "gut" / "willis-peer-reduce-hold.json"

# Keep Syd. Hold others commented for ≥7 days before any destroy.
KEEP = {"golgiSydney": "170.64.190.68"}
HOLD_PEERS = {
    "golgiHetzner": "2.28.141.35",
    "golgiVultrAtl": "155.138.203.137",
    "golgiVultr": "108.160.128.29",
    "golgiBody": "40.160.96.29",
}


def patch_tend(src: str) -> str:
    # Replace KNOWN dict body with Syd-only + commented holds
    lines = [
        "KNOWN = {",
        f'    "golgiSydney": "{KEEP["golgiSydney"]}",  # sole origin',
    ]
    for k, v in HOLD_PEERS.items():
        lines.append(f'    # HOLD_7D "{k}": "{v}",')
    lines.append("}")
    new_block = "\n".join(lines)
    pat = re.compile(r"KNOWN\s*=\s*\{.*?\}", re.S)
    if not pat.search(src):
        raise SystemExit("KNOWN block not found")
    return pat.sub(new_block, src, count=1)


def main() -> None:
    raw = TEND.read_text(encoding="utf-8")
    bak = TEND.with_suffix(".py.bak-reduce-" + time.strftime("%Y%m%dT%H%M%SZ"))
    bak.write_text(raw, encoding="utf-8")
    TEND.write_text(patch_tend(raw), encoding="utf-8")
    stamp = {
        "ok": True,
        "organ": "willis-peer-reduce",
        "ts": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "mode": "comment_hold_not_delete",
        "keep": KEEP,
        "hold_peers": HOLD_PEERS,
        "backup": str(bak),
        "observe_until_days": 7,
        "law": "reduce-to-1 reversible · do not destroy peers before observe window",
    }
    HOLD.parent.mkdir(parents=True, exist_ok=True)
    HOLD.write_text(json.dumps(stamp, indent=2), encoding="utf-8")
    print(json.dumps({"ok": True, "backup": str(bak), "hold": str(HOLD)}))


if __name__ == "__main__":
    main()
