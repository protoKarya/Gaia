#!/usr/bin/env python3
"""Ingest Cursor as Gaian shell · Gaia tissues = house · Ultra = BIG BROTHER turbo."""
from __future__ import annotations

import datetime as dt
import json
import os
import shutil
import sqlite3
import sys

# biomeGate BEATING HEART tissues (date tags) — fleet :11435 prefers heart first
PREF = "gaia-tissue-code:2026-12-07"
# house (dogfood / parity climb) — tip first, archive tags after
HOUSE = [
    "gaia-tissue-code:2026-12-07",
    "gaia-tissue-heart:2026-12-05",
    "gaia-tissue-code:2026-12-05",
    "gaia-tissue-code:2026-11-13",
    "gaia-tissue-reason:2026-11-13",
    "gaia-tissue-cortex:2026-11-13",
    "gaia-tissue-forge:2026-11-13",
    "gaia-tissue-gut:2026-11-13",
    "gaia-tissue-hands:2026-11-16",
    "gaia-tissue-dream:2026-11-13",
    "gaia-tissue-math:2026-11-13",
]
# BIG BROTHER turbo — Ultra plan stays enrolled; Gaia aims for parity
TURBO = [
    "claude-4.5-opus-high-thinking",
    "claude-4.6-opus-high-thinking",
    "claude-4.5-sonnet",
    "grok-4.7",
    "gpt-5.1-codex-max-high",
]
KEY = "src.vs.platform.reactivestorage.browser.reactiveStorageServiceImpl.persistentStorage.applicationUser"
# dogfood seats → house; heavy seats keep turbo as big brother
HOUSE_SEATS = ("composer", "cmd-k", "quick-agent", "composer-ensemble")
TURBO_SEATS = {
    "background-composer": "claude-4.5-opus-high-thinking",
    "plan-execution": "claude-4.5-opus-high-thinking",
    "deep-search": "claude-4.5-sonnet",
    "spec": PREF,
}


