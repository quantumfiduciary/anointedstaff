#!/usr/bin/env bash
# Rebuild the macOS DMG after Tauri so the disk image includes first-launch
# helpers. Ad-hoc re-sign only on the unsigned CI path.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"

search_roots=()
if [[ -n "${CARGO_TARGET_DIR:-}" ]]; then
  search_roots+=("$CARGO_TARGET_DIR")
fi
search_roots+=("$ROOT/target" "$ROOT/src-tauri/target")

find_in_roots() {
  local name="$1"
  local type="$2"
  local root
  for root in "${search_roots[@]}"; do
    [[ -e "$root" ]] || continue
    if [[ "$type" == "d" ]]; then
      find "$root" -type d -name "$name" | head -n 1
    else
      find "$root" -type f -name "$name" | head -n 1
    fi
  done | head -n 1
}

APP="$(find_in_roots "Anointed Staff.app" d || true)"
DMG_SRC="$(find_in_roots "*universal.dmg" f || true)"

if [[ -z "$DMG_SRC" ]]; then
  echo "universal.dmg not found. Searched: ${search_roots[*]}" >&2
  ls -la "$ROOT/target" "$ROOT/src-tauri/target" 2>/dev/null || true
  exit 1
fi

WORKDIR="$(mktemp -d)"
if [[ -z "$APP" ]]; then
  echo "App bundle missing after Tauri cleanup; extracting from $DMG_SRC"
  EXTRACT_MOUNT="$WORKDIR/extract"
  mkdir -p "$EXTRACT_MOUNT"
  hdiutil attach "$DMG_SRC" -nobrowse -readonly -mountpoint "$EXTRACT_MOUNT"
  ditto "$EXTRACT_MOUNT/Anointed Staff.app" "$WORKDIR/Anointed Staff.app"
  hdiutil detach "$EXTRACT_MOUNT" -quiet
  APP="$WORKDIR/Anointed Staff.app"
fi

HELPER_DIR="$ROOT/scripts/macos"
perl -pi -e 's/\r\n/\n/g; s/\r/\n/g' \
  "$HELPER_DIR/Install Anointed Staff.command" \
  "$HELPER_DIR/1 READ ME FIRST.txt"

if [[ "${ADHOC:-1}" == "1" ]]; then
  echo "Ad-hoc signing $APP"
  codesign --force --deep --sign - "$APP"
fi
codesign --verify --deep --strict --verbose=2 "$APP"
codesign -dv --verbose=2 "$APP" || true

STAGE="$WORKDIR/stage"
mkdir -p "$STAGE"
ditto "$APP" "$STAGE/Anointed Staff.app"
ln -s /Applications "$STAGE/Applications"
cp "$HELPER_DIR/Install Anointed Staff.command" "$STAGE/"
chmod +x "$STAGE/Install Anointed Staff.command"
cp "$HELPER_DIR/1 READ ME FIRST.txt" "$STAGE/"

OUT="$DMG_SRC"
TMP="$WORKDIR/rebuilt.dmg"
hdiutil create -volname "Anointed Staff" -srcfolder "$STAGE" -ov -format UDZO "$TMP"
mv -f "$TMP" "$OUT"
echo "Rebuilt $OUT"

MOUNT="$WORKDIR/verify"
mkdir -p "$MOUNT"
hdiutil attach "$OUT" -nobrowse -readonly -mountpoint "$MOUNT"
test -d "$MOUNT/Anointed Staff.app"
test -x "$MOUNT/Install Anointed Staff.command"
test -f "$MOUNT/1 READ ME FIRST.txt"
hdiutil detach "$MOUNT" -quiet
echo "Verified rebuilt DMG contents"

if [[ -n "${TAG:-}" ]]; then
  ASSET="$(basename "$OUT" | tr ' ' '.')"
  UPLOAD="$WORKDIR/$ASSET"
  cp "$OUT" "$UPLOAD"
  gh release upload "$TAG" "$UPLOAD" --clobber
  echo "Uploaded $ASSET to $TAG"
fi
