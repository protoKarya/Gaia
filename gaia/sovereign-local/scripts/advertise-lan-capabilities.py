#!/usr/bin/env python3
"""Wave I addendum — write capability advertisements into capability-surface.json (cache).

Advertisement = claim of availability, not execution proof.
Live discovery remains /api/mesh-capabilities (HUD) and probe scripts.
"""
from __future__ import annotations

import json
import time
from pathlib import Path

ROOT = Path(r"N:\Gaia")
SURFACE = ROOT / "data" / "local-ai" / "capability-surface.json"
PUBLIC = ROOT / "data" / "gut" / "commercial-capability-projection.json"
ACCEPT = ROOT / "data" / "gut" / "wave-i-capability-advertisement.json"
TTL = 300


def load_surface():
    if SURFACE.exists():
        return json.loads(SURFACE.read_text(encoding="utf-8"))
    return {"ok": True, "organ": "capability-surface"}


def ads_from_mesh(surface: dict) -> list:
    mesh = surface.get("mesh") or {}
    gates = mesh.get("gates") or []
    ssh = mesh.get("ssh_validated") or {}
    now = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
    expires = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime(time.time() + TTL))
    out = []
    for g in gates:
        gid = g.get("id")
        layer = g.get("layer", "advertised")
        evidence = g.get("evidence") or {}
        hw = ssh.get(gid) or {}
        caps = []
        if gid in ("polaris_desk",) or layer == "validated":
            if evidence.get("ollama") or gid == "polaris_desk":
                caps.append({"id": "inference.ollama", "backends": ["ollama"], "auth": "lan_loopback"})
            if evidence.get("fleet"):
                caps.append({"id": "inference.fleet", "backends": ["fleet"], "auth": "loopback"})
            if evidence.get("atomic"):
                caps.append({"id": "inference.atomic", "backends": ["atomic"], "auth": "loopback"})
            if evidence.get("qdrant"):
                caps.append({"id": "storage.qdrant", "backends": ["qdrant"], "auth": "loopback"})
            if evidence.get("comfy"):
                caps.append({"id": "creative.comfy", "backends": ["comfyui"], "auth": "loopback"})
            if evidence.get("hud"):
                caps.append({"id": "hud.loopback", "backends": ["gaia-hud"], "auth": "loopback"})
        if gid == "eastGate" and layer in ("validated", "reachable"):
            caps.extend(
                [
                    {"id": "inference.ollama", "backends": ["ollama:11436"], "auth": "lan"},
                    {"id": "gate.pulse", "backends": ["gaia_gate"], "auth": "lan"},
                    {"id": "coding.forgejo", "backends": ["forgejo"], "auth": "lan"},
                    {"id": "scientific.compute", "backends": ["springs"], "auth": "human"},
                ]
            )
            if hw.get("akida"):
                caps.append({"id": "accel.akida", "backends": ["akida0"], "auth": "lan"})
        if gid == "biomeGate" and layer in ("validated", "reachable"):
            caps.extend(
                [
                    {"id": "inference.ollama", "backends": ["ollama"], "auth": "lan"},
                    {"id": "compute.hpc", "backends": ["threadripper"], "auth": "lan"},
                ]
            )
        if gid == "willis" and layer in ("validated", "reachable", "advertised"):
            caps.append({"id": "wan.origin", "backends": ["dromedary"], "auth": "public_tls"})
        out.append(
            {
                "gate_id": gid,
                "role_hint": g.get("role"),  # hint only — not permanent bind
                "layer_advertised": layer,
                "hardware": hw,
                "resources": {
                    "live_ip_advertised": bool(g.get("live_ip")),
                    # never put raw credentials; presence flags only
                },
                "capabilities": caps,
                "performance": evidence.get("gpu") or hw.get("gpu"),
                "validation_evidence": "probe-mesh-wave-i + live /api/mesh-capabilities",
                "authorization": "human_for_execution",
                "advertised_at": now,
                "expires_at": expires,
                "ttl_secs": TTL,
                "claim": "advertisement_not_execution_proof",
            }
        )
    return out


