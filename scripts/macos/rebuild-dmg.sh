#!/usr/bin/env bash
# Rebuild the macOS DMG after Tauri so the disk image includes first-launch
# helpers. Ad-hoc re-sign only on the unsigned CI path.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
BUNDLE_ROOT="$ROOT/src-tauri/target"
if [[ ! -d "$BUNDLE_ROOT" ]]; then
  echo "src-tauri/target not found under $ROOT" >&2
  exit 1
fi

APP="$(find "$BUNDLE_ROOT" -type d -name "Anointed Staff.app" -path "*/bundle/macos/*" | head -n 1 || true)"
if [[ -z "$APP" ]]; then
  APP="$(find "$BUNDLE_ROOT" -type d -name "Anointed Staff.app" | head -n 1 || true)"
fi
if [[ -z "$APP" ]]; then
  echo "Anointed Staff.app not found under $BUNDLE_ROOT" >&2
  exit 1
fi

DMG_SRC="$(find "$BUNDLE_ROOT" -name "*universal.dmg" | head -n 1 || true)"
if [[ -z "$DMG_SRC" ]]; then
  echo "universal.dmg not found; cannot replace release asset" >&2
  exit 1
fi

HELPER_DIR="$ROOT/scripts/macos"
# Windows checkouts can land CRLF; macOS bash needs LF.
perl -pi -e 's/\r\n/\n/g; s/\r/\n/g' \
  "$HELPER_DIR/Install Anointed Staff.command" \
  "$HELPER_DIR/1 READ ME FIRST.txt"

if [[ "${ADHOC:-1}" == "1" ]]; then
  echo "Ad-hoc signing $APP"
  codesign --force --deep --sign - "$APP"
fi
codesign --verify --deep --strict --verbose=2 "$APP"
codesign -dv --verbose=2 "$APP" || true

STAGE="$(mktemp -d)"
ditto "$APP" "$STAGE/Anointed Staff.app"
ln -s /Applications "$STAGE/Applications"
cp "$HELPER_DIR/Install Anointed Staff.command" "$STAGE/"
chmod +x "$STAGE/Install Anointed Staff.command"
cp "$HELPER_DIR/1 READ ME FIRST.txt" "$STAGE/"

OUT="$DMG_SRC"
TMP="$(mktemp -d)/rebuilt.dmg"
hdiutil create -volname "Anointed Staff" -srcfolder "$STAGE" -ov -format UDZO "$TMP"
mv -f "$TMP" "$OUT"
echo "Rebuilt $OUT"

MOUNT="$(mktemp -d)"
hdiutil attach "$OUT" -nobrowse -readonly -mountpoint "$MOUNT"
test -d "$MOUNT/Anointed Staff.app"
test -x "$MOUNT/Install Anointed Staff.command"
test -f "$MOUNT/1 READ ME FIRST.txt"
hdiutil detach "$MOUNT" -quiet
echo "Verified rebuilt DMG contents"

if [[ -n "${TAG:-}" ]]; then
  gh release upload "$TAG" "$OUT" --clobber
  echo "Uploaded $OUT to $TAG"
fi
