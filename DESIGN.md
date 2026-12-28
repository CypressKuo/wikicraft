---
name: WikiCraft
description: A calm, Notion & Craft-inspired reading theme for desktop and mobile Wikipedia with Light & Dark modes.
colors:
  encyclopedia-blue: "#2383e2"
  encyclopedia-blue-deep: "#1a6ec4"
  popup-accent-blue: "#1d70c4"
  dark-accent-blue: "#529cca"
  dark-link-blue: "#58a6ff"
  visited-violet: "#5e50a1"
  dark-visited-violet: "#a38ed1"
  red-link-coral: "#d44c47"
  dark-red-link-coral: "#e57368"
  status-green-text: "#146c2e"
  dark-status-green-text: "#56d364"
  paper-white: "#ffffff"
  paper-subtle: "#fbfbfa"
  warm-paper: "#f7f7f5"
  warm-paper-elevated: "#f1f1ef"
  warm-paper-hover: "#eaeae8"
  graphite-strong: "#191919"
  graphite-ink: "#2f3437"
  graphite-secondary: "#6b6f76"
  graphite-muted: "#6e7175"
  hairline-warm: "#e9e9e7"
  hairline-strong: "#dcdcd9"
  switch-track-off: "#d0d0cc"
  charcoal-night: "#191919"
  charcoal-surface: "#222222"
  charcoal-elevated: "#2a2a2a"
  charcoal-hover: "#333333"
  charcoal-text-strong: "#f2f2f0"
  charcoal-text: "#e3e3e1"
  charcoal-secondary: "#9b9b99"
  charcoal-muted: "#91918e"
  charcoal-border: "#2e2e2e"
  charcoal-border-strong: "#3d3d3d"
  sepia-bg: "#f6efe2"
  sepia-surface: "#ece2d0"
  sepia-elevated: "#e4d8c3"
  sepia-text: "#3b3124"
  sepia-text-strong: "#231c13"
  sepia-secondary: "#5c4f3d"
  sepia-muted: "#685a47"
  sepia-border: "#d8ccb6"
  sepia-accent: "#1d64ad"
typography:
  display:
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', 'PingFang TC', 'Noto Sans TC', 'Hiragino Sans', 'Microsoft JhengHei', sans-serif"
    fontSize: "2.35rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', 'PingFang TC', 'Noto Sans TC', 'Hiragino Sans', 'Microsoft JhengHei', sans-serif"
    fontSize: "1.45rem"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "-0.01em"
  title:
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', 'PingFang TC', 'Noto Sans TC', 'Hiragino Sans', 'Microsoft JhengHei', sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0em"
  body:
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', 'PingFang TC', 'Noto Sans TC', 'Hiragino Sans', 'Microsoft JhengHei', sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: "0em"
  label:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Inter', 'PingFang TC', 'Noto Sans TC', sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0em"
  mono:
    fontFamily: "'JetBrains Mono', 'SFMono-Regular', ui-monospace, Menlo, Monaco, Consolas, monospace"
    fontSize: "0.875em"
    fontWeight: 400
    lineHeight: 1.6
  serif:
    fontFamily: "'New York', Georgia, 'Songti TC', 'Noto Serif TC', 'PMingLiU', 'Times New Roman', serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: "0em"
rounded:
  sm: "6px"
  md: "10px"
  card: "12px"
  lg: "14px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  column-gap: "40px"
components:
  header-toggle-pill:
    backgroundColor: "{colors.warm-paper}"
    textColor: "{colors.graphite-secondary}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 11px"
    height: "32px"
  header-toggle-pill-hover:
    backgroundColor: "{colors.warm-paper-elevated}"
    textColor: "{colors.graphite-strong}"
  infobox-card:
    backgroundColor: "{colors.warm-paper}"
    textColor: "{colors.graphite-ink}"
    rounded: "{rounded.card}"
    padding: "10px"
  popup-control-row:
    backgroundColor: "{colors.warm-paper}"
    textColor: "{colors.graphite-ink}"
    rounded: "{rounded.md}"
    padding: "12px"
  popup-segment-active:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.graphite-strong}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "8px 6px"
  popup-status-active:
    backgroundColor: "#e6f4e8"
    textColor: "{colors.status-green-text}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "4px 8px"
---

# Design System: WikiCraft

## Overview

**Creative North Star: "The Digital Encyclopedia Desk"**

WikiCraft treats Wikipedia like a well-lit editorial reference desk: calm, legible, and free of ornamental clutter. Its visual language pairs warm archival paper surfaces in Light Mode with soft charcoal reading surfaces in Dark Mode, allowing dense encyclopedia prose, structured infoboxes, and bilingual CJK/Latin typography to sit together without visual fatigue.

