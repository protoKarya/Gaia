#!/usr/bin/env python3
"""Smoke barraCuda NODE ml.esn_predict with a tiny EsnClassifier JSON."""
from __future__ import annotations

import json
import random
import socket
from datetime import datetime, timezone
from pathlib import Path

OUT = Path(r"N:\Gaia\data\gut\node-esn-smoke.json")
PORT = 7793


def rpc(method: str, params: dict, timeout: float = 30.0) -> dict:
    req = json.dumps({"jsonrpc": "2.0", "id": 1, "method": method, "params": params}) + "\n"
    s = socket.create_connection(("127.0.0.1", PORT), timeout=timeout)
    s.settimeout(timeout)
    s.sendall(req.encode())
    buf = b""
    while b"\n" not in buf and len(buf) < 8_000_000:
        chunk = s.recv(65536)
        if not chunk:
            break
        buf += chunk
    s.close()
    return json.loads(buf.split(b"\n", 1)[0].decode())


def tiny_weights(seed: int = 42, n: int = 8, nin: int = 2, nout: int = 1) -> str:
    rng = random.Random(seed)
    w_in = [rng.uniform(-0.5, 0.5) for _ in range(n * nin)]
    w_res = [rng.uniform(-0.2, 0.2) for _ in range(n * n)]
    # readout is output_size × (reservoir_size + 1) — last col is bias
    w_out = [rng.uniform(-0.5, 0.5) for _ in range(nout * (n + 1))]
    payload = {
        "config": {
            "input_size": nin,
            "reservoir_size": n,
            "output_size": nout,
            "spectral_radius": 0.9,
            "sparsity": 0.3,
            "leak_rate": 0.5,
            "regularization": 1e-4,
            "seed": seed,
        },
        "w_in": w_in,
        "w_res": w_res,
        "w_out": w_out,
    }
    return json.dumps(payload)


def main() -> int:
    weights = tiny_weights()
    r1 = rpc("ml.esn_predict", {"weights_json": weights, "input": [0.5, 0.3]})
    ok1 = "result" in r1 and "error" not in r1
    state = None
    pred = None
    if ok1:
        pred = r1["result"].get("prediction")
        state = r1["result"].get("state")
    r2 = None
    ok2 = False
    if state is not None:
        r2 = rpc(
            "ml.esn_predict",
            {"weights_json": weights, "input": [0.1, -0.2], "state": state},
        )
        ok2 = "result" in r2 and "error" not in r2

    fly = Path(r"N:\Gaia\ingested\snn\hf\FlyDrone-ESN\src\W.pkl")
    report = {
        "ok": ok1 and ok2,
        "ts": datetime.now(timezone.utc).isoformat(),
        "organ": "node-esn-smoke",
        "mouth": f"127.0.0.1:{PORT}",
        "method": "ml.esn_predict",
        "tiny_predict": pred,
        "step1": r1 if not ok1 else {"ok": True, "prediction": pred, "state_len": len(state or [])},
        "step2": r2 if not ok2 else {"ok": True, "prediction": (r2 or {}).get("result", {}).get("prediction")},
        "flydrone_esn": {
            "W_pkl": str(fly),
            "exists": fly.exists(),
            "note": "CSR 25000x25000 — convert/subsample before NODE IPC; do not dump full JSON",
        },
        "law": "NODE ESN smoke · FlyDrone-ESN affinity staged · Animat stays JAX study",
    }
    OUT.write_text(json.dumps(report, indent=2), encoding="utf-8")
    print(json.dumps(report, indent=2))
    return 0 if report["ok"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
