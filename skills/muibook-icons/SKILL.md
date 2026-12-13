---
name: muibook-icons
description: Audit, add, or adjust Muibook SF Symbols in the Mui Design System Figma Icons set, and prepare approved icons for 36px SVG export and mui-icon-* Web Components. Use for icon library work, including missing sizes, weight matching and Figma-to-code parity.
---

# Muibook icons

Start with Muibook MCP `start_here` when available. Use the Figma use skill for work in the [Icons component set](https://www.figma.com/design/l0mt1lXu97XoHJCEdnrWLp/Mui-Design-System?node-id=3-3416). The [surrounding Icons section](https://www.figma.com/design/l0mt1lXu97XoHJCEdnrWLp/Mui-Design-System?node-id=3-311) contains the author's export notes. Verify the live target against `src/components/mui-icons/doc.ts` if IDs change.

## Choose the requested stage

- For a review or missing-icon question, inspect and report. Leave the library unchanged.
- For new design options, work in Figma first. Keep the new options marked `(Figma only)` and stop for design review. Leave publishing, SVG export and implementation for a requested follow-up.
- For a weight or geometry adjustment, edit the requested variants in place. Preserve component IDs, picker names, existing instance overrides and unrelated work.

## Establish a baseline

Read the current component set before editing. Record variant IDs, icon names, sizes, flip values, visibility and bounds. Compare with `src/components/mui-icons/index.ts`, the individual icon files, `src/index.ts` and `package.json`. Exclude `toggle.ts` from the glyph count. It switches between slotted icons.

Group by icon and flip, then compare each group with the size table. Check for hidden, overlapping, misplaced or misnamed variants. Report missing names separately from missing sizes. A screenshot or total count alone cannot establish a deletion.

On 12 December 2026 the original set had 72 names and 351 variants. The first Figma-only expansion added 32 names and 160 variants. Historical gaps to recheck include the 12px diagonal arrows, right arrow, down arrow, lock, person and two-wave speaker. The speaker used `mui-icon-speaker-two-wave` at large and `mui-icon-rectangle-bottom-speaker-two-wave` at medium, small and x-small. Recheck before reporting or repairing these. Use the current inventory for future comparisons.

## SF Symbols catalogue and releases

The [Figma catalogue](https://www.figma.com/design/l0mt1lXu97XoHJCEdnrWLp/Mui-Design-System?node-id=4063-20695) is separate from the active picker. On 12 December 2026 the installed SF Symbols 7.2 app (build 119) contained 8,302 canonical names. Native macOS 27.0 (26A5353q) supplied the 8,478 current references. The difference includes 176 additions and 116 alias-resolved renames. The 661 restricted names have a separate board. Check Apple's symbol inspector before use. Each private reference is a 36 px component with a 3× monochrome mask and a tintable inner layer. Use it to select a design. Get editable source outlines before promoting a design to the reviewed set.

For an update, read icons/sf-symbols-changes.md and icons/sf-symbols-26A5353q.tsv under src/knowledge in Muibook or at the knowledge export root. Save a dated snapshot with the exact app and OS builds. Compare canonical names, aliases, alpha fingerprints, restrictions and categories. Separate new names, renames, changed artwork, changed restrictions and unexplained removals. Keep the previous snapshot and log what needs adding, what was changed, what was held and why. Reconcile the actual Figma names and counts with the snapshot. Update both specs and the knowledge record. Never silently remove masters or replace custom artwork.

## Build a Figma option

1. Select the actual SF Symbol. Use **Bold** as the starting weight for this set. Regular and Semibold looked light alongside the existing lock and calendar. Compare optical weight and padding at the same frame size. Preserve intentional outline and filled distinctions.
2. Use editable vector outlines from the symbol. On macOS the first batch used SF Pro Display Bold and Core Text glyph paths. Resolve the glyph by name in the selected font and verify the shape. Numeric glyph IDs can vary across fonts. Keep the original SF name in the variant description, for example `Figma only · SF Symbols · square.and.arrow.up`.
3. Reuse the existing Icons set and a complete six-size family such as Home as the frame template. Match the picker syntax exactly, for example `icon=mui-icon-share (Figma only), size=small, flip=False`. Use the same kebab-case icon name throughout. Add flipped options only where the design calls for them.
4. Preserve the existing icon colour variable and use an `inner` vector with horizontal and vertical scale constraints. Set the 28px master first. Centre the glyph with optical padding, then multiply **both** master vector dimensions by the target frame size divided by 28. Re-centre each vector. Explicitly resize after path replacement because cloned vectors can retain the template's aspect ratio.
5. Match the live grid. Place 36, 28, 24, 21, 16 and 12 px from left to right on a shared centre line, with 12 px gaps. The reviewed grid has three families per row, 240 px between starts and 47 px between rows. Preserve existing positions and room for Recipes. The top-left variant can become Figma’s insertion default. Select display size explicitly.
6. Combine visible artwork into one colour-bearing vector named `inner` in every active variant. Preserve editable source shapes hidden where necessary. For a two-opacity symbol such as Spinner, use a mask over a single tintable vector. Verify colour retention when swapping between a custom and an SF icon on both dark and light controls. Preserve purposeful optical offsets. Record the affected component, sizes, before and after, and verification.

| Picker size | Square frame | Component size |
| --- | ---: | ---: |
| export | 36px | Export only |
| large | 28px | 2.8rem |
| medium | 24px | 2.4rem |
| small (default) | 21px | 2.1rem |
| x-small | 16px | 1.6rem |
| xx-small | 12px | 1.2rem |

Check actual component size maps before adding sizes. The API docs also mention x-large and xx-large, while the original Figma set and Home implementation use the five sizes above.

## Verify and hand off

Compare IDs and variant combinations with the baseline. Check unique picker values, colour bindings, aspect ratios, centring, clipping and grid collisions. Inspect narrow and wide glyphs such as key, map pin and eye. Keep visual review brief and leave broader visual or agent testing to the user's direction. Return the Figma link and any outstanding discrepancies.

## Export and implement when requested

Create a separate instance of the approved icon and duplicate it for export. Choose the **36 × 36 px** export variant on the duplicate. Use the Scale plugin only for a legacy family missing that variant. Export the square instance as SVG. Exporting the group, the inner path or the master directly can introduce unwanted whitespace or lose the intended inset. Verify `viewBox="0 0 36 36"` and the visual margins. The 36px canvas is independent of the 21px default display size.

For code, follow a sibling such as `src/components/mui-icons/home.ts` for SVG colour, sizing and registration. Check the icon barrel, root exports, Vite entries, package exports such as `@muibook/components/mui-icons/home`, and the icon story. Verify the public import and rendered element before marking parity. Keep Figma-only labels out of custom-element names. Coordinate removal of the Figma status with the requested handoff.
