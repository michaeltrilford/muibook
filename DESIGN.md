# Muibook Design

Mui is a token-led, theme-aware interface system. This portable guide contains the foundations, semantic decisions, and component mappings needed to create a recognizably Mui experience without access to other files.

## Design Direction

- Neutral, practical, and content-led.
- Dense and scannable, with strong type hierarchy and stable spacing.
- Depth comes from surface tone, borders, spacing, and restrained shadow.
- Saturated colour is reserved for focus, feedback, categorical distinction, and urgent actions.
- Light and dark themes preserve the same meaning and hierarchy; dark mode is not a simple inversion.
- Controls use direct labels, familiar behavior, and explicit interaction states.

### Accessibility by design

People should be able to read labels, identify actions and see keyboard focus as the theme or background changes. When a visual effect competes with those cues, reduce the effect or use a solid surface.

For each adaptive surface, document what the component protects, its contrast target and what the author needs to verify. For example, `mui-button` with `finish="glass"` targets 7:1 for labels and icons by default. With `contrast="aa"`, it targets 4.5:1 for labels and 3:1 for icon-only actions. The 7:1 icon target is a Muibook design choice.

Check the rendered control over the lightest and darkest backgrounds it can encounter, including hover, focus and pressed states in both modes. Verify custom slot content and focus indicators separately. A passing contrast measurement applies only to the content and state measured. It cannot establish WCAG conformance for a whole page.

## 1. Base Foundations

Base tokens are raw values without usage meaning. Semantic and component layers select from these foundations.

### Colour

Mui stores solid base colours in OKLCH and mixes them in OKLab to define semantic roles.

| Token | Value |
| --- | --- |
| `--black` | `#000000` |
| `--white` | `#ffffff` |

Set opacity directly in a colour recipe. For example, `--colour(var(--black), 500, 40%)` uses the base black at 40% opacity. Its plain CSS fallback is `color-mix(in oklab, var(--black) 40%, transparent)`.

#### Dynamic colour strengths

Start with an existing semantic role such as `--text-color-secondary`. To define a theme, choose a named base (`--grey`, `--red`, `--orange`, `--green` or `--blue`) and tune only the role that needs a contrast adjustment. A strength of 0 gives theme white, 500 gives the base and 1000 gives theme black. Intermediate strengths let a label meet its contrast target while keeping it visually quieter than a heading.

Share an alias only when the roles should change together. In Mui light mode, body text and primary button backgrounds both use `--colour(var(--grey), 760)`. Each declares its own strength so changing text contrast leaves the button fill alone. A tab icon can follow its label because they should respond to the same state.

For example, Mui dark mode uses `--text-color-secondary: --colour(var(--grey), 142)`. Against Elevated 300 this measures about Lc −75.6. Grey 300 reaches only −65.9 and Grey 200 reaches −81.2. The sign gives polarity. Compare the magnitude with the target.

