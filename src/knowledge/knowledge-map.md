# Muibook Knowledge Map

Use this map as the front door for the Muibook knowledge bundle. The bundle is split into small, intentional surfaces so agents can load the right context without treating every file as the same kind of truth.

## Brand themes

For colour decisions see [Dynamic colour strengths](DESIGN.md#dynamic-colour-strengths) and the [interactive comparison](https://muibook.com/dynamic-design-tokens). Prefer named bases for new mappings. Keep numbered Mui swatches for compatibility.

For a brand brief, call `generate_theme` to create both modes. Use `generate_colour`, `check_contrast` and `suggest_colour` for individual pairings. See the brand workflow in `mcp-instructions.md` and the interactive builder at `/theme-builder`.

## System Parts

- `custom-elements.json`: generated Custom Elements Manifest for public component APIs, attributes, properties, methods, events, slots, CSS custom properties, CSS parts, and component UX documentation.
- `dynamic-attrs.json`: runtime and destination-only structural attributes used by wrappers, builders, canvases, exporters, and integration tools. These attrs are not the public API surface.
- `DESIGN.md`: design language, token architecture, surface usage, theme layers, typography, spacing, radius, and layout guidance.
- `CHANGELOG.md`: package release history, upcoming change notes, and released version summaries.
- `json-rules.ts`: global rules for generating valid Muibook component trees.
- `keywords.ts`: natural-language routing from user intent to likely components.
- `compositions.ts`: curated component-tree examples plus reusable composition-page story metadata for realistic layouts and workflows.
- `resource-index.json`: machine-readable index of the knowledge files and when to use them.
- `skill-index.json`: machine-readable index of authored skill guides.
- `skills/*/SKILL.md`: installable instruction files for creating, composing, styling, and documenting Web Components.
- `typed-elements.d.ts`: React/TSX ambient declaration for `JSX.IntrinsicElements` so React applications can use Muibook Web Components directly in JSX with full TypeScript validation and autocomplete.
- `AGENTS.md`: operating guidance for coding agents working in the Muibook source repo.

## Package Installation & Consumption

To install the Web Component library in an application:

```bash
npm install @muibook/components
```

Register components in your application entry point:

```ts
import "@muibook/components";
```

## Recommended Agent Flow

1. Start with `knowledge-map.md` or the MCP `start_here` tool.
2. Use `find_component` to shortlist components from natural-language intent.
3. Use `lookup_component` before writing markup for a known component.
4. Use `get_rules` before generating component JSON trees.
5. Use `get_compositions` for layout examples and realistic component structure.
6. Use `get_dynamic_attrs` when building wrappers, exporters, canvases, runtime integrations, or destination HTML.
7. Use `get_design_system` and the styling skill for token, surface, and theme work.
8. Use `get_skill_guide` for deeper architecture guidance.
9. Use `get_changelog` when checking what recently changed, what is upcoming, or what a released package version included.

## Important Boundaries

- Do not treat dynamic attrs as normal public props. They are structural integration metadata.
- Do not use story prop panels as the source of truth for public component API. Use component `api.ts`, `doc.ts`, and the generated CEM.
- Use ordered `doc.ts` `stories.items` as the shared source for story titles, descriptions, usage guidance, and navigation across Muibook and Storybook-style renderers. Keep executable examples local to each renderer and show a rebuild empty state instead of duplicated metadata fallbacks.
- Do not load the full CEM by default when a compact index or component lookup will answer the question.
- Do not invent token escape hatches. Prefer existing foundation, theme, semantic, and component token layers.
- Do not re-own Web Component behavior inside framework wrappers. Wrappers should pass attributes, events, refs, and host properties through.
- Portalled Dropdown Menu actions may sit outside a framework component tree; use cleaned-up native delegation with stable action/record IDs when synthetic handlers cannot observe them.

## Redactd

[Redactd MCP](https://github.com/michaeltrilford/RedactdMCP#install) provides Canvas and Design Loop through one local server. Muibook Knowledge supplies the reference material. For a Muibook canvas layout, use `get_skill_guide` with ID `redactd-canvas-muibook`. The standalone skill also works with `muibook-components`.

For Design Loop, give the connected AI app the frame JSON, a design file or a local project. A private Cloud link alone cannot load the design. See the [Design Loop example](https://github.com/michaeltrilford/RedactdMCP#try-design-loop).

## Common Tasks

- Audit or add icons in Figma and prepare SVG exports: call `get_skill_guide` with ID `muibook-icons`.
- [SF Symbols release comparison](icons/sf-symbols-changes.md) and [per-symbol snapshot](icons/sf-symbols-26A5353q.tsv) cover new names, aliases, restrictions, artwork fingerprints and Figma mappings.

- For Figma boards and Figma-to-code work, use `get_design_system` to read **Authoring the Figma library** and **Figma composition workflow** in `DESIGN.md`. Check the composition story, `lookup_component` and `get_dynamic_attrs` before mapping slots and contextual styling.

- Build a Muibook UI: read rules, find components, lookup each component API, then check compositions.
- Review Muibook markup: lookup used components, compare attrs against CEM, then check dynamic attrs for runtime-only leakage.
- Style or theme components: read DESIGN.md, then use style-web-components skill.
- Create a Web Component: use create-web-components skill, CEM expectations, dynamic attrs guidance, and part-map conventions.
- Write UX guidelines: use create-ux-guidelines skill and the component docs shape.
- Check release context: read CHANGELOG.md or call `get_changelog`.
