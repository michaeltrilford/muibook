- See [CHANGELOG.md](./CHANGELOG.md) for details on updates.

# NPM Package 📦 – @muibook/components

[![Sponsor](https://img.shields.io/badge/Sponsor-GitHub-ff69b4?logo=githubsponsors)](https://github.com/sponsors/michaeltrilford)

Leverage reusable vanilla Web Components built with the Mui (MichaelUI) Design System in your project. Simply install the [@muibook/components](https://www.npmjs.com/package/@muibook/components?activeTab=readme) package to access a framework-agnostic, accessible, and customizable component library.

## Usage Policy (Summary)

This repository is **source-available for education and internal use**. Redistribution, repackaging, or resale is **not permitted**. The intended public distribution channel is the NPM package: `@muibook/components`. See `LICENSE` for full terms.

```bash
npm install @muibook/components
```

#### Component Usage

```javascript
import "@muibook/components"; // All
import "@muibook/components/mui-body"; // Individual
```

#### Icon families

SF Symbols is built in. Keep your existing icon imports and add only the artwork you use. The optional families are `soft`, `cut`, `echo`, `fold`, `grove`, `zine`, `jal` and `ana`.

```javascript
import "@muibook/components/mui-icons/home";
import "@muibook/components/mui-icons/families/echo";
```

```html
<mui-icon-home family="echo"></mui-icon-home>
```

To apply the imported family to existing and future icons across your app, use the shared default.

```javascript
import { setIconFamily } from "@muibook/components/mui-icons/family";

setIconFamily("echo");
```

An explicit `family` takes precedence. Set `family="sf-symbols"` on an exception or call `setIconFamily("sf-symbols")` to reset the app. Unloaded families fall back to the built-in artwork until their import resolves.

Fold and Grove use tonal shading by default. After importing the corresponding family, use `palette="multicolour"` on an icon or `setIconFamily("fold", "multicolour")` for the app. Icon colour and size still follow the existing controls.

#### CSS Usage

```javascript
import "@muibook/components/css/mui-brand.css";
import "@muibook/components/css/mui-tokens.css";
import "@muibook/components/css/mui-base.css";
import "@muibook/components/css/mui-reset.css";
```

**The default import adapts to the browser.** `mui-tokens.css` uses native `--colour()` where CSS functions are supported and equivalent `color-mix()` declarations elsewhere. Both respond to changes in base colours. Keep using `var(--surface)` in components. No JavaScript or configuration is required.

For custom overrides, supply a default and guard the function call. The package only generates fallbacks for its own tokens. This example darkens the default dark canvas from strength 800 to 810.

```css
html[data-theme="dark"] {
  --surface: color-mix(in oklab, var(--grey) 38%, var(--black));
}

@supports (color: --colour(red, 500, 50%)) {
  html[data-theme="dark"] {
    --surface: --colour(var(--grey), 810);
  }
}
```

Check contrast on the new surface. To test native functions alone, replace the token import with `@muibook/components/css/mui-tokens-native.css`. This optional file requires CSS `@function` support and omits the fallback. Load only one token file.

#### Surface finishes and global utilities

The standard CSS imports above include these opt-in utilities. Use one finish on a stack or a custom element. Omit the finish to keep the existing background.

```html
<mui-h-stack finish="glass" contrast="aaa" space="var(--space-200)" data-mui-radius="200">
  <mui-button variant="tertiary">Page</mui-button>
  <mui-button variant="tertiary">Add page</mui-button>
</mui-h-stack>

<section data-mui-finish="glass" data-mui-contrast="aa" data-mui-radius="300" data-mui-padding="400">
  Project details
</section>
```

| Utility | Accepted values |
| --- | --- |
| `finish` on either stack or `data-mui-finish` on HTML | `flat`, `raised`, `gloss`, `glass` |
| `glass-depth` on a button or either stack, or `data-mui-glass-depth` on HTML | `raised` (default) or `inset` for glass in any theme |
| `contrast` on either stack or `data-mui-contrast` on HTML | `aaa` (default) or `aa` for glass |
| `data-mui-radius` | `000`, `100`, `150`, `200`, `300`, `400`, `500`, `600` |
| `data-mui-padding` and `data-mui-gap` | `000`, `025`, `050`, `100`, `200`, `300`, `400`, `500`, `600`, `700`, `800` |

Gap applies to the element’s existing flex or grid layout. Use the stack’s `space` attribute for its slotted children. Glass follows the nearest `data-theme` and targets 7:1 or 4.5:1 for inherited text over a variable backdrop. Check independently styled content, including custom icon fills and selection colours, in each state.

For WebGL refraction, supply the visible same-origin canvas to a glass button or stack. One lens covers the whole stack. Slotted controls stay interactive.

```js
const group = document.querySelector('mui-h-stack[finish="glass"]');
group.glassBackdrop = document.querySelector("canvas");
group.refreshGlass(); // Call after repainting the backdrop or moving the group.
```

Set `glassBackdrop` to `null` to return to native backdrop blur. Plain HTML utilities use the CSS treatment. WebGL can sample the canvas pixels only, so use native blur over HTML content.

#### Upgrading to 28.0.0

The four standard imports work unchanged for components and semantic tokens. If your own CSS still reads a numbered grey, red, orange, green or blue swatch or a black or white opacity step, add this import immediately after `mui-brand.css` and before your overrides.

```javascript
import "@muibook/components/css/mui-legacy.css";
```

This optional file restores 55 swatches and 24 opacity steps. The old categorical and avatar aliases are removed in v28. Browser fallback works independently. Remove the import once your styles no longer reference those names.

- For categorical colours, replace the `-200` and `-800` suffixes with `-light` and `-dark`. For example, use `--categorical-purple-light` for the lighter tone in either mode, or `--categorical-purple` to follow the theme. For avatar fills, use `--avatar-background-purple`. Move any old overrides to the new names so components pick them up.
- For an exact midpoint such as `--blue-500`, use `--blue`.
- For a label or surface, use its semantic token. The old `--grey-800` and strength 800 produce different colours. Measure contrast before choosing a new strength.
- For `--black-opacity-40`, use `--colour(var(--black), 500, 40%)` with the guard above and `color-mix(in oklab, var(--black) 40%, transparent)` as the fallback.

#### Agent Usage

```javascript
import "@muibook/components/agent/prompts";
```

For MCP-based agent context, use the exported knowledge repo at [michaeltrilford/muibook-knowledge](https://github.com/michaeltrilford/muibook-knowledge). After installing the Muibook knowledge MCP in a project that uses Muibook components, add an instruction like this to that project's `AGENTS.md` or equivalent agent guidance file:

```md
When the Muibook MCP is available, call its `start_here` tool before answering questions or doing work about Muibook components, markup, styling, wrappers, dynamic attrs, knowledge, skills, or component documentation.
```

#### Knowledge Usage

The package also exposes Muibook knowledge for AI tooling and plugins:

```javascript
import { knowledge } from "@muibook/components/knowledge";
import { rules } from "@muibook/components/knowledge/json-rules";
import { compositions } from "@muibook/components/knowledge/compositions";
import { keywords } from "@muibook/components/knowledge/keywords";
```

Generated metadata is published alongside the package:

```txt
@muibook/components/custom-elements.json
@muibook/components/dynamic-attrs.json
@muibook/components/AGENTS.md
@muibook/components/DESIGN.md
```

Links •
[npmjs.com](https://www.npmjs.com/package/@muibook/components?activeTab=readme) •
[Docs](https://muibook.com) •
[Usage](https://muibook.com) •
[Components](https://muibook.com)

---

# Create Mui App

Kickstart your project with a lightweight scaffold built on Vite. It comes preloaded with foundational CSS resets, a solid base structure, and design tokens ready to be customised for your brand.

- ⚡ Vite-powered: Lightning-fast development with HMR
- 🎨 Pre-configured theming: Design tokens and CSS custom properties
- 🧱 Component showcase: Curated set of MUI Components in a clean layout
- 📱 Responsive foundation: Mobile-first CSS resets and utilities
- 🔧 Customisable: Easy to adapt for your brand and requirements

Learn more at [Muibook.com](https://muibook.com/create-mui-app)

---

# Muibook Repository

Muibook is the home of the MichaelUI Design System — native Web Components with clean, composable patterns that help you write less code.

- 📖 Comprehensive guides: From basic usage to advanced customization
- 🎨 Design principles: Learn the MichaelUI design language
- 🔧 API reference: Detailed documentation for every component
- 💡 Best practices: Proven patterns for scalable design systems

Learn more about [Muibook.com](https://muibook.com)

---

### Start Development Server

This project is powered by [Vite](https://vitejs.dev/) and uses TypeScript to provide a fast, modern development experience for building and previewing web components.

```bash
npm run dev
```

- Starts Vite in development mode
- Opens the app at http://localhost:5173 (or next available port)
- Supports hot module replacement (HMR) for fast feedback

---

### Build Project

```bash
npm run build
```

- Compiles and bundles the project for production
- Outputs optimised files into the dist/ directory

---

### Build Muibook

```bash
npm run build:muibook
```

- Builds the Muibook package using a custom Vite config (vite.muibook.config.ts)
- Produces a minified CSS and JS build for documentation

---

### Preview Muibook Build

```bash
npm run preview:muibook
```

- Serves the minified Muibook build locally for previewing the compiled output

---

### Build Create Mui App

```bash
npm run build:create-mui-app
```

- Builds the create-mui-app package using a custom Vite config (vite.create-mui-app.config.ts)
- Produces a minified CSS and JS build for documentation

---

### Preview Create Mui App Build

```bash
npm run preview:create-mui-app
```

- Serves the minified create-mui-app build locally for previewing the compiled output

---

### Setup

#### Install dependencies:

```bash
npm install
```

#### Clean install from the lockfile:

Use this when you want to install the exact dependency versions already recorded in `package-lock.json`, especially during an active NPM supply-chain issue.

```bash
npm ci
npm run build
```

- `npm install` reads `package.json` version ranges and may update `package-lock.json`.
- `npm ci` removes `node_modules` and installs exactly from `package-lock.json`.
- `npm ci` fails if `package.json` and `package-lock.json` are out of sync.
- Prefer `npm ci` for CI, release builds, and clean local verification.
- The current declared versions in `package.json` are pinned for now by removing `^` and `~` ranges.

#### TypeScript Support:

```bash
npm install --save-dev @types/node
```

---

### VS Code Plug-in

Install [es6-string-html](https://marketplace.visualstudio.com/items?itemName=Tobermory.es6-string-html) for better HTML template literal syntax highlighting.

---

## Generate a theme

Import the Theme Builder engine separately in a browser or Node.js. It runs locally and returns both colour modes without registering components or saving anything.

```js
import { generateTheme } from "@muibook/components/theme";

const settings = {
  brand: "Studio",
  colour: ["#635BFF", "#008878"],
  expression: "bold",
  contrast: "AA",
};
const theme = generateTheme(settings);

// In the browser, load the generated CSS after the Muibook styles.
const style = document.createElement("style");
style.textContent = theme.css;
document.head.append(style);
document.documentElement.dataset.brand = theme.id;
document.documentElement.dataset.theme = "light"; // or "dark"
```

Use one to three six-digit hex colours for primary, secondary and accent roles. With `palette: "ramp"`, supply up to 12 colours from light to dark. Import `expressions`, `radiusPresets` and `defaultRadius` to populate controls. For `expression: "surprise"`, store the integer `variation` from 0 to 359 with the settings to reproduce a roll.

Check `theme.checks` using `ratio >= target` before rounding. The experimental APCA option also returns `theme.apcaChecks` for comparing `Math.abs(lc) >= target`. These results cover token pairs. Review rendered components separately.

For editable saved themes, keep the input settings, package version, generated `id` and CSS together. Use the saved CSS to preserve the appearance across generator upgrades.

## Style Dictionary

Author semantic and component colours in `token-build/mui-tokens.css`. Start from a named base and tune the strength of an individual role. See [Dynamic colour strengths](DESIGN.md#dynamic-colour-strengths) and the [playground](https://muibook.com/dynamic-design-tokens).

Run `npm run token-build` after editing the source. It generates the fallback and native overrides in `public/css/mui-tokens.css` and the native-only version in `public/css/mui-tokens-native.css`. The brand formatter writes named bases to `mui-brand.css` and the original swatch and opacity names to [optional legacy CSS](#upgrading-to-2800) from `token-build/tokens/mui.json`. Overriding a numbered swatch only affects direct consumers. To retheme a role, override its semantic token or change the named base and recheck contrast.

Run `node scripts/check-feedback-colours.mjs --brands --apca` for legacy colour parity, WCAG AA pairings and experimental APCA targets. Add `--native` to measure the source recipes in a browser with CSS functions.

---

## Knowledge Build

Muibook keeps authored AI knowledge in `src/knowledge`:

- `json-rules.ts` contains global component-tree generation rules.
- `keywords.ts` contains full keyword mappings and the curated local-agent keyword subset.
- `compositions.ts` contains full composition examples, curation metadata, and the generated local-agent composition subset.
- `index.ts` exports the combined `knowledge` object.

The full package build also generates and copies related knowledge files:

- `public/custom-elements.json` from component `api.ts` and `doc.ts` files.
- `public/dynamic-attrs.json` for runtime/destination structural attrs.
- root `AGENTS.md` and `DESIGN.md`.

`npm run build` syncs Muibook knowledge to two sibling destinations:

- `npm run copy-knowledge` copies the complete exported bundle into `../muibook-knowledge`, which is published separately as [michaeltrilford/muibook-knowledge](https://github.com/michaeltrilford/muibook-knowledge) for MCP clients and other AI tools.
- `npm run copy-knowledge:redactd-canvas` copies the Redactd-specific subset into `../RedactdMCP/plugins/assets/muibook-knowledge` for [Redactd MCP](https://github.com/michaeltrilford/RedactdMCP#install), which includes Canvas and Design Loop. The export contains `custom-elements.json`, `dynamic-attrs.json`, `dynamic-colours.json`, `DESIGN.md`, `json-rules.ts`, `compositions.ts` and selected skills. `keywords.ts` stays in the MCP knowledge package only.

Muibook remains the source of truth for both exports. The destination copies should be regenerated rather than edited independently. Run the complete build to generate and sync both destinations:

```bash
npm run build
```

To refresh only one destination, run its copy command directly:

```bash
npm run copy-knowledge
npm run copy-knowledge:redactd-canvas
```

Use `includeInAgent: true` in `compositionConfig` only for compact examples that should be bundled into `@muibook/components/agent/prompts`. Keep richer examples in the full knowledge export with `includeInAgent: false`.

---

### Publishing

#### Version Management

```bash
npm version patch  # Increment patch version
npm version minor  # Increment minor version
npm version major  # Increment major version
```

#### Test Before Publishing

```bash
npm pack --dry-run  # Preview what will be published
```

#### Publish to NPM

```bash
npm publish
```

---

## NPM Token REFRESH

I have to login everytime it seems.

npm login tokens expire every 90 days When they do, you must log in again before publishing packages. No other setup needs to be repeated.

### Steps:

1. Run `npm login` to refresh your token.
2. Publish normally with `npm publish --access public`
3. Repeat npm login every 90 days when prompted.

---

### Development Notes

- Add any new components to `vite.config.ts` to include them in builds
- The dist/ folder is published, while source code and src/muibook are excluded
- Use the preview scripts to verify production builds before deployment
- Follow semantic versioning for releases

#### Adding new components

When adding new components, there are a couple of areas in the build we need to update.

1. vite.config.ts
   Add the new component’s entry point to the build configuration so it’s bundled into the final output.

2. package.json
   Ensure the new component is added to the exports field so it can be imported by consumers. If you’re using a files field, include the component path there too.

3. src/index.ts (Central export file)
   Add an export \* from "./components/..."; line pointing to your new component’s file or directory. This makes it available through your library’s main entry point.

4. src/muibook/index.ts: (Demo Site)
   If the component relies on global styles or JS utilities for behavior or preview (e.g., for documentation or dev environments), make sure relevant styles or setup files are imported here.

🔍 Note:
If the component uses an internal index.ts to re-export multiple parts (e.g., mui-icons/index.ts), you only need to reference the directory in your central export:

### Slot Implementation Approach (MUI Design System)

When implementing slots in MUI components, we use a consistent approach for styling and interaction:

#### Children Concerns

- We use JavaScript to query and manage slotted elements.
- To apply styles to a slotted item, we append a class in the format: [parent-component]-slot.
- The slotted component detects this class via :host(.parent-component) and applies the relevant styles.

#### Parent Concerns

- If the parent component needs to react to the presence of a specific slotted item, we add an attribute like has-[slottedComponentName] to the host.
- The parent component can then target this via :host([has-slottedComponentName]) for conditional styling.

This method keeps slot behavior declarative and styles predictable across components.

---

### License

- ![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)
- MIT License - see LICENSE file for details.