Rather than redesigning Wikipedia into an unfamiliar app, every decision favors quiet restraint and structural clarity. Surfaces separate through gentle tonal steps and crisp 1px hairlines rather than thick borders or floating shadows. Interactive controls remain compact and honest across Chrome, macOS Safari, iPhone, iPad, and the native SwiftUI onboarding wrapper.

WikiCraft rejects flashy gradients, colored glows, decorative blobs, uppercase tracked micro-labels, and generic card-grid padding. On both desktop and mobile, the encyclopedia article remains the sole centerpiece.

**Key Characteristics:**
- Warm off-white paper surfaces (`#f7f7f5` on `#ffffff`) and low-glare charcoal dark surfaces (`#222222` on `#191919`)
- Single functional accent family (Encyclopedia Blue) reserved for links, active toggles, and focus rings
- Bilingual CJK/Latin typographic discipline: `16px` prose, `1.7` line-height, zero body letter-spacing, `line-break: strict`, and balanced main headings
- Tonal layering and 1px hairline dividers first; soft ambient shadows reserved strictly for floating menus and previews
- Native OS respect on macOS and iOS SwiftUI welcome views (semantic Dynamic Type styles, SF Symbols, full keyboard focus, and ≥44pt mobile touch targets)

## Colors

WikiCraft uses a quiet neutral ramp with a single functional blue accent, adapting seamlessly between Light Mode (Warm Paper) and Dark Mode (Charcoal Night) without harsh contrast jumps.

### Primary
- **Encyclopedia Blue** (`#2383e2`, hover `#1a6ec4`; popup accessible variant `#1d70c4`): Links, enabled switch fill, primary SwiftUI CTA, and `:focus-visible` outlines in Light Mode.
- **Charcoal Night Blue** (`#529cca` accent / `#58a6ff` link): Softened blue for Dark Mode controls and high-readability article links.

### Neutral (Light Mode — Warm Paper)
- **Paper White** (`#ffffff`): Primary article canvas and popup background; **Paper Subtle** (`#fbfbfa`) for subtle table-row hover tinting.
- **Warm Paper** (`#f7f7f5`): Infobox cards, figure frames, callouts, search input, popup control rows, and header toggle pill.
- **Warm Paper Elevated** (`#f1f1ef`, hover `#eaeae8`): Infobox subheaders, active TOC rows, hover fills, and dropdown item hovers.
- **Graphite Strong** (`#191919`) & **Graphite Ink** (`#2f3437`): Headings and primary body prose.
- **Graphite Secondary** (`#6b6f76`) & **Graphite Muted** (`#6e7175` in popup for WCAG AA): Captions, metadata, hints, and footer labels.
- **Warm Hairline** (`#e9e9e7`), **Hairline Strong** (`#dcdcd9`), & **Off Switch Track** (`#d0d0cc`): 1px structural dividers, card borders, and clear unchecked switch tracks.

### Neutral (Dark Mode — Charcoal Night)
- **Charcoal Night** (`#191919`): Primary article canvas and popup background.
- **Charcoal Surface** (`#222222`), **Charcoal Elevated** (`#2a2a2a`), & **Charcoal Hover** (`#333333`): Layered card, subheader, and interactive surfaces.
- **Charcoal Text Strong** (`#f2f2f0`) & **Charcoal Text** (`#e3e3e1`): Primary headings and prose.
- **Charcoal Secondary** (`#9b9b99`) & **Charcoal Muted** (`#91918e` in popup): Supporting metadata and muted labels meeting WCAG AA contrast.
- **Charcoal Border** (`#2e2e2e`) & **Charcoal Border Strong** (`#3d3d3d`): Quiet hairline dividers.

### Neutral (Light Mode — Sepia Paper Tone, Optional)
- **Sepia Paper** (`#f6efe2` canvas / `#ece2d0` surface / `#e4d8c3` elevated): Warm archival paper palette available under Reading Preferences when resolved theme is Light; meets WCAG AA (`4.70:1–14.73:1`).
- **Sepia Ink** (`#231c13` strong / `#3b3124` body / `#5c4f3d` secondary / `#685a47` muted) with **Sepia Accent Blue** (`#1d64ad`).

### Semantic
- **Visited Violet** (`#5e50a1` light / `#a38ed1` dark) & **Red Link Coral** (`#d44c47` light / `#e57368` dark): Preserved Wikipedia link semantics for visited and missing articles.
- **Status Green** (`#146c2e` on light tint `rgba(46, 160, 67, 0.12)` / `#56d364` on dark tint `rgba(63, 185, 80, 0.16)`): Active theme badge in the popup meeting WCAG AA contrast.

