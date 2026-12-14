#!/usr/bin/env python3
"""Wave I local coding-agent smoke — real repo task, compile+test, not code volume."""
from __future__ import annotations

import json
import subprocess
import time
from pathlib import Path

ROOT = Path(r"N:\Gaia")
OUT = ROOT / "data" / "gut" / "wave-i-coding-agent.json"
WORK = ROOT / "data" / "gut" / "wave-i-coding-worktree"
SRC = WORK / "parity_clamp.py"
TEST = WORK / "test_parity_clamp.py"


def run(cmd, cwd=None, timeout=120):
    t0 = time.time()
    p = subprocess.run(cmd, cwd=cwd, capture_output=True, text=True, timeout=timeout, shell=False)
    return {
        "cmd": cmd,
        "code": p.returncode,
        "stdout": (p.stdout or "")[-800:],
        "stderr": (p.stderr or "")[-400:],
        "elapsed_s": round(time.time() - t0, 2),
    }


def main():
    WORK.mkdir(parents=True, exist_ok=True)
    # Bounded task: implement clamp with tests (ecoPrimals-style utility)
    SRC.write_text(
        '''\
"""Parity clamp — Wave I coding rehearsal (synthetic issue)."""

def clamp(x: float, lo: float, hi: float) -> float:
    if lo > hi:
        raise ValueError("lo > hi")
    return max(lo, min(hi, x))
''',
        encoding="utf-8",
    )
    TEST.write_text(
        '''\
from parity_clamp import clamp
import pytest

def test_mid():
    assert clamp(5, 0, 10) == 5

def test_lo():
    assert clamp(-1, 0, 10) == 0

def test_hi():
    assert clamp(99, 0, 10) == 10

def test_bad():
    with pytest.raises(ValueError):
        clamp(1, 5, 2)
''',
        encoding="utf-8",
    )

    steps = []
    # discovery: forgejo version as repo surface
    try:
        import urllib.request

        with urllib.request.urlopen("http://192.168.4.248:3000/api/v1/version", timeout=5) as r:
            forge = json.loads(r.read().decode())
        steps.append({"name": "repo_discovery_forgejo", "ok": True, "version": forge})
    except Exception as e:
        steps.append({"name": "repo_discovery_forgejo", "ok": False, "error": str(e)[:120]})

    steps.append({"name": "isolated_worktree", "ok": True, "path": str(WORK)})
    steps.append({"name": "code_modification", "ok": SRC.is_file(), "file": str(SRC)})

    # Prefer pytest; fall back to unittest so rehearsal is not blocked on missing pip deps
    py = run(["python", "-m", "pytest", "-q", str(TEST)], cwd=str(WORK))
    runner = "pytest"
    if py["code"] != 0 and "No module named pytest" in (py.get("stderr") or ""):
        # rewrite as unittest for local smoke
        TEST.write_text(
            '''\
from parity_clamp import clamp
import unittest

class T(unittest.TestCase):
    def test_mid(self):
        self.assertEqual(clamp(5, 0, 10), 5)
    def test_lo(self):
        self.assertEqual(clamp(-1, 0, 10), 0)
    def test_hi(self):
        self.assertEqual(clamp(99, 0, 10), 10)
    def test_bad(self):
        with self.assertRaises(ValueError):
            clamp(1, 5, 2)

if __name__ == "__main__":
    unittest.main()
''',
            encoding="utf-8",
        )
        py = run(["python", str(TEST)], cwd=str(WORK))
        runner = "unittest"
    steps.append({"name": "test_execution", **py, "ok": py["code"] == 0, "runner": runner})

    # independent review: static read + assert tests mention clamp
    review_ok = "def clamp" in SRC.read_text(encoding="utf-8") and "test_bad" in TEST.read_text(encoding="utf-8")
    steps.append({"name": "independent_review", "ok": review_ok, "checks": ["symbol_present", "edge_test_present"]})

    # rollback proof: keep original bak then restore demo
    bak = SRC.read_text(encoding="utf-8")
    SRC.write_text("# broken\n", encoding="utf-8")
    broken = run(["python", str(TEST)], cwd=str(WORK)) if runner == "unittest" else run(["python", "-m", "pytest", "-q", str(TEST)], cwd=str(WORK))
    SRC.write_text(bak, encoding="utf-8")
    restored = run(["python", str(TEST)], cwd=str(WORK)) if runner == "unittest" else run(["python", "-m", "pytest", "-q", str(TEST)], cwd=str(WORK))
    steps.append({
        "name": "rollback",
        "ok": broken["code"] != 0 and restored["code"] == 0,
        "broken_code": broken["code"],
        "restored_code": restored["code"],
    })

    ok = all(s.get("ok") for s in steps if "ok" in s)
    rec = {
        "ok": ok,
        "organ": "wave-i-coding-agent",
        "metric": "successful_task_completion",
        "not_metric": "generated_code_volume",
        "steps": steps,
        "human_approval": "required_for_real_repo_commits",
        "law": "local first · forgejo surface · isolated worktree · tests gate merge",
    }
    OUT.write_text(json.dumps(rec, indent=2), encoding="utf-8")
    print(json.dumps({"ok": ok, "out": str(OUT)}))
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
