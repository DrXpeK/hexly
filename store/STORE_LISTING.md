# Chrome Web Store listing — Hexly

Everything you need to fill in the Web Store developer console. Copy/paste the fields below.

---

## Basics

- **Name:** Hexly — Color Picker & Eyedropper
- **Summary (max 132 chars):**
  `Pick any color on your screen and copy its HEX, RGB, HSL or HSV instantly. Open source, no tracking, minimal permissions.`
- **Category:** Developer Tools (alternative: Productivity / Tools)
- **Language:** English (with Spanish localization included)

---

## Detailed description (English)

```
Hexly is a fast, privacy-friendly color picker and eyedropper for your browser.

Pick any pixel anywhere on your screen — web pages, images, even other apps — and instantly get
its color code in HEX, RGB, HSL and HSV. One click copies it to your clipboard, ready to paste.

WHY HEXLY
• Minimal permissions — Hexly only uses local storage and clipboard access. It CANNOT read or
  change the websites you visit, your tabs, or your browsing. Many color pickers ask for "read and
  change all your data on all sites" — Hexly never does.
• No tracking, no analytics, no accounts, no network requests. Everything stays on your device.
• 100% open source — every line is public so anyone can audit it.

FEATURES
• One-click eyedropper powered by the browser's native color picker.
• HEX / RGB / HSL / HSV with one-click copy for each format.
• Auto-copy the picked color so you can paste immediately.
• Recent-colors history, stored locally — click any to copy again.
• Light & dark theme that follows your system.
• English and Spanish interface.
• Keyboard shortcut: Ctrl+Shift+E (Cmd+Shift+E on Mac).

Works in Chrome, Edge, Brave and Opera (version 95+).
```

## Detailed description (Spanish)

```
Hexly es un selector de color y cuentagotas rápido y respetuoso con tu privacidad.

Toma cualquier píxel de tu pantalla —páginas web, imágenes, incluso otras apps— y obtén al
instante su código en HEX, RGB, HSL y HSV. Un clic lo copia al portapapeles, listo para pegar.

POR QUÉ HEXLY
• Permisos mínimos: Hexly solo usa almacenamiento local y acceso al portapapeles. NO puede leer
  ni cambiar los sitios que visitas, tus pestañas ni tu navegación. Muchos cuentagotas piden
  "leer y cambiar todos tus datos en todos los sitios"; Hexly jamás.
• Sin rastreo, sin analítica, sin cuentas, sin peticiones de red. Todo se queda en tu dispositivo.
• 100% código abierto: cada línea es pública y auditable.

FUNCIONES
• Cuentagotas de un clic con el selector nativo del navegador.
• HEX / RGB / HSL / HSV con botón de copiar para cada formato.
• Copia automática del color tomado para pegar de inmediato.
• Historial de colores recientes, guardado localmente: haz clic para copiar otra vez.
• Tema claro y oscuro según tu sistema.
• Interfaz en inglés y español.
• Atajo de teclado: Ctrl+Shift+E (Cmd+Shift+E en Mac).

Funciona en Chrome, Edge, Brave y Opera (versión 95+).
```

---

## Privacy practices tab (required answers)

- **Single purpose:**
  `Hexly lets the user pick a color from anywhere on their screen and copy its code (HEX, RGB,
  HSL, HSV).`
- **Permission justification — `storage`:**
  `Used to save the user's recent-colors history and preferences locally on their device.`
- **Permission justification — `clipboardWrite`:**
  `Used to copy the selected color code to the user's clipboard.`
- **Remote code:** No, the extension does not use remote code.
- **Data collection:** Declare that **no user data is collected**. (No personal info, no activity,
  no web history, no location — nothing is transmitted.)
- **Privacy policy URL:** Host `PRIVACY.md` somewhere public (e.g. the GitHub repo's raw URL or a
  GitHub Pages link) and paste that URL here. The Web Store requires a reachable privacy-policy URL.

---

## Assets to prepare

| Asset | Spec | Notes |
| --- | --- | --- |
| Store icon | 128×128 PNG | `extension/icons/icon128.png` (already generated). |
| Screenshots | 1280×800 or 640×400 PNG/JPEG, 1–5 images | Capture the popup over a colorful page. |
| Small promo tile | 440×280 PNG/JPEG | Optional but recommended for visibility. |
| Marquee promo | 1400×560 PNG/JPEG | Optional. |

Branding source vector: `store/icon.svg` (scale to any size you need).

---

## Submission checklist

1. [x] Repo URL set to https://github.com/DrXpeK/hexly (in `extension/popup.js` and README).
2. [x] Source pushed to the public GitHub repository: https://github.com/DrXpeK/hexly
3. [ ] Host `PRIVACY.md` at a public URL (e.g. https://raw.githubusercontent.com/DrXpeK/hexly/main/PRIVACY.md)
       and note it for the privacy-policy field.
4. [ ] Run `powershell -File scripts/build.ps1` to produce `dist/hexly-v1.0.0.zip`.
5. [ ] Create a Chrome Web Store developer account — there is a **one-time US$5 registration fee**.
6. [ ] Go to the [Developer Dashboard](https://chrome.google.com/webstore/devconsole), click
       **New item**, and upload the zip.
7. [ ] Fill in the description, category, screenshots, icon, and the privacy practices answers
       above.
8. [ ] Submit for review. Review typically takes from a few hours to a few days.

> The packaging and listing content are prepared for you, but the final upload and submission must
> be done from your own Web Store developer account.
