#!/usr/bin/env bash
# A1 — known-good SDK hardware inference on eastGate Akida
set -euo pipefail
source "$HOME/akida-reference/bin/activate"
mkdir -p "$HOME/akida-reference/models" "$HOME/akida-reference/results"
cd "$HOME/akida-reference/models"

H5="akidanet_imagenet_224_alpha_50_iq8_wq4_aq4.h5"
FBZ="akidanet_imagenet_224_alpha_50_iq8_wq4_aq4.fbz"

if [[ ! -f "$FBZ" ]]; then
  if curl -fsSL -o "$FBZ" "https://data.brainchip.com/models/AkidaV1/akidanet/${FBZ}"; then
    echo "downloaded_fbz"
  else
    rm -f "$FBZ"
    echo "fbz_direct_failed — trying h5 + cnn2snn"
    curl -fsSL -o "$H5" "https://data.brainchip.com/models/AkidaV1/akidanet/${H5}"
    python -m pip install -q cnn2snn 2>/dev/null || python -m pip install -q "cnn2snn" || true
    if command -v cnn2snn >/dev/null 2>&1; then
      CNN2SNN_TARGET_AKIDA_VERSION=v1 cnn2snn convert -m "$H5"
    else
      python - <<'PY'
from pathlib import Path
try:
    from cnn2snn import convert
    from tensorflow import keras
    m = keras.models.load_model("akidanet_imagenet_224_alpha_50_iq8_wq4_aq4.h5", compile=False)
    convert(m).save("akidanet_imagenet_224_alpha_50_iq8_wq4_aq4.fbz")
    print("converted_via_python")
except Exception as e:
    print("convert_failed", type(e).__name__, e)
    raise
PY
    fi
  fi
fi

ls -lah "$HOME/akida-reference/models"

python - <<'PY'
import json, time, hashlib
from pathlib import Path
import numpy as np
import akida

out = {
    "stamp": "akida-a1-eastgate",
    "akida_version": akida.__version__,
    "sim_vs_hw": "hardware",
}
devs = []
for _ in range(5):
    try:
        devs = akida.devices()
        if devs:
            break
    except Exception as e:
        out["devices_retry_err"] = str(e)
    time.sleep(0.5)
out["n_devices"] = len(devs)
assert devs, "No Akida hardware devices"
device = devs[0]
out["device"] = {
    "repr": repr(device),
    "version": str(getattr(device, "version", None)),
    "ip_version": str(getattr(device, "ip_version", None)),
    "desc": str(getattr(device, "desc", None)),
}

fbz = Path.home() / "akida-reference/models/akidanet_imagenet_224_alpha_50_iq8_wq4_aq4.fbz"
assert fbz.is_file(), f"missing {fbz}"
out["model_path"] = str(fbz)
out["model_sha256"] = hashlib.sha256(fbz.read_bytes()).hexdigest()
out["model_bytes"] = fbz.stat().st_size

model = akida.Model(str(fbz))
t_map0 = time.time()
model.map(device)
out["map_s"] = round(time.time() - t_map0, 4)
# Input shape from model
ishape = model.input_shape
out["input_shape"] = list(ishape)
rng = np.random.default_rng(42)
x = rng.integers(0, 255, size=(1, *ishape), dtype=np.uint8)
t0 = time.time()
y = model.predict(x)
out["infer_s"] = round(time.time() - t0, 4)
out["output_type"] = type(y).__name__
try:
    arr = np.asarray(y)
    out["output_shape"] = list(arr.shape)
    out["output_digest"] = hashlib.sha256(arr.tobytes()).hexdigest()[:32]
except Exception as e:
    out["output_note"] = f"{type(e).__name__}:{e}"

# Second pass for repeatability
y2 = model.predict(x)
try:
    out["repeatable"] = bool(np.array_equal(np.asarray(y), np.asarray(y2)))
except Exception:
    out["repeatable"] = None

out["ok"] = True
path = Path.home() / "akida-reference/results/a1-hardware.json"
path.write_text(json.dumps(out, indent=2) + "\n")
print(json.dumps(out, indent=2))
print("wrote", path)
PY