### Named Rules
**The One Accent Rule.** Use Encyclopedia Blue exclusively for links, active controls, and focus indicators — never as decorative card fills or gradients.

**The Inline Color Preservation Rule.** Normalize jarring hardcoded Wikipedia inline background colors inside infoboxes, tables, and navboxes to tonal surfaces, while strictly preserving `.notheme`, empty color swatches, sports kits, metro badges, and climate chart bars.

## Typography

**Display / Body Fonts:** `'Inter', -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', 'PingFang TC', 'Noto Sans TC', 'Hiragino Sans', 'Microsoft JhengHei', sans-serif` — clean neo-grotesque pairing tuned for mixed Latin and Traditional Chinese long-form reading. Native SwiftUI screens use Apple system semantic styles (`.title2`, `.subheadline`, `.footnote`, `.caption`) so Dynamic Type scales natively.

**Mono Font:** `'JetBrains Mono', 'SFMono-Regular', ui-monospace, Menlo, Monaco, Consolas, monospace` — used strictly for inline `<code>`, `<pre>`, and technical blocks.

**Serif Reading Font (Optional):** `'New York', Georgia, 'Songti TC', 'Noto Serif TC', 'PMingLiU', 'Times New Roman', serif` — local system serif stack applied strictly to article titles and prose when selected; Wikipedia chrome, TOC, infoboxes, tables, citations, and popup stay sans-serif.

### Hierarchy
- **Display** (`#firstHeading`, `700`, `clamp(1.85rem, 3vw, 2.35rem)`, `1.25`, `-0.02em`, `text-wrap: balance`): Article title; mobile Minerva `#section_0` scales smoothly via `clamp(1.65rem, 5vw, 2.15rem)`.
- **Headline** (`h2`, `600`, `1.45rem`, `1.35`, `-0.01em`): Major article sections separated by a single bottom hairline; `h3` (`1.2rem`, `600`), `h4` (`1.05rem`, `600`).
- **Title** (`.brand-title` / `.infobox caption`, `600`, `15px`, `1.4`, `0em`): Popup header and infobox titles.
- **Body** (`16px`, `400`, `1.7`, `0em`, `line-break: strict`): Desktop and mobile article prose and list items.
- **Label** (`12px–13px`, `500–600`, `1.4`, `0em`): Navigation items, TOC links, popup controls, segmented options, and badges. Never uppercase-tracked in CJK or small UI headers.
- **Mono** (`0.875em`, `400`, `1.6`): Inline code and preformatted technical excerpts; numeric TOC indices and popup version tags use `tabular-nums`.

### Named Rules
**The CJK Breathing Rule.** Keep article body at `16px` with `1.7` line-height, `0` letter-spacing, and `line-break: strict` on both desktop and mobile; never apply half-pixel sizes, synthetic italic emphasis, or `650` weights that break CJK system font matching.

**The Dynamic Lang Rule.** Always resolve the extension popup root `<html lang="...">` dynamically (`zh-Hant` / `zh-Hans` / `en`) from the browser UI language so Han glyph variants and line-breaking render accurately.

## Layout

- **Desktop Article Grid** (`≥1120px`): Max container width `1360px` with `clamp(16px, 3vw, 40px)` horizontal padding; two-column grid featuring a `240px` sticky left TOC sidebar, `40px` column gap, and a centered `920px` reading container.
- **Header & Titlebar**: Single horizontal divider under `.vector-page-toolbar` (redundant `.vector-page-titlebar` bottom border removed). Wikipedia's redundant native Appearance sidebar is hidden. Section headings and footnote anchors carry `scroll-margin-top: 72px`.
- **Wide Reading Width (Optional)**: Expands `.mw-page-container` to `1520px`, `.mw-content-container` to `1140px`, and `.skin-minerva` to `960px` on desktop/tablet.
- **Wide Tables & Math Overflow**: Top-level `.wikitable` elements are wrapped in `.wc-table-scroll` for clean horizontal scrolling with `white-space: nowrap` column headers and `tabular-nums`; `.mwe-math-element-block` scrolls horizontally independently.
- **Mobile Wikipedia (Minerva Neue)**: Centered `780px` max-width container with `16px` horizontal padding; at `≤720px`, infoboxes and sidebars expand to full width (`float: none; width: 100%`) while thumbnail figures cap at `max-width: 48%` to preserve text wrapping.
- **Extension Popup**: `min-width: 310px; width: 100%` (fills iOS Safari bottom sheet seamlessly), `16px` outer padding and `16px` vertical gap on a strict 4px grid.
- **SwiftUI Welcome View**: Centered `ScrollView` with `maxWidth: 560`, `24pt` horizontal padding, `20pt` vertical spacing; macOS places action buttons side-by-side (`HStack`), while iOS stacks them full-width (`VStack`) with wrapping allowed for Accessibility Dynamic Type.
- **RTL Support**: `.mw-content-rtl` mirrors default thumbnail figure floats to the left side with balanced margins.

