# Michael UI System — CSS Architecture

## ⚡ Usage Notes

⛔ Don't use brand primitives directly in components.  
✅ Use semantic tokens only.

### Theming Ethos

- Themes should override semantic tokens, not brand primitives.
- Advanced users can also craft or extend the token file,
- For example: Adding a yellow warning alert instead of orange.

### Why Brand is External

- Brand primitives are defined in a separate brand-<name>.css file to keep them independent from semantic tokens.
- This separation aligns with Design Token Module specifications.
- The system can use a JSON source of truth for brand primitives, which is then transformed into CSS via a tool.
- This allows multiple brands to share the same token structure and theme mappings without collisions.

### Brand file

- Use `brand-<name>.css` to define new brands.
- Each brand file should have a unique name
- For example: `brand-coke.css` to avoid collisions when defining brand primitives.

### Tokens file

Choose one token file after the reset, base and brand stylesheets. Both versions support light and dark themes. Load any custom theme overrides last.

### Upgrading from v27

If your styles still read numbered base swatches or black and white opacity steps, import `@muibook/components/css/mui-legacy.css` after `mui-brand.css`. It restores 55 swatches and 24 opacity steps. Omit it for new projects. The default token file provides browser fallback on its own.

For a theme-aware category, use `--categorical-purple`. Its two tones are `--categorical-purple-light` (formerly 200) and `--categorical-purple-dark` (formerly 800). Both are available in either mode. Change avatar fills through `--avatar-background-purple`.

For new styles, choose semantic tokens. In theme recipes, use a named base at strength 500 for its original colour and the third argument for opacity. For example, `--colour(var(--black), 500, 40%)` has the fallback `color-mix(in oklab, var(--black) 40%, transparent)`.

### Brand vs Semantic Tokens vs Themes

- Brand primitives (`let`) — immutable, define brand identity.
- Semantic tokens (`var`) — map to brand primitives, consumed by components.
- Themes — override semantic tokens only to change appearance without touching brand identity.

### How Overrides Work

- Components read semantic tokens (`var(--token-name)`).
- Changing a theme (light/dark) updates semantic tokens only.
- Brand primitives (`let`) remain constant; they are never changed by themes.

This repository defines the CSS foundation for Michael UI System, including resets, base styles, brand primitives, and semantic tokens. It is designed to support multiple brands and themes (light/dark) while keeping components brand-agnostic.

## FILE OVERVIEW

## 1. Reset (`mui-reset.css`)

- Resets default browser styles.
- Normalizes spacing, font inheritance, list styles, and box-sizing.
- **Goal:** Provide a clean slate for all themes and components.

```css
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  line-height: 1.5;
  font-family: var(--font-family);
}
```

### 2. Foundation `mui-base.css`

- Defines global layout and typography defaults.
- Sets defaults for body, headings, links, buttons, and form elements.
- Includes utility classes if needed.
- **Goal:** Establish foundational design system behavior.

```css
body {
  font-size: var(--font-size-100);
  color: var(--text-color);
  background: var(--surface);
}

a {
  color: var(--text-color);
  text-decoration: none;
}
```

### 3. Brand Primitives: `mui-brand.css`

- Contains raw brand primitives for a specific brand.
- Includes colors, font scales, radii, spacing, and strokes.
- Uses OKLCH values for perceptual accuracy.
- **Goal:** Define immutable brand identity.

```css
html[data-brand="insert-your-brand"] {
  --font-family: system-ui;
  --grey: oklch(62.675% 0.00007 271.152);
  --red: oklch(62% 0.19 25);
  --blue: oklch(73% 0.130 245);
}
```

### 4. Semantic and theme tokens

Keep `@muibook/components/css/mui-tokens.css` for automatic browser support. Its default dark canvas mixes 40% base grey with 60% black. Browsers that support CSS functions use the equivalent strength of 800. Both respond to changes in the base grey.

```css
html[data-theme="dark"] {
  --surface: color-mix(in oklab, var(--grey) 40%, var(--black));
}

@supports (color: --colour(red, 500, 50%)) {
  html[data-theme="dark"] {
    --surface: --colour(var(--grey), 800);
  }
}
```

Use this pattern for custom overrides and read `var(--surface)` in components. The legacy swatch `--grey-800` is a separate value. For native-only testing, replace the default token import with `@muibook/components/css/mui-tokens-native.css`. This file omits the fallback.
