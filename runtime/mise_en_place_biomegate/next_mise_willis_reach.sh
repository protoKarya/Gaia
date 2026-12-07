#!/bin/bash
# NEXT MISE EN PLACE — gaps found during FootPrint/experiments work become installable self-build.
# biomegate HEART: PATH · node/npm · gaia-hud-rs src · Willis HTTPS ingest · redox/install
set -euo pipefail
export DEBIAN_FRONTEND=noninteractive
REPO="${GAIA_REPO:-/opt/Gaia}"
STAGE="${1:-/opt/Gaia/runtime/mise_en_place_stage}"
WILLIS_HTTPS="${WILLIS_HTTPS:-https://hud.primals.eco}"
WILLIS_THIN_HTTP="${WILLIS_THIN_HTTP:-http://170.64.190.68:8097}"
log() { echo "[NEXT-MISE] $*"; }

mkdir -p "$REPO/runtime/mise_en_place_biomegate" "$REPO/primals/gaia-hud-rs/src" \
  "$REPO/data/gut" "$REPO/thin/experiments" "$REPO/runtime/librarian" /usr/local/lib/gaia/bin

# ── 1. PATH: cargo / rustc / mise always on AORTA ──────────────────────────
log "wire AORTA PATH (cargo+mise were installed but missing from non-login PATH)"
cat >/etc/profile.d/gaia-aorta.sh <<'EOF'
export PATH="/root/.cargo/bin:/root/.local/bin:/home/biomegate/.cargo/bin:${PATH}"
[ -f /opt/Gaia/runtime/librarian/crates.env ] && set -a && . /opt/Gaia/runtime/librarian/crates.env && set +a || true
EOF
chmod 644 /etc/profile.d/gaia-aorta.sh
# shellcheck disable=SC1091
source /etc/profile.d/gaia-aorta.sh
export PATH="/root/.cargo/bin:/root/.local/bin:${PATH}"

if [[ ! -x /root/.cargo/bin/cargo ]]; then
  log "rustup missing — install"
  curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y --default-toolchain stable --profile minimal
  # shellcheck disable=SC1091
  source /root/.cargo/env
fi
if [[ ! -x /root/.local/bin/mise ]]; then
  log "mise missing — install"
  curl -fsSL https://mise.run | sh
fi
export PATH="/root/.local/bin:/root/.cargo/bin:${PATH}"
log "cargo=$(command -v cargo) $(cargo --version 2>/dev/null || true)"
log "mise=$(command -v mise) $(mise --version 2>/dev/null || true)"

# ── 2. node/npm via mise (FootPrint vite self-build) ───────────────────────
log "node/npm via mise (was MISSING — blocked FootPrint self-build)"
if ! command -v node >/dev/null 2>&1 || ! command -v npm >/dev/null 2>&1; then
  mise use -g node@22 || mise install node@22
  eval "$(mise activate bash)" || true
  # ensure shims on PATH
  export PATH="$(mise where node 2>/dev/null)/bin:${PATH}"
  # also link common locations
  NODE_BIN="$(mise which node 2>/dev/null || true)"
  NPM_BIN="$(mise which npm 2>/dev/null || true)"
  if [[ -n "$NODE_BIN" ]]; then
    ln -sfn "$NODE_BIN" /usr/local/bin/node
    ln -sfn "$(dirname "$NODE_BIN")/npm" /usr/local/bin/npm
    ln -sfn "$(dirname "$NODE_BIN")/npx" /usr/local/bin/npx 2>/dev/null || true
  fi
fi
log "node=$(command -v node) $(node -v 2>/dev/null || echo none)"
log "npm=$(command -v npm) $(npm -v 2>/dev/null || echo none)"

# ── 3. Inject gaia-hud-rs SRC for self-build (was empty src/) ──────────────
log "inject gaia-hud-rs source for self-build"
if [[ -f "$STAGE/gaia-hud-rs-src.tgz" ]]; then
  mkdir -p "$REPO/primals/gaia-hud-rs"
  tar xzf "$STAGE/gaia-hud-rs-src.tgz" -C "$REPO/primals/gaia-hud-rs"
  log "unpacked gaia-hud-rs-src.tgz → src_count=$(ls "$REPO/primals/gaia-hud-rs/src" 2>/dev/null | wc -l)"
elif [[ -d "$STAGE/gaia-hud-rs/src" ]]; then
  rsync -a "$STAGE/gaia-hud-rs/" "$REPO/primals/gaia-hud-rs/"
  log "rsync stage gaia-hud-rs"
else
  log "WARN no gaia-hud-rs stage — skip (desk must courier)"
