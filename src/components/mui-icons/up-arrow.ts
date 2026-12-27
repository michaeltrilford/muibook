class MuiIconUpArrow extends HTMLElement {
  static get observedAttributes() {
    return ["size", "color"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null): void {
    if ((name === "size" || name === "color") && oldValue !== newValue) {
      this.render();
    }
  }

  render(): void {
    const size = (this.getAttribute("size") || "small") as "xx-small" | "x-small" | "small" | "medium" | "large";
    const rawColor = this.getAttribute("color");

    // Color map for predefined color options
    const colorMap: Record<string, string> = {
      default: "var(--icon-color-default)",
      inverted: "var(--icon-color-inverted)",
      secondary: "var(--text-color-secondary)",
    };

    // Resolve color based on the provided variant or color attribute
    const iconColor: string = (rawColor && colorMap[rawColor]) || rawColor || "var(--icon-color-default)";

    // Map size to actual values
    const sizeMap: Record<"xx-small" | "x-small" | "small" | "medium" | "large", string> = {
      "xx-small": "1.2rem",
      "x-small": "1.6rem",
      small: "2.1rem",
      medium: "2.4rem",
      large: "2.8rem",
    };

    const sizeStyleMap = sizeMap[size] ?? sizeMap.small;

    this.classList.add("mui-icon");

    if (!this.shadowRoot) return;

    this.shadowRoot.innerHTML = /*html*/ `
      <style>
        :host {
          width: ${sizeStyleMap};
          height: ${sizeStyleMap};
          display: inline-flex;
          align-items: center;
          justify-content: center;
          fill: ${iconColor};
        }
        svg {
          width: 100%;
          height: auto;
          display: block;
          fill: inherit; 
        }
      </style>

      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 36 36"
      >
        <path
          d="M20.3536 30.023v-16.51l-.131-2.598 1.781 1.896 4.097 4.129c.442.442.965.785 1.7.785 1.258 0 2.224-.932 2.224-2.338 0-.555-.262-1.144-.737-1.618l-9.555-9.573c-.409-.424-1.096-.703-1.734-.703s-1.307.279-1.732.703l-9.557 9.573c-.49.474-.735 1.063-.735 1.618 0 1.406.964 2.338 2.224 2.338.718 0 1.258-.328 1.683-.785l4.13-4.13 1.765-1.895-.131 2.599v16.509c0 1.503.932 2.484 2.353 2.484 1.423 0 2.355-.98 2.355-2.484"
        ></path>
      </svg>


    `;
  }
}

if (!customElements.get("mui-icon-up-arrow")) {
  customElements.define("mui-icon-up-arrow", MuiIconUpArrow);
}
