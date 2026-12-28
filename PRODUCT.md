# Product

<!-- impeccable:product-schema 1 -->

## Platform

adaptive

## Users
Everyday and deep Wikipedia readers (primarily bilingual Traditional Chinese and English readers) who regularly browse long-form articles across desktop and mobile (`*.wikipedia.org`, `*.m.wikipedia.org`). They want a calmer, more legible reading experience with reliable light and dark modes without giving up native Wikipedia workflows.

## Product Purpose
WikiCraft upgrades desktop and mobile Wikipedia into a focused, card-structured reading experience with zero-FOUC light and dark modes. It exists so readers can comfortably consume long encyclopedia articles on Chrome, macOS Safari, iPhone, and iPad while keeping every native Wikipedia capability intact. Success means Wikipedia stays fast, readable, visually consistent across light/dark transitions, and effortless to toggle on or off.

## Positioning
Unlike standalone Wikipedia readers or heavy customizer extensions, WikiCraft transforms Wikipedia **in place** without replacing the site or redirecting users through external servers. It applies cached theme tokens synchronously at `document_start` to prevent flash of unstyled content (FOUC), keeps 100% of logic local with zero telemetry, and ships consistently across Chrome (MV3), Safari Web Extension (macOS, iOS, iPadOS), and native SwiftUI onboarding wrapper apps.

## Operating Context
- **Desktop web**: Chrome (`*.wikipedia.org`, Vector 2022 skin) and macOS Safari.
- **Mobile web**: iPhone and iPad Safari (`*.m.wikipedia.org`, Minerva Neue skin).
- **Native host apps**: macOS and iOS/iPadOS SwiftUI welcome/onboarding wrapper apps that report live Safari extension status and guide users through Safari extension activation and permissions.
- **Controls**: Dual entry points — an in-page header toggle button on Wikipedia and a browser toolbar popup (iOS Safari bottom sheet on mobile).
- **Localization**: Bilingual English (`en`) and Traditional Chinese (`zh_TW` / `zh-Hant`).

## Capabilities and Constraints
- **Confirmed capabilities**:
  - In-place restyling of Wikipedia articles, headings, TOC sidebar, infoboxes, data tables (`.wikitable`), navboxes, and thumbnail figure cards while preserving editing, talk pages, language switching, and revision history.
  - Inline background color normalization so hardcoded article colors remain legible in both light and dark modes.
  - Automatic hiding of Wikipedia's redundant native Appearance panel on desktop.
  - Zero-FOUC synchronous theme application at `document_start`.
  - Minimal control surface currently limited to an enable/pause toggle and appearance mode selection (`light`, `dark`, `system`), synced via `chrome.storage.sync` / `browser.storage.sync` / `localStorage`.
  - Native macOS and iOS SwiftUI welcome view with Safari extension activation guidance and live enabled-state detection on macOS.
- **Hard technical & privacy constraints**:
  - Runs strictly on `*.wikipedia.org` / `*.m.wikipedia.org` locally on the user's device.
  - Zero personal data collection, zero analytics/telemetry, zero advertising libraries, and zero external network requests.
  - Built with WXT + TypeScript (`dist/chrome-mv3` for Chrome, `dist/safari-mv2` referenced by Xcode Safari Extension).
  - Note: `WikiCraft/` (Xcode project and SwiftUI host app) is intentionally gitignored in this repository (`.gitignore`).
- **Terminology**:
  - Traditional Chinese UI uses Taiwanese conventions (e.g., 「維基百科」, 「延伸功能」, 「資訊框」, 「跟隨系統」).
- **Open / planned future direction**:
  - Evaluating optional advanced reading controls (such as font size, reading measure, and serif/sans switching) without sacrificing the simplicity of the default zero-config experience.
  - Evaluating browser expansion beyond Chrome and Safari (e.g., Firefox, Edge).

## Brand Commitments
- **Name**: `WikiCraft` (store listing titles: `WikiCraft — Modern Theme for Wikipedia` / `WikiCraft — 維基百科現代極簡閱讀主題`).
- **Core promise**: Strictly local, zero-tracking, privacy-first reading upgrade that leaves native Wikipedia interactions untouched.
- **Brand assets**:
  - Extension & web icons: `public/icon/16.png`, `public/icon/32.png`, `public/icon/48.png`, `public/icon/128.png`, `public/icon/icon.svg`.
  - Native app icons: `WikiCraft/Shared (App)/Assets.xcassets/LargeIcon.imageset/128.png` and `WikiCraft/Shared (App)/Assets.xcassets/AppIcon.appiconset/`.
  - Bilingual promotional preview banners: `assets/`.

## Evidence on Hand
- **Published apps**:
  - Chrome Web Store: `https://chromewebstore.google.com/detail/wikicraft-%E2%80%94-modern-theme/ognfjghcddiamjpbolbkogkoccdplakj`
  - Apple App Store (macOS, iOS, iPadOS): `https://apps.apple.com/app/id6834004783`
- **Repository documentation**: `README.md`, `README.zh-TW.md`, `CHANGELOG.md`, `PRIVACY_POLICY.md`.
- **Visual assets**: Bilingual Before/After and Light/Dark preview banners in `assets/`.
- **Absences (do not fabricate)**: No verified external user testimonials, third-party press quotes, rating counts, or benchmark metrics are stored in this repository.

## Product Principles
1. **Zero-Config by Default**: Keep the default experience immediately useful with only an enable toggle and appearance mode switch; any future reading controls must not clutter the core workflow.
2. **Respect Native Wikipedia**: Enhance legibility and structure without breaking editing, talk pages, language switching, or revision history.
3. **Strict Local Privacy**: Never introduce tracking, analytics, external servers, or unnecessary host permissions.
4. **Zero-FOUC Speed**: Theme state must apply before first paint so light/dark transitions never flash painfully.
5. **Cross-Platform Parity**: Maintain consistent behavior, terminology, and brand identity across Chrome, macOS Safari, iPhone, and iPad while respecting native OS conventions.

## Accessibility & Inclusion
- Supports bilingual English and Traditional Chinese (`zh-Hant`) reading and UI copy.
- No formal accessibility certification target (e.g., WCAG level or Dynamic Type requirement) is currently specified; keep reading contrast, focus states, and touch targets reliable across desktop and mobile.
