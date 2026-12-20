class MuiRule extends HTMLElement {
  static get observedAttributes() {
    return ["length", "weight", "direction", "pattern"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    if (!this.shadowRoot) return;

    if (!this.hasAttribute("direction")) {
      this.setAttribute("direction", "horizontal");
    }

    this.setAttribute("role", "presentation");

    this.syncContextAttributes();
    this.updateStyles();
  }

  attributeChangedCallback() {
    this.updateStyles();
  }

  private syncContextAttributes() {
    const inCard = Boolean(this.closest("mui-card"));
    const inFormSection = Boolean(this.closest("mui-form-section"));
    const inDialog = Boolean(this.closest("mui-dialog"));
    const inDrawer = Boolean(this.closest("mui-drawer"));
    this.toggleAttribute("in-card", inCard);
    this.toggleAttribute("in-form-section", inFormSection);
    this.toggleAttribute("in-dialog", inDialog);
    this.toggleAttribute("in-drawer", inDrawer);
  }

  private getRuleWeight() {
    const weight = this.getAttribute("weight") || "var(--stroke-size-100)";

    const weightMap: Record<string, string> = {
      thin: "var(--stroke-size-100)",
      thick: "var(--stroke-size-200)",
    };

    return weightMap[weight] || weight;
  }

  updateStyles() {
    const length = this.getAttribute("length") || "100%";
    const weight = this.getRuleWeight();
    const vertical = this.getAttribute("direction") === "vertical";
    const repeatSize = `calc(3 * ${weight})`;

    const styles = /*css*/ `
      :host {
        display: block;
        background: var(--border-color);
      }
      :host([in-card]),
      :host([in-form-section]),
      :host([in-dialog]),
      :host([in-drawer]) {
        background: color-mix(in srgb, var(--border-color) 50%, transparent);
      }
      :host([direction="horizontal"]) {
        width: ${length};
        height: ${weight};
      }
      :host([direction="vertical"]) {
        height: ${length};
        width: ${weight};
      }
      :host([pattern="dashed"]) {
        mask-image: linear-gradient(to ${vertical ? "bottom" : "right"}, black 66.667%, transparent 66.667%);
      }
      :host([pattern="dotted"]) {
        mask-image: radial-gradient(circle closest-side, black 90%, transparent 100%);
      }
      :host([pattern="dashed"]),
      :host([pattern="dotted"]) {
        mask-size: ${vertical ? `100% ${repeatSize}` : `${repeatSize} 100%`};
        mask-repeat: round;
      }
    `;

    this.shadowRoot!.innerHTML = `<style>${styles}</style>`;
  }
}

if (!customElements.get("mui-rule")) {
  customElements.define("mui-rule", MuiRule);
}