fi
if [[ -f "$STAGE/gaia-hud" ]]; then
  install -m 755 "$STAGE/gaia-hud" /usr/local/lib/gaia/bin/gaia-hud
  ln -sfn /usr/local/lib/gaia/bin/gaia-hud /usr/local/bin/gaia-hud
  log "injected gaia-hud binary"
fi

# ── 4. Live labs gut (experiments) ─────────────────────────────────────────
if [[ -f "$STAGE/live-labs.json" ]]; then
  cp -f "$STAGE/live-labs.json" "$REPO/data/gut/live-labs.json"
fi
if [[ -f "$STAGE/experiment-runs.jsonl" ]]; then
  cp -f "$STAGE/experiment-runs.jsonl" "$REPO/data/gut/experiment-runs.jsonl"
fi
if [[ -f "$STAGE/experiment-run-bridge.js" ]]; then
  mkdir -p "$REPO/static/js/redox/emitted"
  cp -f "$STAGE/experiment-run-bridge.js" "$REPO/static/js/redox/emitted/"
fi
touch "$REPO/data/gut/experiment-runs.jsonl"
chown -R biomegate:biomegate "$REPO/data/gut" 2>/dev/null || true
chmod 775 "$REPO/data/gut"

# ── 5. Willis reach: HTTPS ingest (LAN cannot open :8097) ──────────────────
log "wire Willis reach-up (HTTPS works; raw :8097 blocked from house)"
cat >"$REPO/runtime/willis_ingest_redox.sh" <<'INGEST'
#!/bin/bash
# biomegate → Willis: ingest what heart needs over HTTPS, then redox/install
set -euo pipefail
REPO="${GAIA_REPO:-/opt/Gaia}"
HTTPS="${WILLIS_HTTPS:-https://hud.primals.eco}"
THIN="${WILLIS_THIN_HTTP:-http://170.64.190.68:8097}"
export PATH="/root/.cargo/bin:/root/.local/bin:${PATH}"
log() { echo "[WILLIS-INGEST] $*"; }

mkdir -p "$REPO/data/gut" "$REPO/thin/experiments" "$REPO/thin/from-willis"

log "pull live-labs catalog via HTTPS HUD"
curl -fsSL --connect-timeout 20 "$HTTPS/api/experiments" -o "$REPO/data/gut/live-labs.from-willis.json" || true
if [[ -s "$REPO/data/gut/live-labs.from-willis.json" ]]; then
  cp -f "$REPO/data/gut/live-labs.from-willis.json" "$REPO/data/gut/live-labs.json"
fi

log "pull experiment runs (queryable) via HTTPS"
curl -fsSL --connect-timeout 20 "$HTTPS/api/experiments/runs?limit=500" -o "$REPO/thin/from-willis/experiment-runs.api.json" || true
python3 - <<'PY'
import json, pathlib
repo = pathlib.Path("/opt/Gaia")
api = repo/"thin/from-willis/experiment-runs.api.json"
ledger = repo/"data/gut/experiment-runs.jsonl"
seen, rows = set(), []
if ledger.exists():
  for line in ledger.read_text(encoding="utf-8").splitlines():
    line=line.strip()
    if not line: continue
    try: o=json.loads(line)
    except Exception: continue
    rid=str(o.get("id") or "")
    if rid and rid not in seen:
      seen.add(rid); rows.append(o)
if api.exists():
  try:
    d=json.loads(api.read_text(encoding="utf-8"))
    for o in d.get("runs") or []:
      rid=str(o.get("id") or "")
      if rid and rid not in seen:
        seen.add(rid); rows.append(o)
  except Exception as e:
    print("api merge skip", e)
rows.sort(key=lambda r: int(r.get("ts") or 0))
ledger.write_text("".join(json.dumps(r, separators=(",", ":"))+"\n" for r in rows), encoding="utf-8")
print("ledger n=", len(rows))
PY

# try thin HTTP (may fail from LAN) — best-effort
if curl -fsS --connect-timeout 4 "$THIN/thin/INDEX.json" -o "$REPO/thin/from-willis/INDEX.json"; then
  log "thin :8097 REACHABLE — full thin pull"
  bash "$REPO/runtime/pull_thin_from_willis.sh" "$REPO" || true
else
  log "thin :8097 BLOCKED — staying on HTTPS mouths"
  # FootPrint shallow client via WAN if stamped
  mkdir -p "$REPO/gardens/proto/footPrint/dist/client"
  curl -fsSL --connect-timeout 20 "https://footprint.primals.eco/" -o /tmp/fp-wan.html 2>/dev/null || true
fi

# publish local thin mirror for LAN peers
mkdir -p "$REPO/thin/experiments"
cp -a "$REPO/data/gut/live-labs.json" "$REPO/thin/experiments/" 2>/dev/null || true
cp -a "$REPO/data/gut/experiment-runs.jsonl" "$REPO/thin/experiments/" 2>/dev/null || true

