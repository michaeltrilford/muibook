import { artworkFor, connectedIcons } from "./registry";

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
  ["check:success", "var(--text-color-positive)"],
  ["attention:error", "var(--text-color-attention)"],
  ["warning:warning", "var(--text-color-warning)"],
  ["info:info", "var(--text-color-info)"],
]);

type Glyph = { svg: string; flipped?: string };

/** Each tag owns its original artwork and can opt into a registered family. */
export class MuiIcon extends HTMLElement {
  static get observedAttributes() {
    return ["size", "color", "family", "palette"];
  }

  private readonly styles: HTMLStyleElement;
  private readonly svg: SVGSVGElement;
  private readonly glyph: Glyph;
  private readonly name = this.localName.slice("mui-icon-".length);
  private artwork = "";

  constructor(glyph: string | Glyph) {
    super();
    this.glyph = typeof glyph === "string" ? { svg: `<path d="${glyph}"></path>` } : glyph;
    const root = this.attachShadow({ mode: "open" });
    this.styles = document.createElement("style");
    this.svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    this.svg.setAttribute("viewBox", "0 0 36 36");
    if (this.name === "spinner") {
      this.svg.setAttribute("aria-hidden", "true");
      this.svg.setAttribute("focusable", "false");
    }
    root.append(this.styles, this.svg);
  }

  connectedCallback() {
    this.classList.add("mui-icon");
    connectedIcons.add(this);
    this.render();
  }

  disconnectedCallback() {
    connectedIcons.delete(this);
  }

  attributeChangedCallback(_name: string, oldValue: string | null, newValue: string | null) {
    if (this.isConnected && oldValue !== newValue) this.render();
  }

  render() {
    const size = this.getAttribute("size") || "small";
    const width = sizes.get(size) ?? sizes.get("small")!;
    const color = this.getAttribute("color") || "default";
    const fill = colors.get(color) ?? colors.get(`${this.name}:${color}`) ??
      (CSS.supports("fill", color) ? color : colors.get("default")!);
    const flipped = this.glyph.flipped && this.hasAttribute("flip");
    const key = flipped ? `${this.name} flip` : this.name;
    const artwork = artworkFor(this, key, size) ?? (flipped ? this.glyph.flipped! : this.glyph.svg);
    if (artwork !== this.artwork) {
      this.svg.innerHTML = artwork;
      this.artwork = artwork;
    }
    this.styles.textContent = `
      :host {
        width: ${width};
        height: ${width};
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
