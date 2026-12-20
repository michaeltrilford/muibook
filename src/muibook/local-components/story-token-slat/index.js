import { colourRecipe } from "./recipes.js";

const connectedRows = new Set();
const themeObserver = new MutationObserver(() => refreshTokenValues(connectedRows));

// Read all resolved values before changing the DOM.
export function refreshTokenValues(rows) {
  const computed = getComputedStyle(document.documentElement);
  const values = Array.from(rows, row => [row, computed.getPropertyValue(row.getAttribute("token")).trim()]);
  for (const [row, value] of values) row.updateValue(value);
}

function bindCopyButton(detail, token) {
  const button = detail.querySelector("mui-button");
  const status = detail.querySelector('[role="status"]');
  const text = detail.querySelector("mui-body");
  button.setAttribute("aria-label", `Copy resolved value of ${token}`);
  let reset;
  button.addEventListener("click", async () => {
    let copied = false;
    try {
      await navigator.clipboard.writeText(text.textContent);
      copied = true;
    } catch {
      // The value remains selectable when clipboard access is blocked.
    }
    clearTimeout(reset);
    button.replaceChildren(document.createElement(copied ? "mui-icon-check" : "mui-icon-warning"));
    status.textContent = button.title = copied ? "Copied" : "Copy failed";
    reset = setTimeout(() => {
      button.replaceChildren(document.createElement("mui-icon-copy"));
      status.textContent = "";
      button.title = "Copy value";
    }, 1500);
  });
}

