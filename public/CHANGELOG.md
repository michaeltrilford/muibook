## Header [Start]

## v28.7.1

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/28.7.1)

## Header [End]

### Fixed & Improved

- Fixed broken imports in four chart components and the glass stack that prevented the main package from loading. If you installed 28.7.0, upgrade to 28.7.1.

---

## Header [Start]

## v28.7.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/28.7.0)

## Header [End]

### Known issue

- The published archive has broken imports in four chart components and the glass stack. These also affect the package entry point. Skip 28.7.0.

### Added

- Preview Soft, Cut, Echo, Fold, Grove, Zine, JAL and ANA on the [Icons page](https://muibook.com/icons). Each family covers all 203 icons. SF Symbols remains the default for the component package.
- On the Muibook website, Sensei uses Grove, Paperclip uses Zine, and JAL and ANA use their own families. The Icons page lets you try another family without changing the rest of the site.
- Use `finish="glass"` on `mui-hint` for a translucent label that follows the trigger’s light or dark theme.

---

## Header [Start]

## v28.6.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/28.6.0)

## Header [End]

### Added

- Use `mui-icon-sticky-note` for annotations and `mui-icon-text` for the text tool. Both support all five display sizes and inherit the icon colour.

### Fixed & Improved

- The eight directional arrows now have longer shafts and consistent arrowheads. The icon boxes and control sizes stay the same.

---

## Header [Start]

## v28.5.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/28.5.0)

## Header [End]

### Added

- Use `mui-icon-puzzle-piece` for components and `mui-icon-shapes` for markup tools. Both icons support the standard five display sizes and inherit the current icon colour.

---

## Header [Start]

## v28.4.3

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/28.4.3)

## Header [End]

### Fixed & Improved

- Combobox and Select now use matching down chevrons at every field size. Click targets are unchanged.

---

## Header [Start]

## v28.4.2

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/28.4.2)

## Header [End]

### Fixed & Improved

- Combobox and Chip Input match the gap between tags to their inset at each size. Tags use a neutral fill unless you assign a category colour.
- Combobox wraps tags and moves the search field to the next line when space is tight. Selected options have a neutral fill and a tick. Small and extra-small menus use more compact rows.

---

## Header [Start]

## v28.4.1

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/28.4.1)

## Header [End]

### Fixed & Improved

- Combobox announcements follow selection changes, updated option labels and form resets. Chip Input updates the remove action when a selected label changes.
- Radio Group clears the checked state when its value is cleared. Calendar buttons announce the selected local day and clear it when the date is removed.
- File Upload announces revised messages and exposes the current percentage through the progress bar.

---

## Header [Start]

## v28.4.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/28.4.0)

## Header [End]

### Added

