import { feedbackAccent, FeedbackSlots } from "../../utils/feedback";
import "../mui-body";
import "../mui-icons/check";
import "../mui-icons/info";
import "../mui-icons/warning";
import "../mui-icons/attention";

// Type definitions
type Variant = "positive" | "info" | "warning" | "attention";
type AlertSize = "small" | "medium" | "large";

// Utility function to check if a string is a valid Variant
function isVariant(value: string): value is Variant {
  return ["positive", "info", "warning", "attention"].includes(value);
}

class MuiAlert extends HTMLElement {
  get surface() { return this.getAttribute("surface") ?? "default"; }
  set surface(value: string | null) {
    if (value == null) this.removeAttribute("surface");
    else this.setAttribute("surface", value);
  }

  private slots = new FeedbackSlots();

  get startAccent() { return this.getAttribute("start-accent") ?? "none"; }
  set startAccent(value: string | null) {
    if (value == null) this.removeAttribute("start-accent");
    else this.setAttribute("start-accent", value);
  }

  get layout() { return this.getAttribute("layout") ?? "inline"; }
  set layout(value: string | null) {
    if (value == null) this.removeAttribute("layout");
    else this.setAttribute("layout", value);
  }

  static get observedAttributes() {
    return ["variant", "label", "hide-label", "size"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" }).addEventListener("slotchange", () => this.syncSlots());
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null) {
    if (
      (name === "variant" || name === "label" || name === "hide-label" || name === "size") &&
      oldValue !== newValue &&
      this.shadowRoot
    ) {
      this.render();
    }
  }

  render() {
    const rawVariant = this.getAttribute("variant") || "positive";

    // Both "success" and an unrecognised intent use the positive default.
    const variant: Variant = isVariant(rawVariant) ? rawVariant : rawVariant === "error" ? "attention" : "positive";

    // Update the variant attribute if it was an alias
    if (rawVariant !== variant) {
      this.setAttribute("variant", variant);
      return; // Will trigger attributeChangedCallback again with correct variant
    }

    // Define aria-live mapping based on variant
    const ariaLiveMapping: Record<Variant, "polite" | "assertive"> = {
      positive: "polite",
      info: "polite",
      warning: "assertive",
      attention: "assertive",
    };

    // Apply accessibility attributes to the host element
    this.setAttribute("role", "alert");
    this.setAttribute("aria-live", ariaLiveMapping[variant] || "polite");

    const iconTags: Record<Variant, string> = {
      positive: "mui-icon-check",
      info: "mui-icon-info",
      warning: "mui-icon-warning",
      attention: "mui-icon-attention",
    };

    const iconColors: Record<Variant, string> = {
      positive: "--feedback-positive-icon",
      info: "--feedback-info-icon",
      warning: "--feedback-warning-icon",
      attention: "--feedback-attention-icon",
    };

    const labelColors: Record<Variant, string> = {
      positive: "--feedback-positive-text",
      info: "--feedback-info-text",
      warning: "--feedback-warning-text",
      attention: "--feedback-attention-text",
    };

    const labelTexts: Record<Variant, string> = {
      positive: "Success!",
      info: "Info:",
      warning: "Warning!",
      attention: "Error!",
    };

    const iconTag = iconTags[variant];
    const iconColor = iconColors[variant];
    const labelColor = labelColors[variant];
    const customLabel = this.getAttribute("label");
    const labelText = customLabel && customLabel.trim().length > 0 ? customLabel : labelTexts[variant];
    const hideLabel = this.hasAttribute("hide-label");
    const size = this.getAlertSize();
    const iconSize = size === "large" ? "medium" : "small";
    const bodySize = size === "large" ? "medium" : "small";
    const padding = `var(--alert-padding-${size})`;
    const horizontalGap = size === "large" ? "var(--alert-gap-horizontal-mobile)" : "var(--space-200)";
    const actionPaddingRight =
      size === "small" || size === "large" ? "var(--space-100)" : "calc(var(--space-050) + var(--space-025))";

    const styles = /*css*/ `

      :host {
        display: block;
        width: 100%;
        box-sizing: border-box;
      }

      section {
        border-radius: var(--alert-radius);
        --_padding: ${padding};
        padding-inline-end: var(--_padding);
        box-shadow: 0 2px 2px 0 rgba(0, 0, 0, 0.05);
        display: grid;
        grid-template-columns: auto minmax(0, 1fr);
        align-items: start;
        gap: ${horizontalGap};
        box-sizing: border-box;
        border: var(--feedback-${variant}-border);
        background: var(--feedback-${variant}-background);
      }

      :host([surface="elevated"]) section {
        box-shadow: var(--surface-elevated-shadow);
      }

      .icon {
        padding-block: ${padding};
      }

      mui-body {
        display: inline-flex;
        align-items: center;
        flex-wrap: wrap;
      }

      mui-body::part(padding) {
        padding-block: ${padding};
      }

      section[has-action] {
        padding-inline-end: ${actionPaddingRight};
        grid-template-columns: auto minmax(0, 1fr) auto;
      }

      ::slotted(mui-button[slot="action"]),
      ::slotted(mui-link[slot="action"]) {
        padding-top: var(--space-100);
      }

      @media (min-width: 600px) {
        ::slotted(mui-button[slot="action"]),
        ::slotted(mui-link[slot="action"]) { align-self: center; padding-top: var(--space-000); }
      }

      ${feedbackAccent("alert", variant)}

      :host([layout="stacked"]) .label {
        display: block;
        margin-block-end: var(--space-050);
      }
      .label {
        color: var(${labelColor});
        font-weight: var(--font-weight-bold);
      }

      mui-body::part(gap) {
        gap: var(--space-000);
      }

    `;

    if (!this.shadowRoot) return;
    this.shadowRoot.innerHTML = /*html*/ `
      <style>${styles}</style>
      <section>
      <${iconTag} size="${iconSize}" color="var(${iconColor})" class="icon"></${iconTag}>
      <mui-body size="${bodySize}">
        ${hideLabel ? "" : `<span class="label"></span>`}
        <slot></slot>
      </mui-body>
      <slot name="action"></slot>
      </section>
    `;

    const label = this.shadowRoot.querySelector(".label");
    if (label) label.textContent = labelText;
    this.syncSlots();
  }

  private syncSlots() {
    if (!this.shadowRoot) return;
    const size = this.getAlertSize();
    const actionSize = size === "small" ? "x-small" : size === "medium" ? "small" : "medium";
    this.slots.sync(this.shadowRoot, size === "large" ? "medium" : "small", actionSize, this.getAttribute("variant") || "positive");
  }

  private getAlertSize(): AlertSize {
    const sizeAttr = this.getAttribute("size");
    return sizeAttr === "small" || sizeAttr === "large" ? sizeAttr : "medium";
  }
}

if (!customElements.get("mui-alert")) {
  customElements.define("mui-alert", MuiAlert);
}
