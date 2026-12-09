#!/usr/bin/env python3
"""Ingest Singularity Edge SNN stack into nest (Animat-Steve + FlyDrone HF).

Law: SNN ≠ Ollama tongue. Stage under N:\\Gaia\\ingested\\snn\\ for NODE /
barraCuda ESN affinity / Akida research. Weights stay on N:.
"""
from __future__ import annotations

import json
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

PORTAL = Path(
    r"C:\Users\mokke\AppData\Local\Cursor\AgentStores\cursor_agent_stores\u230150301\files\portal-keys.json"
)
ROOT = Path(r"N:\Gaia\ingested\snn")
HF_ROOT = ROOT / "hf"
GUT = Path(r"N:\Gaia\data\gut")

GIT_REPOS = {
    "animat-steve": "https://gitlab.com/singularityedge/animat-steve.git",
    "snn-energy-bench": "https://gitlab.com/singularityedge/snn-energy-bench.git",
    "richer-topology-esn-drones": "https://gitlab.com/singularityedge/richer-topology-esn-drones.git",
}
HF_REPOS = (
    "SingularityEdge/FlyDrone-SNN",
    "SingularityEdge/FlyDrone-ESN",
)


def hf_token() -> str | None:
    if not PORTAL.exists():
        return None
    d = json.loads(PORTAL.read_text(encoding="utf-8"))
    t = ((d.get("huggingface") or {}).get("token") or "").strip()
    return t or None


def ensure_git(name: str, url: str) -> dict:
    dest = ROOT / name
    ROOT.mkdir(parents=True, exist_ok=True)
    if (dest / ".git").exists():
        subprocess.run(["git", "-C", str(dest), "fetch", "--depth", "1"], check=False)
        subprocess.run(
            ["git", "-C", str(dest), "pull", "--ff-only"],
            check=False,
            capture_output=True,
        )
        head = subprocess.check_output(
            ["git", "-C", str(dest), "rev-parse", "--short", "HEAD"], text=True
        ).strip()
        return {"name": name, "status": "present", "path": str(dest), "head": head, "url": url}
    r = subprocess.run(["git", "clone", "--depth", "1", url, str(dest)], capture_output=True, text=True)
    if r.returncode != 0:
        return {"name": name, "status": "fail", "error": (r.stderr or r.stdout)[:400], "url": url}
    head = subprocess.check_output(
        ["git", "-C", str(dest), "rev-parse", "--short", "HEAD"], text=True
    ).strip()
    return {"name": name, "status": "cloned", "path": str(dest), "head": head, "url": url}


def ensure_hf(repo_id: str, token: str | None) -> dict:
    from huggingface_hub import snapshot_download

    out = HF_ROOT / repo_id.split("/")[-1]
    HF_ROOT.mkdir(parents=True, exist_ok=True)
    try:
        path = snapshot_download(repo_id=repo_id, local_dir=str(out), token=token)
        # Redox: drop HF hub sidecar noise
        for meta in Path(path).rglob("*.metadata"):
            try:
                meta.unlink()
            except OSError:
                pass
        for tag in Path(path).rglob("CACHEDIR.TAG"):
            try:
                tag.unlink()
            except OSError:
                pass
        files = sorted(p.name for p in Path(path).rglob("*") if p.is_file())[:40]
        bytes_ = sum(p.stat().st_size for p in Path(path).rglob("*") if p.is_file())
        return {
            "repo": repo_id,
            "status": "ok",
            "path": str(path),
            "bytes": bytes_,
            "files_sample": files,
        }
    except Exception as e:  # noqa: BLE001
        return {"repo": repo_id, "status": "fail", "error": f"{type(e).__name__}: {e}"[:500]}


def main() -> int:
    results = {"git": [], "hf": []}
    for name, url in GIT_REPOS.items():
        print("GIT", name)
        results["git"].append(ensure_git(name, url))
    tok = hf_token()
    print("HF token", "yes" if tok else "no")
    for repo in HF_REPOS:
        print("HF", repo)
        results["hf"].append(ensure_hf(repo, tok))

    stamp = {
        "ok": all(g.get("status") in ("present", "cloned") for g in results["git"])
        and any(h.get("status") == "ok" for h in results["hf"]),
        "organ": "snn-ingest-singularityedge",
        "ts": datetime.now(timezone.utc).isoformat(),
        "source": {
            "message": "Jan @ Singularity Edge — Animat-Steve SNN Minecraft/Mineclonia agent",
            "gitlab": "https://gitlab.com/singularityedge/animat-steve",
            "hf_org": "https://huggingface.co/SingularityEdge",
            "site": "https://singularityedge.gitlab.io/",
        },
        "law": "SNN ingest ≠ Ollama GGUF. Nest stage for NODE/barraCuda ESN/Akida research. Online plasticity + neuromodulators.",
        "routing": {
            "animat_steve": "JAX+XLA SNN · Luanti/Mineclonia · local plasticity · neuromodulators (ACh/NE/DA/Fear)",
            "flydrone_snn": "FlyWire connectome LIF · HF checkpoints · drone RPM",
            "flydrone_esn": "ESN reservoir · barraCuda ml.esn_predict affinity",
            "snn_energy_bench": "energy / neuromorphic bench OSINT",
            "not_tongue": "Do not ollama create these as chat models",
        },
        "results": results,
    }
    GUT.mkdir(parents=True, exist_ok=True)
    out = GUT / "snn-ingest-singularityedge.json"
    out.write_text(json.dumps(stamp, indent=2), encoding="utf-8")
    print("WROTE", out)
    print(json.dumps(stamp, indent=2)[:2500])
    return 0 if stamp["ok"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
