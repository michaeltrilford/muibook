## Tokens

Use only these CSS variables. Always wrap as `var(--name)`.
- Spacing: `--space-000`, `025`, `050`, `100`, `200`, `300`, `400`, `500`, `600`, `700`, `800`. Use 100-300 for tight/form, 400-800 for layout.
- Radius: `--radius-100`, `150`, `200`, `300`
- Use `--surface` for the page or canvas. Each level describes separation from that base. Choose 50 for a subtle change, 100 for a standard panel or inset, 200 for stronger separation and 300 for the strongest. Nested components choose levels independently.
- Raised fills use `--surface-elevated-50`, `--surface-elevated-100`, `--surface-elevated-200`, `--surface-elevated-300`.
- Inset fills use `--surface-recessed-50`, `--surface-recessed-100`, `--surface-recessed-200`, `--surface-recessed-300`.
- A bordered Card already uses Elevated 100. For depth, use the component's surface attribute. The theme supplies `--surface-elevated-shadow` or `--surface-recessed-shadow`. Try Recessed 50 inside Elevated 100.
- Text: `--text-color`, `--heading-text-color`, `--text-color-secondary`, `--text-color-info`, `--text-color-positive`, `--text-color-warning`, `--text-color-attention`
- Border: `--border-color`
- Give unrelated roles independent `--colour()` expressions, even when they share a strength. For example, a primary button fill and body text can both use grey at 760. Alias roles only when they should change together, such as a tab icon and its label.
- Use `--categorical-purple` to follow the theme or `--categorical-purple-light` and `--categorical-purple-dark` for independently tuned tones available in either mode. Use `--avatar-background-purple` for avatar fills. The numbered categorical and avatar aliases were removed in v28, including from legacy CSS.
- Use semantic roles in component markup. In theme source, tune a role from a named base such as `--grey`, `--green`, `--blue`, `--orange` or `--red`. Strength runs from white (0) through the base (500) to black (1000). In v28, only import `@muibook/components/css/mui-legacy.css` after `mui-brand.css` for existing projects that use numbered base swatches or black and white opacity steps. Old step numbers do not map to strengths. For opacity use the third argument, e.g. `--colour(var(--black), 500, 40%)`. Overriding a numbered swatch only affects direct consumers. To retheme a role, override its semantic token or change the named base and recheck contrast.
- Use `@muibook/components/css/mui-tokens.css`. It automatically uses native `--colour()` where supported and `color-mix()` elsewhere. No JS or configuration is needed. For custom overrides write the fallback first, then the native rule inside `@supports (color: --colour(red, 500, 50%))`. Only replace the token import with `mui-tokens-native.css` for explicit native-only use. Never load both files.
- In a theme defining the function, use `--text-color-secondary: --colour(var(--grey), 142)`. For plain CSS use `color-mix(in oklab, var(--grey) 28.4%, var(--white))`. Check both modes and interaction states on actual surfaces. Experimental APCA targets use absolute Lc 75 for regular text and 60 for headings alongside AA checks.
Do not invent `--color-*` aliases. Do not use raw `#hex` or color names.

## Typography

Heading and Body keep normal spacing by default. Use `trim="start"` for the first title in a card, `end` for a final baseline and `both` for an isolated metric. Keep paragraphs and icon rows untrimmed. Check accents and descenders. Use `wrap="balance"` for short headlines, `wrap="pretty"` for prose and `tabular` for aligned or changing digits when the font supports it. Keep ordinary numbers in prose proportional where available. Truncate wins over clamp and wrapping. Either overflow limit suspends trim.

## Assets

Image `src`, SmartCard `logo`, `partner`, and `bg-image` must be absolute `https://muibook.com/images/...` URLs. Never emit a bare filename.

Logos:
- https://muibook.com/images/logo.png
- https://muibook.com/images/guides.svg
- https://muibook.com/images/mui.svg

Backgrounds:
- https://muibook.com/images/placeholder.png
- https://muibook.com/images/snowy-mint.png
- https://muibook.com/images/buttercup.png
- https://muibook.com/images/sapphire.png
- https://muibook.com/images/crystal.png
- https://muibook.com/images/premier.png
- https://muibook.com/images/diamond.png

Partners:
- https://muibook.com/images/mastercard.svg
- https://muibook.com/images/visa-black.svg
- https://muibook.com/images/visa-white.svg
- https://muibook.com/images/amex.svg
- https://muibook.com/images/emerald.svg
- https://muibook.com/images/ruby.svg
- https://muibook.com/images/sapphire.svg

## Formatting

- SmartCard number: last four digits only (e.g. 1234).
