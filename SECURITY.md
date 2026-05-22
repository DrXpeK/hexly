# Security Policy

Hexly is designed to be safe and auditable. This document explains its security model and how to
report issues.

## Security model

- **Minimal permissions.** The extension requests only:
  | Permission | Why it's needed |
  | --- | --- |
  | `storage` | Save your recent-colors history and settings **locally** on your device. |
  | `clipboardWrite` | Copy the picked color code to your clipboard. |

  It does **not** request `host_permissions`, `tabs`, `activeTab`, `scripting`, content scripts,
  or any access to the pages you visit. It cannot read or modify website content or your browsing.

- **No network.** Hexly makes zero network requests. There is no telemetry, analytics, remote
  code, or external dependency loaded at runtime.

- **No remote/eval code.** All logic ships in the package as plain, readable JavaScript. There is
  no `eval`, no remotely hosted scripts, and no bundled third-party libraries.

- **Native EyeDropper API.** Color picking uses the browser's built-in `EyeDropper` API, which
  only runs in response to an explicit user click and never exposes pixel data without intent.

- **Local-only data.** History and preferences are stored via `chrome.storage.local` and never
  leave the device.

## Reporting a vulnerability

If you discover a security issue, please **do not open a public issue**. Instead:

1. Email the maintainer or open a private security advisory on GitHub
   (`Security` tab → `Report a vulnerability`).
2. Include steps to reproduce and the affected version.

You'll get an acknowledgement, and fixes for confirmed issues will be released as soon as
practical with credit if desired.

## Verifying the published build

Because the source is public, you can compare the code in this repository to the published
extension. The packaged zip contains exactly the contents of the `extension/` folder — no build
transformation, minification, or bundling.
