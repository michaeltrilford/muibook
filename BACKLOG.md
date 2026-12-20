# Muibook Backlog

## Dynamic colour tokens

In progress · Reviewed 20 December 2026 · [Storefront preview](/src/muibook/story/tokens/dynamic.js) at `/dynamic-design-tokens`

Author semantic tokens with `--feedback-info-background: --colour(var(--blue), 60, 7%)`. Keep numbered ramp aliases for the default Mui theme. Strength runs from theme white (0) through the base (500, default) to theme black (1000). Opacity defaults to 100%. A strength need not match the same numbered brand swatch.

- [x] Compare the original JAL light info alert with a live mix from Blue 500. The storefront and playground now share the [native function](src/muibook/story/tokens/colour-preview.css) and [fallback](src/muibook/css/storefront-colours.js).
- [x] Package the experimental VS Code extension and offer a VSIX download on the playground. Share preferred values with the knowledge exports.
- [x] Expand literal strengths in `token-build/mui-tokens.css` to runtime `color-mix()` with `npm run token-build`. Keep the named bases live and verify all 55 legacy Mui swatches against the original sRGB values.
- [ ] Compare native and compiled output at 0, 137, 500 and 1000 with default, 0%, 7% and 100% opacity. Verify theme switching and shadow DOM consumption.
- [x] Map Mui, ANA, JAL, Sensei and Paperclip semantic and component colours from brand seeds. Run `node scripts/check-feedback-colours.mjs --brands --native --apca` for AA and experimental APCA in both modes. Omit `--native` to measure the fallback.
- [ ] Recheck [browser support](https://web-platform-dx.github.io/web-features-explorer/features/function/) at each release and update the storefront. Chrome, Chrome Android and Edge 139+ support @function. Firefox and Safari including iOS still need the fallback at review time.
- [ ] Retire compilation only when all target browsers pass native parity checks. Keep the authoring API unchanged.


### Storefront colour migration audit

17 December 2026 · Direct numbered palette references in `src/muibook`, excluding theme stylesheets, app theme mappings and standalone stories. Keep these counts separate from downstream apps.

The storefront now uses semantic aliases where available and dynamic colours for remaining shades. At startup it probes native support once and expands calls to OKLab mixes where needed. Verify with `node scripts/check-feedback-colours.mjs --brands --native`.

- Migrated 67 numbered references across 24 grey, red, blue, orange and green names plus five JAL gold references in `src/muibook/css/app-theme.css`. No direct references to these numbered families remain in this file.
- Migrated five shared UI references. Four required markers now use `--text-color-attention` and the demo slot uses `--app-demo-background`.
- Left 76 core references in `story/` across live examples, displayed snippets and preview code. Counts exclude local `--mui-brand-*` accents and individual brand theme files.
- Brand artwork has five more references. The JAL home logo uses `--gold-900` in `pages/home-page/index.js:171`. The JAL crane and Sensei landscape use `--gold-300`, `--red-400`, `--green-1100` and `--green-400` in `pages/brand-showcase/showcase.css:80–81,118–119`.

### Downstream colour migration audit

17 December 2026 · 46 distinct names across 413 references. 412 references have no inline fallback. Project counts overlap.

| Project | Distinct names | References | Distinct 100 steps | Green 100 references |
| --- | ---: | ---: | ---: | ---: |
| MaiBaggu | 43 | 157 | 5 | 2 |
| Redactd | 23 | 107 | 1 | 0 |
| RedactdPro | 24 | 130 | 1 | 0 |
| RedactdStream | 8 | 18 | 1 | 0 |
| guru-outcomes | 1 | 1 | 0 | 0 |
| guru-guides | 0 | 0 | 0 | 0 |
| guru-guides-plugin | 0 | 0 | 0 | 0 |
| guru-guides-web | 0 | 0 | 0 | 0 |
| guru-onboarding | 0 | 0 | 0 | 0 |
| RedactdDesktop | 0 | 0 | 0 | 0 |
| RedactdDesignLoopCLI | 0 | 0 | 0 | 0 |
| Redactd-PDF | 0 | 0 | 0 | 0 |

Count literal CSS `var()` references in each project's app source under `src/` matching Mui's numbered grey, red, orange, green and blue primitives. Exclude names declared in the same project, generated bundles, knowledge copies and theme-engine snapshots. This is a static migration inventory. It does not resolve CSS scope, runtime-generated names or references inside installed packages.

- [ ] Start with MaiBaggu. Positive feedback and status text use `--green-100` in `src/maibaggu-theme.css` at lines 54 and 226.
- [ ] Review Redactd and RedactdPro authoring options, exports and saved documents. Check the separate downloadable `src/theme-engine/reference/mui-tokens.css` in both projects before retiring any ramp.
- [ ] Check Guru Outcomes' single `--red-500` reference with its `--theme-tertiary` fallback. The app sets that value in `src/App.tsx`.
- [ ] Recount after migration and check light and dark contrast before removing any public primitive.

<details>
<summary>Numbered steps and source files by project</summary>

#### MaiBaggu

- Grey — 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 1100, 1200, 1300, 1400
- Red — 100, 200, 300, 400, 600, 700, 800, 900
- Orange — 100, 200, 300, 400, 800, 900, 1000
- Green — 100, 200, 300, 400, 800, 900
- Blue — 100, 200, 300, 400, 500, 800, 900

Source files with first line and reference count

- `src/maibaggu-theme.css:12` (157)

#### Redactd

- Grey — 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 1100, 1200
- Red — 400, 900
- Orange — 400, 500, 900
- Green — 400, 500, 900
- Blue — 400, 500, 900

Source files with first line and reference count

- `src/index.css:67` (79)
- `src/author/Compositions.ts:876` (8)
- `src/author/Config.ts:9961` (8)
- `src/author/Exporter.ts:698` (2)
- `src/styles.module.css:1328` (2)
- `src/App.tsx:1175` (1)
- `src/Auth.module.css:3` (1)
- `src/author/Components/app/AppMessage.tsx:27` (1)
- `src/builder/CloudDocumentsDialog.tsx:437` (1)
- `src/builder/DesignLoopPage.tsx:2202` (1)
- `src/builder/UIBuilder.tsx:241` (1)
- `src/builder/iframe.css:165` (1)
- `src/builder/sources/SourcesDialog.tsx:345` (1)

#### RedactdPro

- Grey — 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 1100, 1200
- Red — 400, 900
- Orange — 400, 500, 900
- Green — 400, 500, 900
- Blue — 400, 500, 900

Source files with first line and reference count

- `src/index.css:67` (79)
- `src/canvas/canvas.css:499` (21)
- `src/author/Compositions.ts:876` (8)
- `src/author/Config.ts:9997` (8)
- `src/author/Exporter.ts:698` (2)
- `src/canvas/CanvasApp.tsx:441` (2)
- `src/lib/config-manager.ts:1083` (2)
- `src/styles.module.css:900` (2)
- `src/App.tsx:1183` (1)
- `src/Auth.module.css:3` (1)
- `src/author/Components/app/AppMessage.tsx:27` (1)
- `src/editor/CloudDocumentsDialog.tsx:437` (1)
- `src/editor/iframe.css:174` (1)
- `src/editor/sources/SourcesDialog.tsx:345` (1)

#### RedactdStream

- Grey — 100, 300, 600, 700, 800, 900, 1000, 1200

Source files with first line and reference count

- `src/styles.css:31` (18)

#### guru-outcomes

- Red — 500

Source files with first line and reference count

- `src/App.module.css:88` (1)

</details>

# Planned — September 8th

## TODO | 1. Scope Header Bar action stretching to the profile composition

### Observed

- Header Bar stories demonstrate full-height square Buttons for the profile Dropdown with Avatar or Avatar Chip content.
- Ordinary header actions in the stories are circular; a normal labeled text Button was not represented.
- The runtime currently applies `usage="header-bar"` to every descendant Button and Dropdown, so an ordinary labeled Button is unexpectedly stretched and can have a framework-authored size replaced by Header Bar context.

### Compatibility API

- Add `stretch-actions="false"` to preserve descendant Button and Dropdown authored sizes and normal action footprints.
- Keep stretching enabled by default for the current release line so existing profile compositions do not change unexpectedly.
- Add a compact labeled action story covering the opt-out.

### Follow-up direction

- Restrict automatic full-height stretching to the profile Dropdown trigger composition instead of generic descendant Buttons.
- Decide whether action stretching should become profile-aware by default or an explicit opt-in in the next breaking release.
- Correct authored-size detection for Button and Dropdown instances created by frameworks after their constructors run.
- Add regression coverage for labeled Buttons, circular icon Buttons, Avatar-only Buttons, and Avatar Chip Dropdown triggers.

---

# Completed — August 22nd

## DONE | 1. Full review of runtime / destination dynamic attrs (Card `inner-space` was the known miss)

`inner-space-top` remains live: Card stamps it on Body when a Header exists, and `::slotted([inner-space-top])` collapses Body top padding. `inner-space` is a separate Body/Footer inset flag and was the knowledge miss.

### Inventory (added / removed / rewritten)

| Tag | Attr | Change |
| --- | --- | --- |
| `mui-card-body` | `inner-space` | Added. Set when default-slot content needs inset padding, including card slat groups; not when table/accordion owns the surface; not when `size="none"`. |
| `mui-card-body` | `inner-space-top` | Rewritten. Set by Card when a Header is present. |
| `mui-card-footer` | `inner-space` | Added. Set when visible slotted content is not Code. |
| `mui-avatar-group` | `card-slot` | Added. Card Body stamp for card-surface ring color. |
| `mui-chip-rail` | `card-slot` | Added. Card Body stamp for card-surface rail masks. |
| `mui-file-diff` | `card-slot`, `result-slot`, `result-slot-last` | Added. Forwarded to the inner Slat. |
| `mui-slat` | `result-slot`, `result-slot-last` | Added. Result Bar stamps. |
| `mui-body` | `menu-inset` | Added. Menu inset Body padding. |
| `mui-button` | `menu-inset` | Added. Menu inset action padding. |
| `mui-link` | `menu-slot`, `menu-slot-first`, `menu-slot-last`, `menu-inset`, `alert-slot`, `alert-*-slot` | Added. Same destination families as Button. |
| `mui-input`, `mui-select`, `mui-textarea`, `mui-date-picker`, `mui-time-picker`, `mui-search-input`, `mui-chip-input` | `menu-slot` | Added. Direct Menu form controls. |
| `mui-search-input` | `has-after` | Added. After-slot compact/reveal layout. |
| `mui-context-bar` | `prompt-position` | Added. Prompt `context-above` / `context-below`. |
| `mui-menu` | `has-top`, `has-bottom` | Added. Named slot presence. |
| `mui-slat-group` | `usage` | Kept. Card Body stamps `card`; Accordion Block stamps `accordion`. |
| `mui-code` | `usage` | Added. `surface` inside Card, Drawer, Dialog, or Carousel. |
| `mui-tab-bar` | `usage` | Added. `surface` from the surface owner. |
| `mui-button` | `usage` | Added. `input` from Input; `header-bar` from Header Bar / Dropdown. |
| `mui-link`, `mui-chip` | `usage` | Added. `input` from Input. |
| `mui-dropdown` | `usage` | Added. `header-bar` from Header Bar. |
| `mui-avatar-chip` | `usage` | Added. `media-player` from Media Player. |
| `mui-avatar` | `usage` | Added. `color-input` from Color Input. |

### Called out, not in dynamic attrs

- Public CEM already covers Card `size` on Header/Body/Footer, Code/Tab Bar `usage="surface"`, Menu compact `padding-inline` / `surface="seamless"`.
- `mui-dialog` stamps unused `has-header` (no host CSS).
- Empty Card Footer stamps `hidden`.
- Prompt `fan-open`, `preview-dialog-*`, and `data-prompt-position` are internal runtime.
- Card Body can stamp `card-body-size-none-slot*` on `mui-file-diff`, but File Diff does not observe or forward those attrs.
- Menu stamps `menu-slot` on `mui-range-input`, but Range Input does not consume it.

---

# Completed — August 22nd (earlier)

## DONE | 1. Position dialog-promoted Dropdown menus before they become visible

- `toggleMenu()` portals the Menu, promotes popover when needed, then `adjustPosition(true)` before adding `.show`.
- `.mui-dropdown-portal` (and in-host `.dropdown-menu`) use `visibility: hidden` until `.show`, so an unpositioned popover cannot paint at the UA origin.

## DONE | 2. Inline Code should sit flush with following punctuation

- `:host([inline])` is `display: inline-flex` with `align-items: baseline` and `vertical-align: baseline`.
- Inner `<code>` is `display: inline` (no nested `inline-block`), so punctuation after the host sits flush with the chip.

## DONE | 3. Re-scan Card Body context when Slats mount late

- `mui-card-body` coalesces `updateSlottedContent()` on default-slot `slotchange` and a host `MutationObserver` (`childList`, `subtree`; not attributes).
- `mui-slat-group` with `usage="card"` stamps `card-slot` on action/row Slat and File Diff children in `setLastInGroup()`, including after usage `render()` rebinds observers.

---

# Completed — August 19th

## DONE | 1. Align Dialog surface usage scanning with Drawer behaviour (`applySurfaceUsage`)

### Observed
- When `<mui-tab-bar>` is rendered inside `<mui-dialog>`, dynamic or keyed child remounts (e.g., React `key={`tab-${session}`}`) fail to receive `usage="surface"`.
- Unlike `<mui-drawer>`, which re-evaluates layout and surface inspection when opened via `syncOpenState()`, `<mui-dialog>` only executes `applySurfaceUsage(this)` once synchronously inside `connectedCallback()`.
- If child elements are mounted after initial creation, swapped dynamically, or remounted with framework keys, `mui-dialog` never re-scans its children.
- Because `mui-dialog` also lacks a `slotchange` listener on its default `<slot></slot>`, late-mounted or keyed `<mui-tab-bar>` instances do not receive `usage="surface"` and fail to pick up surface theme tokens.

### Solution
Align `mui-dialog` with `mui-drawer` to re-scan for slotted surface elements on open and slot changes:

1. **Re-scan on open in `syncOpenState()`**:
   ```ts
   syncOpenState() {
     if (this.hasAttribute("open")) {
       applySurfaceUsage(this); // Re-scans children whenever the dialog opens
       this.dialogEl.open || this.dialogEl.showModal();
     } else {
       this.dialogEl.open && this.dialogEl.close();
     }
   }
   ```

2. **Add `slotchange` listener on default content slot in `connectedCallback()`**:
   ```ts
   this.contentSlot = this.shadowRoot.querySelector("slot:not([name])");
   this.contentSlot?.addEventListener("slotchange", () => {
     applySurfaceUsage(this);
   });
   ```

---

## DONE | 2. Support Declarative `active` / `value` Attribute on `<mui-tab-bar>`

### Observed
- `<mui-tab-bar>` currently resolves its active tab once at startup by checking `this.children` for `hasAttribute("active")` (or falling back to the first child).
- When frameworks (React, Vue, Svelte) programmatically update the `active` attribute on a child `<mui-tab-item active={...}>` in JSX without tearing down the DOM tree, `<mui-tab-bar>` is not notified because it does not observe child attribute mutations.
- As a result, the sliding highlight pill and active state stay stuck on the previous tab unless the consumer calls `tabBar.setActiveTab(...)` via imperative DOM references.
- Additionally, when `<mui-tab-bar>` is mounted inside a hidden container (e.g. `<dialog>` or drawer with `width: 0`), becoming visible causes the highlight pill to animate from `0px` to full width with a visible expansion flash.

### Proposed Solutions

#### Approach A: Declarative `active` / `value` on `<mui-tab-bar>` (Recommended)
Allow consumers to bind the active tab directly on `<mui-tab-bar active="password">`:
```ts
static get observedAttributes() {
  return ["active", "value", "size", "variant", "stroke", "radius"];
}

attributeChangedCallback(name: string, oldVal: string, newVal: string) {
  if ((name === "active" || name === "value") && oldVal !== newVal) {
    const target = this.querySelector<HTMLElement>(`#${newVal}`) ||
                   this.querySelector<HTMLElement>(`[data-id="${newVal}"]`);
    if (target) {
      this.setActiveTab(target);
    }
  }
}
```

#### Approach B: Child Mutation Observer in `<mui-tab-bar>`
- Observe `attributeFilter: ["active"]` on child `<mui-tab-item>` elements so changes to child `active` attributes automatically invoke `setActiveTab(target)`.

#### Approach C: Suppress Highlight Transition on Hidden-to-Visible Reveal
- When transitioning from `0px` width (hidden container) to visible width, temporarily set `highlight.style.transition = "none"` for one frame to prevent the pill from expanding visibly on dialog open.

---

## DONE | 3. Support `space` (gap) Attribute on `<mui-button-group>` with `300` Default

### Proposed
- Update `<mui-button-group>` to support the `space` attribute (aligning with layout primitives like `<mui-h-stack>` and `<mui-grid>`).
- Set the default gap to `var(--space-300)` (matching the standard drawer and dialog footer actions gap).
- Support standard space token scales (e.g., `space="var(--space-100)"`, `space="300"`, `space="400"`).
- Ensure flex wrapping and alignment (`justify-content: flex-end` / `space-between`) work seamlessly with the configured gap.

---

## DONE | 4. Support `close-shape` on `<mui-drawer>` and `<mui-dialog>`

### Proposed

### `close-shape` Attribute
- Add a clean `close-shape` prop (e.g., `close-shape="circle" | "default" | "square"`) to `<mui-drawer>` and `<mui-dialog>`.
- Passes through to the internal close button (`<mui-button class="close" shape="${this.getCloseShape()}">`), enabling circular close affordances natively without custom CSS overrides.

---

# Completed — August 17th

## DONE | 1. Target Attributes for `mui-input`

- `autocomplete` (e.g., `email`, `current-password`, `new-password`, `one-time-code`, `off`)
- `readonly` / `read-only` (for selectable, non-editable text like share URLs/API keys)
- `required` (native browser validation)
- `autocorrect` (`on` / `off`)
- `autocapitalize` (`none`, `sentences`, `words`, `characters`)
- `spellcheck` (`true` / `false`)

## DONE | 2. Support `width` attribute on `mui-link`

## DONE | 3. Text Area fills its assigned height while retaining the rows minimum

## DONE | 4. Disabled option for tabs? Outcomes share link etc

# August 16th

## DONE | 1. Fix the Dropdown intrinsic Menu width resize loop

This issue was found while composing `mui-dropdown` actions inside `mui-prompt`. It is a Dropdown sizing and observation problem and does not depend on Dialog or top-layer behaviour.

### Outcome

- Dropdowns without an authored Menu width open without a `ResizeObserver loop completed with undelivered notifications` error.
- Menu width remains optional and continues to use the viewport-safe intrinsic fallback.
- Width measurement and position updates do not create a feedback loop.

### Observed

- A portaled Dropdown can trigger `ResizeObserver loop completed with undelivered notifications` when its direct `mui-menu` has no explicit `width`.
- Giving the Menu an explicit width stabilises the layout, but width is documented as optional and the portaled fallback is currently `min(100%, 18rem)`.

### Plan

- Add a minimal reproduction using a direct `mui-menu` with no `width`.
- Trace the interaction between `ResizeObserver`, `adjustPosition()`, the temporary viewport-sized `.inner`, and the final shrink-wrapped portal width.
- Make the measurement/update cycle idempotent so an observer callback does not continuously resize the element it observes. Options to assess include:
  - observing the Menu surface rather than the portal wrapper;
  - scheduling one guarded position update per animation frame;
  - only writing width values when the resolved value has materially changed;
  - separating measurement from the final constrained width so the wrapper does not alternate between viewport width and surface width.
- Keep the explicit `mui-menu width="..."` API for deliberate composition sizing, but do not make it required to avoid a runtime error.

### Regression coverage

- Add focused component-level coverage using a direct `mui-menu` with no authored width.
- Exercise the warning as a window-level error so the regression does not depend only on visual inspection or console behaviour.

### Component and release guidance

- Update `src/components/mui-dropdown/doc.ts` usage and engineering guidance:
  - Menu width is optional; author `width` when the content needs a deliberate measure.
  - Explain the intrinsic viewport-safe fallback.
- Update the default-slot description in `src/components/mui-dropdown/api.ts` if the implementation changes its exact behaviour.
- Add focused story metadata to the ordered Dropdown story list if a new story is added.
- Add an entry to the active Upcoming section of `public/CHANGELOG.md`.
- Regenerate CEM, story metadata, skills, and knowledge outputs through the existing build scripts; do not edit generated files by hand.

### Proposed implementation order

1. Reproduce and isolate the intrinsic-width ResizeObserver loop.
2. Make Dropdown width measurement idempotent and verify it outside dialogs.
3. Add focused component-level regression coverage.
4. Update Dropdown API/usage/engineering guidance and the changelog.
5. Run the Muibook/CEM/knowledge builds and exercise the regression at narrow and wide viewports.

### Acceptance checks

- Open and close Dropdowns with and without an explicit Menu width.
- Test short action labels, long labels, percentage widths, fixed widths, and a viewport narrower than the preferred Menu width.
- Confirm there is no ResizeObserver error and no visible menu jump.
- Confirm positioning, collision handling, focus entry, dismissal, and authored Menu width still work.

### Definition of done

- The ResizeObserver failure has focused component-level regression coverage.
- Consumers do not need to author Menu width merely to prevent a runtime error.
- Intrinsic, percentage, and fixed Menu widths remain viewport-safe and stable.

---

## DONE | 2. Fix Dialog / Dropdown z-index and native top-layer behaviour

This issue was found with `mui-dropdown` actions inside `mui-prompt`, where the Prompt was hosted in a custom native modal `<dialog>`.

### Outcomes

- Dropdown menus render above the surface that contains their trigger, including a native modal dialog in the browser top layer.
- Prompt has a realistic dialog composition story that exercises its slotted Dropdown actions.
- Dropdown and Prompt guidance explain the consumer responsibilities that remain for custom overlay systems.

### Observed

- Dropdown currently portals its Menu to `document.body`.
- A native modal `<dialog>` is promoted to the browser top layer. A body-level portal remains behind that dialog even when Dropdown has a large `zindex`; ordinary CSS z-index cannot outrank the browser top layer.
- This affects a Dropdown directly inside a custom native dialog and realistic compositions such as Dropdown actions inside a Prompt hosted by that dialog.

### Implementation investigation

- Add an internal portal-root resolver that checks the trigger's composed ancestry before falling back to `document.body`.
- Where the trigger is rendered inside an open native `<dialog>`, append the Dropdown portal to that dialog so it participates in the same top layer.
- Cover both direct light-DOM dialogs and slotted/shadow-DOM composition, including `mui-dialog` if its internal native dialog can be resolved safely.
- Keep `zindex` meaningful within the selected portal root.
- Preserve Menu restoration, focus management, outside-click handling, Escape handling, scroll repositioning, viewport collision handling, and cleanup when the Dropdown or dialog disconnects.
- Do not add a public `portal-target` escape hatch initially. Add one only if the composed-ancestry approach cannot support a demonstrated integration without consumer DOM manipulation.

### Fallback guidance

- For non-native custom overlays that only use positioned elements and CSS stacking contexts, consumers should set `zindex` according to their application layer scale.
- Documentation must state that z-index only orders content within a stacking/top-layer context; it cannot move a body portal above a native modal dialog.
- If an unsupported overlay system owns its own portal root, document the limitation and the supported integration pattern rather than implying that an arbitrarily large z-index is sufficient.

### Prompt-in-dialog regression story

Add a new Prompt story, tentatively **Prompt in Dialog**, that:

- opens a custom native `<dialog>` from a visible story action;
- renders a realistic `mui-prompt` inside the dialog;
- includes at least two slotted Dropdown actions, such as an add/context menu and a model/provider menu;
- uses deliberate Menu widths so this story isolates dialog layering and portal behaviour; intrinsic-width coverage belongs to task 1;
- demonstrates open, selection, focus, Escape, outside dismissal, dialog close, and reopen behaviour;
- requires no story-only portal reparenting workaround once the component fix is in place.

Use this as the realistic composition regression. If a smaller component-level fixture is still useful, add a focused **Dropdown in Native Dialog** story to the Dropdown page as well.

### Component and technical guidance

**Dropdown**

- Update `src/components/mui-dropdown/doc.ts` usage and engineering guidance:
  - Explain portal roots, native top-layer behaviour, and when `zindex` is appropriate.
- Update the `zindex` description in `api.ts` if the implementation changes its exact behaviour.
- Add the new regression story metadata to the ordered Dropdown story list when a Dropdown-specific story is added.

**Prompt**

- Update `src/components/mui-prompt/doc.ts` with composition guidance for hosting Prompt in Dialog or another overlay.
- Clarify that Prompt accepts Dropdowns in its action slots, while Dropdown owns Menu portal positioning and layer behaviour.
- Add the Prompt-in-dialog story metadata to the ordered Prompt story list.
- Keep the guidance focused on composition; do not add Prompt props for behaviour owned by Dropdown or Dialog.

**Knowledge and release outputs**

- Put public API and UX guidance in component `api.ts` and `doc.ts` sources so the Custom Elements Manifest and Muibook Knowledge remain authoritative.
- Add any reusable cross-component composition rule to the appropriate `src/knowledge/fragments/` source rather than editing generated skills directly.
- Add an entry to the active Upcoming section of `public/CHANGELOG.md` covering the Dropdown top-layer fix and Prompt dialog story.
- Regenerate CEM, story metadata, skills, and knowledge outputs through the existing build scripts; do not edit generated files by hand.

### Proposed implementation order

1. Add a focused Dropdown-in-native-dialog reproduction.
2. Add native-dialog-aware portal-root resolution and verify normal page behaviour remains unchanged.
3. Add the realistic Prompt-in-dialog story.
4. Update Dropdown and Prompt API/usage/engineering guidance and the changelog.
5. Run the Muibook/CEM/knowledge builds and manually exercise the regression stories at narrow and wide viewports.

### Acceptance checks

- Normal page Dropdown still portals to `document.body` and behaves unchanged.
- Dropdown inside a custom native modal `<dialog>` renders and receives pointer/focus events above the dialog content.
- Dropdown inside `mui-dialog` is covered if technically supported by the resolver.
- Opening one Dropdown still closes the previous Dropdown across portal roots.
- Escape, outside dismissal, dialog close, and reopen behaviour remain correct.
- Closing the Dropdown or dialog leaves no orphan portal, observer, timer, or document listener.

### Definition of done

- The Dialog / Dropdown top-layer failure has component-level regression coverage.
- A Prompt with Dropdown actions works inside the supported native dialog paths without application-side MutationObservers or portal reparenting.
- Remaining custom-overlay responsibilities are documented in both Dropdown and Prompt guidance without duplicating ownership or introducing speculative public configuration.

---

## DONE | 3. Dialog content sizing does not match the public API

This issue was found while trying to cap a `mui-dialog` Product Canvas flow at a stable viewport-relative size.

### Observed

- Dialog had a public `content-max-height` attribute and an implicit `60vh` body cap.
- Consumers that need a stable tabbed Dialog care about the complete surface, including header and actions, rather than a separate body maximum.
- Keeping both `content-max-height` and `max-height` creates overlapping sizing APIs and makes the effective cap difficult to reason about.

### Plan

- Remove the breaking `content-max-height` API and the internal `60vh` body cap.
- Use `max-height` as the single sizing API for the complete Dialog surface.
- Keep the header and actions visible while the body flexes and scrolls within the remaining height.

### Acceptance checks

- Dialog no longer observes, documents, or applies `content-max-height`.
- The body no longer has an independent `60vh` maximum.
- Valid `max-height` values such as `72dvh`, `30rem`, and `calc(100dvh - var(--space-800))` cap the complete surface.
- The complete Dialog respects `max-height`, header and actions remain visible, content scrolls when needed, and shorter content retains its natural height.
- Dialog API, usage guidance, engineering guidance, stories, changelog, Custom Elements Manifest, and generated knowledge all describe the shipped behaviour consistently.
