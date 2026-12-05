#!/usr/bin/env bash
set -euo pipefail
REPO="${NUCLEUS_REPO:-protoKarya/Gaia}"
PATTERN="${NUCLEUS_TAG_PATTERN:-ecoprimal-nucleus-cascade-}"
BINDIR="${NUCLEUS_BINDIR:-/home/gaia/tower/bin}"
DEPOT="${NUCLEUS_DEPOT:-/opt/Gaia/depot/ecoprimal-nucleus}"
TMP="${NUCLEUS_TMP:-/tmp/nucleus-cascade}"
ARCH="$(uname -m)"
case "$ARCH" in
  x86_64|amd64) PACK_GLOB="ecoprimal-nucleus-linux-x86_64-*.zip" ;;
  aarch64|arm64) PACK_GLOB="ecoprimal-nucleus-linux-aarch64-*.zip" ;;
  *) echo "unsupported arch: $ARCH"; exit 2 ;;
esac
mkdir -p "$BINDIR" "$DEPOT/linux-x86_64" "$TMP"
cd "$TMP"
command -v gh >/dev/null || { echo "gh missing"; exit 3; }
command -v unzip >/dev/null || { echo "unzip missing"; exit 3; }
TAG=$(gh release list -R "$REPO" --limit 30 --json tagName,name -q '.[] | .tagName' | grep "$PATTERN" | head -1 || true)
if [ -z "${TAG:-}" ]; then echo "no cascade release matching $PATTERN"; exit 4; fi
echo "pulling $REPO @ $TAG ($PACK_GLOB)"
rm -f ./*.zip nucleus-cascade.json 2>/dev/null || true
gh release download "$TAG" -R "$REPO" --pattern "$PACK_GLOB" --pattern "nucleus-cascade.json" --clobber
ZIP=$(ls -1 $PACK_GLOB 2>/dev/null | head -1 || true)
[ -n "${ZIP:-}" ] || { echo "pack not found"; exit 5; }
UNPACK="$TMP/unpack"; rm -rf "$UNPACK"; mkdir -p "$UNPACK"
unzip -o "$ZIP" -d "$UNPACK"
cp -f "$ZIP" "$DEPOT/"
cp -f "$UNPACK"/NUCLEUS_BINS.json "$DEPOT/linux-x86_64/" 2>/dev/null || true
cp -f "$UNPACK"/README.md "$DEPOT/linux-x86_64/" 2>/dev/null || true
if [ -f nucleus-cascade.json ]; then mkdir -p /opt/Gaia/data/zk-public; cp -f nucleus-cascade.json /opt/Gaia/data/zk-public/nucleus-cascade.json; fi
installed=0
for f in "$UNPACK"/*; do
  base=$(basename "$f")
  case "$base" in *.json|*.md|*.zip) continue ;; esac
  install -m 755 "$f" "$BINDIR/$base"
  cp -f "$f" "$DEPOT/linux-x86_64/$base"
  installed=$((installed+1))
done
id gaia >/dev/null 2>&1 && chown -R gaia:gaia "$BINDIR" "$DEPOT" || true
echo "installed $installed bins → $BINDIR"
ls -lh "$BINDIR" | head -40
echo "WILLIS_PULL_OK tag=$TAG zip=$ZIP"