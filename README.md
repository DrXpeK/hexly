# Hexly — Color Picker & Eyedropper

Pick any color anywhere on your screen and instantly copy its **HEX, RGB, HSL or HSV**.
A fast, modern, **open-source** Chrome eyedropper built around privacy and minimal permissions.

<p align="center">
  <img src="store/icon.svg" width="96" alt="Hexly logo" />
</p>

## Why Hexly?

Many color-picker extensions ask for the scary permission *"Read and change all your data on
all websites you visit."* That level of access is **not needed** to pick a color — and it's
exactly the kind of permission that gets extensions flagged as malware.

Hexly does it the right way:

- **2 permissions only:** `storage` (save your history/settings locally) and `clipboardWrite`
  (copy the code). **No** access to your tabs, your browsing, or any website content.
- **No network requests. No analytics. No tracking. No accounts.** Everything stays on your device.
- **100% open source** — audit every line in this repo.
- Built on the browser's **native EyeDropper API**, so it works on any page (including
  `chrome://`, the Web Store, PDFs and local files).

## Features

- One-click eyedropper to sample any pixel on screen.
- Instant **HEX / RGB / HSL / HSV** — copy any format with a click.
- **Auto-copy** the picked color (configurable format) so you can paste right away.
- **Recent colors** history (stored locally), click to re-copy.
- Light/dark theme that follows your system.
- English & Spanish UI (auto-detected).
- Keyboard shortcut to open: `Ctrl+Shift+E` (`⌘+Shift+E` on macOS).

## Install

### From the Chrome Web Store
*(Link will be added once published.)*

### From source (developer mode)
1. Download or clone this repository.
2. Open `chrome://extensions` and enable **Developer mode** (top-right).
3. Click **Load unpacked** and select the **`extension/`** folder.
4. Pin Hexly and click it — or press `Ctrl+Shift+E`.

Works in Chrome, Edge, Brave and Opera (version 95+).

## Usage

1. Click the Hexly icon to open the popup.
2. Click **Pick a color** — a magnifier appears.
3. Click any pixel anywhere on your screen.
4. The HEX (and RGB/HSL/HSV) shows up and is copied to your clipboard. Paste with `Ctrl+V`.
5. Recent colors are saved below; click one to copy it again.

## Development

No build step and **zero runtime dependencies** — plain HTML/CSS/JS.

```bash
# Run the color-conversion tests
npm test            # or: node --test

# Regenerate the icons (needs Python + Pillow)
python scripts/gen_icons.py

# Package a Web Store zip into dist/
pwsh scripts/build.ps1    # Windows PowerShell: powershell -File scripts/build.ps1
```

## Project structure

```
extension/        Loadable extension (this folder is what gets packaged)
  manifest.json   Manifest V3, permissions: storage + clipboardWrite
  popup.html/css/js
  color-utils.js  Pure color math (HEX/RGB/HSL/HSV)
  storage.js      chrome.storage.local wrappers
  _locales/       en + es translations
  icons/          16/32/48/128 PNGs
tests/            Node test for color-utils
scripts/          Icon generator + zip builder
store/            Store listing copy + branding SVG
```

## Before you publish (one-time)

Host [PRIVACY.md](PRIVACY.md) at a public URL (e.g. its raw GitHub URL) — the Chrome Web Store
requires a reachable privacy-policy link in the listing. See
[store/STORE_LISTING.md](store/STORE_LISTING.md) for the full submission checklist.

## Security

Found a vulnerability? See [SECURITY.md](SECURITY.md). Privacy details are in
[PRIVACY.md](PRIVACY.md).

## License

[MIT](LICENSE) — free to use, modify and distribute.