def public_projection(ads: list) -> dict:
    # capability-centric, no LAN addresses
    avail = set()
    for a in ads:
        if a.get("layer_advertised") in ("validated", "reachable"):
            for c in a.get("capabilities") or []:
                avail.add(c["id"])
    services = [
        {
            "id": "scientific_ai_evaluation",
            "available": "inference.ollama" in avail,
            "evidence": "wave-h/wave-i demos",
        },
        {
            "id": "research_literature_intelligence",
            "available": "inference.ollama" in avail,
            "evidence": "wave-i scientific deliverable",
        },
        {
            "id": "bioinformatics",
            "available": True,
            "evidence": "wave-h bioinfo experimental",
            "disclaimer": "not clinical / not accredited",
        },
        {
            "id": "analytical_chemistry_processing",
            "available": True,
            "evidence": "wave-h pfas experimental",
            "disclaimer": "computational demonstration · not accredited laboratory testing",
        },
        {
            "id": "gpu_accelerated_computation",
            "available": "inference.ollama" in avail or "compute.hpc" in avail,
            "evidence": "validated GPU seats",
        },
        {
            "id": "scientific_software_development",
            "available": "coding.forgejo" in avail or "inference.ollama" in avail,
            "evidence": "wave-i coding agent",
        },
        {
            "id": "private_ai_deployment",
            "available": "hud.loopback" in avail or "inference.ollama" in avail,
            "evidence": "workspace isolation rehearsal",
        },
        {
            "id": "creative_generation",
            "available": "creative.comfy" in avail,
            "evidence": "Comfy when validated",
        },
    ]
    return {
        "ok": True,
        "organ": "commercial-capability-projection",
        "ts": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "law": "public claim from validated portfolio · discovery≠authorization · no LAN endpoints · no credentials",
        "services": services,
        "authorize": "human",
        "execute_requires": "contract_workspace",
        "private_infrastructure_exposed": False,
    }


def write_index(surface: dict) -> Path:
    """Clean index for HUD live compose — avoids parsing nested advertisements."""
    mesh = surface.get("mesh") or {}
    gates = []
    for g in mesh.get("gates") or []:
        gid = g.get("id")
        if not gid:
            continue
        live_ip = g.get("live_ip") or ""
        if gid == "polaris_desk":
            live_ip = "127.0.0.1"  # chair probes loopback services
        gates.append(
            {
                "id": gid,
                "layer": g.get("layer", "advertised"),
                "live_ip": live_ip if live_ip not in (None, "null") else "",
            }
        )
    idx = {
        "ok": True,
        "organ": "mesh-gates-index",
        "ts": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "ttl_secs": TTL,
        "law": "cache for /api/mesh-capabilities · live TCP is truth",
        "gates": gates,
    }
    path = ROOT / "data" / "local-ai" / "mesh-gates-index.json"
    path.write_text(json.dumps(idx, indent=2), encoding="utf-8")
    return path


def main():
    surface = load_surface()
    ads = ads_from_mesh(surface)
    surface["advertisements"] = {
        "organ": "lan-capability-advertisements",
        "ttl_secs": TTL,
        "ts": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "law": "advertise≠proof · snapshot=cache · live=/api/mesh-capabilities",
        "gates": ads,
    }
    SURFACE.parent.mkdir(parents=True, exist_ok=True)
    SURFACE.write_text(json.dumps(surface, indent=2), encoding="utf-8")
    idx = write_index(surface)
    pub = public_projection(ads)
    PUBLIC.write_text(json.dumps(pub, indent=2), encoding="utf-8")
    ACCEPT.write_text(
        json.dumps(
            {
                "ok": True,
                "organ": "wave-i-capability-advertisement",
                "gates_advertised": len(ads),
                "capabilities_total": sum(len(a.get("capabilities") or []) for a in ads),
                "surface": str(SURFACE),
                "index": str(idx),
                "public": str(PUBLIC),
            },
            indent=2,
        ),
        encoding="utf-8",
    )
    print(json.dumps({"ok": True, "gates": len(ads), "index_gates": len(json.loads(idx.read_text())["gates"]), "public_services": len(pub["services"])}))


if __name__ == "__main__":
    main()
