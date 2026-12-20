import { figmaPages } from "../../utils/figma.js";
import mui from "../../../../public/css/mui-brand.css?raw";
import ana from "../../css/themes/ana/brand.css?raw";
import jal from "../../css/themes/jal/brand.css?raw";
import paperclip from "../../css/themes/paperclip/brand.css?raw";
import sensei from "../../css/themes/sensei/brand.css?raw";
import { refreshTokenValues } from "../../local-components/story-token-slat/index.js";
import { groupColours } from "./brand-colours.js";

const sources = { mui, ana, jal, paperclip, sensei };
const names = { mui: "Mui", ana: "ANA", jal: "JAL", sensei: "Sensei", paperclip: "Paperclip Punks", custom: "Custom" };

const palettes = new Map();

function palette(brand) {
  const source = brand === "custom"
    ? document.getElementById("muibook-custom-css")?.textContent ?? ""
    : sources[brand];
  const cached = palettes.get(brand);
  if (cached && cached.source === source) return cached;

  const sheet = new CSSStyleSheet();
  sheet.replaceSync(source);
  const computed = getComputedStyle(document.documentElement);
  const tokens = new Set();
  for (const rule of sheet.cssRules) {
    // Custom themes also contain separate light and dark semantic rules.
    if (!rule.style || rule.selectorText.includes("[data-theme")) continue;
    for (const token of rule.style) {
      if (token.startsWith("--") && CSS.supports("color", computed.getPropertyValue(token).trim())) {
        tokens.add(token);
      }
    }
  }
  const result = { source, ...groupColours(tokens) };
  palettes.set(brand, result);
  return result;
}

function rows(tokens, slot = "") {
  return tokens.map(token => `<story-token-slat ${slot ? `slot="${slot}"` : ""} token="${token}" variant="color"></story-token-slat>`).join("");
}

