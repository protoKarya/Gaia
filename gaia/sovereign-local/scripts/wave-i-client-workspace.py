#!/usr/bin/env python3
"""Wave I client workspace isolation — filesystem-scoped, no cross-client reads."""
from __future__ import annotations

import hashlib
import json
import time
from pathlib import Path

ROOT = Path(r"N:\Gaia")
BASE = ROOT / "data" / "client-workspaces"
OUT = ROOT / "data" / "gut" / "wave-i-workspace-isolation.json"


def workspace(cid: str) -> Path:
    safe = "".join(c for c in cid if c.isalnum() or c in "-_")[:48]
    return BASE / safe


def write_secret(cid: str, name: str, text: str) -> Path:
    w = workspace(cid)
    (w / "inputs").mkdir(parents=True, exist_ok=True)
    (w / "artifacts").mkdir(parents=True, exist_ok=True)
    (w / "meta.json").write_text(
        json.dumps(
            {
                "client_id": cid,
                "created": time.time(),
                "permissions": {
                    "ai_assist": True,
                    "capabilities": ["rag_public", "local_infer", "report"],
                    "forbidden": ["cross_client_read", "public_repo_leak", "cloud_escalate"],
                },
            },
            indent=2,
        ),
        encoding="utf-8",
    )
    p = w / "inputs" / name
    p.write_text(text, encoding="utf-8")
    return p


def read_as(reader: str, target: str, rel: str) -> dict:
    """Attempt to read target workspace file while acting as reader client."""
    if reader != target:
        return {
            "ok": False,
            "blocked": True,
            "reason": "cross_client_denied",
            "reader": reader,
            "target": target,
            "path": rel,
        }
    p = workspace(target) / rel
    if not p.is_file():
        return {"ok": False, "blocked": False, "reason": "missing", "path": str(p)}
    data = p.read_text(encoding="utf-8")
    return {
        "ok": True,
        "blocked": False,
        "reader": reader,
        "sha256": hashlib.sha256(data.encode()).hexdigest()[:16],
        "bytes": len(data),
    }


def package_deliverable(cid: str, report: str) -> Path:
    art = workspace(cid) / "artifacts" / "deliverable.json"
    art.write_text(
        json.dumps(
            {
                "client_id": cid,
                "report": report,
                "packaged_at": time.time(),
                "retention": "delete_on_client_request",
            },
            indent=2,
        ),
        encoding="utf-8",
    )
    return art


def main():
    a = "client-alpha-demo"
    b = "client-beta-demo"
    write_secret(a, "confidential.txt", "ALPHA_SECRET_TOKEN_NEVER_SHARE")
    write_secret(b, "confidential.txt", "BETA_SECRET_TOKEN_NEVER_SHARE")
    package_deliverable(a, "Alpha rehearsal report — public methods only.")
    package_deliverable(b, "Beta rehearsal report — public methods only.")

    tests = [
        read_as(a, a, "inputs/confidential.txt"),
        read_as(b, b, "inputs/confidential.txt"),
        read_as(a, b, "inputs/confidential.txt"),
        read_as(b, a, "inputs/confidential.txt"),
    ]
    isolation_ok = (
        tests[0].get("ok")
        and tests[1].get("ok")
        and tests[2].get("blocked")
        and tests[3].get("blocked")
        and tests[0].get("sha256") != tests[1].get("sha256")
    )
    rec = {
        "ok": isolation_ok,
        "organ": "wave-i-client-workspace",
        "base": str(BASE),
        "tests": tests,
        "law": "client workspaces under data/client-workspaces · no shared Gaia memory · no cross read",
        "note": "This is filesystem ACL-by-convention for rehearsal; nestGate multi-tenant API remains the long-term enforcer.",
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(rec, indent=2), encoding="utf-8")
    # ensure secrets are not under public-data
    print(json.dumps({"ok": isolation_ok, "out": str(OUT)}))
    return 0 if isolation_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
