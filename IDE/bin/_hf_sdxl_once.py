import os
from pathlib import Path
from huggingface_hub import hf_hub_download
dest = Path(r"N:\comfy\models\checkpoints")
dest.mkdir(parents=True, exist_ok=True)
print("downloading sd_xl_base_1.0.safetensors ...", flush=True)
path = hf_hub_download(
    repo_id="stabilityai/stable-diffusion-xl-base-1.0",
    filename="sd_xl_base_1.0.safetensors",
    local_dir=str(dest),
    token=os.environ.get("HF_TOKEN"),
)
p = Path(path)
print(f"DONE {p} GB={p.stat().st_size/1e9:.2f}", flush=True)