class tokensBrand extends HTMLElement {
  constructor() {
    super();
    const shadowRoot = this.attachShadow({ mode: "open" });
    const styles = /*css*/ `
      :host { display: block; }

      .message-primary {
        display: none;
      }
      @media (min-width: 960px) {
        .message-primary {
          display: inline;
        }
      }

      .token-item-menu::part(flex-wrap) {
        flex-wrap: wrap;
        column-gap: var(--space-300);
        row-gap: var(--space-100);
      }

      mui-accordion-core { border-top: var(--border-thin); }
      .family { text-transform: capitalize; }
      .strip {
        display:flex;
        margin-inline-start: auto;
        width:46%;
        height:1.5em;
        border-radius:var(--radius-100);
        overflow:hidden;
        outline:var(--border-thin);
      }
      .strip span { flex:1; }
      #colors {
        display:grid;
        gap:var(--space-500);
        scroll-margin-top: var(--space-600);
      }
    `;

    shadowRoot.innerHTML = /*html*/ `
      <style>${styles}</style>

      <story-template
        title="Brand"
        description="Explore the selected brand’s colours, typography, spacing and sizes. Switch brands to compare their foundations."
        figma="${figmaPages.tokens}"
        github="https://github.com/michaeltrilford/muibook/blob/main/public/css/mui-brand.css"
      >

          <story-quicklinks
            slot="message"
            heading="Quicklinks"
            limit="10"
            links="colors::Colours|||font-family::Font Family|||font-scale::Font Scale|||line-height::Line Height|||font-weight::Font Weight|||radius::Radius|||space::Space|||stroke::Stroke|||speed::Speed"
          ></story-quicklinks>

          <section id="colors"></section>

          <spec-card id="font-family" title="Font Family">
            <story-token-slat
              slot="body"
              token="--font-family"
              variant="font-family">
            </story-token-slat>
          </spec-card>

          <spec-card id="font-scale" title="Font Scale" description="The font size scale follows a consistent type ramp, using fluid rem values to establish visual hierarchy. Each step in the scale pairs directly with a calculated line-height, enabling predictable, harmonious typography across components and layouts." usage="E.g. --font-size-15 and --line-height-15 is paired.">
            <story-token-slat slot="body" token="--font-size-15" variant="text-size" line-height="--line-height-15"></story-token-slat>
            <story-token-slat slot="body" token="--font-size-25" variant="text-size" line-height="--line-height-25"></story-token-slat>
            <story-token-slat slot="body" token="--font-size-50" variant="text-size" line-height="--line-height-50"></story-token-slat>
            <story-token-slat slot="body" token="--font-size-100" variant="text-size" line-height="--line-height-100"></story-token-slat>
            <story-token-slat slot="body" token="--font-size-200" variant="text-size" line-height="--line-height-200"></story-token-slat>
            <story-token-slat slot="body" token="--font-size-300" variant="text-size" line-height="--line-height-300"></story-token-slat>
            <story-token-slat slot="body" token="--font-size-400" variant="text-size" line-height="--line-height-400"></story-token-slat>
            <story-token-slat slot="body" token="--font-size-500" variant="text-size" line-height="--line-height-500"></story-token-slat>
            <story-token-slat slot="body" token="--font-size-600" variant="text-size" line-height="--line-height-600"></story-token-slat>
            <story-token-slat slot="body" token="--font-size-700" variant="text-size" line-height="--line-height-700"></story-token-slat>
            <story-token-slat slot="body" token="--font-size-800" variant="text-size" line-height="--line-height-800"></story-token-slat>
            <story-token-slat slot="body" token="--font-size-900" variant="text-size" line-height="--line-height-900"></story-token-slat>
            <story-token-slat slot="body" token="--font-size-1000" variant="text-size" line-height="--line-height-1000"></story-token-slat>
          </spec-card>

          <spec-card id="line-height" title="Line-height" description="Line heights are ratio-based and mapped to their corresponding font sizes, ensuring clear vertical rhythm and legibility. This alignment supports scalable, accessible typography that remains balanced at any size." usage="E.g. --font-size-15 and --line-height-15 is paired.">
            <story-token-slat slot="body" token="--line-height-15" variant="line-height" font-size="--font-size-15"></story-token-slat>
            <story-token-slat slot="body" token="--line-height-25" variant="line-height" font-size="--font-size-25"></story-token-slat>
            <story-token-slat slot="body" token="--line-height-50" variant="line-height" font-size="--font-size-50"></story-token-slat>
            <story-token-slat slot="body" token="--line-height-100" variant="line-height" font-size="--font-size-100"></story-token-slat>
            <story-token-slat slot="body" token="--line-height-200" variant="line-height" font-size="--font-size-200"></story-token-slat>
            <story-token-slat slot="body" token="--line-height-225" variant="line-height" font-size="--font-size-200"></story-token-slat>
            <story-token-slat slot="body" token="--line-height-300" variant="line-height" font-size="--font-size-300"></story-token-slat>
            <story-token-slat slot="body" token="--line-height-400" variant="line-height" font-size="--font-size-400"></story-token-slat>
            <story-token-slat slot="body" token="--line-height-500" variant="line-height" font-size="--font-size-500"></story-token-slat>
            <story-token-slat slot="body" token="--line-height-600" variant="line-height" font-size="--font-size-600"></story-token-slat>
            <story-token-slat slot="body" token="--line-height-700" variant="line-height" font-size="--font-size-700"></story-token-slat>
            <story-token-slat slot="body" token="--line-height-800" variant="line-height" font-size="--font-size-800"></story-token-slat>
            <story-token-slat slot="body" token="--line-height-900" variant="line-height" font-size="--font-size-900"></story-token-slat>
            <story-token-slat slot="body" token="--line-height-1000" variant="line-height" font-size="--font-size-1000"></story-token-slat>
          </spec-card>

          <spec-card id="font-weight" title="Font Weight">
            <story-token-slat slot="body" token="--font-weight-400" variant="font-weight"></story-token-slat>
            <story-token-slat slot="body" token="--font-weight-500" variant="font-weight"></story-token-slat>
            <story-token-slat slot="body" token="--font-weight-600" variant="font-weight"></story-token-slat>
            <story-token-slat slot="body" token="--font-weight-700" variant="font-weight"></story-token-slat>
          </spec-card>

          <spec-card id="radius" title="Radius">
            <story-token-slat slot="body" token="--radius-000" variant="radius"></story-token-slat>
            <story-token-slat slot="body" token="--radius-100" variant="radius"></story-token-slat>
            <story-token-slat slot="body" token="--radius-150" variant="radius"></story-token-slat>
            <story-token-slat slot="body" token="--radius-200" variant="radius"></story-token-slat>
            <story-token-slat slot="body" token="--radius-300" variant="radius"></story-token-slat>
            <story-token-slat slot="body" token="--radius-400" variant="radius"></story-token-slat>
            <story-token-slat slot="body" token="--radius-500" variant="radius"></story-token-slat>
            <story-token-slat slot="body" token="--radius-600" variant="radius"></story-token-slat>
          </spec-card>

          <spec-card id="space" title="Space">
            <story-token-slat slot="body" token="--space-000" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--space-025" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--space-050" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--space-100" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--space-200" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--space-300" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--space-400" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--space-500" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--space-600" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--space-700" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--space-800" variant="size"></story-token-slat>
          </spec-card>

          <spec-card id="stroke" title="Stroke">
            <story-token-slat slot="body" token="--stroke-size-050" variant="border-width"></story-token-slat>
            <story-token-slat slot="body" token="--stroke-size-100" variant="border-width"></story-token-slat>
            <story-token-slat slot="body" token="--stroke-size-200" variant="border-width"></story-token-slat>
            <story-token-slat slot="body" token="--stroke-size-300" variant="border-width"></story-token-slat>
            <story-token-slat slot="body" token="--stroke-size-400" variant="border-width"></story-token-slat>
            <story-token-slat slot="body" token="--stroke-size-500" variant="border-width"></story-token-slat>
          </spec-card>

          <spec-card id="speed" title="Speed">
            <story-token-slat slot="body" token="--speed-100" variant="animation"></story-token-slat>
            <story-token-slat slot="body" token="--speed-200" variant="animation"></story-token-slat>
            <story-token-slat slot="body" token="--speed-300" variant="animation"></story-token-slat>
            <story-token-slat slot="body" token="--speed-400" variant="animation"></story-token-slat>
          </spec-card>

      </story-template>
    `;

    // Spec Card - Minimal scroll-to handler
    // The common href with hash could not be used because of the hash navigation
    // Usage: <mui-link data-scroll-link="surface">Text</mui-link>
    shadowRoot.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-scroll-link]");
      if (!trigger) return;

