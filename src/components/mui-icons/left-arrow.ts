class MuiIconLeftArrow extends HTMLElement {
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
          d="M30.0232 15.646h-16.51l-2.598.131 1.896-1.781 4.129-4.097c.442-.442.785-.965.785-1.7 0-1.258-.932-2.224-2.338-2.224-.555 0-1.144.262-1.618.737l-9.573 9.555c-.424.409-.703 1.096-.703 1.734s.279 1.307.703 1.732l9.573 9.557c.474.49 1.063.735 1.618.735 1.406 0 2.338-.964 2.338-2.224 0-.718-.328-1.258-.785-1.683l-4.13-4.13-1.895-1.765 2.599.131h16.509c1.503 0 2.484-.932 2.484-2.353 0-1.423-.98-2.355-2.484-2.355"
        ></path>
      </svg>


    `;
  }
}

if (!customElements.get("mui-icon-left-arrow")) {
  customElements.define("mui-icon-left-arrow", MuiIconLeftArrow);
}