## Elevation & Depth

WikiCraft favors **tonal layering and 1px hairline borders** over heavy drop shadows. Surface steps (`bg` → `surface` → `surface-elevated`) communicate grouping and hierarchy quietly in both Light and Dark modes.

### Shadow Vocabulary
- **Subtle Control Lift** (`0 1px 2px rgba(15, 15, 15, 0.04)` light / `0 1px 2px rgba(0, 0, 0, 0.3)` dark): Search input, data tables, thumbnail cards, and header toggle pill.
- **Infobox Card Lift** (`0 1px 3px rgba(15, 15, 15, 0.04), 0 4px 12px rgba(15, 15, 15, 0.03)` light / `0 2px 8px rgba(0, 0, 0, 0.28), 0 0 0 1px rgba(255, 255, 255, 0.06)` dark): Soft ambient grounding for large right-hand infobox cards.
- **Floating Overlay** (`0 6px 24px rgba(15, 15, 15, 0.1), 0 0 0 1px rgba(15, 15, 15, 0.06)` light / `0 8px 28px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.1)` dark): Dropdown menus, search autocomplete, and Wikipedia reference hover previews (`.mwe-popups`).
- **Active Segment Lift** (`0 1px 3px rgba(15, 15, 15, 0.08), 0 0 0 1px rgba(15, 15, 15, 0.04)` light / `0 1px 3px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(255, 255, 255, 0.06)` dark): Selected appearance tab inside the popup segmented control.

### Named Rules
**The Hairline First Rule.** Separate sections, cards, and rows with 1px hairline borders and tonal surface shifts first; reserve wide ambient shadows exclusively for floating menus and previews that hover over prose.

## Shapes

- **Small (`6px`)**: Dropdown menu items, TOC links, code chips, nested infobox subheaders, thumbnail images, and inner segmented-control buttons (exact nested math: `10px` outer radius − `4px` padding = `6px`).
- **Medium (`10px`)**: Popup control rows, segmented-control track, data tables, navboxes, message boxes, and unified thumbnail figure cards.
- **Card (`12px`)**: Infobox cards (`padding: 10px`) and SwiftUI welcome spec/setup containers.
- **Large (`14px`)**: iOS `LargeIcon` frame inside the SwiftUI welcome view (macOS `NSApp.applicationIconImage` stays unclipped with no double border).
- **Pill (`999px`)**: In-page header toggle button, popup status badge, toggle switch, and category link tags.

## Components

### Header Toggle Pill & Shortcut Toast (Signature Component)
Quiet single-click cycle button injected into Wikipedia's Vector 2022 and Minerva Neue headers, paired with the `Alt+Shift+T` (`Option+Shift+T` on macOS) keyboard shortcut (disabled inside form inputs and `contenteditable` editors).
- **Shape & Color**: Full pill (`999px`), `32px` height (`::after` expands mobile touch hit area to `≥44px`), Warm Paper fill with 1px hairline border, Graphite Secondary text + `14px` stroke icon (`stroke-width: 1.8`).
- **States**: Hover steps to elevated surface and strong text; `:focus-visible` shows `2px` Encyclopedia Blue outline with `2px` offset; active scales subtly to `0.97`; paused state adapts to both light (`#f3f4f6`) and Wikipedia native dark mode (`#27272a`) with `opacity: 0.72`. Dynamic `title`, `aria-label`, and `aria-keyshortcuts="Alt+Shift+T"` announce the next mode or re-enable action. Triggering via keyboard shows a quiet bottom-center `.wc-mode-toast` pill for `1.2s` (respects `prefers-reduced-motion`).

### Popup Reading Preferences (Collapsible)
Default-collapsed `Reading Preferences ›` accordion placed below Appearance in the popup so the first screen stays zero-config.
- **Contents**: Four aligned rows (`Font`: Sans/Serif, `Size`: Small `15px` / Default `16px` / Large `18px`, `Width`: Standard/Wide, `Paper Tone`: Default/Sepia) with unified `180px` compact segmented controls (`8px` outer radius, `2px` padding, `6px` inner button radius, `min-height: 32px`, `38px` on coarse pointers).
- **States**: Shows a small accent dot (and `aria-label` suffix `(Customized)`) plus a conditional `Reset` button only when values differ from defaults; shows `Applies in light mode` when Sepia is selected in Dark Mode; disables cleanly when the global theme switch is paused.

