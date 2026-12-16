#!/bin/bash
# Copy the app out of the disk image, clear Safari/Gatekeeper quarantine, then open it.
# If double-click is blocked, run in Terminal:
#   bash "/Volumes/Anointed Staff/Install Anointed Staff.command"
set -euo pipefail

DIR="$(cd "$(dirname "$0")" && pwd)"
SRC="$DIR/Anointed Staff.app"
DEST="/Applications/Anointed Staff.app"

alert() {
  osascript -e "display alert \"$1\" message \"$2\"" >/dev/null
}

echo "Anointed Staff installer"
echo "Source: $SRC"

if [[ ! -d "$SRC" ]]; then
  alert "Install failed" "Anointed Staff.app was not found on this disk image."
  echo "Anointed Staff.app was not found next to this installer." >&2
  exit 1
fi

osascript -e 'tell application "Anointed Staff" to quit' >/dev/null 2>&1 || true
sleep 1

echo "Copying to Applications..."
rm -rf "$DEST"
ditto "$SRC" "$DEST"

echo "Clearing download quarantine..."
xattr -cr "$DEST"

echo "Opening Anointed Staff..."
open "$DEST"

alert "Anointed Staff is ready" "The desk was copied to Applications, download quarantine was cleared, and the app was opened. You can eject the disk image."
echo "Done. You can eject the disk image."
