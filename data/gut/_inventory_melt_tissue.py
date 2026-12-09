#!/usr/bin/env python3
"""Inventory Gaia tissue models on Polaris for melt/archive."""
import json
import urllib.request
from pathlib import Path

tags = json.loads(urllib.request.urlopen("http://127.0.0.1:11434/api/tags", timeout=30).read())
models = tags.get("models") or []
tissue = []
openish = []
for m in sorted(models, key=lambda x: x["name"].lower()):
    n = m["name"]
    row = {"name": n, "size_gb": round(m.get("size", 0) / 1e9, 2), "digest": (m.get("digest") or "")[:16]}
    if n.lower().startswith("gaia") or "tissue" in n.lower():
        tissue.append(row)
    elif any(x in n.lower() for x in ("hermes", "qwen", "llama", "mistral", "deepseek", "phi", "gemma")):
        openish.append(row)

out = {
    "host": "http://127.0.0.1:11434",
    "tissue_count": len(tissue),
    "tissue": tissue,
    "open_sample": openish[:40],
    "open_count_sample": len(openish),
}
Path(r"N:\Gaia\data\gut\tissue-melt-inventory-2026-12-09.json").write_text(
    json.dumps(out, indent=2), encoding="utf-8"
)
print(json.dumps(out, indent=2))
