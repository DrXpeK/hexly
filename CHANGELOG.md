# Changelog

All notable changes to Hexly are documented here. This project follows
[Semantic Versioning](https://semver.org/).

## [1.0.0] - 2026-05-22

### Added
- One-click eyedropper using the native `EyeDropper` API.
- HEX / RGB / HSL / HSV output with per-format copy buttons.
- Auto-copy of the picked color in a configurable default format.
- Recent-colors history stored locally (`chrome.storage.local`).
- Light/dark theme via `prefers-color-scheme`.
- English and Spanish localization.
- Keyboard shortcut (`Ctrl+Shift+E` / `⌘+Shift+E`) to open the popup.

### Security
- Minimal permissions: `storage` and `clipboardWrite` only. No host access, no network,
  no tracking.
