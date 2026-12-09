#!/usr/bin/env python3
"""Verify NODE Atomic peer wiring: barra↔coral↔toad + mouths."""
from __future__ import annotations

import json
import socket
from datetime import datetime, timezone
from pathlib import Path

OUT = Path(r"N:\Gaia\data\gut\node-atomic-peer-verify.json")


def tcp(port: int, timeout: float = 1.5) -> bool:
    try:
        with socket.create_connection(("127.0.0.1", port), timeout=timeout):
            return True
    except OSError:
        return False


RIBO = bytes([0xEC, 0x01])  # toadStool Wave 113 CLEAR signal


def rpc(port: int, method: str, params=None, timeout: float = 8.0, ribo: bool = False):
    req = {"jsonrpc": "2.0", "id": 1, "method": method, "params": params or {}}
    payload = (json.dumps(req) + "\n").encode()
    if ribo:
        payload = RIBO + payload
    s = socket.create_connection(("127.0.0.1", port), timeout=timeout)
    s.settimeout(timeout)
    s.sendall(payload)
    buf = b""
    while b"\n" not in buf and len(buf) < 4_000_000:
        chunk = s.recv(65536)
        if not chunk:
            break
        buf += chunk
    s.close()
    line = buf.split(b"\n", 1)[0]
    return json.loads(line.decode()) if line else {}


def main() -> int:
    ports = {"toadstool": 7792, "barracuda": 7793, "coralreef": 7794}
    listening = {k: tcp(v) for k, v in ports.items()}

    barra_caps = {}
    coral_health = {}
    toad_probe = {}
    compile_probe = {}

    if listening["barracuda"]:
        try:
            barra_caps = rpc(7793, "capabilities.list")
        except Exception as e:  # noqa: BLE001
            barra_caps = {"error": str(e)[:200]}
        try:
            # Prefer method.describe for shader peer awareness via hardware block
            hw = (barra_caps.get("result") or {}).get("hardware") or {}
        except Exception:
            hw = {}
    else:
        hw = {}

    if listening["coralreef"]:
        for method in (
            "shader.compile.status",
            "shader.compile.capabilities",
            "health.check",
            "identity.get",
        ):
            try:
                coral_health[method] = rpc(7794, method)
                break
            except Exception as e:  # noqa: BLE001
                coral_health[method] = {"error": str(e)[:160]}

        # Minimal WGSL compile smoke (may fail if method name differs — still records)
        tiny = (
            "@compute @workgroup_size(1) fn main() { let x = 1u; }"
        )
        for method, params in (
            (
                "shader.compile.wgsl",
                {"wgsl_source": tiny, "entry_point": "main"},
            ),
            ("shader.validate", {"wgsl_source": tiny}),
            ("shader.compile.cpu", {"wgsl_source": tiny}),
        ):
            try:
                compile_probe[method] = rpc(7794, method, params)
                break
            except Exception as e:  # noqa: BLE001
                compile_probe[method] = {"error": str(e)[:200]}

    if listening["toadstool"]:
        for method in (
            "identity.get",
            "compute.dispatch.capabilities",
            "health.check",
            "capabilities.list",
        ):
            try:
                toad_probe[method] = rpc(7792, method, ribo=True)
                if "error" not in toad_probe[method] or method == "identity.get":
                    break
            except Exception as e:  # noqa: BLE001
                toad_probe[method] = {"error": str(e)[:160]}

    discovery = Path(r"N:\Gaia\runtime\xdg\ecoPrimals")
    manifests = sorted(p.name for p in discovery.glob("*.json")) if discovery.exists() else []

    result = (barra_caps.get("result") or {}) if isinstance(barra_caps, dict) else {}
    report = {
        "ok": all(listening.values()),
        "ts": datetime.now(timezone.utc).isoformat(),
        "listening": listening,
        "hardware": result.get("hardware"),
        "sovereign_ipc": (result.get("hardware") or {}).get("sovereign_ipc"),
        "barra_domains": result.get("domains"),
        "coral": coral_health,
        "toad": toad_probe,
        "compile_probe": compile_probe,
        "discovery_manifests": manifests,
        "env_expected": {
            "BARRACUDA_SHADER_COMPILER_ADDR": "127.0.0.1:7794",
            "BARRACUDA_DISPATCH_ADDR": "127.0.0.1:7792",
            "BARRACUDA_GPU_ADAPTER": "NVIDIA",
        },
        "law": "NODE=Rust compute backend · Ollama=tongue · Comfy=media · ATOMIC=tip",
    }
    OUT.write_text(json.dumps(report, indent=2), encoding="utf-8")
    print(json.dumps(report, indent=2))
    return 0 if report["ok"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
