#!/usr/bin/env python3
"""Unsloth kitchen smoke — tiny model → GGUF q4_k_m on nest (exploration)."""
from __future__ import annotations

import json
import time
from pathlib import Path

OUT = Path(r"N:\unsloth-kitchen\out\tinyllama-q4km-009")
RESULT = Path(r"N:\Gaia\gaia\sovereign-local\results\unsloth-kitchen-smoke-009.json")
PORTAL = Path(
    r"C:\Users\mokke\AppData\Local\Cursor\AgentStores\cursor_agent_stores\u230150301\files\portal-keys.json"
)
# Small base — proves kitchen remix without multi-hour 14B job
MODEL = "TinyLlama/TinyLlama-1.1B-Chat-v1.0"


def main() -> int:
    t0 = time.time()
    import os
    import torch
    from unsloth import FastLanguageModel

    if PORTAL.exists():
        import json as _json

        tok = ((_json.loads(PORTAL.read_text(encoding="utf-8")).get("huggingface") or {}).get("token") or "").strip()
        if tok:
            os.environ["HF_TOKEN"] = tok
            os.environ["HUGGING_FACE_HUB_TOKEN"] = tok

    assert torch.cuda.is_available(), "kitchen needs CUDA"
    OUT.mkdir(parents=True, exist_ok=True)

    # GGUF export needs 16-bit weights (bnb 4bit cannot convert)
    model, tokenizer = FastLanguageModel.from_pretrained(
        model_name=MODEL,
        max_seq_length=2048,
        dtype=None,
        load_in_4bit=False,
        load_in_8bit=False,
        token=os.environ.get("HF_TOKEN"),
    )
    # Export GGUF q4_k_m — kitchen → tongue feedstock
    model.save_pretrained_gguf(
        str(OUT),
        tokenizer,
        quantization_method="q4_k_m",
    )
    ggufs = sorted(OUT.rglob("*.gguf"))
    payload = {
        "ok": bool(ggufs),
        "model": MODEL,
        "cuda": torch.cuda.get_device_name(0),
        "out": str(OUT),
        "ggufs": [{"path": str(p), "bytes": p.stat().st_size} for p in ggufs],
        "elapsed_s": round(time.time() - t0, 1),
        "law": "Unsloth=kitchen mixing bowl · GGUF feeds Ollama tongue",
    }
    RESULT.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    print(json.dumps(payload, indent=2))
    return 0 if ggufs else 2


if __name__ == "__main__":
    raise SystemExit(main())
