import resourceStyles from "../../css/resource-page.css?raw";
import { supportsColour } from "../../css/storefront-colours.js";
import Image from "../../images/pages/mui-tokens.jpg";

class CssSetup extends HTMLElement {
  constructor() {
    super();
    const shadowRoot = this.attachShadow({ mode: "open" });
    const styles = /*css*/ `
      :host { display: block; }
    
      ${resourceStyles}

      .content-container {
        container-type: inline-size;
        display: grid;
        gap: var(--space-600);
      }

      .config::part(display) {
        grid-template-columns: 1fr;
      }

      mui-image {
        border: var(--border-thin);
        border-color: var(--app-story-banner-border-color);
        border-radius: var(--radius-400);
        overflow: hidden;
      }

      @container (min-width: 960px) {
        .config::part(display) {
          grid-template-columns: minmax(0, 65ch) 400px;
          gap: 7.2rem;
          justify-content: space-between;
          align-items: start;
        }
      }

      @container (min-width: 1120px) {
        .config::part(display) {
          grid-template-columns: minmax(0, 85ch) 570px;
          gap: 9.6rem;
        }
      }

      @container (min-width: 1730px) {
        .config::part(display) {
          grid-template-columns: minmax(0, 85ch) 690px;
        }
      }
    `;

    shadowRoot.innerHTML = /*html*/ `
      <style>${styles}</style>

      <story-template 
        title="CSS Setup"
        github="https://github.com/michaeltrilford/muibook/blob/main/public/css/readme.md"
        x-large
      >
          
          <div class="content-container resource-page">
          <mui-grid class="config"  space="var(--space-400)">

            <mui-v-stack space="var(--space-600)">

              <mui-v-stack space="var(--space-400)">
                <mui-body size="medium">The Michael UI System requires a solid CSS architecture to function properly. You must include the core CSS files in the correct order to establish resets, base styles, brand primitives, and semantic tokens.</mui-body>
              </mui-v-stack>

              <mui-v-stack space="var(--space-300)">
                <mui-heading level="3" size="5">The 4 Required CSS Files</mui-heading>
                
                <mui-body size="medium">
                  <strong>1. mui-reset.css</strong><br/>
                  Resets default browser styles. Normalizes spacing, font inheritance, list styles, and box-sizing to provide a clean slate for all themes and components.
                </mui-body>

                <mui-body size="medium">
                  <strong>2. mui-base.css</strong><br/>
                  Defines global layout and typography defaults. Sets defaults for body, headings, links, buttons, and form elements.
                </mui-body>

                <mui-body size="medium">
                  <strong>3. mui-brand.css</strong><br/>
                  Contains raw brand primitives for a specific brand (e.g., colors, font scales, radii, spacing, and strokes). Defines immutable brand identity.
                </mui-body>

                <mui-body size="medium">
                  <strong>4. mui-tokens.css</strong><br/>
                  Maps semantic purposes to brand primitives. Handles themes (light/dark) without altering brand primitives.
                </mui-body>
              </mui-v-stack>

              <mui-v-stack space="var(--space-300)">
                <mui-heading level="3" size="5">Global utilities</mui-heading>
                <mui-body size="medium">
                  The base stylesheet includes opt-in attributes for plain HTML. Choose flat, raised, gloss or glass for the finish. Use a radius token number for corners and space token numbers for padding and gap.
                </mui-body>
                <mui-code wrap>
                  &lt;div data-mui-finish="glass" data-mui-radius="200" data-mui-padding="300" data-mui-gap="100" style="display: flex"&gt;<br />
                  &nbsp;&nbsp;&lt;span&gt;Page&lt;/span&gt; &lt;span&gt;1 of 3&lt;/span&gt;<br />
                  &lt;/div&gt;
                </mui-code>
                <mui-body size="medium">
                  Gap works on flex and grid layouts. For a horizontal or vertical stack, use its space and finish attributes.
                </mui-body>
                <mui-code wrap>
                  &lt;mui-h-stack finish="glass" contrast="aaa" space="var(--space-200)" padding="var(--space-300)"&gt;<br />
                  &nbsp;&nbsp;...<br />
                  &lt;/mui-h-stack&gt;
                </mui-code>
                <mui-body size="medium">
                  Glass follows the nearest data-theme and targets 7:1 for inherited text. For a 4.5:1 target, set <mui-code inline>data-mui-contrast="aa"</mui-code> on HTML or <mui-code inline>contrast="aa"</mui-code> on a stack. Check custom text and icon colours separately.
                </mui-body>
              </mui-v-stack>
            </mui-v-stack>

            <mui-v-stack space="var(--space-600)">
              <mui-v-stack space="var(--space-300)">
                <mui-heading level="3" size="5">Setting the Theme</mui-heading>
                <mui-body size="medium">
                 To activate the correct color tokens for your UI, you must set the default theme (“light” or “dark”) using the data-theme attribute on your HTML tag.
                </mui-body>
                <mui-code>
                  &lt;html lang="en" data-theme="light"&gt;
                  <br />
                  &nbsp;&nbsp;...
                  <br />
                  &lt;/html&gt;
                </mui-code>
              </mui-v-stack>

              <mui-v-stack space="var(--space-300)">
                <mui-heading level="3" size="5">CSS Paths</mui-heading>
                <mui-body size="medium">
                  Include the following CSS files in your HTML head. They should be loaded in this order:
                </mui-body>
                <mui-code>
                  &lt;link rel="stylesheet" href="/css/mui-reset.css" /&gt;
                  <br />
                  &lt;link rel="stylesheet" href="/css/mui-base.css" /&gt;
                  <br />
                  &lt;link rel="stylesheet" href="/css/mui-brand.css" /&gt;
                  <br />
                  &lt;link rel="stylesheet" href="/css/mui-tokens.css" /&gt;
                </mui-code>
              </mui-v-stack>
              <mui-v-stack space="var(--space-300)">
                <mui-heading level="3" size="5">Automatic colour support</mui-heading>
                <mui-body size="medium">
                  Keep <mui-code inline>mui-tokens.css</mui-code>. It uses native <mui-code inline>--colour()</mui-code> where supported and falls back to <mui-code inline>color-mix()</mui-code> automatically. Both respond to changes in the base colours.
                </mui-body>
                <mui-body size="medium" weight="bold">${supportsColour()
                  ? "This browser is using native --colour()."
                  : "This browser is using the color-mix() fallback."}</mui-body>
                <mui-body size="medium">
                  For your own overrides, set a fallback first and guard the function call. Here the dark canvas moves from strength 800 to 810. Check contrast again after changing a surface.
                </mui-body>
                <mui-code wrap>html[data-theme="dark"] {<br />
                  &nbsp;&nbsp;--surface: color-mix(in oklab, var(--grey) 38%, var(--black));<br />
                  }<br /><br />
                  @supports (color: --colour(red, 500, 50%)) {<br />
                  &nbsp;&nbsp;html[data-theme="dark"] {<br />
                  &nbsp;&nbsp;&nbsp;&nbsp;--surface: --colour(var(--grey), 810);<br />
                  &nbsp;&nbsp;}<br />}</mui-code>
                <mui-body size="medium">
                  To test without the fallback, replace the fourth stylesheet with <mui-code inline>mui-tokens-native.css</mui-code>. This requires CSS <mui-code inline>@function</mui-code> support.
                </mui-body>
                <mui-link href="/dynamic-design-tokens">Try colour strengths and check browser support</mui-link>
              </mui-v-stack>
              <mui-v-stack space="var(--space-300)">
                <mui-heading level="3" size="5">Upgrading from v27</mui-heading>
                <mui-body size="medium">
                  Import this file after <mui-code inline>mui-brand.css</mui-code> to keep the 55 numbered base swatches and 24 opacity steps. New projects can skip it. Browser fallback works either way.
                </mui-body>
                <mui-code wrap>import "@muibook/components/css/mui-legacy.css";</mui-code>
                <mui-body size="medium">
                  The old categorical and avatar aliases have been removed. Use <mui-code inline>--categorical-purple</mui-code> for the theme colour or <mui-code inline>--avatar-background-purple</mui-code> for the avatar fill. A swatch number and a colour strength can produce different colours. For opacity, use the third argument, as in <mui-code inline>--colour(var(--black), 500, 40%)</mui-code>.
                </mui-body>
              </mui-v-stack>
            </mui-v-stack>
          </mui-grid>
      </story-template>
    `;
  }
}

customElements.define("css-setup", CssSetup);