The [default token stylesheet](ReadMe.md#css-usage) uses native `--colour()` automatically where supported. Its fallback for the example above is `color-mix(in oklab, var(--grey) 28.4%, var(--white))`. Both use live base colours. When writing custom overrides, put the fallback first and guard the native declaration with `@supports (color: --colour(red, 500, 50%))`. Reserve `mui-tokens-native.css` for native-only projects or testing. Use opaque colours for predictable results across surfaces. For deliberate transparency, measure the composite on the actual backdrop.

Check the weakest pairing across both modes, surface levels and interaction states. The experimental APCA targets are |Lc| ≥ 75 for regular text and ≥ 60 for headings. Check the rendered font size and weight, and keep WCAG AA checks for text and essential graphics. If mixing towards white washes out an accent, choose another named base, as ANA does with cyan. Keep the change scoped to that role.

#### Legacy grey ramp

From v28 the numbered colour swatches and black and white opacity steps require `@muibook/components/css/mui-legacy.css` after `mui-brand.css`. Omit this optional file for new work. Browser fallback is independent. Their names are compatibility labels. For example, `--grey-1200` falls outside the strength scale. Never copy a step number into a mix without measuring the result. New brand themes only need named bases. Overriding a numbered swatch only affects direct consumers. To retheme a role, override its semantic token or change the named base and recheck contrast.

| Token | Value |
| --- | --- |
| `--grey-50` | `oklch(96.015% 0.00011 271.152)` |
| `--grey-100` | `oklch(94.047% 0.00009 271.152)` |
| `--grey-200` | `oklch(92.191% 0.0001 271.152)` |
| `--grey-300` | `oklch(84.522% 0.0001 271.152)` |
| `--grey-400` | `oklch(73.802% 0.00008 271.152)` |
| `--grey-500` | `oklch(62.675% 0.00007 271.152)` |
| `--grey-600` | `oklch(51.028% 0.00006 271.152)` |
| `--grey-700` | `oklch(44.953% 0.00005 271.152)` |
| `--grey-800` | `oklch(40.666% 0.00004 271.152)` |
| `--grey-900` | `oklch(35.109% 0.00004 271.152)` |
| `--grey-1000` | `oklch(28.5% 0.00003 271.152)` |
| `--grey-1100` | `oklch(25.197% 0.00003 271.152)` |
| `--grey-1200` | `oklch(21.4% 0.00002 271.152)` |
| `--grey-1300` | `oklch(17.764% 0.00002 271.152)` |
| `--grey-1400` | `oklch(11.492% 0.00001 271.152)` |

#### Legacy feedback ramps

Each cell maps to `--{colour}-{step}`.

| Step | Red | Orange | Green | Blue |
| --- | --- | --- | --- | --- |
| 100 | `oklch(98% 0.03 25.0)` | `oklch(98% 0.03 71)` | `oklch(96.2% 0.034 145)` | `oklch(95.6% 0.022 250)` |
| 200 | `oklch(95% 0.10 25.0)` | `oklch(94% 0.07 71)` | `oklch(92% 0.075 145)` | `oklch(91% 0.045 250)` |
| 300 | `oklch(82% 0.14 25.0)` | `oklch(90% 0.11 71)` | `oklch(88% 0.120 145)` | `oklch(82% 0.091 250)` |
| 400 | `oklch(72% 0.17 25.0)` | `oklch(85% 0.14 71)` | `oklch(84.5% 0.160 145)` | `oklch(78.8% 0.105 250)` |
| 500 | `oklch(62% 0.19 25.0)` | `oklch(78% 0.16 71)` | `oklch(70% 0.220 145)` | `oklch(73% 0.130 245)` |
| 600 | `oklch(52% 0.19 25.0)` | `oklch(70% 0.16 71)` | `oklch(63% 0.200 145)` | `oklch(67% 0.150 249)` |
| 700 | `oklch(46% 0.19 25.0)` | `oklch(64% 0.16 71)` | `oklch(57% 0.180 145)` | `oklch(63% 0.155 249)` |
| 800 | `oklch(40% 0.19 25.0)` | `oklch(57% 0.16 71)` | `oklch(52% 0.160 145)` | `oklch(57% 0.167 251)` |
| 900 | `oklch(34% 0.19 25.0)` | `oklch(51% 0.16 71)` | `oklch(46% 0.140 145)` | `oklch(52% 0.178 253)` |
| 1000 | `oklch(28% 0.19 25.0)` | `oklch(45% 0.16 71)` | `oklch(42% 0.120 145)` | `oklch(48% 0.151 253)` |

#### Categorical colours

Categorical colours distinguish peers without implying success, warning, or error. Each hue has two independently tuned tones. Both are available in either mode. Their hue and chroma can differ, so deriving one from the other can change the result.

Use `--categorical-purple` for the theme choice. In Mui this selects `--categorical-purple-light` in light mode and `--categorical-purple-dark` in dark mode. When a component needs a specific tone for contrast, start with that tone and tune the role. For example, the dark-mode amber avatar uses `--colour(var(--categorical-amber-dark), 610)`. Use `--avatar-background-amber` in an avatar override.

| Hue | Light tone (`-light`) | Dark tone (`-dark`) |
| --- | --- | --- |
| Purple | `oklch(69.998% 0.12881 306.598)` | `oklch(39.825% 0.15525 302.768)` |
| Violet | `oklch(68.7% 0.11278 294.579)` | `oklch(37.751% 0.1414 289.195)` |
| Pink | `oklch(75% 0.12171 349.037)` | `oklch(49.567% 0.17587 355.522)` |
| Magenta | `oklch(73.607% 0.1553 324.203)` | `oklch(46.026% 0.18151 324.267)` |
| Red | `oklch(69.219% 0.13185 21.008)` | `oklch(43.588% 0.15193 26.224)` |
| Orange | `oklch(78.978% 0.10803 55.747)` | `oklch(51.737% 0.12922 49.443)` |
| Amber | `oklch(88.238% 0.11573 91.663)` | `oklch(65.465% 0.13065 86.837)` |
| Yellow | `oklch(92.328% 0.116 104.198)` | `oklch(72.736% 0.14925 103.38)` |
| Lime | `oklch(84.773% 0.11998 130.068)` | `oklch(57.802% 0.13829 132.375)` |
| Green | `oklch(82.146% 0.10519 154.481)` | `oklch(55.196% 0.1248 150.768)` |
| Teal | `oklch(83.949% 0.08537 182.617)` | `oklch(57.358% 0.092 179.632)` |
| Cyan | `oklch(81.649% 0.07802 211.528)` | `oklch(54.656% 0.08505 214.39)` |
| Blue | `oklch(74.949% 0.09578 248.783)` | `oklch(45.925% 0.11981 252.499)` |
| Indigo | `oklch(69.039% 0.10593 274.775)` | `oklch(38.197% 0.13614 269.807)` |

### Typography

Family: `system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji"`. The root font size is 62.5%, so 1rem is approximately 10px.

| Token | Value | Approx px |
| --- | --- | --- |
| `--font-size-15` | `1.1rem` | 11px |
| `--font-size-25` | `1.2rem` | 12px |
| `--font-size-50` | `1.4rem` | 14px |
| `--font-size-100` | `1.6rem` | 16px |
| `--font-size-200` | `1.8rem` | 18px |
| `--font-size-300` | `2.1rem` | 21px |
| `--font-size-400` | `2.4rem` | 24px |
| `--font-size-500` | `3.6rem` | 36px |
| `--font-size-600` | `4.8rem` | 48px |
| `--font-size-700` | `6rem` | 60px |
| `--font-size-800` | `7.2rem` | 72px |
| `--font-size-900` | `8.4rem` | 84px |
| `--font-size-1000` | `9.6rem` | 96px |

| Token | Value | Use |
| --- | --- | --- |
| `--font-weight-400` | 400 | Regular body copy |
| `--font-weight-500` | 500 | Actions and medium emphasis |
| `--font-weight-600` | 600 | Strong labels |
| `--font-weight-700` | 700 | Headings and high emphasis |

Line-height tokens pair with the corresponding font-size step: `--line-height-15` `1.63636364`, `--line-height-25` `1.5`, `--line-height-50` `1.5`, `--line-height-100` `1.5`, `--line-height-200` `1.33333333`, `--line-height-225` `1.66666667`, `--line-height-300` `1.14285714`, `--line-height-400` `1.5`, `--line-height-500` `1.33333333`, `--line-height-600` `1.25`, `--line-height-700` `1.2`, `--line-height-800` `1.16666667`, `--line-height-900` `1.14285714`, `--line-height-1000` `1.125`.

### Spacing

| Token | Value | Approx px |
| --- | --- | --- |
| `--space-000` | `0` | 0px |
| `--space-025` | `0.2rem` | 2px |
| `--space-050` | `0.4rem` | 4px |
| `--space-100` | `0.6rem` | 6px |
| `--space-200` | `0.8rem` | 8px |
| `--space-300` | `1.2rem` | 12px |
| `--space-400` | `1.6rem` | 16px |
| `--space-500` | `2.4rem` | 24px |
| `--space-600` | `3.6rem` | 36px |
| `--space-700` | `4.8rem` | 48px |
| `--space-800` | `6rem` | 60px |

Use the nearest established step; do not invent intermediate spacing values.

### Radius And Stroke

| Radius token | Value |
| --- | --- |
| `--radius-000` | `0` |
| `--radius-100` | `4px` |
| `--radius-150` | `6px` |
| `--radius-200` | `8px` |
| `--radius-300` | `16px` |
| `--radius-400` | `24px` |
| `--radius-500` | `36px` |
| `--radius-600` | `48px` |

| Stroke token | Value |
| --- | --- |
| `--stroke-size-050` | `0.5px` |
| `--stroke-size-100` | `1px` |
| `--stroke-size-200` | `2px` |
| `--stroke-size-300` | `3px` |
| `--stroke-size-400` | `4px` |
| `--stroke-size-500` | `5px` |

### Motion

| Token | Duration | Use |
| --- | --- | --- |
| `--speed-100` | 100ms | Press, colour, and opacity response |
| `--speed-200` | 200ms | Default hover, focus, and small state change |
| `--speed-300` | 300ms | Disclosure and panel transition |
| `--speed-400` | 400ms | Larger entrance or exit |

Motion is short and purposeful. Prefer opacity, colour, and transform; respect reduced-motion preferences.

## 2. Semantic Tokens

Semantic tokens assign meaning and resolve raw foundations differently in light and dark themes.

### Text

These are the default Mui strengths. Use the semantic name in components.

| Semantic token | Base | Light | Dark |
| --- | --- | --- | --- |
| `--text-color` | Grey | 760 | 90 |
| `--heading-text-color` | Grey | 805 | 40 |
| `--text-color-secondary` | Grey | 735 | 142 |
| `--text-color-info` | Blue | 775 | 199 |
| `--text-color-positive` | Green | 775 | 188 |
| `--text-color-warning` | Orange | 788 | 230 |
| `--text-color-attention` | Red | 735 | 130 |

### Surface

Start with `--surface` for the page or canvas. The default Mui theme offers four levels above it and four below it. Choose the fill by the separation you want from the base. Each nested surface chooses its own level.

| Semantic token | Use |
| --- | --- |
| `--surface-elevated-300` | Strongest elevation |
| `--surface-elevated-200` | Prominent raised surfaces |
| `--surface-elevated-100` | Standard cards and panels |
| `--surface-elevated-50` | Subtle elevation |
| `--surface` | Base page or canvas |
| `--surface-recessed-50` | Subtle inset |
| `--surface-recessed-100` | Standard recessed surface |
| `--surface-recessed-200` | Deeper inset |
| `--surface-recessed-300` | Deepest inset |

A default Card uses the Elevated 100 fill with a border. Set `surface="elevated"` for a highlighted edge and drop shadow or `surface="recessed"` for an inset shadow and lower highlight. The optional `surface-level` changes the fill and defaults to 100. The theme sets the shadows with `--surface-elevated-shadow` and `--surface-recessed-shadow`. For a quiet inset inside an Elevated 100 card, try Recessed 50.

| Component | Surface options |
| --- | --- |
| Card, Form Section | Default, elevated or recessed. Levels apply to elevated and recessed fills. |
| Dialog, Drawer | Default or elevated. The level applies to the raised panel. The scrim uses `--backdrop-overlay`. |
| Header Bar | Default, transparent or elevated. Use `elevate-on-scroll` to apply elevation only after scrolling. A permanent elevated surface takes precedence. |
| Alert, Message | Default or elevated. Elevation adds the shadow while retaining the feedback colours. These take no level. |

A scrolling Header Bar follows its nearest vertical scroll container or the page. Position it with sticky or fixed CSS if needed. For a separate scrolling panel, set the header's `scrollTarget` property to that element. Assign `null` to restore automatic detection.

### Border, Focus, And Shadow

| Token | Construction | Use |
| --- | --- | --- |
| `--border-color` | Grey strengths 525 / 500 | Theme-aware separation |
| `--outline-color` | `--feedback-info-border-color` | Focus-visible signal |
| `--border-thin` | 1px solid border colour | Default separation |
| `--border-thick` | 2px solid border colour | Strong separation |
| `--outline-medium` | 3px outset outline colour | Default prominent focus |
| `--shadow-thin` | 0 4px 6px | Small lift |
| `--shadow-medium` | 0 6px 8px | Cards and floating panels |
| `--shadow-thick` | 0 24px 48px | Dialogs and major overlays |

Prefer surface contrast and borders before shadow.

### Feedback

Alert and Message accept `start-accent="solid"` or `start-accent="pattern"` before the icon. The variant supplies the ink and pattern. Keep status information in the text. Omit the attribute to inherit the theme pattern width (`--feedback-start-accent-width`, normally 0px, 14px in Paperclip). Explicit `none` suppresses it. Alert keeps its status icon and offers `layout="stacked"` for a separate label line. Message keeps its heading and optional custom icon.

Neutral, positive, info, warning and attention map to grey, green, blue, orange and red. The default background, action background, label and icon strengths are 80, 145, 770 and 680 in light mode and 840, 790, 125 and 215 in dark mode. Check border contrast independently.

### Action

| Variant | Default mapping | Use |
| --- | --- | --- |
| Primary | Text colour fill with white or page-coloured text | Primary action |
| Secondary | Text colour with the form border | Alternate action |
| Tertiary | Text colour on a transparent fill | Low emphasis |
| Overlay | Black at 60% with white text | Controls over media |
| Attention | Attention border colour with white or black text | Destructive or urgent action |

### Form

Inputs, textareas, selects, prompts, checkboxes, and radios share `--form-default-*`, `--form-success-*`, `--form-warning-*`, and `--form-error-*` text and border roles. Every control needs default, hover, focus-visible, disabled, and validation states.

## 3. Component Tokens And Mappings

Components consume semantic systems or apply component-specific mappings:

`base value → semantic intent → component token → rendered state`

### Typography Components

| Component role | Token mapping | Result |
| --- | --- | --- |
| Body xx-small | `--text-font-size-xxs` → 11px / 1.5 | Dense supporting text |
| Body x-small | `--text-font-size-xs` → 12px / 1.5 | Small supporting text |
| Body small | `--text-font-size-s` → 14px / 1.5 | Compact body |
| Body medium | `--text-font-size-m` → 16px / 1.5 | Default body |
| Body large | `--text-font-size-l` → 18px / 1.667 | Large body |
| H1 | `--heading-font-size-100` → 48px / 1.25 | Major page title |
| H2 | `--heading-font-size-200` → 36px / 1.333 | Page title |
| H3 | `--heading-font-size-300` → 24px / 1.5 | Section title |
| H4 | `--heading-font-size-400` → 21px / 1.143 | Subsection |
| H5 | `--heading-font-size-500` → 18px / 1.333 | Component heading |
| H6 | `--heading-font-size-600` → 16px / 1.5 | Compact heading |

Headings use weight 700. Preserve semantic H1–H6 order even when a different visual size is applied.

#### Optical spacing, wrapping and figures

Heading and Body keep their current line height by default. Use these options independently.

| Intent | Use | Leave off |
| --- | --- | --- |
| Align a title with the top inset of a card | `trim="start"` aligns to cap height. Use `end` for a final baseline or `both` for an isolated metric. | Paragraphs, icon rows and tight containers where accents or descenders could collide. Check translated text. |
| Even out a short headline or caption | `wrap="balance"` | Long paragraphs, single lines and deliberately fixed breaks. |
| Avoid a very short last line | `wrap="pretty"` on prose or a summary | Copy that needs predictable breaks across browsers. |
| Keep changing figures steady | `tabular` for timers, counters and columns of amounts | Numbers within prose. Only digits align, so align decimals separately. |

Trim changes the outside edges only. Keep the card padding and internal line spacing. `truncate` forces one line and wins over `clamp` and wrapping. Both overflow limits suspend trimming to protect glyphs. Avoid truncating essential content. Unsupported CSS or missing font features leave the browser or font default in place.

```html
<mui-heading size="3" level="2" trim="start">Summit track</mui-heading>
<mui-body wrap="pretty">Follow the ridge to the lookout above Lake Wānaka.</mui-body>
```

### Identity, Metadata, And Feedback

| Component mapping | Light | Dark | Meaning |
| --- | --- | --- | --- |
| `--avatar-background-{hue}` | Light tone | Dark tone, adjusted for contrast where needed | Single-fill identity colour |
| Avatar state | Tinted intent colour | Shaded intent colour | Neutral, positive, warning or attention |
| `--badge-background-neutral` | Grey strength 105 | Grey strength 210 | Low-emphasis metadata |
| Badge semantic | Tinted intent fill | Tinted intent fill | Black text in both modes |
| `--badge-background-{hue}` | Tinted light tone | Light tone with dark text | Categorical metadata remains light |
| `--status-{intent}-*` | Tinted fill with dark text | Shaded fill with light text | Status by intent |
| `--status-{hue}-*` | Light fill and border, dark text | Dark fill, light border and text | Structured categorical state |
| Alert and Message | Direct Feedback mapping | Direct Feedback mapping | Full contextual feedback |

Avatar is identity, Badge is metadata, and Status is structured state. Do not render them as interchangeable coloured pills.

### Controls And Selection

| Component mapping | Light | Dark | Meaning |
| --- | --- | --- | --- |
| `--input-background` | Elevated 100 | Elevated 100 | Field surface |
| `--checkbox-*` | Checked grey strength 720 | Checked grey strength 105 | Multiple selection |
| `--radio-*` | Dot strength 720 | Dot strength 105 | Single selection |
| `--switch-*` | Form border track, white thumb | Form border track, black thumb | Checked track uses positive feedback |
| `--link-text-color-default*` | Body text, heading on hover and focus | Same roles | Inline action |
| `--tab-*` | Recessed 100 track, primary active fill | Same roles | Selected navigation |
| `--chip-*` | White | Grey strength 676 | Interactive compact object |
| `--addon-background` | Grey 100 | Grey 1000 | Attached control surface |

Shared action heights are 22px, 28px, 36px, 44px, and 56px for xx-small through large. Buttons and links use Action variants; tabs and compact controls reuse the same dimensions and focus language where appropriate.

### Surfaces And Content

| Component mapping | Light | Dark | Meaning |
| --- | --- | --- | --- |
| Card and Accordion | Elevated Surface and Border | Same semantic roles | Structured content group |
| `--dialog-background / --drawer-background` | White | Grey 800 | Highest overlay surface |
| `--dropdown-*` | Light menu surface | Dark menu surface | Floating menu |
| `--carousel-background` | Elevated 100 | Elevated 100 | Carousel frame |
| `--slat-*` | Translucent white/elevated surfaces | Black-alpha/elevated surfaces | Row and card treatments |
| `--slide-frame-*` | Elevated 100 and semantic border | Same semantic roles | Presentation frame |
| `--code-background` | Elevated 200 | Elevated 200 | Code field |
| `--skeleton-*` | Elevated 200, white 70% highlight | Elevated 200, white 30% highlight | Loading placeholder |
| Icon / Illustration | Black default, white inverted | White default, black inverted | Theme-aware marks |

### Progress, Media, And Rich Interaction

| Component mapping | Light | Dark | Meaning |
| --- | --- | --- | --- |
| `--progress-*` | Info border on Recessed 300 | Same roles | Progress |
| `--stepper-*` | Light stepper roles | Dark stepper roles | Step progress and feedback |
| `--range-input-*` | Light Media Player roles | Dark Media Player roles | Range interaction |
| `--media-player-*` | Theme Surface and Text | Dark theme Surface and Text | Plain media controls |
| `--media-player-dark-*` | Fixed black/white overlays | Same fixed values | Controls over imagery/video |
| Video Thumbnail | Surface/Border plus fixed dark overlay action | Dark Surface plus fixed overlay action | Media preview |
| Prompt / Preview | Form, blue focus, elevated Surface, supplied accent | Dark equivalents, supplied accent | Rich input; accent is product-provided |

Geometry-only component tokens—Avatar sizes, Badge/Card/Dialog radius, Alert/Message padding, Chip/Tab sizing, Illustration sizes, Table row actions, and carousel offsets—map directly to Base foundations and do not require separate theme values.

## 4. Composition And Usage

### Layout

- Use vertical stacks for reading order and section rhythm.
- Use horizontal stacks for related controls, metadata, and short action groups.
- Use grids for repeated peers such as cards or metrics.
- Align content to shared edges; avoid isolated offsets.
- Start with whitespace before adding borders, surfaces, or shadows.
- Typical section spacing is 24–48px; component padding 12–24px; related-content gaps 8–12px.

### Responsive Behavior

- Prefer container-based responsive decisions for reusable components, cards, panels, and compositions so they respond to their available region rather than the browser viewport.
- Use viewport breakpoints only for page-level and app-shell changes that genuinely depend on the viewport.
- Collapse columns into a clear reading order.
- Let controls wrap before reducing text or target size.
- Keep primary actions visible and stable.
- Avoid overlap, clipped labels, horizontal page scrolling, and unexpected reordering.

### Accessibility And Interaction

- Use visible labels; placeholders do not replace labels.
- Never rely on colour, iconography, or motion alone.
- Keep focus-visible states prominent.
- Preserve control dimensions during loading.
- Keep overlay text and controls readable over varied imagery.
- Use tabular numerals for changing numeric values.

### Anti-patterns

- Do not introduce off-palette colours when an existing semantic or categorical role fits.
- Do not use categorical colour to imply success, warning, or error.
- Do not flatten hierarchy with one text size or weight.
- Do not overuse cards, borders, shadows, or rounded containers.
- Do not use optional text colour for essential content.
- Do not shrink controls or body text to force desktop layouts into narrow viewports.
- Do not mix unrelated visual treatments or add decoration without purpose.

## 5. Authoring the Figma library

Give every content page one native Figma spec card as its introduction, including individual component, recipe and template pages. Place it beside the first board. Use the page name as the heading, explain what the reader can do here, and link directly to the local component, recipe or template. Include its coded story and reusable parts where available. Keep sidebar divider pages empty.

### Find the example and the owner of each state

When Figma and the coded component disagree, follow the implementation and its story. For example, a labelled Link renders its label alone until content is supplied in `before` or `after`. Keep those Figma slots independently switchable, with each slot’s spacing controlled by the same switch.

Start with the Muibook MCP `start_here` and `lookup_component`. Use the component’s `api.ts` for the public contract and its `doc.ts` for the named stories. Open the matching story under `src/muibook/story/components` and read its markup **and event handlers**. Search `src/knowledge/fragments` by component, slot and interaction to pick up guidance shared with other components. For example, the portal-events fragment explains how a Dropdown action can leave its authored DOM tree. When the MCP and checkout differ, identify which version the Figma board represents.

For each visible prop, record who owns it, its default, and a story that demonstrates the change. Use a variant for a distinct appearance, a text property for copy, a visibility property for optional content, and a slot or nested instance for a composed control. Record browser behaviour such as keyboard handling in the guide. Give static examples realistic content that makes each state legible.

On Figma component pages, keep the main component set focused on its public properties. Put reusable compositions in a **Recipes** subsection inside the owning component board, below its variants, and link to it from the page guide. Name each recipe for the task it demonstrates. Keep its source on the recipe page and place linked instances on the boards for the components it uses. Reserve **Usage** for guidance on when and how to use the component. For Menu, size and inset belong on the main set. Searching metrics, choosing a theme and toggling languages are recipes.

### Menu as a worked example

| Story | What to show in Figma |
| --- | --- |
| Searchable Menu | Put Search Input in the top slot and the seven metric Buttons in the actions region. Search Input contains a linked Input with a Search icon in its inside-before slot. In a Menu, the nested Input fills the top slot, uses the seamless surface and owns the horizontal padding. Edit its Placeholder for a prompt or its Value for an entered query. Use the subtle tertiary hover treatment on **Productivity measure**. The coded story filters as you type and shows **No matching metrics** for an unmatched query. |
| Selectable Actions | Use a primary Button for the current choice and tertiary Buttons for the other choices. Review starts selected. When someone chooses Write or Preview, the application moves both the primary treatment and `aria-pressed="true"` to that Button and sets the others to `aria-pressed="false"`. Hover and keyboard focus are independent of selection. |
| Select in a Menu | Set the Select instance to the parent Menu size and turn on **Menu slot** when it occupies Top or Bottom. The code applies the compact inline padding and `surface="seamless"` there. The four field heights are 28, 36, 44 and 56 px. Use the independent focus state for the blue outline. The Theme Dropdown uses medium and has three actions; the standalone Select Menu story has five. |
| Volume Dropdown | Open the Menu above the Volume button. Its bottom slot contains a Stack with `--space-400` padding around a medium Range Input. The story starts at 40. When the field width changes, the fill covers the selected percentage of the track and the thumb travels between the two ends without overhanging them. Keyboard focus outlines the thumb. |
| Languages Dropdown | Right-align the inset Menu with its secondary trigger. The story lets available space determine whether it opens above or below. Each medium Menu Button has a small File Icon in Before and a small Switch in After. Give the label the flexible width so all switch tracks share a trailing edge. The switches start off and operate independently while the Menu stays open. |
| Inset Content | Show the authored compositions side by side. X-small has search above the file actions. Small has an Add tag input below. Medium has search above and a Date Picker below. Large has a Chip Input above and a Time Picker below. The shared public prop is `inset`. |
| Grouped Content | Compare the same workspace actions, heading, Rule and Link with and without inset. Size sets the default content padding to 2, 4, 6 or 8 px from x-small through large. Block and inline overrides apply to the actions region. Populated top and bottom regions have their own separators. |

The base Menu surface uses `--menu-background`, which resolves to grey strength 53 in light mode and 720 in dark mode. Inspect a slotted control separately if its surface looks different. In a compact Menu, align the leading edge of the field value, chip label or search icon with the action text. Test the actual labels from the story. A dismissible **Design** chip needs to grow when its text changes, with enough space for its remove button. The compact Date and Time fields keep their trailing icons aligned at the opposite edge.

### Figma composition workflow

Start with the composition story under `src/muibook/story/compositions`. Read the markup, local CSS and data setup. Use Muibook MCP `lookup_component` for public options and `get_dynamic_attrs` for the receiving component. Trace the parent that supplies the context. A Figma preview control can represent runtime behaviour without adding a public attribute to the Web Component.

#### Structure and naming

- Bind top-level section fills to `opacity/white/10`. Leave nested surfaces on their own tokens. Group presentation frames to avoid redundant canvas titles.
- Use `Compositions/<Name> → app` for the page shell. Consolidate redundant outer and inner frames only after checking fills, clipping, constraints, padding and child coordinates. Keep distinct inset or scrolling surfaces.
- Use linked instances of the actual container, stacks, grids, cards and controls. Inspect nested layers, including hidden branches. A frame called `mui-h-stack` still needs a real stack instance. Give a necessary internal wrapper a lowercase role and optional bracketed purpose, such as `trailing-content [slot]`.
- Name native slots in lowercase kebab-case, for example `content`, `primary`, `meta-before` and `show-below`. Rename the existing slot property at its source to preserve its ID and overrides. Keep display copy and proper names intact.
- Put padding and gaps on the stack or its content slot. For variable-length lists, set both the vertical stack and its slot to Hug contents. Let full-width actions fill the available row. Check the last child plus bottom padding against the saved height. A viewport may intentionally clip a taller list.

#### Preserve responsive intent

Keep the available branches in the same `mui-responsive` instance. For a single breakpoint, retain both `show-above` and `show-below` as native slots. A two-breakpoint layout also has `show-middle`. Use the Figma slot selector to preview one branch. Hide inactive layers so they consume no layout space. Verify the parent height follows the active content when switching there and back. In code, preserve every authored branch and let the component resolve the breakpoint.

| Composition | What to check |
| --- | --- |
| Dashboard | Above 767 px, Recent account activity uses a table. At or below it, use action slats. Card Body supplies card usage to a nested Slat Group, including through a stack. Match card default and hover surfaces, zero row gap and the card inset. Keep the chart legend left-aligned. Layer editable lines and labels in separate slots over the plot, sharing series colour tokens. A fixed hover example does not define the underlying data. |
| Song Page | Above 1200 px, use three columns with `space/500`. At or below it, stack the same three cards with `space/400`. Keep the audio artwork and waveform, editable `meta-before` and `meta-after` content, and the dropdown action and menu. Check the closed menu takes no space. |
| MuiTube | Match the actual button context. The drawer navigation uses standard tertiary actions. Show more is small, start-aligned, with a 12 px icon gap. The outer group has an 8 px inset plus 14 px for the subscriptions action or 6 px for the other groups. Keep the drawer divider and let the page surface show through. Extend chip rail fades through the shadow padding while keeping each circular action at chip height. |

#### Component checks

For joined inputs, match the action size and square only the touching corners. Check one shared seam at rest, the full validation border and the outside focus ring. Hide an optional icon and its spacer together. Keep the Figma `joined` and input-style Button controls local to design. Export the documented slots and public API.

Verify one placed instance after reloading its properties. Check slot types, rendered labels, size and state changes, token bindings and hidden branches. Record the change, the check performed and any remaining limitation. Ask before running broad visual or agent tests.

### Build and verify the editable board

- Keep the family introduction and its Light and Dark galleries side by side. Put detailed guidance beside the original editable component set on its dedicated page. Reuse the Progress and Switch board layout and the shared header. Group presentation frames when Figma repeats a title already printed on the board.
- Use Button Group as the width reference for compact component boards. Its 843 px header and example panel sit inside a 931 px board with 44 px side margins. Let the header actions wrap, leave 24 px below the header, and center compact examples in the panel at their actual size. Wider variant matrices can use a wider panel.
- Move the original main set and preserve its variant IDs, instances and overrides. Use actual library instances for controls inside other controls, including Search Input, Buttons and Tab Bar. Keep charts, controls and tokens editable. Use image fills for actual image content, such as an avatar photograph.
- Keep every supported size beside the other sizes in its variant family. On Button and Link, pair the label and icon-only forms and align their states across the board. When adding a size, check each family, the component that inserts by default, and the height token on the actual variant.
- Trace each public element in a composition story to its Figma main component. Check this in the placed composition with **Go to main component**. If the story supplies different children, expose the corresponding slots on the existing master. For example, each Dashboard priority task uses an action Slat with a text stack in Start and a Status in End. The MuiTube card uses a tertiary Link around a poster-only Video Thumbnail and a separate text stack.
- Bind paints and dimensions to existing variables. Brand holds fixed primitives. Semantic and component roles share the Theme Light/Dark switch. Preserve Web code syntax and check both modes. Use the system typeface specified by the code and check SF weights and letter spacing against the text role.
- Clear the default white fill when creating a Figma slot used for layout. Give a slot a paint only when its corresponding region in code owns a surface. For Menu, the actions show the parent surface, and the top and bottom regions use the same menu background. Keep divider strokes and the slotted controls’ own state fills.
- Inspect the board through an instance. Change size and state, replace slot content, and confirm labels, padding, separators, focus and selection survive. Check the main-component destination, duplicate variant combinations, clipping and links. A gallery thumbnail or a matching layer name alone cannot establish that a reusable component is present.
- When duplicating a variant, reconnect shared text, visibility and slot properties. Inspect the rendered text as well as the property value. A Button can report the override **Productivity measure** while its unbound text layer still renders **Action**.