# restart heart if binary present
systemctl restart biomegate-gaia-hud.service 2>/dev/null || true
sleep 1
curl -fsS --connect-timeout 3 http://127.0.0.1:8095/api/experiments | head -c 160 || true
echo
log "DONE ingest/redox"
INGEST
chmod +x "$REPO/runtime/willis_ingest_redox.sh"

# also upgrade pull_thin to fall back to HTTPS
if [[ -f "$REPO/runtime/pull_thin_from_willis.sh" ]]; then
  grep -q WILLIS_HTTPS "$REPO/runtime/pull_thin_from_willis.sh" 2>/dev/null || \
    log "pull_thin stays HTTP; willis_ingest_redox.sh is the HTTPS mouth"
fi

# ── 6. Self-build gaia-hud if src complete ─────────────────────────────────
SRC_N=$(ls "$REPO/primals/gaia-hud-rs/src" 2>/dev/null | wc -l | tr -d ' ')
if [[ "${SRC_N:-0}" -gt 50 && -f "$REPO/primals/gaia-hud-rs/Cargo.toml" ]]; then
  log "self-build gaia-hud from injected src ($SRC_N files)"
  (
    cd "$REPO/primals/gaia-hud-rs"
    /opt/Gaia/runtime/aorta_cargo.sh build --release
    install -m 755 target/release/gaia-hud /usr/local/lib/gaia/bin/gaia-hud
    systemctl restart biomegate-gaia-hud.service || true
  ) || log "WARN self-build failed — keep staged binary"
else
  log "src incomplete ($SRC_N) — skip cargo self-build; use staged binary"
fi

# ── 7. FootPrint vite build if npm now present ─────────────────────────────
# biomegate often has NO GitHub egress — skip electron binary download
if command -v npm >/dev/null 2>&1 && [[ -f "$REPO/gardens/proto/footPrint/package.json" ]]; then
  log "FootPrint npm + vite (ELECTRON_SKIP — no GitHub egress on heart)"
  (
    cd "$REPO/gardens/proto/footPrint"
    export ELECTRON_SKIP_BINARY_DOWNLOAD=1
    export npm_config_optional=false
    npm ci --omit=optional --ignore-scripts 2>/dev/null || npm install --omit=optional --ignore-scripts
    # ensure vite present even if lock drifted
    npm install vite@6 --no-save --omit=optional --ignore-scripts 2>/dev/null || true
    npx vite build
    echo "self-$(date -u +%Y%m%d)" > dist/client/.sporegarden-sha 2>/dev/null || true
  ) || log "WARN FootPrint build failed — keep couriered dist"
fi

# ── 8. First Willis ingest now ─────────────────────────────────────────────
log "reach UP to Willis and ingest"
WILLIS_HTTPS="$WILLIS_HTTPS" bash "$REPO/runtime/willis_ingest_redox.sh" || true

# ── 9. Gap stamp for next cycle ────────────────────────────────────────────
python3 - <<PY
import json, time, os, shutil
repo="/opt/Gaia"
gaps={
  "ok": True,
  "organ": "next-mise",
  "when": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
  "law": "anything biomegate lacked for self-build is next mise — pull · inject · reach Willis · redox/install",
  "found_missing": [
    "cargo/rustc not on default PATH (exist under /root/.cargo)",
    "mise not on PATH",
    "npm/node MISSING — FootPrint vite blocked",
    "gaia-hud-rs/src empty — no self-build",
    "Willis :8097 blocked from LAN — use HTTPS hud.primals.eco",
    "FootPrint npm: electron wants GitHub — ELECTRON_SKIP_BINARY_DOWNLOAD",
    "FootPrint vite needs @rollup/rollup-linux-x64-gnu + @protokarya/rustscript (next inject)",
  ],
  "wired": {
    "path": "/etc/profile.d/gaia-aorta.sh",
    "ingest": "runtime/willis_ingest_redox.sh",
    "aorta_cargo": "runtime/aorta_cargo.sh",
    "willis_https": os.environ.get("WILLIS_HTTPS","https://hud.primals.eco"),
  },
  "tools": {
    "cargo": shutil.which("cargo"),
    "mise": shutil.which("mise"),
    "node": shutil.which("node"),
    "npm": shutil.which("npm"),
  },
  "src_count": len(os.listdir(f"{repo}/primals/gaia-hud-rs/src")) if os.path.isdir(f"{repo}/primals/gaia-hud-rs/src") else 0,
}
open(f"{repo}/data/gut/next-mise-willis-reach.json","w").write(json.dumps(gaps, indent=2))
print(json.dumps(gaps, indent=2))
PY

log "DONE next mise — biomegate can PATH-build, npm-build, and HTTPS-ingest Willis"
