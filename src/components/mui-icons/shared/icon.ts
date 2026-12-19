const sizes = new Map([
  ["xx-small", "1.2rem"],
  ["x-small", "1.6rem"],
  ["small", "2.1rem"],
  ["medium", "2.4rem"],
  ["large", "2.8rem"],
]);

const colors = new Map([
  ["default", "var(--icon-color-default)"],
  ["inverted", "var(--icon-color-inverted)"],
  ["secondary", "var(--text-color-secondary)"],
]);

/** Shared template for single-path glyphs on the 36 px icon grid. */
export class MuiIcon extends HTMLElement {
  static get observedAttributes() {
    return ["size", "color"];
  }

  private readonly styles: HTMLStyleElement;

  constructor(path: string) {
    super();
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = /*html*/ `
      <style></style>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36">
        <path></path>
      </svg>
    `;
    root.querySelector("path")!.setAttribute("d", path);
    this.styles = root.querySelector("style")!;
  }

  connectedCallback() {
    this.classList.add("mui-icon");
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  render() {
    const size = sizes.get(this.getAttribute("size") ?? "") ?? sizes.get("small")!;
    const color = this.getAttribute("color") || "default";
    const fill = colors.get(color) ?? (CSS.supports("fill", color) ? color : colors.get("default")!);
    this.styles.textContent = `
      :host {
        width: ${size};
        height: ${size};
        display: inline-flex;
        align-items: center;
        justify-content: center;
        fill: ${fill};
      }
      svg {
        width: 100%;
        height: auto;
        display: block;
        fill: inherit;
      }
    `;
  }
}
