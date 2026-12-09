#!/usr/bin/env bash
# Pull ALL blisspixel public work onto biomeGate (Apache/MIT islands stay theirs).
# biomeGate = mixing heart of all biomes — local first; WAN mesh when live.
set -uo pipefail
ROOT="${1:-/opt/Gaia/ingested/blisspixel}"
mkdir -p "$ROOT"
cd "$ROOT" || exit 1
REPOS=(
  numinous AgentCiv deepr ModelPrepper fitr privr sealr quotabot
  sigy nemalo NephMesh fragr VibeSnake noter viewr retonr unpackr
  fartapp sealr-validation
)
ok=0
fail=0
for r in "${REPOS[@]}"; do
  echo "===== $r ====="
  if [ -d "$r/.git" ]; then
    git -C "$r" fetch --all --tags --prune || true
    git -C "$r" pull --ff-only || git -C "$r" pull --rebase || true
  else
    rm -rf "$r"
    if ! git clone --recurse-submodules "https://github.com/blisspixel/${r}.git" "$r"; then
      echo "FAIL clone $r"
      fail=$((fail + 1))
      continue
    fi
  fi
  if [ ! -f "$r/NOTICE.gaia-island" ]; then
    printf '%s\n' \
      "Gaia ingest island — license stays with upstream blisspixel/${r}." \
      "Mirror for local play / mortar / biomeGate heart. Not AGPL-relicensed." \
      > "$r/NOTICE.gaia-island"
  fi
  ok=$((ok + 1))
  du -sh "$r" || true
done

INDEX="$ROOT/INDEX.json"
python3 -c "
import json, os, time
root = r'''$ROOT'''
ok, fail = $ok, $fail
repos = sorted([d for d in os.listdir(root) if os.path.isdir(os.path.join(root, d)) and not d.startswith('.')])
doc = {
  'organ': 'biomegate-heart',
  'law': 'biomeGate = mixing of ALL biomes · heart pumps blood/air/fluid together · SHARE WITH ALL',
  'pattern': 'pull local → play on biomeGate → when live connect WAN mesh (same for our own mesh)',
  'upstream': 'https://github.com/blisspixel',
  'root': root,
  'n': len(repos),
  'ok': ok,
  'fail': fail,
  'repos': repos,
  'when': time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime()),
  'wan': {'status': 'local-first', 'next': 'enmesh outer/Willis/CF when playground section live'},
  'offer': 'https://github.com/blisspixel/numinous/issues/504',
}
open(r'''$INDEX''', 'w', encoding='utf-8').write(json.dumps(doc, indent=2) + chr(10))
print(json.dumps(doc, indent=2))
"

echo "===== DONE ok=$ok fail=$fail ====="
du -sh "$ROOT"
ls -la "$ROOT"
