#!/usr/bin/env python3
"""Wave L P0 — boot self-check (no HUD required). Exit 1 on fail."""
from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
FAIL = 0


def ok(msg: str) -> None:
    print(f"PASS  {msg}")


def bad(msg: str) -> None:
    global FAIL
    FAIL += 1
    print(f"FAIL  {msg}")


def main() -> int:
    must = [
        ROOT / "primals/gaia-hud-rs/src/agent_manifest.rs",
        ROOT / "primals/gaia-hud-rs/src/healthz_ops.rs",
        ROOT / "primals/gaia-hud-rs/src/session_auth.rs",
        ROOT / "data/local-ai/model-capability-catalog.json",
        ROOT / "data/gut/wave-l-commercial-reconcile.json",
        ROOT / "wateringHole/handoffs/HANDOFF_WAVE_L_HUMAN_AI_QOL_2026-12-13.md",
        ROOT / "protoKarya/LiTHIUM/scripts/isolation_negative_tests.py",
        ROOT / "data/gut/redox-tombstones.json",
        ROOT / "static/rustscript/src/petals/hud-command-palette.ts",
        ROOT / "scripts/gaian/wave_l_fastq_harvest.py",
        ROOT / "scripts/gaian/wave_l_fastq_capped_e2e.py",
        ROOT / "protoKarya/LiTHIUM/validation/fixtures/synth_16s.fastq",
    ]
    for p in must:
        (ok if p.is_file() else bad)(f"present {p.relative_to(ROOT)}")

    cat = ROOT / "data/local-ai/model-capability-catalog.json"
    try:
        data = json.loads(cat.read_text(encoding="utf-8"))
        pin = data.get("production_pin", {}).get("tag")
        if pin == "qwen3:8b":
            ok(f"production_pin={pin}")
        else:
            bad(f"production_pin expected qwen3:8b got {pin!r}")
    except Exception as e:
        bad(f"catalog parse: {e}")

    opp = ROOT / "data/gut/commercial-opportunities.json"
    try:
        o = json.loads(opp.read_text(encoding="utf-8"))
        reg = o.get("registration", {})
        if reg.get("paid_work_established") is False:
            ok("paid_work_established=false")
        else:
            bad("paid_work_established must stay false until evidence")
        app = o.get("application", {})
        if app.get("mercor_standing_pool") == "pending_kevin_apply":
            ok("application≠registration reconciled")
        else:
            bad("missing application.mercor_standing_pool pending")
        if reg.get("mercor") == "complete" and reg.get("kolabtree") == "complete":
            ok("platform registration complete")
        else:
            bad("registration flags drifted")
    except Exception as e:
        bad(f"commercial parse: {e}")

    # import-all style: lithium runner modules import
    lith = ROOT / "protoKarya/LiTHIUM"
    if lith.is_dir():
        ok("LiTHIUM tree present")
    else:
        bad("LiTHIUM tree missing")

    print(f"\nboot_selfcheck failures={FAIL}")
    return 1 if FAIL else 0


if __name__ == "__main__":
    sys.exit(main())
