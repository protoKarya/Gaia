#!/usr/bin/env python3
"""Pull Sulphur-3 Q4 kit + MiniMax-H3 companions onto N:\\comfy\\models (nest)."""
from __future__ import annotations

import json
import sys
from pathlib import Path

from huggingface_hub import hf_hub_download

PORTAL = Path(
    r"C:\Users\mokke\AppData\Local\Cursor\AgentStores\cursor_agent_stores\u230150301\files\portal-keys.json"
)
NEST = Path(r"N:\comfy\models")

JOBS = [
    # DiT GGUF (Sulphur fine-tune)
    {
        "repo": "Abiray/Sulphur-3-GGUF",
        "file": "Sulphur-3-Q4_K_M.gguf",
        "subdir": "diffusion_models",
    },
    # Text encoder (official Comfy-Org NVFP4 — works without Blackwell requirement)
    {
        "repo": "Comfy-Org/MiniMax-H3",
        "file": "text_encoders/qwen3vl_32b_minimax_h3_nvfp4_awq.safetensors",
        "subdir": "text_encoders",
        "local_name": "qwen3vl_32b_minimax_h3_nvfp4_awq.safetensors",
    },
    # VAEs
    {
        "repo": "Comfy-Org/MiniMax-H3",
        "file": "vae/minimax_h3_video_vae_int8_convrot.safetensors",
        "subdir": "vae",
        "local_name": "minimax_h3_video_vae_int8_convrot.safetensors",
    },
    {
        "repo": "Comfy-Org/MiniMax-H3",
        "file": "vae/minimax_h3_audio_vae_fp32.safetensors",
        "subdir": "vae",
        "local_name": "minimax_h3_audio_vae_fp32.safetensors",
    },
    # Optional turbo LoRA for 6–8 step
    {
        "repo": "Comfy-Org/MiniMax-H3",
        "file": "loras/minimax_h3_fl2v_turbo_8step_v1.0_comfyui_bf16.safetensors",
        "subdir": "loras",
        "local_name": "minimax_h3_fl2v_turbo_8step_v1.0_comfyui_bf16.safetensors",
    },
]


def token() -> str | None:
    if not PORTAL.exists():
        return None
    d = json.loads(PORTAL.read_text(encoding="utf-8"))
    hf = d.get("huggingface") or {}
    t = (hf.get("token") or "").strip()
    return t or None


def main() -> int:
    tok = token()
    results = []
    for job in JOBS:
        sub = NEST / job["subdir"]
        sub.mkdir(parents=True, exist_ok=True)
        local_name = job.get("local_name") or Path(job["file"]).name
        dest = sub / local_name
        if dest.exists() and dest.stat().st_size > 1_000_000:
            print(f"SKIP {local_name} ({dest.stat().st_size} bytes)")
            results.append({"file": local_name, "status": "skip", "path": str(dest), "bytes": dest.stat().st_size})
            continue
        print(f"PULL {job['repo']} :: {job['file']}")
        path = hf_hub_download(
            repo_id=job["repo"],
            filename=job["file"],
            local_dir=str(sub),
            local_dir_use_symlinks=False,
            token=tok,
        )
        p = Path(path)
        # hf may nest subdirs — flatten if needed
        if p.name != local_name or p.parent != sub:
            final = sub / local_name
            if p.resolve() != final.resolve():
                if final.exists():
                    final.unlink()
                p.replace(final)
                # cleanup empty nested dirs from repo path
                p = final
        print(f"OK {p} ({p.stat().st_size} bytes)")
        results.append({"file": local_name, "status": "ok", "path": str(p), "bytes": p.stat().st_size})

    out = Path(r"N:\Gaia\gaia\sovereign-local\results\sulphur3-pull-008.json")
    out.write_text(json.dumps({"ok": True, "results": results}, indent=2), encoding="utf-8")
    print("WROTE", out)
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except Exception as e:
        print("FAIL", type(e).__name__, str(e)[:500], file=sys.stderr)
        raise