- [Combobox](https://muibook.com/combobox) supports typeahead search and single or multiple selection with simple, descriptive and tabular options.
- [Chip Input](https://muibook.com/chip-input) supports removable status tags with `item-style="status"`.
- [Status](https://muibook.com/status) supports large tags.

### Fixed & Improved

- Chip Input adjusts tag spacing by size and keeps labels and corners intact when the field stacks at a breakpoint.

---

## Header [Start]

## v28.3.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/28.3.0)

## Header [End]

### Added

- Horizontal and vertical stacks support flat, raised, gloss and glass finishes. Buttons and stacks use raised glass by default and support an inset option with `glass-depth="inset"`.
- Global CSS utilities apply surface finishes, glass contrast, depth, radius, padding and gap to custom elements and plain HTML.

### Fixed & Improved

- Glass buttons and stacks follow the nearest theme and can share a canvas backdrop for refraction.
- [Reveal](https://muibook.com/reveal) accepts changes to its `activation` property in React 19.

---

## Header [Start]

## v28.2.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/28.2.0)

## Header [End]

### Added

- [Button](https://muibook.com/button) supports flat, raised, gloss and glass finishes. Glass defaults to AAA contrast with an optional AA target. Stacked Reveal buttons use a solid pocketed surface while folded.
- [Reveal](https://muibook.com/reveal) opens slotted content beside a trigger with fade, slide and curved fan styles.

### Fixed & Improved

- The [Button](https://muibook.com/button) playground centres the finish previews on narrow screens and keeps them clear of the Reveal pocket.
- Illustrations outside the icon grid now omit an invalid SVG transform.

---

## Header [Start]

## v28.1.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/28.1.0)

## Header [End]

### Added

- [Rule](https://muibook.com/rule) supports `pattern="dashed"` and `pattern="dotted"` in both directions. The default remains solid.
- Expanded [Illustrations](https://muibook.com/illustrations) to 96 designs across 24 groups. Filter the gallery by group to compare related illustrations. Each supports five sizes, default and inverted colours, and optional particle motion.

### Fixed & Improved

- Buttons with `width="100%"` now keep the label centred when a single icon sits on either side. Content-sized buttons and `align="start"` keep their existing alignment.

---

## Header [Start]

## v28.0.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/28.0.0)

## Header [End]

### Breaking changes

- The default brand stylesheet now omits the 55 numbered colour swatches and 24 black and white opacity steps. To keep those names, import `@muibook/components/css/mui-legacy.css` after `mui-brand.css`. Components and the browser fallback work without the optional file.
- The 14 categorical hues now use `-light` and `-dark` for the former `-200` and `-800` tones. Both tones retain their original colours. Use `--categorical-purple` to follow the theme or `--avatar-background-purple` for the avatar fill. The 56 former categorical and avatar names have been removed entirely. Update references and overrides even if you load `mui-legacy.css`.
- Internal `--_mui-*` helpers now use the `--mui-*` prefix. Customise components through their documented tokens.

### Added

- The default [token stylesheet](https://muibook.com/css-setup) automatically uses native `--colour()` in supporting browsers and `color-mix()` elsewhere. The optional `mui-tokens-native.css` import lets you test without the fallback.

### Fixed & Improved

- [Button](https://muibook.com/button) and [Link](https://muibook.com/link) icons inside an [Alert](https://muibook.com/alert) keep the alert’s icon colour on hover and keyboard focus.
- Translucent backgrounds, borders and shadows now use the base black or white token with an explicit opacity.

### Theme migration

- Actions, form borders, tabs, switches, progress bars, charts and range inputs now keep their existing colours independently of unrelated roles. If your theme relied on a text override to recolour a primary button, set `--action-primary-background` and `--action-primary-background-hover` directly. Focus follows hover in the default theme.
- Use named bases and tune each role independently. For example, `--blue-500` becomes `--blue`. Other step numbers can differ from the new strengths. If you customised `--white-opacity-5` for secondary actions, override `--action-secondary-background-hover` and `--action-secondary-background-focus` directly to keep that treatment.

---

## Header [Start]

## v27.6.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/27.6.0)

## Header [End]

### Added

- The default Mui theme now derives [semantic colours](https://muibook.com/semantic-design-tokens) from named bases. Adjust a single role between swatches to meet its contrast target without changing the rest of the palette. The theme source uses `--colour()` and the package ships standard CSS `color-mix()`.
- [Dynamic tokens](https://muibook.com/dynamic-design-tokens) shows how strength 142 keeps secondary text readable on dark surfaces. Expand an expression on the semantic or [component token](https://muibook.com/components-design-tokens) page to inspect its resolved CSS.

### Fixed & Improved

- The default theme passes all 64 experimental APCA text targets and 1,516 AA colour checks across light and dark modes.
- Financial charts, comparison charts and market sparklines now convert browser-resolved OKLab colours to sRGB for the chart renderer.
- Flush [Card](https://muibook.com/card) bodies round only the exposed outer corners. [Calendar](https://muibook.com/calendar) keeps all seven day columns aligned in narrow layouts.
- [Radio](https://muibook.com/radio) labels fill the available row and the control stays round when text wraps. The [Record Store](https://muibook.com/record-store) example uses this to align ticket prices.

### Theme migration

- All 55 [numbered swatches](https://muibook.com/brand-design-tokens) retain their previous sRGB values. If you override a swatch such as `--grey-300`, only styles that reference it directly will change. Override `--text-color-secondary` for that role or `--grey` for the whole neutral palette, then recheck contrast.

---

## Header [Start]

## v27.5.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/27.5.0)

## Header [End]

### Added

- [Prompt](https://muibook.com/prompt) supports `actions-layout="inline"` for persistent controls and an optional top-right `dismiss` slot. The default sliders button toggles tools. Escape collapses open tools before dismissing a dialog.
- [Heading](https://muibook.com/heading) and [Body](https://muibook.com/body) support optional `trim` for vertical spacing, `wrap` for balanced or pretty line breaks and `tabular` for equal-width digits. Change or remove them live. Existing layouts keep their defaults.
- [Form Section](https://muibook.com/form-section) supports elevated and recessed surfaces. [Dialog](https://muibook.com/dialog), [Drawer](https://muibook.com/drawer) and [Header Bar](https://muibook.com/header-bar) support elevation. Choose a fill level of 50, 100, 200 or 300.
- Header Bar can raise its surface on scroll with `elevate-on-scroll`. It follows the nearest scrolling container or page. Set `scrollTarget` to follow a separate panel.
- [Alert](https://muibook.com/alert) and [Message](https://muibook.com/message) accept `surface="elevated"` and keep their feedback colours.

### Fixed & Improved

- Escape closes a [Dropdown](https://muibook.com/dropdown) even while it is opening. [Button](https://muibook.com/button) keeps its accessible label, expanded state and keyboard shortcuts in sync when attributes change or are removed.
- The default Mui theme uses 16 px corners for dialogs, form sections and stacked mobile drawers, and 12 px for alerts and messages.

---

## Header [Start]

## v27.4.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/27.4.0)

## Header [End]

### Added

- [Card](https://muibook.com/card) supports elevated and recessed surfaces at levels 50, 100, 200 and 300. Set `concentric` on the outer card to align nested corners. Large enclosing cards use 60 px of padding on all sides from 768 px. Ordinary cards keep their spacing.
- [File Upload](https://muibook.com/file-upload) adds dropzone and compact variants, multiple selection, validation and image previews. Apps can show progress and handle cancellation, retry, removal and replacement for each file. The original picker and `file-upload` event still work.
- [Color Input](https://muibook.com/color-input) adds `variant="field"` for typing or pasting a six-digit hex colour beside the picker. [Theme Builder](https://muibook.com/theme-builder) uses it for brand colours and ramp stops.
- [Alert](https://muibook.com/alert) and [Message](https://muibook.com/message) support solid and patterned leading accents. Paperclip uses patterns by default. Set `start-accent="none"` to hide them. Alert also supports `layout="stacked"` for a label above the message.
- The [icon gallery](https://muibook.com/icons) adds 136 icons, including Share, Lock, Person and directional arrows. The gallery now lists all 199 glyphs from the component manifest.

### Fixed & Improved

- The [default Mui theme](https://muibook.com/semantic-design-tokens) now has nine ordered surface levels in each mode. Tested text, status colours, focus rings and controls meet AA contrast targets. The numbered colour swatches are unchanged.
- Mui cards now use 16 px corners across the library and storefront. The nested examples pair Elevated 100 with Recessed 50. Custom themes keep their chosen card radius.
- Default Mui form controls and actions now share 6 px, 8 px and 12 px corners at extra-small, small and medium sizes. Large controls keep their 16 px corners.
- [Slide Frame](https://muibook.com/slide-frame) preserves its aspect ratio and scrolling preference in fullscreen, handles rejected fullscreen requests and keeps keyboard focus during navigation. Try the new A4 landscape preset in the interactive report.
- Alert and Message respond to changes in slotted content and actions. Removed controls regain their original attributes.

---

## Header [Start]

## v27.3.1

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/27.3.1)

## Header [End]

### Fixed & Improved

- Fixed a browser freeze when a Context Bar and a nested Menu repeatedly changed the same buttons’ sizes. The Menu now controls its own items.

## Header [Start]

## v27.3.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/27.3.0)

## Header [End]

### Added

- Generate light and dark themes with the same engine as Theme Builder using `@muibook/components/theme`. Includes scoped CSS, token contrast results and TypeScript declarations.

### Fixed & Improved

- Removed the duplicate `ring` entry for `mui-prompt` in the custom elements manifest. Its boolean default remains `false`.

## Header [Start]

## v27.2.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/27.2.0)

## Header [End]

### Added

- Mui now exposes `--grey`, `--red`, `--orange`, `--green` and `--blue` in CSS using the existing 500 values.
- Feedback colours support adjustable seed colours and strengths for backgrounds, text and icons.

### Fixed & Improved

- Improved Mui contrast for status text, form controls, focus outlines and buttons in light and dark modes. Existing colour ramps are unchanged.

## Header [Start]

## v27.1.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/27.1.0)

## Header [End]

### Added

- Added `json-rule-slices.ts` for budgeted local-LLM assembly: always-on `promptCore` plus intent packs for Forms, Accordion, Navigation, Feedback, Tables, Assets, Prompt UI, Charts, Slides, and Media, with `muiscanAddendum` only for MuiScan input.
- Added `assemblePrompt` and `resolvePromptPacks` on `@muibook/components/agent/prompts` so Redactd and similar apps can send only the catalog groups a request needs.
- Added `prompt-core-rules.md`, the compact JSON-tree contract used by slice `promptCore`.

### Changed

- Removed `@muibook/components/agent/keywords`. Keyword mappings stay in Knowledge and MCP `find_component`; they are no longer copied into `agent/` or the Redactd Canvas plugin bundle.
- Agent Prompts and Keywords resource pages now document slice assembly and MCP keyword routing instead of the old agent keyword export.
- Design-asset guidance now lists absolute `https://muibook.com/images/...` URLs for Image `src` and SmartCard `partner`, `logo`, and `bg-image`.

### Fixed & Improved

- Slice `promptCore` is the short rule list, one-line catalog, and tokens only. Composition essays, shell/profile/slat guides, and chart-data essays stay in `json-rules.ts` for MCP so a typical Generate call stays near 2k tokens on Groq-sized models.

---

## Header [Start]

## v27.0.1

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/27.0.1)

## Header [End]

### Fixed & Improved

- Destination `dynamic-attrs.json` now matches runtime stamps: Card Body/Footer `inner-space`, Card `inner-space-top` set-when copy, Menu/Alert/Result/Prompt destination attrs, and `usage` on Slat Group (`card` / `accordion`), Code and Tab Bar (`surface`), Button (`input` / `header-bar`), Link and Chip (`input`), Dropdown (`header-bar`), Avatar Chip (`media-player`), and Avatar (`color-input`). Valued destination attrs list each stamp separately (`usage="card"`, `usage="accordion"`) with who sets it.
- Inline `mui-code` is now one `inline-flex` chip with baseline alignment, so punctuation immediately after a snippet sits flush instead of leaving a nested `inline-block` gap. Inside Body or List Item prose, `prose-slot` also reduces chip padding to `var(--space-000) var(--space-050)` so the snippet sits in the text line.
- `mui-card-body` re-scans descendant childList changes (not only first paint) so late-mounted or mapped Slats still receive `card-slot`; `mui-slat-group` with `usage="card"` stamps eligible Slat and File Diff children as they appear.
- Dialog-promoted Dropdowns write `top` / `left` before `.show`, and unpositioned portals stay `visibility: hidden`, so Menus inside a native modal no longer flash at the viewport origin.

---

## Header [Start]

## v27.0.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/27.0.0)

## Header [End]

### Breaking Changes

- `mui-button-group` now passes `space` through as the authored CSS gap value. Replace bare token scales such as `space="100"` with `space="var(--space-100)"`.

### Added

- Added declarative `value` support, child `active` synchronization, and disabled-tab handling to `mui-tab-bar`, with focused interactive stories.
- Added `space` to `mui-button-group`, defaulting to `var(--space-300)`.
- Added `close-shape="circle"` to Dialog and Drawer for their built-in close actions.
- Added native Input target attributes: `autocomplete`, `readonly`, `autocorrect`, `autocapitalize`, and `spellcheck`; required fields now expose native validation and a visible label asterisk.
- Added `width` to `mui-link`, matching Button's CSS-width contract and story coverage.

### Fixed & Improved

- Dialog now reapplies surface usage when opened and when slotted content changes, keeping dynamically mounted Tab Bars surface-aware.
- Textarea now fills its assigned height while retaining its rows-based minimum height.
- Improved Tab stories with clearer grouping, panel spacing, selection state placement, and secondary demonstration controls.

---

## Header [Start]

## v26.1.1

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/26.1.1)

## Header [End]

### Fixed & Improved

- Fixed `mui-icon-drag` viewBox and coordinate scaling by aligning it with the core `0 0 36 36` icon system grid, resolving oversized rendering and edge clipping in action containers.
- Standardized all remaining icons (`mui-icon-vertical-ellipsis`, `mui-icon-stop-fill`, `mui-icon-speaker-mute`, `mui-icon-speaker-one-wave`, `mui-icon-speaker-two-wave`, `mui-icon-reload`, `mui-icon-play-fill`, `mui-icon-picture-in-picture`, `mui-icon-pause`, and `mui-icon-fullscreen`) to the canonical `0 0 36 36` component pattern with updated vector coordinates, retiring `icon-helper.ts`.
- Added `mui-icon-drag` to the Icons story page under circular icon buttons and the icon-type gallery grid.
- Added `mui-icon-calendar`, `mui-icon-checkmark`, and `mui-icon-search` to the `@muibook/components/mui-icons` bundle export.

---

## Header [Start]

## v26.1.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/26.1.0)

## Header [End]

### Added

- Added `mui-icon-drag`, a six-dot movement affordance with the standard Muibook icon size and colour API.
- Added `mui-color-input`, a controlled colour picker aligned to the Muibook form input size scale (`x-small`, `small`, `medium`, `large`), featuring accessible labelling, persistent supporting descriptions (attribute and rich slot), contrast-aware hexadecimal text with one-click copy, before/after companion preview slots, `hide-value` solid swatch presentation, and composed `input`/`change`/`copy` events.
- Added `space` and `aligny` attributes on `mui-row` for configurable cell gap tokens and vertical row item alignment.
- Added `alignx` attribute on `mui-cell` (`start`, `center`, `end`, `space-between`) for explicit cell horizontal alignment.
- Added `align` (`start`, `center`, `end`) and `input-mode` (`decimal`, `numeric`, `text`, etc.) attributes on `mui-input` for quantitative and right-aligned values with `tabular-nums` font spacing and automatic decimal/numeric keystroke and paste filtering, alongside `inside-start` and `inside-end` slot support for currency and unit affixes.
- Enhanced `mui-hint` with multi-density size scaling (`x-small`, `small`, `medium`, `large`) across tooltips and portal overlays.
- Added dedicated semantic state color presets for respective validation icons (`mui-icon-check` with `color="success"`, `mui-icon-warning` with `color="warning"`, `mui-icon-attention` with `color="error"`, and `mui-icon-info` with `color="info"`), alongside `default`, `inverted`, `secondary`, and custom CSS color support across all icon components.
- Added dedicated badge normalization and placement logic in `mui-input`: slotted badges in `inside-before`, `inside-start`, `inside-after`, and `inside-end` automatically map to optimal badge sizes (`x-small` input $\rightarrow$ `xx-small` badge, `small` $\rightarrow$ `small`, `medium` $\rightarrow$ `medium`, `large` $\rightarrow$ `large`) and apply dedicated, snug cluster offsets (`var(--space-100)` for `x-small`, `var(--space-200)` for `small`) without altering standard icon, hint, or currency offsets.

### Fixed & Improved

- Refactored `mui-table` horizontal gutters to `mui-row` with automatic `card-slot` inset inheritance inside `mui-card-body`, and added `min-width: 0` to `mui-cell` to support body text truncation.
- Balanced `mui-card` `size="small"` spacing: updated body padding and `--card-layout-inline-space` to `var(--space-400)`, and set header/footer padding to `var(--space-300) var(--space-400)`.
- Added `overflow: hidden` and border radius clipping to `mui-card[size="none"]` and `mui-card-body[size="none"]` so edge-to-edge charts, canvases, and media cleanly respect the card's rounded boundary.
- Updated `mui-input` and `mui-textarea` character count (`.char-count`) and `.meta` container with size-proportional typography (`xxs` through `m`), `tabular-nums` alignment, inline margins, and size-specific top spacing (`var(--space-200)` for large).
- Added authoritative knowledge fragments and JSON rules for Card-Embedded Comparison Charts with dropdown timeframe actions and Slat multi-item progress rows with even column alignment.

---

## Header [Start]

## v26.0.1

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/26.0.1)

## Header [End]

### Fixed & Improved

- Dropdown menus without an authored width now measure their widest item, including icons, action gaps, padding, and Menu inset, before clamping the surface to the available viewport; guarded ResizeObserver updates remain position-only.
- Removed the extra inset Menu bottom padding applied when Body content is present, keeping inset spacing consistent at every Menu size.
- Removed the small-size Link semibold overrides so `xx-small` and `x-small` Links inherit the standard action weight.

---

## Header [Start]

## v26.0.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/26.0.0)

## Header [End]

### Breaking Changes

- Removed Dialog `content-max-height` and its implicit `60vh` body cap. Use `max-height` to constrain the complete Dialog surface; the body scrolls within the remaining space.

### Added

- Added viewport-safe `max-height` support to `mui-dialog` for capping the complete surface while keeping header and actions fixed around a flexible content region.
- Added opt-in Media Player `no-radius` for flush and edge-to-edge surfaces; Prompt media previews use it inside their unpadded internal Dialog.
- Added focused Dropdown intrinsic-width, Prompt-in-native-dialog, and Dialog content-sizing stories.
- Added Input `description` and a richer `description` slot for size-aware persistent supporting text, automatically associated with the native control through an internal `aria-describedby` target.
- Extended the same supporting-description attribute, rich slot, stepped typography, spacing, and accessible association to Select, Textarea, and Radio Group.
- Date Picker, Time Picker, Search Input, and Chip Input now forward their supporting `description` attribute and rich `description` slot to their internal Input.
- Field now forwards its `description` attribute to the primary slotted control, matching its existing label, size, optional, and validation-state forwarding; a focused story demonstrates plain and rich supporting guidance.

### Fixed & Improved

- Body now synchronizes direct inline Link children to its own text size, keeping composed prose on one typography scale without repeated Link size attributes; a focused size-scale story covers the composition.
- Fixed the portaled Dropdown intrinsic-width ResizeObserver loop by separating initial width measurement from guarded, position-only resize updates.
- Dropdown now resolves an open ancestor native dialog, promotes its Menu into the browser top layer, and cleans up the portal when that dialog closes.
- Dialog backdrop handling now ignores clicks originating from descendants such as a top-layer Dropdown Menu, and native Escape dismissal keeps the host `open` state in sync.

---

## Header [Start]

## v25.1.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/25.1.0)

## Header [End]

### Added

- Added `slot="badge"` to `mui-button` for positioning notification badges (`mui-badge`) at the top-right corner of standard and icon-only buttons.
- `mui-button` automatically tracks `has-badge` destination attribute when content is slotted into `slot="badge"`.
- `mui-button` automatically scales slotted notification badges relative to button size (`xx-small`, `x-small`, `small`, `medium`, `large`).
- Added `width` attribute to `mui-button` (defaults to `auto`, accepts custom metric values such as `100%`, `200px`, `16rem`).
- Added `shape="circle"` attribute to `mui-button` for rendering fully circular icon-only action buttons (`aspect-ratio: 1 / 1`).
- Added `gap` attribute to `mui-button` for overriding internal slot spacing between `before`, `label`, and `after` slots (e.g. `gap="var(--space-200)"`).
- Added standalone `mui-header-bar` (`HeaderBar`) component for top application shell and workspace headers with automatic drawer column alignment (`left-width`, `right-width`), height token binding (`size="x-small | small | medium | large"`), surface variants (`default | transparent`), and bottom border toggle (`bottom-border`).
- Added optional keyboard-accessible `resize-rail` controls to `mui-header-bar`, including minimum column/main widths, shared Drawer rail tokens, and resize start/update/end events for synchronized shell layouts.
- Added dedicated Storybook story page for `mui-header-bar` featuring responsive 2-column and 3-column headers, custom right sections, height size scales, responsive container-query alternatives, Push Drawer Shell, and synchronized Push Rail Drawer Shell examples.

### Fixed & Improved

- Updated `:host([height])` and `:host([width])` selectors in `mui-v-stack`, `mui-h-stack`, and `mui-grid` to exclude `auto` (`:not([height="auto"])`, `:not([width="auto"])`), preventing intrinsic shrink-wrapping from breaking when explicit `auto` is set.
- Fixed `shape="circle"` CSS specificity so circular border-radius and padding win over size-variant rules.
- Updated size-specific gap CSS rules (`xx-small`, `x-small`, `small`, `large`) in `mui-button` to fallback to `var(--button-gap, ...)` so `gap="..."` works dynamically across all button sizes.
- Updated `MuiTube` composition header toolbar buttons with `shape="circle"` and sidebar navigation actions with `align="start"` and custom slot gaps (`gap="var(--space-200)"` and `gap="var(--space-300)"`).
- Removed `default-open` condition from Component navigation accordion sections in navbar for improved tab navigation order.
- `mui-badge` now enforces equal `min-width` and `min-height` with flex centering and text alignment (`box-sizing: border-box`, `justify-content: center`, `text-align: center`), ensuring single-digit count indicators render as crisp, centered circles.
- Button story page now includes a dedicated **Notification Badges** story card demonstrating variant selection guidelines and scale auto-sizing across action types.
- Avatar Chip Dropdown examples now include x-small through large profile actions with trailing chevrons.
- Buttons containing an Avatar Chip and trailing down-chevron now apply size-aware logical edge spacing, with more space at x-small and small; the chevron inherits its size from Button.
- Avatar-only Buttons now use the Button `size` as the source of truth and resize their Avatar to the matching action footprint; the Button story demonstrates x-small through large options.
- Header Bar now applies the explicit `usage="header-bar"` composition context: unsized Dropdowns inherit Header Bar size, pass it to their trigger and Menu, and profile Buttons pass matching density to Avatar Chip or Avatar content while chevrons inherit action size.
- Standard non-circular Header Bar Buttons fill the bar height with square edges; circular and Avatar-only actions retain their normal action-size footprint. Header Bar Avatar and Avatar Chip content maps its avatar footprint to the matching action-size token (for example medium uses `4.4rem` rather than the standalone medium Avatar’s `4.8rem`).
- Header Bar now reapplies Dropdown and Button composition context after their custom-element definitions are upgraded, ensuring full-height profile actions and action-sized avatars activate reliably regardless of component registration order.
- Header Bar notification actions now demonstrate attention badges through the Button `badge` slot.
- Header Bar stories now use medium Search Inputs and secondary circular notification actions consistently.
- Standard Header Bar action groups now use `var(--space-500)` between the notification action and profile Dropdown.
- Full-height profile Dropdown examples now meet the Header Bar’s right edge: main-region compositions retain only their left inset, while the terminal right-slot wrapper uses no padding.
- Header Bar’s **Size Scale** story now pairs matching Search Inputs and inherited secondary notification actions with separate x-small through large comparisons for Avatar Chip and Avatar-only profile Dropdown actions.
- Header Bar’s **Size Scale** Responsive wrappers now observe their own available story width and use complete compact Header Bar alternatives instead of placeholder text-only fallback bars.
- In the Header Bar **Size Scale**, the x-small bar now composes small Search Input, notification Button/icon, and profile Dropdown controls for a more usable compact action density.
- Circular Buttons now use a tighter base notification badge placement, with `x-small` Buttons tuned to `translate(40%, -40%)` and `small` Buttons to `translate(32%, -32%)`; the full comparison is demonstrated in the **Notification Badges** story.
- Header Bar shell stories now demonstrate complete responsive alternatives, container-aware main actions, Drawer toggle synchronization, left-slot reassignment when navigation closes, and immediate bidirectional width updates between Header Bar and Drawer.
- Added a non-prescriptive Header Bar composition-density knowledge fragment covering compact, standard, and spacious sizing options for search, circular actions, notification badges, profile Dropdowns, Avatar Chips, and responsive alternatives.
- Retired the legacy hand-built Grid header from Drawer shell knowledge. Global app shells now compose `HeaderBar` and Drawer as siblings, synchronize Drawer width through `HeaderBar.left-width`, and defer header sizing, borders, surfaces, profile actions, and responsive choices to Header Bar behavior and its composition-density guide.
- Added a canonical Avatar Chip Profile Actions knowledge fragment covering valid Dropdown anatomy, standalone and Header Bar emphasis, inherited sizing, chevron behavior, Avatar-only alternatives, and complete JSON composition. Header Bar and Avatar Chip story code examples were audited against their rendered examples.
- Fixed `mui-field` success and error message icons by mapping its public validation variants to the renamed Body semantic treatments (`positive` and `attention`).
- Added Header Bar destination metadata for the runtime `has-left` and `has-right` attributes so generated dynamic-attribute knowledge matches its slotted column behavior.
- Added an Icons story showing every icon inside circular secondary Buttons across the full Button size scale, with left, right, up, and down chevrons listed first.
- Reduced the shared `xx-small` icon footprint from `1.3rem` to `1.2rem` across standalone icons, Icon Toggle, and the shared icon helper.
- Aligned slotted icons in `xx-small` Body text with a dedicated vertical offset while preserving the existing `x-small` alignment.
- Updated Chip Rail overflow actions to use circular Buttons while continuing to inherit the rail size and automatic icon sizing.

---

## Header [Start]

## v25.0.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/25.0.0)

## Header [End]

### Breaking Changes

- Replaced the inverted `mui-drawer` boolean attribute `drawer-space` with `panel-padding="default | none"`. Use `panel-padding="none"` to remove padding from the drawer panel without affecting the adjacent page region.

---

## Header [Start]

## v24.0.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/24.0.0)

## Header [End]

### Added

- `mui-card` now supports `size="none | small | medium | large"` and propagates that spacing density to direct Card Header, Body, and Footer sections.
- Card Header and Card Footer now expose the same size scale as Card Body, while Button Group footers continue to remove their top padding.
- `mui-card usage="grid | h-stack"` now gives Card Body the flexible row in equal-height Grid and H Stack compositions while preserving direct-child order and auto-sized elements such as `mui-rule`.
- `mui-table` now supports `size="xx-small | x-small | small | medium | large"` and propagates it to owned heading and body rows.
- Accordion Block now supports `xx-small` and `x-small` alongside its existing sizes, with size-aware heading typography, disclosure icons, and detail spacing while retaining medium as the default baseline and keeping heading level semantic.
- `mui-slat` now supports `x-small | small | medium | large`; Action Slats pass their size to the internal Button so action height and typography follow the same scale.
- `mui-market-sparkline` now supports `scale="both | time | price | none"`, keeping its bottom time scale and right-side value scale hidden by default while allowing either or both to be shown when needed.
- Added shared, composable chart-header guidance for Market Sparkline, Financial Bar Chart, and Comparison Chart JSON trees, including named-slot placement and adaptable Muibook header compositions.

### Improved

- Tables, Accordions, and Slats composed in Card Body now use Card-size-aware insets. Edge-to-edge `size="none"` Slats retain their internal row inset without applying a negative Slat Group offset.
- Card, Accordion, Table, and Slat stories now include size comparisons for reviewing density and Card offsets.
- Market Sparkline stories now compare all four scale treatments, and the chart API guidance consistently identifies the bottom time scale and right-side value scale.
- Structured chart-data knowledge now documents exact JSON contracts, finite numeric values, chronological and unique times, valid OHLC relationships, Financial Bar Chart units and signed values, and raw-series requirements for Comparison Chart modes.
- Generated Muibook and Redactd Canvas knowledge now treats chart headers as adaptable compositions rather than fixed anatomy and includes the shared chart data and header rules in the relevant build outputs.

### Fixed

- Rich-content Dropdown stories and the internal Date and Time Picker menus now declare explicit viewport-safe widths so Calendar, Timeslot, Smart Card, and upload content remain inside the Menu surface.
- The internal Time Picker Menu now clips its scrolling wheel content to the rounded surface boundary.
- Badge documentation, JSON rules, and generated skills now use only the supported `neutral | positive | warning | attention | overlay` variants and explicitly reject `secondary`, `default`, and `error`; unsupported runtime values safely fall back to neutral.
- `mui-avatar-chip` now supports `background` and `background-color`, forwarding named treatments or custom CSS colors to its internal avatar and documenting both options in a dedicated story.

---

## Header [Start]

## v23.0.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/23.0.0)

## Header [End]

### Fixed

- `mui-drawer` now clears stale host-level `inert` when switching out of overlay mode, preventing workspace drawers from becoming unselectable in React-driven editors.
- `mui-drawer` workspace panels now keep open left and right regions interactive in bounded or narrow canvases, including Redactd Canvas compositions.
- `mui-drawer` now supports `hide-header` to explicitly suppress built-in header chrome, and no longer renders the legacy spacer used for old header height preservation.
- `mui-dialog` now supports `hide-header` for consistent built-in header suppression, and its title and actions slots now use stronger assigned-node content detection.
- `mui-submenu` now closes its portalled nested menu when tapping outside it, fixing mobile dismissal after opening a submenu trigger.
- `mui-carousel-controller` now uses more forgiving touch and pen swipe detection, improving mobile panel swiping while preserving vertical page scroll.
- Muibook generation guidance now preserves default `mui-slat` columns unless custom tracks are clearly required, and prefers push drawers for single menu-triggered side panels instead of workspace drawers.

---

## Header [Start]

## v22.0.1

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/22.0.1)

## Header [End]

### Fixed

- `mui-drawer` now updates dynamically when a prop is injected, correctly propagating to the underlying update logic.

---

## Header [Start]

## v22.0.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/22.0.0)

## Header [End]

### Breaking

- Submenu now owns its tertiary, start-aligned Button trigger and fixed size-mapped chevron, preserves size-specific trailing chevron spacing inside non-inset Menus, inherits size from a parent Menu, and has a dedicated storefront page covering standalone composition, first/middle/last action placement, parent-level search, and viewport-aware portal positioning.
- Migration: Remove authored trigger chevrons and avoid setting Button variant, alignment, weight, or size. Author a label-only direct Button followed by the nested Menu; set size on Submenu when standalone or on its parent Menu when composed.

### Improved

- Installable Muibook skills now use the standard `skills/<name>/SKILL.md` structure across the source repo and Muibook Knowledge package. Muibook Components replaces the retired Compose Web Components guide, while the MCP resolves the legacy compose id as an alias from `skill-index.json`. The former Skills storefront route now redirects to the consolidated Skills & Knowledge Base section on Plugins & MCP.
- Muibook agent knowledge now standardizes equal Grid tracks with `repeat(N, minmax(0, 1fr))`, requires complete spacing token references such as `var(--space-400)`, prefers container-based responsiveness for reusable compositions, distinguishes Card width from Card Body padding sizes, and treats unsupported Redactd Canvas components as useful registry gaps rather than failed work that must be deleted or rebuilt.
- Muibook chart knowledge now documents how to populate Redactd's structured Data and Series controls for Financial Chart, Market Sparkline, Financial Bar Chart, and Comparison Chart, including exact schemas, complete tree examples, and coherent illustrative-data generation.

---

## Header [Start]

## v21.0.1

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/21.0.1)

## Header [End]

### Fixed

- Package builds now publish Lightweight Charts and Fancy Canvas under `dist/esm/vendor`, allowing financial components to load directly from npm CDNs without missing `dist/esm/node_modules` requests or browser import maps.

---

## Header [Start]

## v21.0.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/21.0.0)

## Header [End]

### Added

- Carousel now owns a Card-like border by default and supports independent `borderless` and `radius="none"` options for flush embedded compositions.
- Carousel now supports touch, pen, and mouse swipe navigation by default, including horizontal intent detection, edge resistance, direct release-direction navigation, temporary selection suppression, interactive-control protection, and a `swipe="none"` opt-out.
- Illustration Trash now supports `motion="none | once | loop"` for internal particle choreography. One-shot motion uses a staggered reveal, while loop provides faster floating and fading particles; `play()`, `pause()`, and `restart()` controls and reduced-motion support are included.
- Added `variant="unstyled"` to Button and Link for wrapping structured, non-interactive content such as Card while removing action chrome, sizing, padding, typography, and link decoration without removing native semantics or focus treatment.
- Added `mui-menu` as the reusable visual surface for Dropdown menus and standalone overlay composition exploration. `mui-dropdown` continues to own portal positioning, focus, and dismissal behaviour.
- Added `mui-submenu` for composing a hover- and focus-revealed nested Menu from a direct Button trigger. It inherits the parent Menu action context, maintains a forgiving pointer bridge, closes cleanly after nested actions, and synchronizes `aria-haspopup` and `aria-expanded`.
- `mui-submenu` portals its nested Menu to a body-level overlay while open so focused controls, parent stacking contexts, and overflow containers cannot paint above or clip it. The authored Menu is restored when the Submenu closes or disconnects.
- `mui-submenu` provides viewport-aware collision handling: it prefers the inline end, flips to the inline start when constrained, shifts vertically, and overlaps the parent Menu as a final fallback instead of clipping outside the viewport. Position is recalculated during resize, ancestor scrolling, and nested Menu resizing.
- Added `mui-financial-chart`, powered by pinned `lightweight-charts@5.2.0`, for responsive candlestick and area market charts with a dedicated volume pane, local time-range controls, streaming updates, theme synchronization, and loading, empty, and error states. The component preserves the required TradingView attribution and provides a live accessible summary of the visible data.
- Financial Chart area mode now supports `trend="positive | negative | neutral"` with matching semantic line and fill tokens. Its compact comparison and dedicated treatment stories show every variant and the OHLCV data-property contract required to render them.
- Added `mui-market-sparkline` for compact line, area, and baseline financial trends with automatic positive or negative direction, streaming updates, optional interaction, theme-aware fills, loading, empty, and error states, and composable header and footer slots.
- Added `mui-financial-bar-chart` for time-based economic and financial histograms with neutral or baseline-aware directional bars, decimal, percent, currency, and volume formatting, configurable scales, streaming updates, optional interaction, and composable header and footer slots.
- Added `mui-comparison-chart` for absolute, indexed, and percentage-change comparisons across multiple financial time series, with local normalization, a six-color theme palette, per-series streaming updates, configurable scales and formatting, and composable header, legend, and footer slots.
- Updated the Dashboard composition with Market Sparkline KPI trends, a Comparison Chart for activation health, and a Financial Bar Chart for monthly recurring revenue, using deterministic example datasets and shared TradingView attribution.
- Added coordinated `x-small | small | medium | large` sizing to `mui-dropdown` and `mui-menu`; Dropdown enforces the size on its trigger and Menu, while Menu enforces it on direct button and link actions and owns their joined corner treatment.
- Added `offset` to `mui-dropdown` for CSS-length positioning values and `width` to `mui-menu` for explicit responsive surface sizing; the existing custom properties remain available as theme defaults.
- Added `x-small | small | medium | large` sizing to `mui-range-input`, retaining the previous thumb and track dimensions as medium. Date Picker, Time Picker, and Range Input stories now demonstrate every supported size.
- Direct `mui-body` content inside `mui-menu` now uses regular weight at one size below the Menu (`xx-small | x-small | small | medium`) while retaining padding matched to the parent Menu action size.
- Direct Input, Select, Textarea, Date Picker, Time Picker, Search Input, Range Input, and Chip Input controls inside `mui-menu` now inherit Menu size. Controls in the fixed `top` and `bottom` slots use the reusable `surface="seamless"` treatment and size-aware inline padding, while the new Menu `inset` option pads scrollable content and preserves each child control or action radius.
- Added `surface="seamless"` to Input, Select, Textarea, Search Input, Chip Input, Date Picker, and Time Picker for transparent composition against a parent Menu or Dropdown surface.
- `mui-menu` no longer applies first-action top corner radius when a direct `mui-body` heading precedes that action.
- Menu surfaces, Menu edge actions, and Input compositions now use size-aware form radius caps. Before/after Buttons, Links, Add Ons, and Chips preserve square joined corners while exposed corners receive the matching Menu inset radius.
- Direct Button and Link actions inside Menu now use `var(--font-weight-regular)` for a consistent action hierarchy.
- Added directional `--action-padding-block-*` and `--action-padding-inline-*` tokens for every action size. Existing `--action-padding-*` shorthand tokens now compose those values, allowing inset compositions to adjust inline padding without reconstructing the full shorthand.
- Added the resolved, size-aware `--menu-inset` custom property. Menu content, direct Body headings, Button and Link actions, and inset Rule spacing now share the same inset measurement.
- Added `--chip-background-menu` for direct Chip and Chip Input compositions inside Menu. Mui keeps the existing white treatment in light mode and uses `grey-900` in dark mode without changing the global Chip background; JAL, ANA, Sensei, and Paperclip provide matching brand mappings.
- Added the `content` CSS part to `mui-body`, exposing the internal span that wraps default body text for targeted composed-component styling.
- Pending Thinking states in `mui-work-log` now use a text-clipped linear-gradient shimmer with reduced-motion support. The theme-aware `--work-log-shimmer-color-primary` and `--work-log-shimmer-color-secondary` tokens are mapped for Mui, JAL, ANA, Sensei, and Paperclip themes.
- Added `--surface-elevated-50` and `--surface-recessed-50` as light- and dark-specific OKLCH interpolations between the matching grey primitives. Surface token stories now show the complete `50 | 100 | 200 | 300` elevated and recessed scales.
- Added `--header-min-height-x-small`, `--header-min-height-small`, `--header-min-height-medium`, and `--header-min-height-large`, with `--header-min-height` retaining the medium alias for app headers. Drawer and Dialog now map header height and built-in close action sizing through `close-size`; medium uses a small Button with the medium icon, while large uses a medium Button with the large icon.
- Added `none | small | medium | large` spacing sizes to `mui-card-body`. Market Sparkline stories use small bodies for compact market summaries and medium or large bodies for more spacious chart compositions.
- Added `level="none"` to `mui-heading` for prominent display text such as metrics and financial values that should retain Heading typography without entering the semantic document heading outline.
- Added `--white-opacity-5` to the primitive color scale, matching the existing `--black-opacity-5` token across base and branded token outputs. Base tertiary action hover and focus surfaces now use the matching 5% overlays in light and dark modes.
- `mui-tab-bar` now supports `usage="surface"` with dedicated `--tab-border-color-surface`, `--tab-background-surface`, and `--tab-background-active-surface` tokens. Card, Card Body, Dialog, Drawer, and Carousel apply the usage automatically through neutral layout wrappers while preserving the nearest nested surface owner. Non-inset Tab Bars use the subtle opacity stroke; surface Tabs with `active-inset` match the stroke to their background through `--tab-border-color-active-inset`.
- Tab Bars with `stroke="none"` now use visible overflow so focus and shadow treatments are not clipped. The story demonstrates this treatment against `--surface-recessed-50` and documents the surrounding-surface requirement.
- `mui-code` now supports `usage="surface"` and `--code-background-surface`, defaulting to `--surface-elevated-200`. Code detects Card, Card Body, Dialog, Drawer, and Carousel ancestors automatically, replacing the previous Card-only `card-slot` runtime treatment.
- Dialog and Drawer backgrounds now map through `--surface-elevated-100`, Carousel uses the same elevated semantic background, and Slide Frame content uses the base `--surface` so composed surfaces retain a consistent depth hierarchy across themes.
- Input and Textarea now support public `padding-block` and `padding-inline` overrides matching Select; Date Picker, Time Picker, Search Input, and Chip Input forward those values to their internal Input.
- Plain Input and Select controls now use matching inline padding at every size, including `space-100` at x-small and `space-200` at small.
- Renamed `mui-prompt-message` to `mui-chat-message` and moved its component export, story, documentation, and route to Chat Message.
- Renamed `mui-prompt-preview` to `mui-preview-chip`, including its `preview-chip-open` event and component-scoped CSS custom properties.
- Renamed `mui-prompt-toggle` to `mui-action-toggle` across the component export, stories, documentation, and Prompt compositions.

### Breaking Changes

- Prompt context placement now uses dedicated `context-above` and `context-below` slots. The previous `context` slot is removed; direct and wrapped Context Bars receive the correct attached edge treatment from their assigned slot.
- Removed the `condensed` boolean from `mui-card-body`. Use `size="none"` for edge-to-edge content; internal Slat composition markers and authored examples now use the size-based contract.
- Removed the `mui-prompt-message`, `mui-prompt-preview`, and `mui-prompt-toggle` component names and package exports. Use `mui-chat-message`, `mui-preview-chip`, and `mui-action-toggle` respectively.
- Renamed `mui-body` variants: `optional` to `secondary`, `success` to `positive`, and `error` to `attention`. The old variant values are no longer supported.
- Renamed semantic text tokens: `--text-color-optional` to `--text-color-secondary`, `--text-color-success` to `--text-color-positive`, and `--text-color-error` to `--text-color-attention`.
- Renamed `mui-form-message` variants to match Body semantics: `optional` to `secondary`, `success` to `positive`, and `error` to `attention`. The old values are no longer supported.
- `mui-dropdown` now requires a direct `mui-menu` child. Direct button/link options and the `dropdown-slot`, `dropdown-slot-first`, and `dropdown-slot-last` internal contracts have been removed; Menu now owns action normalization through `menu-slot*` markers.

### Fixed

- Context Bar now receives its attached border and corner treatment from Prompt's `context-above` or `context-below` slot, including when nested inside a composed Stack.
- Context Bar now uses symmetrical `space-100` inline padding so actions can sit closer to its edges. Context stories apply explicit `space-300` leading alignment to Body and grouped status summaries where required, while the Below Prompt composition remains flush.
- Dropdown now gives portaled Menu surfaces without an explicit width a stable `min(100%, 18rem)` default, preventing `max-content` and full-width actions from expanding the Menu to the temporary viewport-sized measurement wrapper. Explicit Menu `width` values still take precedence.
- Chips composed with Input and Chip Input now resolve exposed inner corner radii to exactly one pixel below the surrounding form radius at every size, while middle Chips remain square.
- Paperclip now maps the complete Financial Chart, Market Sparkline, Financial Bar Chart, and Comparison Chart token sets to its monochrome brand palette. Chart marks use blue in light mode and white in dark mode, including all Comparison Chart series.
- Comparison Chart now owns padding for its populated header region, allowing slotted header compositions to omit repeated spacing while preserving series keys and other supporting content.
- Financial Bar Chart now owns padding for populated header and footer regions. Its stories use edge-to-edge Card Bodies, consistent display typography, and complete code examples matching each rendered composition.
- Financial Chart, Financial Bar Chart, and Market Sparkline now share consistent neutral grey chart treatments in light and dark modes. Financial Bar Chart and Market Sparkline stories explicitly show neutral, positive, and negative colors for theme review.
- Comparison Chart automatic series colors now map to the matching Badge background tokens, keeping composed series keys and plotted lines synchronized across base and branded themes.
- Financial Chart, Financial Bar Chart, and Comparison Chart now draw a component-owned divider below their populated toolbar or header. Use `header-stroke="none"` for an uninterrupted header-to-plot treatment; Market Sparkline remains divider-free.
- Base secondary actions now use quieter border colours and 5% hover and focus overlays, while primary, secondary, tertiary, overlay, and attention action borders consistently use `--stroke-size-100`.
- Drawer resize rails now remain beneath Menu and overlay content, preventing the resize affordance from covering open actions without changing Menu's global stacking behavior.
- `mui-tab-bar` now synchronizes size, variant, position, active state, and highlight when Tab Items are added dynamically. Financial Chart range controls now retain `x-small` sizing, preserve focus during arrow-key navigation, and update the visible dataset without replacing the Tab Bar instance. The required TradingView attribution remains visible and clickable but no longer interrupts sequential keyboard navigation.
- Financial Chart now remains unframed for flexible composition, uses Card in its framed examples, and applies surface usage to its internal range Tabs when composed inside a recognized surface.
- Reduced the default active Tab shadow opacity in both light and dark themes while preserving branded theme control through the surface-specific Tab tokens.
- Drawer resize rails now use a compact `--stroke-size-500` interaction column with a clearer `--stroke-size-200` inner divider. Rail colors map through the shared border and elevated-surface semantics, improving consistency across Mui and branded themes without app-shell token leakage.
- Input, Select, and Textarea now keep their size-specific focus outlines as internal defaults, allowing instance-level `--input-focus-outline`, `--select-focus-outline`, and `--textarea-focus-outline` overrides to take effect without changing shared outline primitives.
- Menu now restores authored form-control `size`, `menu-slot`, `padding-inline`, and `surface` attributes when controls leave the Menu or the Menu disconnects.
- Textarea now combines row and padding custom properties in one style attribute so both configurations apply reliably.
- Input, Select, and Textarea now retain their size-resolved Menu radius when focused at x-small and small instead of forcing square corners.
- Menu stories now reserve `inset` for compositions with top or bottom regions, keep action-only menus edge-to-edge, and include dedicated all-size Time Picker and Chip Input examples.
- Inset Menu now passes internal inset state to direct Button and Link actions, which apply size-specific padding independently from Menu content padding.
- Inset Menu actions and form controls now retain their normal size-specific radius instead of inheriting a reduced Menu-derived content radius.
- Inset Button and Link actions now share one-to-one padding, radius, regular-weight, and leading-alignment behavior at every Menu size.
- Inset Menu content now adds size-aware bottom spacing only when a visible direct `mui-body` is present. Hidden live-region Bodies and Bodies assigned to fixed regions no longer affect content spacing.
- Direct `mui-rule` children inside inset Menu now use the resolved Menu inset for block margin, while default edge-to-edge Menu rules remain flush.
- Menu search stories now share independently scoped filtering behavior, explicitly hide unmatched custom-element actions, hide empty section headings, and reveal polite live-region Body messages when no results remain. Searchable, Inset Content, and Sections examples are wired across every demonstrated size.
- Grouped Content stories now demonstrate both edge-to-edge and inset compositions at `x-small`, `small`, `medium`, and `large` sizes.
- `mui-search-input` now reserves controlled `open` behaviour for populated `after` slot compositions, normalizes its Cancel action and direct Tab Bar to the input size, and removes meaningless Cancel state from standalone search fields.
- `mui-range-input` now uses a theme-aware solid thumb, custom filled track, correctly centered value bubble, and stable value updates that do not replace the native input during an active drag.
- Completed the prompt-component rename audit: restored the complete `--preview-chip-*` token family in the main light, dark, and shared theme layers, removed the remaining stale `--prompt-preview-*` declarations, and renamed the final Prompt Toggle story identifier to Action Toggle terminology.
- `mui-button` and `mui-link` now enforce their composed File Icon and Switch sizes. Activating a Button row also toggles its direct slotted Switch while preserving direct Switch interaction.
- File Icon now supports `x-small | small | medium | large` at 16px, 21px, 24px, and 28px. Button and Link pass only the mapped `size` attribute to composed File Icons, and a lone File Icon uses their icon-only layout.
- Date Picker and Time Picker now pass their resolved size to the internal Dropdown instead of forcing medium, preserving the correct Input and action radius at every Menu size.

---

## Header [Start]

## v20.2.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/20.2.0)

## Header [End]

### Added

- Added `ring` boolean attribute to `mui-prompt` for an optional glowing animated stroke variant.
- Added `--prompt-ring-gap-color` and `--prompt-ring-shadow-color` tokens to customize the `mui-prompt` ring variant.
- Added `mui-result` and `mui-worker` as dedicated AI & LLM components for agent result rows and collapsible work summaries.
- Added `mui-file-diff` for inline code diffing and file change visualization.
- Added `mui-file-icon` for rendering pinned VSCode file-type icons from `vscode-icons@v12.19.0`, with `icon` / `type`, `small | medium | large` sizing, `label`, and `decorative` accessibility support.
- Added the full generated VSCode file-type icon map with 1,150 supported `file_type_*` icons, plus a Muibook story gallery for browsing every available icon.
- Added `--file-icon-filter` to `mui-tokens.css`, using `brightness(0.8) contrast(1)` in light mode and `brightness(2) contrast(2)` in dark mode.
- Added `mui-context-bar` as a dedicated slottable context row for active task, steering, or attachment context above Prompt.
- `mui-status` now supports `size="x-small"` with the same compact footprint as `mui-badge size="x-small"` for dense rows and Context Bar compositions.
- `mui-prompt-message` now applies default body rhythm between direct response children, with `--prompt-message-body-space` as the escape hatch for tighter or looser messages.
- `mui-prompt-message` footer actions now reveal on hover/focus by default and support `footer-visibility="always"` for app-pinned message action bars.
- `mui-worker` now adds balanced open-detail spacing with `padding-block-start` and `padding-block-end` set to `var(--space-200)`.
- `mui-worker` now supports `status`, `nested`, and `pending` states for non-interactive Thinking rows, compact child work rows, and Thinking-only shimmer labels.
- Top-level `mui-worker` rows in the `mui-prompt-message` header slot now draw the divider on the summary row, while nested and status rows remain unruled.
- `mui-prompt` now exposes a plain `slot="context"` above the prompt surface and no longer creates an internal context sheet; use `mui-context-bar` when a composed context row is needed.
- `mui-context-bar` now normalizes slotted `mui-body`, `mui-link`, `mui-button`, and `mui-status` content to `size="x-small"` and vertically centers summary slot content such as text paired with badges or statuses.
- `mui-code` inline snippets now use tighter prose padding, `var(--space-000) var(--space-100)`, when placed inside `mui-body` or `mui-list-item`.

### Fixed

- `mui-prompt` fan behavior now correctly keeps the fan trigger visible when the fan is closed, hiding it only if there are no slotted actions.
- `mui-prompt` now prevents nested fan actions (like `mui-prompt-toggle`) from redundantly replaying their stagger-bounce animation when clicked while the fan is already open.
- `mui-prompt` now supplies the action separator natively; manual `<mui-rule>` elements are no longer required inside the `actions` slot.

---

## Header [Start]

## v20.1.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/20.1.0)

## Header [End]

### Added

- Added `mui-progress-ring` as a standalone component for circular progress visualization, supporting explicit `progress` or `value`/`max` configurations.
- `mui-progress-ring` supports configurable data formatting through `display="auto|none|percent|value|fraction"`, size variants via `size`, and built-in interactive tooltips (`tooltip`, `tooltip-trigger`, `tooltip-placement`).
- Added `mui-time` as a standalone component for handling time selection, supporting a default scrolling wheel dial and a discrete `variant="slots"` interface with `start`, `end`, and `step` configuration.
- `mui-code` now supports an `inline` boolean attribute for displaying code snippets inline with surrounding text (with compact padding, baseline alignment, and nowrap layout by default).
- `mui-drawer` now supports `variant="workspace"` for editor-style layouts with independent left and right panels around a central page or canvas, including `left-open`, `right-open`, `left-width`, `right-width`, `resize-rail`, `resize-min-left-width`, `resize-min-right-width`, `resize-min-page-width`, `resize-close-threshold`, `breakpoint`, and `height` for full control over panel visibility, sizing, and resize behaviour.
- `mui-drawer` now supports a dynamic `mobile` host attribute synced to viewport breakpoints for responsive mobile layouts.
- `mui-drawer` now exposes the shared visual part map on its drawer panel, including `background`, `border`, `border-radius`, `box-shadow`, `opacity`, `transition`, `outline`, and `color`.
- `mui-container` now supports `x-medium` / `size="x-medium"` for a 96rem container between medium and large, plus a string `width` max-width override for precise page constraints. Existing `large` behaviour remains unchanged.
- `mui-button` now supports `pending` for async actions, blocking repeat activation without applying disabled styling and exposing `aria-busy` while work is in flight.
- `mui-media-player` now supports `controls="player" | "none"` for choosing Muibook controls or no controls for direct audio/video media.
- `mui-media-player` now supports `media-title`, `artwork`, and composed `slot="meta-before"` / `slot="meta-after"` content for audio metadata, audio artwork, and video metadata presentations.
- `mui-media-player` now supports `height` for audio metadata and artwork presentations, mapping the prop to `--media-player-audio-height`.
- `mui-media-player` now supports `center-play` for displaying an always-visible centered play/pause action over native video.
- `mui-media-player` now supports `waveform` for opt-in generated audio waveforms, with playback progress reflected on the canvas.
- `mui-media-player` now supports interactive audio waveforms that can be clicked or dragged to scrub audio playback, utilizing pointer capture for seamless tracking outside bounds.
- `mui-media-player` now supports `slot="meta-before"` and `slot="meta-after"` for composing metadata and supporting actions while keeping the media surface clickable between them.
- Added `mui-avatar-chip` for reusable avatar, primary, and secondary profile metadata composition.
- Added `mui-model-viewer` for interactive 3D model previews with GLB/GLTF sources, USDZ Quick Look support, optional AR entry, posters, camera controls, and auto-rotation.
- Added `mui-icon-rectangle-right-drawer` icon component for right-aligned panel toggle controls.
- `mui-hint` now supports `disable-on-touch` for desktop-only hint affordances that should not open on touch-like devices.
- `mui-media-player` controls now include an options menu with Download and Open source actions, using the dropdown component with slotted `mui-link` menu items.
- `mui-media-player` video controls now use a modern rounded overlay treatment with center play, smooth local seek, volume, Picture-in-Picture, fullscreen, and overflow actions.
- `mui-media-player` audio now includes compact player, metadata, and artwork presentations, with richer audio states using the same hover overlay control direction as video.
- Added media-player component tokens for light/dark surface behavior, dark artwork thumbnail border/shadow, overlay controls, range colors, and player shadows.
- Added new media player waveform design tokens (`--media-player-waveform-current-color` and `--media-player-waveform-current-mirror-color`) to separately style active scrub selections and the current playhead position on the waveform canvas.
- Added a media-player seek hover preview segment so users can see the skip target before committing to a new time.
- Added global semantic form radius tokens (`--form-radius-[size]`) for standardized component radii.
- Added new token variables for avatar sizing and typography: `--avatar-xxx-small` and `--font-size-10`.
- Added `mui-avatar-group` for stacked avatar compositions with configurable size, overlap, accessible group labels, and separating rings.
- `mui-avatar-group` now supports `fan` for opt-in fan-out expansion on hover and keyboard focus.
- `mui-avatar-group` now adjusts its separating ring in supported Card Body and Slat contexts so the ring matches the surrounding surface by default.
- `mui-avatar` now supports activity status indicators via `status`, mapping online/away/busy/do-not-disturb/offline states to badge semantic color tokens.
- Added disabled color tokens for chip surfaces and actions: `--chip-text-color-disabled` and `--chip-dismiss-action-background-disabled`.
- Added `mui-search-input` as a composed search control with a default search field, optional compact action slot, optional after slot for adjacent controls, controlled `open` state, autofocus support, and cancel-to-collapse behavior.
- `mui-input` now supports the native `autofocus` attribute for components and forms that need immediate field focus.
- Added `--app-story-canvas-100` for story-level canvas background overrides across Muibook app themes.
- `mui-table` now supports opt-in animated row highlights with separate `highlight="hover"` and `highlight="select"` modes, `highlight-row` / `row-id`, and `highlight-row-index`.
- `mui-drawer` now exposes its workspace resize rail as `part="resize-rail"` for targeted resize rail styling without leaking drawer tokens into nested surfaces.
- `mui-code` now documents the destination-only `card-slot` context attr and adjusts its background token when used inside card content.

### Documentation

- Added standalone component documentation story for `mui-time`.
- Added standalone component documentation story for `mui-search-input`, including default, after-slot tab composition, custom-width after content, and controlled-open examples.
- Updated Search Input, Tabs, and Chip stories to use the app-level story canvas background token for contrast-sensitive examples.
- Added an overview page for Knowledge MCP with descriptions of MCP tools, local command, and links to the standalone repository.
- Added Knowledge Resource pages for Design Manifest, Compositions, Rules, and Keywords, including package import paths, dist output paths, and how Knowledge rules/keywords feed the optimized AI Agent outputs.
- Added richer full Knowledge composition examples for media metadata, custom select, drawer workspace, and model viewer patterns, with explicit `compositionConfig` curation so only compact examples ship in the lightweight AI Agent prompt.
- Added Container story quicklinks for jumping between size, width, fluid, and centered examples.
- Added an Inline story card to the Code story page demonstrating inline code snippets within text.
- Added Code story coverage for default and card surface contexts.
- Added a Button story showing inline async feedback with `Copy`/`Save`, spinner pending states, check-icon success states, and guidance for replacing demo delays with real async work.
- Added Avatar Chip stories covering default, image, linked avatar, custom secondary, and Media Player usage.
- Updated Media Player stories to lead with Muibook player controls and document compact audio, audio metadata, audio waveform, audio artwork, audio artwork waveform, visible play/pause, video metadata, metadata actions, YouTube, and SoundCloud states.
- Updated Media Player examples to show direct `mui-avatar-chip` usage in metadata slots, with mapped responsive actions where needed.
- Updated Media Player documentation with stronger accessibility guidance for opt-in autoplay, slotted metadata actions, and clear media context.
- Updated Drawer documentation and story usage details with clearer height guidance for app-shell, contained, and workspace layouts.
- Updated token stories to include semantic shadow tokens and media-player component tokens.
- Removed standalone `Type: Date` and `Type: Time` stories from the `mui-input` docs, relying on dedicated date/time pickers for explicit examples while preserving native `mui-input` functionality.

### Changed

- Updated optional text color token mappings so `--text-color-optional` meets WCAG AA contrast in supported light and dark themes.
- Updated the default Mui grey ramp, replacing `--grey-150` with `--grey-50` and adding `--grey-1300` / `--grey-1400` so surface depth tokens can map to distinct named stops without runtime color mixing.
- Updated default surface depth mappings so dark mode now separates `--surface`, elevated, and recessed surface stops.
- `mui-time-picker` and `mui-date-picker` now compose the standalone `mui-time` component instead of implementing inner time selection logic.
- Standardized inner day and time slot buttons in calendars and pickers to reuse the core `mui-button` styles with dynamic styling variants based on selection, maintaining focus styles across the UI.
- Removed custom radius CSS variables from `mui-time-picker` and `mui-date-picker` inner elements and standardized on `slotted` host styles to apply dropdown radius configurations.
- `mui-media-player` now uses dedicated local SVG icon components for play, pause, stop, restart, volume, Picture-in-Picture, fullscreen, and overflow controls.
- `mui-media-player` now keeps image/video overlay controls locked to the dark overlay treatment while compact audio and metadata surfaces remain theme-aware.
- `mui-media-player` artwork waveforms now use a stronger image-overlay treatment, while no-artwork waveforms use higher contrast theme-aware canvas colors.
- `mui-media-player` compact time controls now toggle between elapsed and remaining time instead of presenting an inactive action.
- `mui-media-player` control rendering was refactored into smaller helpers and now cleans up document-level fullscreen listeners on re-render/disconnect.
- `mui-media-player` now applies `usage="media-player"` automatically to slotted `mui-avatar-chip` content in metadata slots.
- `mui-media-player` waveform canvas interactions now bypass the parent frame's play/pause click handler to prevent accidental playback toggles.
- `mui-avatar-chip` avatar border and shadow now stay opt-in to `usage="media-player"` instead of appearing on the default avatar chip.
- `mui-drawer` resize rails now trigger a 3-cycle flashing animation (`rail-limit-flash`) when dragging reaches the minimum or maximum width boundaries.
- `mui-drawer` workspace panels now hide inner borders when resize rails are enabled.
- `mui-drawer` workspace and contained-height behaviour now share the `height` value across desktop, mobile overlay, panel, and page regions, with API docs covering workspace slots, resize rail sizing, and close-threshold controls.
- `mui-drawer` resize rails now support keyboard resizing with ArrowLeft/ArrowRight, larger Shift+arrow nudges, and focused workspace-side Escape closing.
- `mui-dropdown` now portals menu contents to avoid clipping in overflow-hidden media player surfaces.
- `mui-hint` now delegates focus to slotted buttons, links, and native controls instead of adding an extra wrapper tab stop, while keeping fallback keyboard focus for plain trigger content.
- `mui-hint` fallback trigger focus now uses the Muibook focus outline with an outset offset instead of the browser default outline.
- Resource navigation now moves Design Manifest out of Setup and into the new Knowledge section.
- `mui-chip` and `mui-chip-input` now dynamically inherit corner radii based on the host input size via `--chip-input-border-radius` to ensure perfectly parallel nested curves.
- `mui-input` slotted inline and hint icons now use slightly larger relative icon sizes for `medium` and `large` inputs.
- `mui-chip` now defaults to `size="medium"`.
- `mui-chip` layout now binds container height explicitly to token heights for all sizes (`x-small`, `small`, `medium`, `large`).
- `mui-chip` dismiss padding for `x-small` and `small` sizes now uses tighter token-based spacing to better align the close action.
- `mui-chip` slot styling for `before` and `after` icons now targets slots directly (`slot[name="before"]::slotted` and `slot[name="after"]::slotted`) utilizing token math (`calc(var(--space-050) * -1)`) for perfect inner margin alignment, fixing spacing regressions when both before and after icons/avatars are present.
- `mui-chip-rail` rail action controls now scale dynamically across sizes to perfectly match the height of the chips inside the rail.
- `mui-chip-rail` now adjusts its rail mask surface automatically when card content applies `card-slot`, while still supporting explicit `--chip-rail-background` overrides.
- Slotted sizing mapped: `mui-avatar` and `mui-badge` slotted inside `mui-chip[size="x-small"]` now resolve to `xx-small`.

### Fixed

- `mui-date-picker type="datetime"` now preserves preselected date/time values when the user changes the calendar or time selection instead of writing `value=""`.
- Story template descriptions now escape angle-bracket text so docs can reference element names such as model-viewer without rendering accidental HTML.
- `mui-drawer` in workspace variant now properly respects top and bottom safe-area insets (`env(safe-area-inset-top)` / `env(safe-area-inset-bottom)`) in the page layout.
- `mui-drawer` mobile overlay panels now respect physical left and right safe-area insets in landscape, keeping drawer content clear of device cutouts while preserving the intended usable drawer width.
- Muibook storefront drawer styling now targets `mui-drawer::part(background)` instead of setting `--drawer-background` on the app shell host, preventing drawer surface styling from leaking into nested component stories.
- `mui-dropdown` now applies matching menu-item width, alignment, and first/last radius treatment to slotted `mui-link` items as well as slotted `mui-button` items.
- `mui-media-player` artwork thumbnail border and shadow now stay dark over artwork in both light and dark themes.
- `mui-media-player` volume icons now update reliably as the user adjusts the volume range.
- `mui-media-player` generated waveforms now repaint when theme or brand attributes change, avoiding stale canvas colors after light/dark theme switches.
- `mui-media-player` no longer applies the shared audio frame shadow to audio presentation wrappers, preventing metadata and artwork surfaces from leaking a shadow outside the intended frame.
- `mui-media-player` Picture-in-Picture and fullscreen controls now use Safari/WebKit video fallbacks, with Picture-in-Picture hidden when unsupported.
- Media Player video stories now provide a poster image so iOS Safari has a stable placeholder before playback.
- `mui-chip-rail` now removes the keyboard-only Skip chip from the tab order when the rail does not overflow.
- `mui-chip-rail` rail edge gradients now use a lower `z-index` to prevent overlay conflicts with floating elements like dropdown menus.
- `mui-carousel-controller` now keeps slotted tab controls above the carousel panels so tab hit targets and active-tab visuals remain usable over carousel content.
- `mui-dropdown` portaled menus now continue repositioning briefly after open and react to menu resize changes, preventing stale placement until window resize.
- `mui-dropdown` now cleanly closes itself when the viewport is resized instead of attempting to blindly adjust its open position.
- `mui-link` now applies higher specificity rules for dropdown slot border radii to prevent action size radii and icon slot styling from overriding them.
- Story template resource links now collapse into a single `mui-dropdown` on smaller viewports instead of wrapping as individual links.
- `mui-slat variant="row"` now matches condensed card body corner treatment, including single-row cases that need all exposed corners to follow the card radius.
- `mui-card-body` now marks first and last condensed slats with destination-only context attrs so wrapped slats can style exposed card edges correctly.

---

## Header [Start]

## v20.0.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/20.0.0)

## Header [End]

### Added

- `mui-body` now supports `variant="info"` for lightweight inline informational guidance.
- `mui-body` now supports `truncate` and `clamp` text overflow controls for constrained single-line and multi-line layouts.
- `mui-heading` now supports `truncate` and `clamp` text overflow controls while preserving semantic heading levels.
- `mui-form-message` now supports `variant="info"` for lighter informational form guidance.
- `mui-rule` now supports semantic `weight="thin"` and `weight="thick"` values in addition to custom CSS values.
- `mui-slat variant="action"` now supports `col` and `space` layout controls through the internal action button parts.
- Added canonical `--action-size-*` tokens for shared action control sizing across buttons, links, inputs, selects, tabs, and icon-only controls.
- `mui-button` and action-style `mui-link` now support `stroke="ring"` and `stroke-ring-size` for inset shadow strokes that avoid adding physical border height, defaulting to `stroke-ring-size="100"`.
- Added `mui-status` for compact object and workflow state labels with before/after slots.
- `mui-status` now supports the boolean `action` attribute for interactive status triggers with button semantics, keyboard activation, pointer cursor, and focus styling.
- Added `mui-chip-rail` for horizontal chip overflow with scroll controls, edge masking, size propagation, and configurable mask bleed.
- Added `mui-video-thumbnail` for reusable video poster thumbnails with themeable hover, play affordance, and opt-in border tokens.
- `mui-video-thumbnail` composed card examples now expose `--video-thumbnail-card-hover-background`, `--video-thumbnail-card-hover-edge-width`, and `--video-thumbnail-card-hover-edge-color-token` for themed faux hover surfaces and borders.
- `mui-prompt` now supports `preview-dialog-bordered` and `--prompt-preview-dialog-border` for turning on or customising the internal preview dialog border.
- `mui-tab-bar` now supports `stroke="border"` and `stroke="none"` so bordered and borderless tab bars can align to the action sizing rhythm.
- `mui-tab-bar` now supports `active-inset` for an inset active tab shadow treatment.
- `mui-tab-bar` now supports `radius` for token-based or custom tab radius overrides.
- `mui-step` now exposes `--stepper-title-only` for tuning vertical title-only alignment.

### Changed

- `mui-slat variant="action"` now defaults to `col="minmax(0, 1fr) auto"` so trailing content aligns to the end by default.
- `mui-chip` label color now resolves through `--chip-text-color`, with hover, focus, and active clickable states exposing matching text color tokens.
- `mui-chip-rail` now uses 40px rail actions by default through `--chip-rail-action-size`, and focused slotted items scroll into view with a safe margin that accounts for the edge mask and rail actions.
- `mui-chip-rail` now includes a keyboard-only Skip chip that appears when tabbed to, allowing keyboard users to jump to the final rail action and tab out of long chip collections.
- MuiTube now uses `mui-video-thumbnail` for card poster images, with Paperclip opting into thumbnail borders from theme CSS.
- `mui-video-thumbnail` now keeps play and overlay affordances opt-in and supports slotted metadata for linked card compositions.
- `mui-button` and button-style `mui-link` now use explicit action size `min-height` tokens, with large actions aligned to the 5.6rem control rhythm.
- `mui-addon`, `mui-input`, `mui-select`, and `mui-switch` now reuse the shared `--action-size-*` sizing rhythm instead of older icon-only action size references.
- `mui-tab-item` now resolves its height through the parent tab bar, keeping bordered and borderless tab controls aligned to the same outer action height.
- `mui-body size="large"` now uses the 30px text rhythm and aligns leading inline icons against the larger line-height.
- `mui-hint` now reveals faster by default, using a 500ms delay with support for custom delays down to 250ms.
- `mui-step` now detects whether the `secondary` slot has content and only applies the vertical title-only offset when no secondary content is present.

### Fixed

- `mui-chip` and `mui-file-upload` now reset slotted `mui-button` min-height in compact internal action contexts.
- `mui-input` focused fields now keep their focus ring above hovered before/after slotted controls, while slotted controls still win hover stacking when the input is not focused.
- `mui-input` inside-before affordances now stay visible above the focused input surface, keeping leading search icons from being covered by the focused field.
- `mui-prompt` fan actions now stay anchored in place after the shared action sizing token updates.

---

## Header [Start]

## v19.5.1

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/19.5.1)

## Header [End]

### Fixed

- `mui-h-stack`, `mui-v-stack`, and `mui-grid` now resolve `height`, `width`, `fill`, and `viewport` sizing onto the component host instead of relying on inherited custom properties, preventing nested layout components from inheriting parent viewport or fill sizing.

### Documentation

- `mui-drawer` now documents that push and persistent drawer page content should use a plain `div` as the direct `slot="page"` wrapper, with Stack or other layout components composed inside it.

---

## Header [Start]

## v19.5.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/19.5.0)

## Header [End]

### Added

- `mui-h-stack`, `mui-v-stack`, and `mui-grid` now support a `padding` attribute using CSS shorthand values, making inset layout spacing available without internal part overrides or inline styles.
- `mui-grid` now supports `height`, `width`, `fill`, and `viewport` sizing controls for parity with stack layouts and bounded alignment compositions.
- `mui-form-group` now supports `hide-heading` for groups whose visible heading is supplied by surrounding structure; the previous `hide-label` attribute remains accepted as a compatibility alias.

### Changed

- React typings now expose the new Stack and Grid layout controls.
- `mui-form-group` now renders its `heading` consistently as a semantic heading, including groups containing choice controls.

### Fixed

- `mui-h-stack` and `mui-v-stack` now keep default nested content intrinsic unless explicit sizing is requested, preventing unintended full-height stretching inside viewport and drawer layouts.

---

## Header [Start]

## v19.4.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/19.4.0)

## Header [End]

### Added

- `mui-h-stack` and `mui-v-stack` now support `height`, `width`, `fill`, and `viewport` sizing controls, allowing aligned content to fill explicit or viewport-height layouts without reaching into internal parts.
- `mui-field` now supports `variant="info"` messages with the matching informational icon and feedback color treatment.
- `mui-form-group` now supports `space`, `aligny`, `heading-space`, and `heading-level` for aligned mixed-control layouts and semantic section headings.
- Added public `--dialog-border` token for opt-in dialog surface borders while preserving the borderless default.
- Added public `--code-background` and `--prompt-preview-code-background` tokens for code and prompt preview code surface overrides.
- `mui-avatar` now supports `size="xx-small"` at 24px, while `size="x-small"` now provides a 32px option aligned to medium switch layouts.

### Changed

- `mui-code` now consumes `--code-background`, and prompt auto-preview code maps its background through `--prompt-preview-code-background`.
- `mui-drawer` header and footer now size intrinsically within its panel layout, keeping drawer content scrollable without fixed footer offsets when custom action content changes footer height.
- `mui-tab-bar` now consumes a complete `--tab-shadow-active` shadow value, backed by `--tab-shadow-active-color`, so active highlight geometry can be overridden without changing component CSS.
- Compact avatar compositions in `mui-chip`, `mui-button`, `mui-link`, and `mui-prompt-message` now use `xx-small` to retain their previous 24px footprint.
- `mui-switch` and `mui-prompt` derived styling variables no longer use private underscore-prefixed names, allowing intentional component-level overrides.

---

## Header [Start]

## v19.3.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/19.3.0)

## Header [End]

### Added

- `mui-button` now detects avatar-only composition when the default slot only contains `mui-avatar`, strips standard button chrome/spacing in that mode, and lets the avatar define the final control size.
- `mui-button` now exposes `avatar-only` in its dynamic attribute mapping so builder/runtime integrations can account for the structural state consistently.

---

## Header [Start]

## v19.2.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/19.2.0)

## Header [End]

### Added

- Added the new `mui-illustrations` component family with first export `mui-illustration-trash`.
- Added illustration component tokens for public main color, shadow, and size control.

### Changed

- `mui-illustration-trash` now supports theme-aware light/dark rendering and brand-aligned defaults.
- Derived illustration detail/atmosphere color mixing is now handled internally by the component instead of being exposed as public token API.

### Fixed

- `mui-dialog` now matches drawer-style header behavior: when no `slot="title"` content is provided, the header row and built-in close action are not rendered.

---

## Header [Start]

## v19.1.1

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/19.1.1)

## Header [End]

### Fixed

- `mui-input` now maps slotted badges to `xx-small` when the input size is `x-small`, keeping inline badge affordances visually aligned at the smallest size.

---

## Header [Start]

## v19.1.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/19.1.0)

## Header [End]

### Changed

- Added public `--chip-input-background` token mapping in Muibook tokens for light and dark themes, and aligned `mui-chip-input` to consume that token for its shell background.
- `mui-prompt-toggle` story page now defines and surfaces its public prop types directly in the story-level props panel, keeping props UI mapping out of component docs/CEM.
- `mui-input` now supports `slot="inside-before"` and `slot="inside-after"` for internal leading/trailing affordances, with size-normalized slotted icon/badge treatment and matching story coverage.

### Fixed

- `mui-accordion-block` and `mui-accordion-inline` now respond cleanly to heading/size/detail content updates by re-rendering on observed attribute changes and re-syncing open height when slotted detail content changes; accordion detail slat groups also keep `usage="accordion"` applied.
- Removed the misleading fallback shell background from `mui-chip-input`; the component now relies on the mapped token value instead of an implicit hardcoded color.
- `mui-input` internal affordance spacing now measures actual slotted inside/hint content so padding stays consistent across sizes without relying on runtime attrs.
- `mui-input` now pushes size-aware slot height to slotted `mui-button` / `mui-link` controls, and input-composed buttons keep their flush `000` seam radius across size states.
- `mui-hint` now removes closed tooltip content from layout flow, preventing hidden hint text from creating horizontal overflow.

---

## Header [Start]

## v19.0.1

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/19.0.1)

## Header [End]

### Fixed

- `mui-responsive` now reinitializes when `breakpoint`, `breakpoint-low`, or `breakpoint-high` changes.
- `mui-responsive` now cleans up and rebinds `matchMedia` listeners on disconnect/reconnect.

---

## Header [Start]

## v19.0.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/19.0.0)

## Header [End]

### Changed

- Added row action size tokens (`--row-action-xxs`, `--row-action-xs`, `--row-action-s`, `--row-action-m`, `--row-action-l`) and surfaced them in token docs.
- Table row sizing now maps `mui-row[size]` to row typography + action-cell sizing (`xx-small|x-small|small|medium|large`, default `medium`).
- `mui-chip-input` option list now uses `mui-button` options for visual parity with system action styles.
- Component token docs now group table action-size tokens under a dedicated Table section.
- Muibook routing now serves `mui-form-message` only; legacy `form-hint` story route/loader wiring was removed.

### Fixed

- `mui-card-body` now treats `condensed` as the final padding override, ensuring spacing remains zero even when helper attrs like `inner-space` / `has-card-slat-group` are present.
- `mui-slat[variant="action"][radius="none"]` now restores outer corners correctly for condensed card flows by applying first/last-of-type corner rules when `condensed-slot` is present.
- `mui-cell[action]` sizing now uses an internal wrapper with `box-sizing: border-box`, preserving outer cell padding while correctly honoring row-driven size tokens.
- Table header/action column alignment now auto-reserves action-column space for empty last header cells when body rows use action cells.
- Updated table stories: removed duplicate generic action story and split action-size coverage into dedicated size stories using dropdown actions.
- `mui-chip-input` no longer re-renders the full component on each input keystroke, preventing caret reversal behavior on desktop and keyboard collapse-per-character on mobile.
- `mui-chip-input` listbox interactions were moved to delegated handlers + targeted list updates for more stable input focus and option selection behavior.
- Removed stale, unserved `mui-form-hint` story file and Muibook `mui-form-hint` app import to avoid duplicate/legacy documentation paths.

---

## Header [Start]

## v18.2.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/18.2.0)

## Header [End]

### Changed

- `mui-tab-bar` click handling now resolves `mui-tab-item` via composed event path/closest matching, improving reliability across nested slotted content.
- `mui-body` small-size inline before/after icon fallback offset was tuned for better single-line and wrapped text alignment.
- `mui-hint` now auto-syncs trigger icon/badge size from nearest `mui-body[size]` (or `mui-hint[size]`) when trigger size is not explicitly set.
- Added `--stroke-size-050` (`0.5px`) to the core brand token set and token docs (including generated CSS/JS/iOS/Android outputs).
- Dynamic attributes are now sourced from per-component `dynamic-attrs.json` files and emitted as a generated manifest at `public/dynamic-attrs.json` (also published as `dist/esm/dynamic-attrs.json`).

### Fixed

- `mui-carousel-controller` now targets `mui-tab-bar` / `mui-tab-item` selectors consistently (instead of legacy `tab-bar` / `tab-item`), restoring tab-to-panel sync and initial active panel detection.

---

## Header [Start]

## v18.1.1

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/18.1.1)

## Header [End]

### Fixed

- Dropdown now applies `variant="tertiary"` only when slotted option buttons do not define a variant, preserving explicit variants like `primary`.
- Build output now includes the dropdown default-variant fallback logic for published dist.

---

## Header [Start]

## v18.1.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/18.1.0)

## Header [End]

### Changed

- Dropdown now applies `variant="tertiary"` to direct slotted option buttons only when no variant is provided, allowing explicit variants (for example `primary`) to override.
- Dropdown option slot styling now focuses on shape/radius behavior; option color behavior is left to button variants.
- Prompt hover surface now keeps overflow visible so slotted popovers/menus can expand beyond prompt bounds.

### Fixed

- Fixed dropdown option indexing so first/last radius attrs apply only to slotted `mui-button` items.
- Fixed prompt action layering so left/right action slots render above error region overlays.
- Fixed dropdown/table story consistency by standardizing ellipsis action icons and adding explicit size/active-option coverage.

---

## Header [Start]

## v17.0.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/17.0.0)

## Header [End]

### Changed

- Slide Frame section navigation no longer uses swipe gestures; navigation is via controls and keyboard arrows.
- Slide Frame radius attribute variants were removed; frame radius is now controlled by component token styling only.

---

## Header [Start]

## v16.0.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/16.0.0)

## Header [End]

### Breaking Changes

- Slide Frame public prop surface was reduced to user-facing controls only.
- Removed Slide Frame public props/paths that were internal or unused in product flows (`present`, `preview`, `lightbox`, `ratio-width`, `ratio-height`, and `ratio="custom"` option).

### Added

- Added `mui-slide-section` as a composable page wrapper for Slide Frame sections.
- Added cancelable Slide Frame `section-add-request` event so apps/builders can provide custom section insertion logic.

### Changed

- Prompt Message layout now uses CSS-only alignment behavior (no runtime multi-line detection state).
- Prompt Message content top-offset spacing is now size-mapped for consistent avatar/text alignment across `x-small|small|medium|large`.
- Slide Frame stories and guidance now use `mui-slide-section` as the page composition pattern.

### Fixed

- Removed internal `multi-line` runtime attribute behavior from `mui-prompt-message`, preventing runtime state from leaking into exported markup.

---

## Header [Start]

## v15.0.1

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/15.0.1)

## Header [End]

### Added

- Added Slide Frame counter numeric stabilization (tabular-number rendering + fixed digit width) to prevent footer counter shifting between section values.

### Changed

- Slide Frame prop/docs/story surface now uses `variant="default|plain"` only (ghost removed from story + prop references).
- Slide Frame changelog/docs/story language updated to component-only usage (removed stale preview/lightbox guidance).

### Fixed

- Removed unused Slide Frame `preview` and `lightbox` behavior from component runtime and public story prop surface.
- Fixed Slide Frame footer counter jitter by rendering stable-width number spans.

---

## Header [Start]

## v15.0.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/15.0.0)

## Header [End]

### Added

- Added Slide Frame chrome visibility controls: `hide-header` and `hide-footer`.
- Added Slide Frame fullscreen/present toolbar wiring for explicit exit controls and section counter updates.

### Changed

- Slide Frame fullscreen/present layout was refactored so ratio stage fitting is calculated against available frame space (including chrome rows).
- Slide Frame structure now prioritizes frame/stage sizing consistency with explicit `height: 100%` behavior for presentation contexts.

### Fixed

- Fixed Slide Frame fullscreen/present fit regressions that caused content to clip or push footer content off-screen on some viewports.
- Fixed Slide Frame section counter semantics (`active-section` zero-based behavior) and footer text update consistency.

---

## Header [Start]

## v14.0.2

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/14.0.2)

## Header [End]

### Added

- Added `--tabs-ghost-box-shadow` token for `mui-tab-bar[variant="ghost"]` override control.
- Added contextual Rule support for Dialog and Drawer (`in-dialog`, `in-drawer`) to match Card/Form Section behavior.

### Changed

- Deprecated Markdown from the public package surface (`mui-markdown` removed from package exports/bundle entrypoints).
- Prompt fan behavior is now deterministic: `fan-open` drives fan mode consistently across Prompt and Prompt Toggle examples.
- Prompt default accent color fallbacks now use system palette tokens (no `--mui-brand-*` hard dependency).
- Build pipeline now clears `dist/` before compile to prevent stale declaration artifacts.

### Fixed

- Removed `marked` from published runtime/peer dependency paths to avoid CDN ESM resolution failures.
- Fixed Prompt action fan/story parity regressions where slotted actions did not hide/show consistently.
- Fixed field-message inheritance gaps so `mui-field` size/optional behavior propagates cleanly to message content.

---

## Header [Start]

## v14.0.1

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/14.0.1)

## Header [End]

### Added

- Added Prompt surface filter token (`--prompt-surface-filter`) for direct depth/shadow override.
- Added Chip ghost treatment hooks used by Prompt action/context patterns.

### Changed

- Prompt hover/focus mesh effects were refined and tokenized for light/dark tuning without story-side CSS overrides.
- Prompt Preview loading/media states were tightened to prioritize icon/media-first rendering during async transitions.

### Fixed

- Fixed Prompt preview dismiss/open event conflicts (dismiss no longer activates preview dialog click path).
- Fixed Prompt textarea growth/clearance regressions with bottom action bars.

---

## Header [Start]

## v14.0.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/14.0.0)

## Header [End]

### Added

- Added `mui-skeleton` with shape/size/line controls and configurable shimmer/pulsate/none animation modes.
- Added `mui-range-input` as reusable seek/range primitive.
- Added `mui-form-section-footer` for standardized footer divider/spacing patterns.
- Added `mui-prompt-toggle` for icon/chip (or custom slotted node) context toggling.
- Added `mui-slide-frame` for composable presentation surfaces with ratio and section navigation APIs.
- Added Prompt debug state (`debug`) and async preview controls (`preview-loading`, `preview-loading-label`).
- Added Prompt Preview media detection for YouTube/SoundCloud and extension-based video/audio URLs.

### Changed

- Prompt composition standardized around `mui-prompt`, `mui-prompt-message`, `mui-prompt-preview`, and `mui-prompt-toggle`.
- Prompt action separators moved to consumer composition (`<mui-rule slot="actions">`) for explicit control.
- Prompt Message expanded with `x-small|small|medium|large`, plus `ghost` + compact density variants.
- Image component now supports `max-height` as a first-class sizing attribute.

### Fixed

- Fixed Prompt/Prompt Toggle fan-open behavior drift between examples and component runtime.
- Fixed preview classification fallbacks for non-file media URLs.
- Fixed Form Message naming/docs manifest mismatch after hint/message migration.

---

## Header [Start]

## v13.0.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/13.0.0)

## Header [End]

### Added

- Added Alert size model (`small|medium|large`) with size-specific padding tokens.
- Added Message size model (`small|medium|large`) with enforced typography/action scaling.
- Added Switch size support across `x-small|small|medium|large`.
- Added design tokens `--grey-150` and `--black-opacity-5`.

### Changed

- Field now inherits `size` to slotted controls and to `slot="message"` content.
- Input, Select, and Textarea labels now scale with control size; optional label copy follows stepped size mapping.
- Addon/Input slot sizing was normalized so slotted body/link/icon align across all control sizes.
- Rule contextual color behavior aligned across Card/Form Section and expanded component surfaces.

### Fixed

- Fixed Alert action/text auto-size mapping inconsistencies in mixed slotted-content layouts.
- Fixed small/medium spacing mismatches in Alert and Message size variants.

---

## Header [Start]

## v12.0.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/12.0.0)

## Header [End]

### Added

- Added Prompt preview dialog activation defaults (`clickable`/keyboard parity) for slotted previews.
- Added Prompt media preview badges for IMAGE/CODE/JSON/CSS/VIDEO/MUSIC workflows.
- Added Prompt action fan support (`actions-fan`, `fan-open`) for compact toolbar composition.

### Changed

- Migrated agent naming to prompt naming in the component surface (`mui-prompt`, `mui-prompt-message`, `mui-prompt-preview`).
- Prompt examples moved to component-driven behavior (less story-only glue code for submit/toggle/dialog flows).

### Fixed

- Fixed Prompt submit toggle icon reset paths when handling cancel/escape simulation flows.
- Fixed Prompt preview focus ring/activation ordering so keyboard focus state matches click state.

---

## Header [Start]

## v11.0.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/11.0.0)

## Header [End]

### Added

- Added `mui-textarea` component with support for `label`, `hide-label`, `rows`, `value`, `placeholder`, `disabled`, and validation variants (`success`, `warning`, `error`).
- Added Textarea docs and Muibook story page.
- Added tab-specific semantic tokens for spacing/sizing control (padding, slot padding, gap, edge padding, badge offsets).
- Added `mui-chip-input` component with multi-value chip entry, suggestion list, keyboard navigation, and hidden form input support.
- Added `mui-icon-text-below-folder`.
- Added `xx-small` icon size support and updated icon stories/docs.
- Added Body `before` / `after` slots with automatic icon sizing by body size.
- Added chip-input placement and responsive layout APIs: `placement="before|after"`, `mobile-stack`, and `breakpoint`.
- Added chip-input events for modern integrations: `chip-input-change` and `chip-input-query-change`.
- Added `mui-icon-exclamationmark`.
- Added Stepper sizing support: `size="x-small|small|medium"` (default `medium`) with matching dot/icon sizing tokens.
- Added Alert size tokens: `--alert-padding-large`, `--alert-padding-medium`, `--alert-padding-small`.
- Added `mui-media-player` component with native video/audio and YouTube/SoundCloud embed support.
- Added Media Player docs/story page and Prompt native media examples (`.mp4` / `.mp3`) with View Code.
- Added Dialog `content-max-height` attribute (`none`) for media-first dialog layouts.

### Changed

- Tabs: introduced named slot-driven icon/badge behavior for `mui-tab-item` (`before` / `after`), with automatic icon and badge sizing from tab size.
- Tabs: migrated sizing/spacing from action-token dependency to tab-specific tokens.
- Tabs: updated story coverage for before/after slot patterns, size variants, and default/full-width examples.
- Tabs: added `variant="ghost"` on `mui-tab-bar` to remove outer bar chrome while keeping active-tab emphasis.
- Tabs: `ghost` variant now removes highlight shadow for a clean chrome-free presentation.
- Badge: added size API (`x-small`, `small`, `medium`, `large`) with `medium` as default; sizing is now auto-enforced by host components in Button, Link, and Tab Item.
- Button/Link/Tab Item: added badge slot offset spacing for `before`/`after` usage and aligned small/x-small spacing tiers.
- Checkbox: updated label size mapping so `size="large"` uses medium body typography.
- Chip: decoupled sizing from action tokens and added chip-specific size/radius/padding/gap tokens.
- Chip/Input composition: input now supports controlled slot layout modes for stacked compositions, and chip-input composes with input slots instead of a separate shell.
- Field: added optional message variant coverage in docs/stories.
- Stepper: added component-level state tokens for success, warning, error, disabled, icon color, and dot sizing (`--stepper-*`), with light/dark mappings.
- Stepper: expanded story coverage with representative state flows (error, disabled, checkout, verification) and small/x-small examples.
- Stepper: pending and error states now use `mui-icon-exclamationmark`.
- Progress: added component tokens for syncing/pending customization (`--progress-syncing-bar-background`, `--progress-radius`, `--progress-syncing-width`, `--progress-pending-stripe-size`).
- Alert: added `size="small|medium|large"` with `medium` as default.
- Alert: added `label` override and `hide-label` option for prefix text control.
- Alert: auto-maps slotted content sizing (`mui-body`, `mui-link`) and action slot sizing (`mui-button`, `mui-link`) by alert size.
- Message: added `size="small|medium|large"` with `large` as default (existing behavior), plus size-aware heading/icon/gap scaling.
- Message: enforces slotted `mui-body` and `mui-link` sizes based on message size.
- Form Hint terminology aligned to “Form Message” in component guidance (component/tag remains `mui-form-hint` for compatibility).
- Media Player native controls now include scrub-time hover bubble, time-mode toggle (`elapsed/total` ↔ `remaining/total`), and control hints (Play/Stop, Mute, Time).

### Fixed

- Fixed tab before/after layout alignment and host padding precedence when both slot states are present.
- Tabs (dots): updated focus ring to use `--outline-medium` with `outline-offset: var(--stroke-size-200)` for clearer keyboard focus.
- Checkbox and Radio: disabled state now applies `not-allowed` cursor feedback on label text as well as control input.
- Chip-input: preserved focus/caret while typing and selecting.
- Chip-input: disabled state now keeps dismiss icons visible while preventing removal.
- Stepper interactive behavior now preserves authored `state` and uses internal `resolved-state`, fixing backward navigation getting stuck.
- Stepper vertical timeline now includes a top connector arm with state blend transitions for pending/error.
- Progress: syncing/pending visuals now consume component tokens for width, radius, stripe size, and syncing bar background.
- Alert: corrected small size vertical spacing and action-side padding behavior for `section[has-action]`.
- Alert: corrected inline content/action auto-size mapping (body/link and action controls) across large/medium/small.
- Prompt preview dialog now disables default content max-height/scroll when rendering media so native video/audio sizing remains correct.

---

## Header [Start]

## v10.0.1

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/10.0.1)

## Header [End]

### Added

- [None]

### Changed

- [None]

### Fixed

- Fixed AI icon.

---

## Header [Start]

## v10.0.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/10.0.0)

## Header [End]

### Added

- Added `mui-icon-pin` and `mui-icon-pin-slash`.
- Added dropdown tokens `--dropdown-offset` and `--dropdown-min-width` with stories for custom offset and menu min-width.

### Changed

- Chip: moved layout/background styles into an internal container; host remains minimal.
- Badge: moved visuals into internal container; host now uses inline-flex to hug content.
- Dropdown: menu uses tokenized offset and min-width; menu box-sizing is border-box; min-width defaults to 15rem.
- Icons story updated to include Pin and Pin Slash.
- Migrated host state styling from classes to attributes across Card, Slat, Accordion Block, Table Cell, Tabs, Switch, Alert, Link, Button, and Dropdown.

### Fixed

- Fixed a know bug on Safari when dealing with tabs and z-index for highlight tab.

---

## Header [Start]

## v9.1.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/9.1.0)

## Header [End]

### Added

- Body Component: Added Optional variant and updated centralised Usage Guidelines & Prompts
- Added A2UI Prompts to `prompts/index.ts` with JSON tree output

### Changed

- Ensured Disabled attr updates in React
- Input, Select: improve attribute change condition readability

### Fixed

- Card: The parent element should be block by default.

---

## Header [Start]

## v9.0.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/9.0.0)

## Header [End]

### Added

- Introduced `brand.css` as the base for future JSON → token generation using the Design Token Format Module.
- Added semantic token mapping in `tokens.css` sourced from brand primitives.

### Changed

- Aligned brand primitives to semantic tokens across the system.
- Updated Input, Select, Checkbox, and File Upload to improve event bubbling and React data handling.
- Storefront UI refreshed, theme examples improved, moved to styled dictionary build for serving themes.
- Improved theme loading fallback when non-existent theme is requested.

### Fixed

- Normalised `alignx` and `aligny` to lowercase for safer React prop usage.
- Heading component now responds to attribute changes correctly.
- Dialog wrapper uses display: contents to avoid layout issues when hidden.
- attributeChanged reliability fixes across Alert, Button, Card, Dialog, Grid, Heading, Stacks, Tabs, and others.

---

## Header [Start]

## v8.0.1

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/8.0.0)

## Header [End]

### Added

- [None]

### Changed

- [None]

### Fixed

- Addressed an issue with the --grey-1200 design token.

---

## Header [Start]

## v8.0.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/8.0.0)

## Header [End]

### Added

- Added a new Avatar component for displaying images, initials, and icons, replacing the mui-slat-accessory component.
- Added new icons to the current icon set.
- Added Avatar support to Button and Slat components with automatic size adjustments.
- Added Avatar detection to Chip component, which automatically applies size="x-small" by default.
- Added Avatar detection to Button and Link components, which automatically set the appropriate avatar size based on action size.
- Added new action-radius tokens for greater control of theme adjustments per action size.
- Added --checkbox-size design token and applied it to the checkbox component.
- Added placeholder text tokens for input elements.
- Added new avatar tokens to provide additional preset background color options for the avatar component.
- Embedded prior guideline data directly in the system, maintaining 100% component parity.
- Added the Custom Element Manifest to the packaged exports.
- Manifest packaged for NPM adoption, making guideline data accessible to tooling.

### Changed

- Updated Drawer and Dialog to use medium-sized icons by default.
- Updated Switch to use size="x-small" by default when an icon is present.
- Updated checkbox icon to use the new checkmark icon and sizing.
- Updated Chip component to control icon size via prop instead of CSS override.
- Updated Dropdown to ensure border radius overrides work with new button sizes.
- Removed height property from addon as it is not required.
- Updated Input and Select to use the default text color tokens.

### Fixed

- Fixed a known Safari bug with web components and the will-change CSS property.
- Fixed semantic HTML errors in the Drawer and Dialog components.
- Fixed hard-coded pixel values in the file upload component.

---

## Header [Start]

## v7.1.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/7.1.0)

## Header [End]

### Added

- [None]

### Changed

- Updated Alert and Message to use the medium sized icon by default.

### Fixed

- [None]

---

## Header [Start]

## v7.0.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/7.0.0)

## Header [End]

### Added

- [None]

### Changed

- Reworked the Prompt file for more accurate Model and Agent usage.
- Introduced button sizes | x-small, small, medium, large
- Introduced link button sizes | x-small, small, medium, large
- Updated icon sizes and toggle to support: x-small: 1.6rem | small: 2.1rem | medium: 2.4rem | large: 2.8rem
- Set toggle to default="medium"

### Fixed

- Fixed a width mismatch on the Drawer component.
- Ensured the Drawer `PUSH` & `PERSISTENT` variants are block, not inline.
- Slotted page item inherits overflow: auto and height of 100dvh without user intervention. User is able to override and turn off if required.
- Ensured slotted items in Input don't wrap by default. The parent is flex and causes slotted children to wrap.
- Linked the input background to the Chip component.

---

## Header [Start]

## v6.1.1

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/6.1.1)

## Header [End]

### Added

- [None]

### Changed

- [None]

### Fixed

- Fixed an issue where incorrect CSS targeting caused unexpected behavior. Targeting has been corrected in this release.

---

## Header [Start]

## v6.1.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/6.1.0)

## Header [End]

### Added

- [None]

### Changed

- Adjusted the CSS Reset to exclude certain design system components from the global box-sizing rule. This prevents layout issues when Web Components are used in traditional light DOM contexts, where those components expect box-sizing: content-box.

### Fixed

- [None]

---

## Header [Start]

## v6.0.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/6.0.0)

## Header [End]

### Added

- [None]

### Changed

- [None]

### Fixed

- Ensured Rule and Field renders in environments like react.

---

## Header [Start]

## v5.2.1

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/5.2.1)

## Header [End]

### Added

- [None]

### Changed

- [None]

### Fixed

- Ensured the new Drawer background token is applied correctly across relevant parts of the component.

---

## Header [Start]

## v5.2.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/5.2.0)

## Header [End]

### Added

- Dialog: Bubbling mui-dialog-open and mui-dialog-close events for external state sync.
- Design tokens: Added tokens for dialog and drawer to allow consistent background color customisation.

### Changed

- [None]

### Fixed

- [None]

---

## Header [Start]

## v5.1.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/5.1.0)

## Header [End]

### Added

- Drawer: Event bubbling and composition for mui-drawer-open and mui-drawer-close

### Changed

- [None]

### Fixed

- [None]

---

## Header [Start]

## v5.0.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/5.0.0)

## Header [End]

### Added

- Dropdown Component and stories
- Drawer Component and stories
- Dialog Component and stories
- Progress Component and stories
- Stepper Component and stories
- Design token additions
- Icon additions

### Changed

- Design token adjustments

### Fixed

- Accordion expanded height bugfix

---

## Header [Start]

## v4.0.0

_Status: Released_

[Package](https://www.npmjs.com/package/@muibook/components/v/4.0.0)

## Header [End]

### Added

- Chip Component and stories
- Slat Component and stories
- Checkbox Component and stories

### Changed

- Design token adjustments
- Icon additions

### Fixed

- [None]