class storyTokenSlat extends HTMLElement {
  static get observedAttributes() {
    return ["token", "variant", "font-size", "line-height", "font-weight"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    if (!connectedRows.size) {
      themeObserver.observe(document.documentElement, { attributeFilter: ["data-theme", "data-brand"] });
    }
    connectedRows.add(this);
    this.update();
  }

  disconnectedCallback() {
    connectedRows.delete(this);
    if (!connectedRows.size) themeObserver.disconnect();
  }

  attributeChangedCallback() {
    if (this.isConnected) this.update();
  }

  updateValue(value) {
    const recipe = colourRecipe(this.getAttribute("token"), value);
    if (this.output === value && this.recipe === recipe) return;
    this.output = value;
    this.recipe = recipe;
    this.shadowRoot.querySelectorAll(".token-value").forEach(label => {
      if (!recipe) {
        if (!label.querySelector(":scope > mui-body")) {
          label.innerHTML = '<mui-body size="x-small"></mui-body>';
        }
        label.firstElementChild.textContent = value;
        return;
      }
      if (!label.querySelector("mui-accordion-core")) {
        label.innerHTML = /*html*/ `
          <mui-accordion-core>
            <mui-h-stack slot="summary" width="100%" aligny="center" space="var(--space-050)">
              <mui-icon-right-chevron size="xx-small" color="secondary" aria-hidden="true"></mui-icon-right-chevron>
              <mui-body size="x-small" truncate></mui-body>
            </mui-h-stack>
            <mui-grid slot="detail" col="minmax(0, 1fr) auto" aligny="center" space="var(--space-050)">
              <mui-body size="x-small" variant="secondary" truncate></mui-body>
              <mui-button size="x-small" variant="tertiary" icon-only title="Copy value">
                <mui-icon-copy></mui-icon-copy>
              </mui-button>
              <span role="status"></span>
            </mui-grid>
          </mui-accordion-core>`;
        bindCopyButton(label.querySelector('[slot="detail"]'), this.getAttribute("token"));
      }
      const summary = label.querySelector('[slot="summary"] mui-body');
      summary.textContent = recipe;
      summary.title = recipe;
      const detail = label.querySelector('[slot="detail"] mui-body');
      detail.textContent = value;
      detail.title = value;
    });
  }

  update() {
    const token = this.getAttribute("token");
    const variant = this.getAttribute("variant");
    const fontSize = this.getAttribute("font-size");
    const lineHeight = this.getAttribute("line-height");
    const fontWeight = this.getAttribute("font-weight");

    const computed = getComputedStyle(document.documentElement);
    const resolvedToken = computed.getPropertyValue(token)?.trim();


    const styles = /*css*/ `
      :host {
        display: block;
        padding: var(--space-200) var(--space-500);
        border-top: var(--border-thin);
      }

      @media (min-width: 768px) {
        :host {
          padding-inline: var(--space-600);
        }
      }

      :host(:first-of-type) {
        border-top: none;
      }

      :host(:last-of-type) {
        border-bottom: none;
      }

      .token-value, [slot="summary"] { min-width: 0; overflow-wrap: anywhere; }
      [slot="summary"] { min-height: var(--space-500); }
      mui-accordion-core[open] [slot="summary"] mui-body::part(content) { white-space: normal; }
      [slot="detail"] { padding-top: var(--space-050); }
      [slot="show-below"] mui-v-stack { flex: 1; min-width: 0; overflow-wrap: anywhere; }
      [slot="show-below"] > mui-h-stack { flex-shrink: 0; }
      [role="status"] { position: absolute; clip-path: inset(50%); width: 1px; height: 1px; overflow: hidden; }
      mui-icon-right-chevron { flex-shrink: 0; transition: transform var(--speed-200) ease; }
      mui-icon-right-chevron[open] { transform: rotate(90deg); }

      .swatch {
        width: var(--space-600);
        height: var(--space-600);
        border-radius: var(--radius-100);
      }

      .text-preview {
        font-size: var(--font-size-300);
        color: var(--text-color);
      }

      .spacer {
        height: 16px;
        width: 100%;
        background: var(--mui-brand-300);
        border-radius: var(--radius-200);
      }

      .radius-preview {
        width: var(--space-700);
        height: var(--space-700);
        background: var(--mui-brand-300);
      }

      .animation-preview {
        width: var(--space-700);
        height: var(--space-700);
        background: var(--mui-brand-300);
        border-radius: var(--radius-100);
        animation: pulse var(--anim-speed) ease-in-out infinite alternate;
      }

      .shadow-preview {
        width: var(--space-600);
        height: var(--space-600);
        background: var(--surface-elevated-200);
        border-radius: var(--radius-100);
      }

      @keyframes pulse {
        from { transform: scale(1); opacity: 1; }
        to { transform: scale(1.2); opacity: 0.6; }
      }

      .border-preview,
      .outline-preview { width: var(--space-700); }

    `;

    // Create preview element depending on variant
    let visualPreview = "";
    switch (variant) {
      case "color":
        visualPreview = /*html*/ `<div class="swatch" style="background: var(${token});"></div>`;
        break;
      case "text-color":
        visualPreview = /*html*/ `<div class="text-preview" style="color: var(${token});">Aa</div>`;
        break;
      case "text-size":
        visualPreview = /*html*/ `
            <div 
              class="text-preview" 
              style="font-size: var(${token}); line-height: var(${lineHeight}); font-weight: var(${fontWeight});"
            >
              Aa
            </div>`;
        break;

      case "line-height":
        visualPreview = /*html*/ `
            <div 
              class="line-height-preview" 
              style="line-height: var(${token}); font-size: var(${fontSize}); font-weight: var(${fontWeight});"
            >
              Aa
            </div>`;
        break;

      case "font-weight":
        visualPreview = /*html*/ `<div class="text-preview" style="font-weight: var(${token});">Aa</div>`;
        break;
      case "font-family":
        visualPreview = /*html*/ `<div class="text-preview" style="font-family: var(${token});">Aa</div>`;
        break;
      case "size":
        visualPreview = /*html*/ `<div class="spacer" style="height: var(${token}); width: var(${token});"></div>`;
        break;
      case "radius":
        visualPreview = /*html*/ `<div class="radius-preview" style="border-radius: var(${token});"></div>`;
        break;
      case "border-width":
        visualPreview = /*html*/ `<div class="border-preview" style="border-top: var(--border-thin); border-top-width: var(${token});"></div>`;
        break;
      case "border-color":
        visualPreview = /*html*/ `<div class="border-preview" style="border-top: var(--border-thin); border-top-color: var(${token});"></div>`;
        break;
      case "border":
        visualPreview = /*html*/ `<div class="border-preview" style="border-top: var(${token});"></div>`;
        break;
      case "outline-width":
        visualPreview = /*html*/ `<div class="outline-preview" style="outline: var(--outline-thin); outline-width: var(${token});"></div>`;
        break;
      case "outline-color":
        visualPreview = /*html*/ `<div class="outline-preview" style="outline: var(--outline-thin); outline-color: var(${token});"></div>`;
        break;
      case "outline":
        visualPreview = /*html*/ `<div class="outline-preview" style="outline: var(${token});"></div>`;
        break;
      case "animation":
        visualPreview = /*html*/ `<div class="animation-preview" style="--anim-speed: var(${token});"></div>`;
        break;
      case "shadow":
        visualPreview = /*html*/ `<div class="shadow-preview" style="${token.endsWith("-filter") ? "filter" : "box-shadow"}: var(${token});"></div>`;
        break;
    }

    this.shadowRoot.innerHTML = /*html*/ `
      <style>${styles}</style>

      <mui-responsive variant="container" breakpoint="680">
        <mui-slat slot="show-above" col="0.8fr 1.2fr">
          <mui-body slot="start" size="x-small">
            <story-code-snippet>${token}</story-code-snippet>
          </mui-body>
          <div slot="end">
            <mui-grid col="1fr minmax(0, 3fr)" aligny="center" space="var(--space-200)">
              ${visualPreview}
              <div class="token-value"></div>
            </mui-grid>
          </div>
        </mui-slat>


        <mui-h-stack slot="show-below" space="var(--space-200)" aligny="center">
          <mui-v-stack space="var(--space-025)">
            <mui-body size="x-small"><story-code-snippet>${token}</story-code-snippet></mui-body>
            <div class="token-value"></div>
          </mui-v-stack>
          <mui-h-stack>
            ${visualPreview}
          </mui-h-stack>
        </mui-h-stack>

      </mui-responsive>

    `;
    this.output = undefined;
    this.updateValue(resolvedToken);
  }
}

customElements.define("story-token-slat", storyTokenSlat);
