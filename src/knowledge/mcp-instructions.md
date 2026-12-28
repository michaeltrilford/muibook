# Muibook MCP Instructions

When the Muibook MCP server is available, use it before generating, reviewing, styling, or documenting Muibook component work.

## First Call

Call `start_here` first. It returns the knowledge map, available files, available skill guides, and recommended next tool calls.

## Apply a brand across Muibook

Use `generate_theme` for brand requests. Pass the supplied six-digit hex colour, brand name, optional font family, corners and text target. A single seed is enough. Preserve supplied colours as primitives and let the engine adjust semantic roles. Keep warning, success and attention meanings distinct.

```json
{"brand":"Acme","colour":["#635BFF","#008878","#B64276"],"palette":"roles","font":"Inter","radius":"rounded","contrast":"AA"}
```

- `roles` assigns primary, secondary and accent in that order. Missing roles reuse the previous colour. For an explicitly ordered light-to-dark range use `palette: "ramp"` with up to 12 anchors. Ask if the intent is ambiguous.
- Choose a radius preset from `square`, `soft`, `rounded`, `large` and `extra-large`. Medium controls use 0, 8, 16, 24 and 32px respectively. Cards and smaller controls use the corresponding smaller steps.
- Use `--surface` for a page, `--surface-elevated-100` for a standard card and `--surface-recessed-50` for a subtle inset inside it. Elevated and recessed levels run from subtle (50) through standard (100) and stronger (200) to strongest (300). Choose each fill independently of nesting depth. The surface treatment selects the shadow. Inspect both modes in the Theme Builder preview.
- Card and Form Section support elevated and recessed surfaces. Dialog, Drawer and Header Bar support elevation. Use `elevate-on-scroll` for a sticky Header Bar that lifts when its container or page scrolls. Alert and Message keep their feedback colours and support elevation without a level.
- Load the returned CSS after Muibook's base styles. Set `data-brand` on the document root to the returned `id` and `data-theme` to `light` or `dark`. Load the requested font separately. Reuse existing component semantics.
- Use `detailed: true` to inspect resolved modes and each role's weakest tested pairing. Check actual backgrounds, focus, hover and custom content separately. Generated checks cover selected roles and do not certify a complete site.
- Prefer semantic tokens in markup. For new theme roles, derive a strength from a named base such as `--grey`. Fine-tune the role against its weakest surface before changing the base. Mui’s numbered ramps are legacy aliases. Their step numbers are independent of strength. See DESIGN.md for the CSS fallback and the secondary text example.
- For experimental APCA use `contrast: "APCA"` and check the absolute Lc against 75 for regular text or 60 for headings. Retain AA checks and verify the rendered typography.
- Use `generate_colour` for 0–1000 strength and optional 0–100 opacity. Use `check_contrast` for a foreground and background, supplying a backdrop for translucent backgrounds. Treat signed APCA Lc as experimental. Use `suggest_colour` to find the nearest passing strength and report when no solution exists.
- In a compatible WebMCP browser, `generate_theme` previews on the Theme builder page (`/theme-builder`). Only use `apply_theme` when asked to preview across Muibook. This replaces the current browser-local preview and persists across reloads. Select the brand name in the navigation to edit it or **End theme preview** to clear it and restore the previous brand. The installed MCP returns CSS for integration in the user's project.

## Framework integration: portalled Menu actions

`mui-dropdown` portals its open `mui-menu` outside the authored DOM tree so the
overlay can escape stacking contexts and overflow clipping. In framework
integrations, delegated synthetic handlers (such as React `onClick` handlers)
may therefore not receive clicks from Menu actions.

When a portalled Menu action must call application logic, use a native listener
on the host or an appropriate document boundary and inspect `event.composedPath()`
for the clicked action. Mark each action with a stable action name and owning
record ID, and ignore events for other records; otherwise every mounted card
listener can respond to one portalled click. Clean up the listener on unmount.
Keep Dropdown/Menu positioning, focus, dismissal, and portal behavior owned by
Muibook rather than reimplementing them in the framework wrapper.

## Tool Routing

- For Figma compositions, read **Figma composition workflow** via `get_design_system`. Inspect both visible and hidden slots, then use `lookup_component` and `get_dynamic_attrs` to separate authored inputs from context applied by parents.

- Use `find_component` when the user describes intent but does not name a component.
- Use `lookup_component` before writing or reviewing markup for a known component.
- Use `get_rules` before generating component trees.
- Use `get_compositions` when you need realistic layout examples.
- Use `get_dynamic_attrs` for wrappers, builders, canvases, exporters, and destination/runtime attributes.
- Use `get_design_system` for token, surface, layout, typography, and theme decisions.
- Use `list_skill_guides`, `search_skill_guides`, and `get_skill_guide` for deeper task-specific guidance.

## Redactd layouts and reviews

Use `get_skill_guide` with ID `redactd-canvas-muibook` for Muibook layouts on the Redactd canvas. The separate [Redactd MCP](https://github.com/michaeltrilford/RedactdMCP) server provides Canvas and Design Loop. Check which tools the client exposes before using them.

- For direct delivery, call `get_redactd_context` first. If a key is missing, ask for the Redactd API key in chat and wait. Prefer a private credential field. Use the optional `apiKey` for both Redactd calls. Never repeat the key. Once connected, validate the tree with `get_redactd_component_knowledge`, call `create_redactd_recipe` once and return the queued canvas link. Only control the browser or desktop on explicit request. Offline JSON needs no key.
- For a review, start with the supplied design JSON, file or project. Use the Design Loop tools to save the variations and return the run folder for import. Muibook Knowledge alone cannot run a review.

## Resource Routing

- Use `muibook://index` for the front door.
- Use `muibook://resources` for the machine-readable resource index.
- Use `muibook://skills` for the skill index.
- Use `muibook://design` for design and token guidance.
- Use `muibook://dynamic-attrs` for runtime/destination attrs.
- Use `muibook://rules` for component-tree generation rules.

## Guardrails

- Treat the CEM as public component API.
- Treat dynamic attrs as integration metadata, not user-facing props.
- Prefer compact indexes before loading large files.
- Keep framework wrappers thin. Do not reimplement component behavior in wrappers.
- Prefer token and part-map surfaces before reaching into shadow DOM internals.
