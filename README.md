# WikiCraft — Reading Theme for Wikipedia

**English** | [繁體中文](./README.zh-TW.md)

[![Chrome Web Store](https://img.shields.io/badge/Chrome%20Web%20Store-Install%20WikiCraft-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://chromewebstore.google.com/detail/wikicraft-%E2%80%94-modern-theme/ognfjghcddiamjpbolbkogkoccdplakj)
[![App Store](https://img.shields.io/badge/Safari%20(macOS%20%C2%B7%20iOS%20%C2%B7%20iPadOS)-App%20Store-006CFF?style=for-the-badge&logo=safari&logoColor=white)](https://apps.apple.com/app/id6834004783)

A calm, **Notion & Craft-inspired reading theme** for desktop and mobile Wikipedia (`*.wikipedia.org`, `*.m.wikipedia.org`), built with **WXT + TypeScript + Manifest V3** for **Chrome** and **Safari (macOS, iOS, iPadOS)**.

![WikiCraft Before and After Comparison](./assets/wikicraft-before-after-1280x800.png)

![WikiCraft Seamless Light and Dark Modes](./assets/wikicraft-light-dark-1280x800.png)

---

## Features

- **In-Place Typography & Layout**: Preserves native Wikipedia functionality (editing, talk pages, language switching, and revision history) while refining font hierarchy, line height, CJK line-breaking, and reading column width.
- **Light, Dark & Sepia Modes**: Supports Light, Dark, and warm Sepia paper tones (light mode only), with automatic OS appearance syncing.
- **Zero FOUC**: Applies cached theme CSS variables synchronously at `document_start` before the first frame paints.
- **Card-Styled Infoboxes & Scrollable Tables**: Restyles infoboxes, data tables (`.wikitable`), navboxes, and thumbnail captions as rounded cards. Wide tables scroll horizontally inside their cards instead of clipping columns.
- **Inline Color Normalization**: Neutralizes jarring hardcoded inline backgrounds inside articles while preserving `.notheme`, empty color swatches, transit badges, and climate chart bars.
- **Reading Preferences & Shortcut**: A default-collapsed **Reading Preferences** panel in the popup adjusts Font (Sans / Serif — Serif applies only to article titles and prose), Size (`15px` / `16px` / `18px`), Width (Standard / Wide), and Paper Tone (Default / Sepia), with a one-click Reset. Press `Alt+Shift+T` (`Option+Shift+T` on macOS) outside text inputs to cycle appearance modes.
- **Sidebar & Dark Mode Details**: Hides Wikipedia's redundant right-hand Appearance panel, turns the left Table of Contents into a sticky outline, adds dark-mode styles for diff views, syntax-highlighted code blocks, and gallery thumbnails, and supports RTL thumbnail floats.

---

## Development & Build

```bash
# Install dependencies
npm install

# Start development mode (with HMR)
npm run dev

# Run TypeScript type check
npm run typecheck

# Build Chrome unpacked extension (dist/chrome-mv3)
npm run build

# Build Safari extension assets (dist/safari-mv2)
npx wxt build -b safari

# Package zip for Chrome Web Store upload (dist/wikicraft-<version>-chrome.zip)
npm run zip
```

---

## Loading Unpacked Extension in Chrome

1. Run `npm run build`.
2. Open `chrome://extensions/` in Chrome.
3. Enable **Developer mode** (top-right toggle).
4. Click **Load unpacked** and select the `dist/chrome-mv3` folder inside this project directory.
5. Visit any Wikipedia article (e.g., [Taiwan article](https://zh.wikipedia.org/zh-tw/臺灣) or [English Wikipedia](https://en.wikipedia.org)) to try the theme.

---

## Privacy

WikiCraft runs strictly locally on `*.wikipedia.org` and `*.m.wikipedia.org`. It does not collect, track, or transmit any user data or browsing history. See [PRIVACY_POLICY.md](./PRIVACY_POLICY.md) for details.

---

## Support

WikiCraft is free and open source. If you find it useful, you can support ongoing development:

[![Support on Ko-fi](https://img.shields.io/badge/Ko--fi-Support%20on%20Ko--fi-FF5E5B?style=for-the-badge&logo=kofi&logoColor=white)](https://ko-fi.com/cypresskuo)
[![Support via O'Pay (Taiwan)](https://img.shields.io/badge/O'Pay-Taiwan%20(TWD)-00A651?style=for-the-badge)](https://payment.opay.tw/Broadcaster/Donate/DD53BD0D7CAEF85B9FA1E7F52004C359)