### Infobox Card & Unified Figure Card
Structured reference cards that keep MediaWiki metadata legible without jarring inline colors.
- **Infobox**: `12px` radius, `10px` padding, Warm Paper surface with 1px border, centered `15px` semibold title, `6px`-radius elevated section subheaders, and nested `.infobox-subbox` reset to transparent with no double borders.
- **Figure Card**: Single flex-column container combining image and `<figcaption>` (`10px` radius, `8px` padding, `13px` caption text) to eliminate MediaWiki split-border gaps.

### Popup Enable Toggle Switch
Primary global on/off switch in the toolbar popup.
- **Shape & Color**: `40×24px` pill track (`::after` expands invisible vertical hit target to `≥44px`), unchecked track `#d0d0cc` (`#454543` dark) for clear contrast against the `18px` white thumb, checked fill `#1d70c4` (`#529cca` dark).
- **States**: Keyboard focus renders a `2px` accent outline (`outline-offset: 2px`) on `.switch-slider`; `aria-label` lives exclusively on `<input>` to avoid duplicate announcements.

### Popup Appearance Segmented Control
Three-option `radiogroup` (`Light` / `Dark` / `System`).
- **Shape & Color**: `10px` outer track with `4px` padding and `4px` grid gap; inner buttons `6px` radius, `min-height: 36px`, `14px` stroke icons + `12px` labels.
- **States**: Active tab lifts to elevated background with subtle ring shadow; supports Left/Right/Up/Down/Home/End arrow navigation with roving `tabindex`; when paused, section dims to `opacity: 0.45` and sets `disabled` on all buttons.

### Popup Status Badge
Live semantic indicator (`role="status" aria-live="polite"`).
- **States**: `Active` / `運作中` (confirmed Wikipedia tab, green tint), `Enabled` / `已啟用` (active globally, tab URL unavailable) or `Ready` / `已就緒` (non-Wikipedia tab, blue soft tint), `Paused` / `已暫停` (neutral surface tint).

### SwiftUI Welcome Spec List & Actions
Native macOS / iOS onboarding interface sharing a unified editorial structure.
- **Spec List**: Single `12pt`-radius hairline container holding three `FeatureRow` items separated by `Divider`s, using semantic Dynamic Type text styles and fixed `24×24pt` SF Symbol columns.
- **Action Buttons**: Primary accent button (`minHeight: 44pt` on iOS) + secondary hairline button; side-by-side on macOS, vertically stacked on iOS with wrapping allowed at Accessibility Dynamic Type sizes; full keyboard focus preserved (never `.focusable(false)`).

## Do's and Don'ts

### Do:
- **Do** apply cached theme CSS variables synchronously at `document_start` to prevent FOUC and preserve/restore Wikipedia's native `skin-theme-clientpref-*` classes when toggling.
- **Do** match nested corner radii strictly (`inner = outer − padding`, e.g., `10px − 4px = 6px` in the popup segmented control).
- **Do** keep article prose at `16px` / `1.7` line-height / `0` letter-spacing with `line-break: strict` across both Vector 2022 and Minerva Neue.
- **Do** use native semantic Dynamic Type styles and preserve `≥44pt` touch targets on iOS/iPadOS controls (via layout height or invisible `::after` hit-target expansion).
- **Do** provide visible `:focus-visible` outlines (`2px` accent) on every interactive web control and verify both Light and Dark contrast meets WCAG AA (`≥4.5:1` body/labels).

### Don't:
- **Don't** add gradients, colored glows, floating blobs, or decorative icons/emoji inside the popup, welcome screen, or Wikipedia chrome.
- **Don't** use `text-transform: uppercase` with wide letter-spacing on CJK or small sidebar/menu labels.
- **Don't** use `.lineLimit(1)` on iOS action buttons or `.focusable(false)` on SwiftUI interactive buttons and links.
- **Don't** wrap macOS `NSApp.applicationIconImage` in an extra rounded hairline border that duplicates the squircle margin.
- **Don't** strip inline colors from `.notheme`, empty color swatches, or chart bars inside Wikipedia articles.
- **Don't** add unnecessary `tabs` host permissions just to label non-Wikipedia tabs; fall back honestly to `Enabled` / `已啟用`.