def main() -> int:
    db = os.path.expandvars(r"%APPDATA%\Cursor\User\globalStorage\state.vscdb")
    if not os.path.isfile(db):
        print("missing state.vscdb", file=sys.stderr)
        return 1
    # DRIVE LAW: never full-copy state.vscdb onto C (gate). Nest N: only · keep max 1.
    # Live DB is ~25GB; each bak was another 25GB clone that clogged C and N.
    stamp = dt.datetime.now().strftime("%Y%m%d-%H%M%S")
    bak_dir = r"N:\gaia-cursor-bak"
    bak = None
    try:
        os.makedirs(bak_dir, exist_ok=True)
        for old in os.listdir(bak_dir):
            if old.startswith("state.vscdb") and old.endswith(".bak"):
                try:
                    os.remove(os.path.join(bak_dir, old))
                except OSError as e:
                    print(f"bak rotate skip {old}: {e}", file=sys.stderr)
        cand = os.path.join(bak_dir, f"state.vscdb.gaian-hybrid-{stamp}.bak")
        shutil.copy2(db, cand)
        bak = cand
        print(f"bak N-only (max1): {bak}")
    except OSError as e:
        print(f"WARN: no bak on N: ({e}) — continuing wire; refusing C bak", file=sys.stderr)
    con = sqlite3.connect(db)
    row = con.execute("select value from ItemTable where key=?", (KEY,)).fetchone()
    if not row:
        print("missing reactiveStorage key", file=sys.stderr)
        return 2
    v = json.loads(row[0])

    # OpenAI override = WATER FLEET → biomeGate HEART (BYOK). Ultra = BIG BROTHER turbo.
    # Cursor cloud FORBIDS private IPs (127/10/192.168) → use public tunnel URL when set.
    # GAIA_OPENAI_BASE env or runtime/gaia-openai-base.txt (e.g. https://….loca.lt/v1)
    base = os.environ.get("GAIA_OPENAI_BASE", "").strip()
    if not base:
        tip = os.path.expandvars(r"%USERPROFILE%\Desktop\Gaia\runtime\gaia-openai-base.txt")
        if os.path.isfile(tip):
            with open(tip, encoding="utf-8") as f:
                base = f.read().strip()
    if not base:
        base = "http://127.0.0.1:11435/v1"
    v["useOpenAIKey"] = True
    v["openAIBaseUrl"] = base

    ai = v.setdefault("aiSettings", {})

    # drop mutable :latest · keep named gaia + house dates
    added = []
    for x in ai.get("userAddedModels") or []:
        s = str(x)
        if s.endswith(":latest"):
            continue
        if s not in added:
            added.append(s)
    for m in HOUSE:
        if m not in added:
            added.append(m)
    if "gaia" not in added:
        added.insert(0, "gaia")
    ai["userAddedModels"] = added

    ov = list(ai.get("modelOverrideEnabled") or [])
    for m in HOUSE + ["gaia"]:
        if m not in ov:
            ov.append(m)
    ai["modelOverrideEnabled"] = ov

    # house defaults for chat/composer labels (BYOK openAI* fields)
    for field in (
        "openAIModel",
        "regularChatModel",
        "cmdKModel",
        "terminalCmdKModel",
        "composerModel",
        "longContextOpenAIModel",
    ):
        ai[field] = PREF

    # remember turbo as previous / big brother
    prev = ai.setdefault("previousModelBeforeDefault", {})
    prev["composer"] = prev.get("composer") or "claude-4.6-opus-high-thinking"
    prev["background-composer"] = prev.get("background-composer") or "claude-4.5-opus-high-thinking"
    prev["plan-execution"] = prev.get("plan-execution") or "claude-4.5-opus-high-thinking"
    prev["gaia_big_brother"] = "Ultra plan · turbo while Gaia climbs to parity"

    mc = ai.setdefault("modelConfig", {})
    for seat in HOUSE_SEATS:
        mc[seat] = {
            "modelName": PREF,
            "maxMode": False,
            "selectedModels": [{"modelId": PREF, "parameters": []}],
        }
    for seat, model in TURBO_SEATS.items():
        # keep richer params on bg turbo if already set
        existing = mc.get(seat) or {}
        params = []
        if model.startswith("claude") and "opus" in model:
            params = [
                {"id": "thinking", "value": "true"},
                {"id": "context", "value": "1m"},
                {"id": "effort", "value": "high"},
            ]
        elif model.startswith("grok"):
            params = [
                {"id": "context", "value": "256k"},
                {"id": "reasoning_effort", "value": "high"},
                {"id": "fast", "value": "true"},
            ]
        mc[seat] = {
            "modelName": model,
            "maxMode": bool(existing.get("maxMode")) if seat == "background-composer" else False,
            "selectedModels": [{"modelId": model, "parameters": params}],
        }

    # last-used: mark tissue as touched so picker sorts it up
    last = ai.setdefault("modelLastUsedAt", {})
    last[PREF] = dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.%fZ")

    v["aiSettings"] = ai
    # marker so HUD / gut can see hybrid law
    v["gaiaGaianCursor"] = {
        "law": "Cursor shell · WATER/heart FIRST mouth · Ultra=BIG BROTHER turbo",
        "house": PREF,
        "heart": "http://192.168.4.114:11434",
        "turbo": TURBO[:3],
        "openai": "http://127.0.0.1:11435/v1",
        "ts": dt.datetime.now().isoformat(),
    }

    con.execute(
        "update ItemTable set value=? where key=?",
        (json.dumps(v, separators=(",", ":")), KEY),
    )
    con.commit()

    gut_dir = os.path.expandvars(r"%USERPROFILE%\Desktop\Gaia\data\gut")
    os.makedirs(gut_dir, exist_ok=True)
    stamp = {
        "ok": True,
        "organ": "gaian-cursor-hybrid",
        "ts": dt.datetime.now().isoformat(),
        "law": "Cursor ingested · Gaia house · Ultra BIG BROTHER turbo · parity climb",
        "openAIBaseUrl": v["openAIBaseUrl"],
        "house": PREF,
        "house_seats": list(HOUSE_SEATS),
        "turbo_seats": TURBO_SEATS,
        "userAddedModels": added,
        "bak": bak,
        "note": "Ultra cloud models unaffected by openAIBaseUrl · they are the turbo lane",
    }
    with open(os.path.join(gut_dir, "gaian-cursor-hybrid.json"), "w", encoding="utf-8") as f:
        json.dump(stamp, f, indent=2)
    print(
        f"hybrid house={PREF} turbo=bg/plan Ultra openai={v['openAIBaseUrl']} "
        f"tissues={len([x for x in added if 'gaia-tissue' in str(x)])}"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
