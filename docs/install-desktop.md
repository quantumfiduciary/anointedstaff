# Desktop install (Windows · Linux · macOS)

Installers ship only on [GitHub Releases](https://github.com/quantumfiduciary/anointedstaff/releases). They are not hosted on Cloudflare Pages.

## macOS

Asset: universal `.dmg` (Apple Silicon + Intel).

Requires macOS 11 with Safari 15.4 or newer (macOS 12 or newer recommended). The desk window uses the system WebKit that ships with Safari, so an un-updated Big Sur (Safari 14) shows a "Safari/WebKit is too old" message instead of the desk. Run Software Update, install the latest Safari, and reopen the app.

The dialog **“can’t be opened because Apple cannot check it for malicious software”** is Gatekeeper. The DMG is not corrupt. Current macOS blocks ad-hoc / non-notarized apps that still carry Safari quarantine. **Right-click → Open no longer works** on Sequoia and later.

Do **not** double-click the app while it is still on the disk image.

### Recommended (works even if double-click is blocked)

1. Open the `.dmg`.
2. Open Terminal.
3. Paste this and press Return:

```bash
bash "/Volumes/Anointed Staff/Install Anointed Staff.command"
```

If the volume name differs, drag `Install Anointed Staff.command` onto the Terminal window, then press Return.

That helper copies the app to Applications, clears quarantine, and opens the desk.

### Manual Terminal install

Copy **Anointed Staff** into **Applications**, then:

```bash
xattr -cr "/Applications/Anointed Staff.app"
open "/Applications/Anointed Staff.app"
```

This also unblocks a v0.2.2 DMG that is already downloaded.

### Privacy & Security

After the blocked-app dialog, open **System Settings → Privacy & Security**, scroll to Security, and click **Open Anyway**. Then launch the app again. That button is available for about an hour after the blocked attempt.

Fully notarized builds (Apple Developer ID secrets in CI) skip these steps. See [developer.md](developer.md).

## Linux

### AppImage (amd64)

```bash
chmod +x Anointed.Staff_*_amd64.AppImage
./Anointed.Staff_*_amd64.AppImage
```

Ubuntu 24.04+ may need FUSE:

```bash
sudo apt install libfuse2t64   # or libfuse2 on older releases
```

### Debian / Ubuntu `.deb` (amd64)

```bash
sudo apt install ./Anointed.Staff_*_amd64.deb
```

Runtime dependency: **WebKitGTK 4.1** (`libwebkit2gtk-4.1-0`).

## Windows

Run the NSIS `.exe` installer. SmartScreen may warn on unsigned builds — choose **More info → Run anyway**.

## After install

Open the desk, load a chapter, confirm notes survive a restart. Optional AI stays off until you turn it on in Settings.