      event.preventDefault();

      const targetId = trigger.getAttribute("data-scroll-link");
      if (!targetId) return;

      const targetEl = shadowRoot.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth" });
      }
    });
  }
  connectedCallback() {
    this.rampObserver = new MutationObserver(records => {
      for (const { target } of records) {
        if (!target.open) continue;
        const detail = target.querySelector('[slot="detail"]');
        if (!detail.childElementCount) detail.innerHTML = rows(this.palette.ramps.get(target.dataset.family));
      }
    });
    this.refreshPalette();
    this.observer = new MutationObserver(this.refreshPalette);
    this.observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-brand"] });
    window.addEventListener("muibook-brand-applied", this.refreshPalette);
  }

  disconnectedCallback() {
    this.observer.disconnect();
    this.rampObserver.disconnect();
    this.palette = null;
    window.removeEventListener("muibook-brand-applied", this.refreshPalette);
  }

  refreshPalette = () => {
    const brand = document.documentElement.dataset.brand || "mui";
    const next = palette(brand);
    if (next === this.palette) return;
    if (this.palette) {
      refreshTokenValues(this.shadowRoot.querySelectorAll("story-token-slat:not([variant='color'])"));
    }
    this.palette = next;
    this.rampObserver.disconnect();
    const { colours, ramps } = next;
    const container = this.shadowRoot.getElementById("colors");
    const expanded = new Set([...container.querySelectorAll("mui-accordion-core[open]")].map(el => el.dataset.family));
    const legacy = [...ramps].filter(([family]) => brand === "mui" && !family.endsWith("-opacity"));
    const other = [...ramps].filter(([family]) => brand !== "mui" || family.endsWith("-opacity"));
    container.innerHTML = `
      <spec-card title="${names[brand]} base colours" description="Start with a base colour. Tune its strength for each role, then check the contrast on the surfaces where it appears.">
        ${rows(colours, "body")}
        <mui-link slot="footer" size="small" href="/dynamic-design-tokens">Explore dynamic tokens</mui-link>
      </spec-card>
      ${[
        [other, brand === "custom" ? "Colour ramps" : "Opacity", brand === "custom" ? "Swatches supplied by this theme." : "Black and white overlays let the surface underneath show through."],
        [legacy, "Legacy colour ramps", "Existing designs can keep these swatches. Changing a numbered step only affects styles that reference it. Use a named base or a semantic token to customise the theme."],
      ].filter(([families]) => families.length).map(([families, title, description]) => `
      <spec-card title="${title}" description="${description}">
        ${families.map(([family, tokens]) => `
          <mui-accordion-core slot="body" data-family="${family}" ${expanded.has(family) ? "open" : ""}>
            <mui-card-header slot="summary">
              <mui-h-stack alignY="center" space="var(--space-400)">
                <mui-heading class="family" size="4">${family.replaceAll("-", " ")}</mui-heading>
                <span class="strip" aria-hidden="true">
                  ${tokens.map(token => `<span style="background:var(${token})"></span>`).join("")}
                </span>
                <mui-icon-down-chevron aria-hidden="true"></mui-icon-down-chevron>
              </mui-h-stack>
            </mui-card-header>
            <div slot="detail">${expanded.has(family) ? rows(tokens) : ""}</div>
          </mui-accordion-core>`).join("")}
      </spec-card>`).join("")}
    `;
    container.querySelectorAll("mui-accordion-core").forEach(accordion => {
      this.rampObserver.observe(accordion, { attributeFilter: ["open"] });
    });
  };
}

customElements.define("tokens-brand", tokensBrand);
