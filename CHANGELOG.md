# Changelog

All notable changes to **WikiCraft** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [Unreleased]

---

## [1.2.0] - 2026-12-28

### Added
- **Collapsible Reading Preferences**: Added a default-collapsed `Reading Preferences` section in the popup offering local, zero-FOUC controls for **Font** (Sans / Serif), **Size** (Small `15px` / Default `16px` / Large `18px`), **Width** (Standard / Wide), and **Paper Tone** (Default / Sepia, Light Mode only with WCAG AA contrast), plus a customized dot indicator and conditional `Reset` button.
- **Keyboard Shortcut & Quiet Toast**: Added `Alt+Shift+T` (`Option+Shift+T` on macOS) to cycle Light / Dark / System modes with a subtle auto-fading bottom toast, automatically disabled inside form controls and `contenteditable` editors.
- **Horizontal Scroll Wrapper (`.wc-table-scroll`)**: Wrapped top-level `.wikitable` elements in rounded horizontal scroll containers so wide tables never clip columns or overflow mobile viewports.
- **Product & Design Documentation**: Added `PRODUCT.md`, `DESIGN.md`, and `.impeccable/design.json`.

### Changed
- **Reading Surface Polish**: Enabled smooth TOC scrolling (respecting `prefers-reduced-motion`), `tabular-nums` for data tables and infobox values, themed scrollbars, `caret-color`, `::selection` tint, `scroll-margin-top: 72px` for sticky header clearance, and Dark Mode styling for `table.diff`, `.mw-highlight`, and `.gallerybox`.
- **Popup Accessibility & Contrast**: Added `:focus-visible` outlines, arrow-key roving `tabindex` across all `radiogroup`s, `disabled` gating when paused, `Active` / `Enabled` / `Ready` / `Paused` status states, language-aware Wikipedia link, subtle `Report issue` link, darkened light-mode tokens to pass WCAG AA, and raised coarse-pointer touch targets (`38–40px`).
- **SwiftUI Welcome View (macOS & iOS)**: Updated iOS setup steps and Settings button copy to match actual iOS paths with troubleshooting guidance, adopted Dynamic Type semantic text styles, restored full keyboard focus, kept macOS `NSApp.applicationIconImage` unclipped, and allowed wrapping on iOS buttons at accessibility sizes.

### Fixed
- **Extreme Article Edge Cases**: Prevented double inversion of Dark Mode math images marked `.skin-invert`/`.skin-invert-image`, enabled scrolling on wide math blocks and panoramic elements, removed double borders on `pre code`, fixed `MutationObserver` root-node sanitization, serialized `saveSettings()` writes against rapid-click races, added `.mw-content-rtl` thumbnail floats, and kept structured tables/infoboxes/citations in sans-serif during Serif mode.
- **Mobile Minerva Parity**: Synced `1.7` line-height, `0` letter-spacing, `line-break: strict`, and `text-wrap: balance` to Minerva Neue, and fixed paused toggle pill contrast in native Dark Mode.

---

## [1.1.1] - 2026-12-16

### Changed
- **SwiftUI Welcome View Polish**: Replaced the three uniform feature cards with a compact, hairline-bordered spec list (`FeatureRow`), updated the title typography, and unified the iOS welcome screen to display the WikiCraft `W` logo (`LargeIcon`).
- **Extension Popup Refinements**: Dynamically sets the root `lang` attribute (e.g., `zh-Hant`) from `chrome.i18n.getUILanguage()`, removed uppercase tracking on section labels, aligned spacing/radii to a 4px grid, and unified Traditional Chinese copy.
- **Wikipedia CJK Typography & Header Polish**: Tuned article body typography to `16px` / `1.7` line-height / `0` letter-spacing with `line-break: strict` and `text-wrap: balance` on `#firstHeading`, removed the redundant `.vector-page-titlebar` bottom border, and aligned infobox card radii.

### Fixed
- **iOS Welcome Action Button Wrapping**: Stacked action buttons vertically on iOS with single-line labels so the Safari Extensions settings button no longer wraps mid-word on narrow screens.

---

## [1.1.0] - 2026-11-24

### Added
- **iPhone & iPad Support (`*.m.wikipedia.org`)**: Added full styling support for mobile Wikipedia (Minerva Neue skin), including top header, left drawer menu, section headings, compact header toggle pill, and full-width responsive Infobox cards on narrow screens.
- **Native SwiftUI Welcome Experience**: Replaced the legacy host app web view on macOS and iOS with a native SwiftUI welcome interface featuring real-time Safari extension status detection, bilingual (English / Traditional Chinese) setup steps, and subtle hover interactions.

### Changed
- **Dynamic Version & Brand Icon**: The toolbar popup now displays the official app icon and automatically reads the extension version from `chrome.runtime.getManifest().version`.
- **Unified Figure Cards**: Refactored thumbnail `<figure>` and `<figcaption>` elements into a single flex card container, eliminating border gaps across desktop and mobile.

### Fixed
- **iOS Safari Bottom Sheet & Toggle Reliability**: Updated popup sizing (`min-width: 310px; width: 100%`), expanded toggle touch targets, and switched to native Promise storage with instant active-tab messaging so theme switching works seamlessly across macOS, iOS, and Chrome.
- **Mobile Drawer & Reading Margins**: Removed header `backdrop-filter` clipping on Minerva Neue so the left navigation drawer opens at full height, and restored `16px` horizontal reading padding with text-wrapping support for thumbnails.

---

## [1.0.1] - 2026-11-13

### Added
- **Promotional Previews**: Added localized English and Traditional Chinese (`zh_TW`) Before/After and Light/Dark preview banners in `assets/`, and embedded them into [README.md](./README.md) and [README.zh-TW.md](./README.zh-TW.md).

### Changed
- **Dropdown Hover Styling**: Added Notion-style rounded hover background (`var(--wc-surface-elevated)`) and refined item spacing for Wikipedia's top-left main menu and dropdown lists.

### Fixed
- **Dark Mode Logo**: Prevented double color inversion on `.mw-logo-wordmark` and `.mw-logo-tagline` when Wikipedia's native `.skin-invert` class is present, ensuring the Wikipedia wordmark renders cleanly in white under Dark Mode.

---

## [1.0.0] - 2026-11-13

### Added
- **Modern Notion & Craft-Inspired Theme**: In-place typography, comfortable line height, and balanced reading width for desktop Wikipedia (`*.wikipedia.org`) while preserving all native editing, talk page, history, and language-switching features.
- **Zero-Config Light & Dark Modes**: Hand-crafted Warm Light and Soft Charcoal palettes with `Light`, `Dark`, and `System` modes, synced instantaneously at `document_start` to prevent flash of unstyled content (No FOUC).
- **Card-Styled Infoboxes & Tables**: Redesigned right-hand infoboxes, `.wikitable`, and bottom `.navbox` elements into rounded cards, with automatic sanitization of jarring hardcoded inline background colors.
- **Smart Sidebar Decluttering**: Automatically hides Wikipedia's redundant right-hand Appearance sidebar and restyles the left Table of Contents (TOC) into a sticky Notion-like outline.
- **Dual-Entry Controls**: Added an in-page top-header toggle pill alongside a minimal toolbar popup for one-click theme switching and pause/resume.
- **Multi-Browser & i18n Support**: Built with WXT + TypeScript (Chrome MV3 & Safari Web Extension) with English (`en`) and Traditional Chinese (`zh_TW`) localization and strict zero-data-collection privacy compliance.
