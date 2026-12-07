#!/usr/bin/env python3
"""Optimize Cline OpenAI-compat model config for local Gaia mouths."""
from __future__ import annotations

import json
import os
import shutil
import sqlite3
import time
from copy import deepcopy
from pathlib import Path

APPDATA = Path(os.environ["APPDATA"])
DBS = [
    APPDATA / "Cursor" / "User" / "globalStorage" / "state.vscdb",
    APPDATA / "Code" / "User" / "globalStorage" / "state.vscdb",
]
KEY = "saoudrizwan.claude-dev"
OUT_DIR = Path(__file__).resolve().parents[2] / "data" / "gut"

# Local Act tip — chair Ollama direct, tools-capable
OPT = {
    "apiProvider": "openai",
    "openAiBaseUrl": "http://127.0.0.1:11434/v1",
    "openAiApiKey": "ollama",
    "openAiModelId": "qwen3.8:27b",
    "openAiModelInfo": {
        "maxTokens": 8192,
        "contextWindow": 65536,
        "supportsImages": True,
        "supportsPromptCache": False,
        "inputPrice": 0,
        "outputPrice": 0,
        "temperature": 0,
    },
    "modelMaxTokens": 8192,
    "modelContextWindow": 65536,
    "reasoningEffort": "low",
    "compactPrompt": True,
    # Plan can stay on tissue if present; Act uses qwen for tool calls
    "planActSeparateModelsSetting": True,
    "planModeApiProvider": "openai",
    "planModeOpenAiModelId": "gaia-tissue-code:2026-12-07",
    "planModeOpenAiModelInfo": {
        "maxTokens": 8192,
        "contextWindow": 65536,
        "supportsImages": True,
        "supportsPromptCache": False,
        "inputPrice": 0,
        "outputPrice": 0,
        "temperature": 0.2,
    },
    "actModeApiProvider": "openai",
    "actModeOpenAiModelId": "qwen3.8:27b",
    "actModeOpenAiModelInfo": {
        "maxTokens": 8192,
        "contextWindow": 65536,
        "supportsImages": True,
        "supportsPromptCache": False,
        "inputPrice": 0,
        "outputPrice": 0,
        "temperature": 0,
    },
}


def load_state(db: Path) -> tuple[dict | None, str | None]:
    if not db.exists():
        return None, None
    con = sqlite3.connect(str(db))
    try:
        row = con.execute("SELECT value FROM ItemTable WHERE key=?", (KEY,)).fetchone()
        if not row:
            # list nearby keys
            keys = [
                r[0]
                for r in con.execute(
                    "SELECT key FROM ItemTable WHERE key LIKE '%saoud%' OR key LIKE '%cline%' OR key LIKE '%claude%'"
                ).fetchall()
            ]
            return None, f"missing key; nearby={keys}"
        raw = row[0]
        if isinstance(raw, bytes):
            raw = raw.decode("utf-8", "replace")
        return json.loads(raw), None
    finally:
        con.close()


def save_state(db: Path, state: dict) -> None:
    bak = db.with_suffix(db.suffix + f".bak-cline-{int(time.time())}")
    shutil.copy2(db, bak)
    con = sqlite3.connect(str(db))
    try:
        payload = json.dumps(state, separators=(",", ":"))
        con.execute(
            "INSERT INTO ItemTable(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value",
            (KEY, payload),
        )
        con.commit()
    finally:
        con.close()


def deep_set(dst: dict, patch: dict) -> list[str]:
    changed = []
    for k, v in patch.items():
        if isinstance(v, dict) and isinstance(dst.get(k), dict):
            for sk, sv in v.items():
                if dst[k].get(sk) != sv:
                    dst[k][sk] = sv
                    changed.append(f"{k}.{sk}={sv}")
        else:
            if dst.get(k) != v:
                dst[k] = deepcopy(v)
                changed.append(f"{k}={v if not isinstance(v, dict) else '{…}'}")
    return changed


def main() -> int:
    report = {"stamp": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()), "dbs": []}
    any_ok = False
    for db in DBS:
        entry = {"db": str(db), "exists": db.exists()}
        state, err = load_state(db)
        if err:
            entry["error"] = err
            report["dbs"].append(entry)
            continue
        if state is None:
            entry["error"] = "no state"
            report["dbs"].append(entry)
            continue
        before = {
            "openAiBaseUrl": state.get("openAiBaseUrl"),
            "openAiModelId": state.get("openAiModelId"),
            "modelMaxTokens": state.get("modelMaxTokens"),
            "openAiModelInfo": state.get("openAiModelInfo"),
            "reasoningEffort": state.get("reasoningEffort"),
            "modelContextWindow": state.get("modelContextWindow"),
        }
        changed = deep_set(state, OPT)
        # Also nest under apiConfiguration if Cline uses that shape
        if isinstance(state.get("apiConfiguration"), dict):
            changed += ["apiConfiguration." + c for c in deep_set(state["apiConfiguration"], OPT)]
        save_state(db, state)
        entry.update({"before": before, "changed": changed, "ok": True})
        report["dbs"].append(entry)
        any_ok = True
        print(f"OK {db}")
        for c in changed[:40]:
            print(" ", c)

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    out = OUT_DIR / "cline-optimized-2026-12-07.json"
    out.write_text(json.dumps(report, indent=2), encoding="utf-8")
    print("receipt", out)
    return 0 if any_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
