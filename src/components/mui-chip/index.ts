class MuiChip extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  static get observedAttributes() {
    return ["active", "usage", "dismiss", "size", "disabled", "variant"];
  }

  connectedCallback() {
    if (!this.hasAttribute("size")) {
      this.setAttribute("size", "medium");
    }

    this.render();
    this.updateIconSlots();

    if (!this.hasAttribute("tabindex") && !this.hasAttribute("dismiss")) {
      this.setAttribute("tabindex", "0");
    } else if (this.hasAttribute("dismiss")) {
      this.removeAttribute("tabindex");
    }

    this.addEventListener("keydown", (e) => {
      if (this.hasAttribute("disabled")) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        this.click();
      }
    });
  }

  attributeChangedCallback() {
    this.render();
    this.updateIconSlots();
  }

  updateIconSlots() {
    requestAnimationFrame(() => {
      const shadow = this.shadowRoot;
      if (!shadow) return;

      const slotBefore = shadow.querySelector('slot[name="before"]') as HTMLSlotElement | null;
      const slotAfter = shadow.querySelector('slot[name="after"]') as HTMLSlotElement | null;

      const hasAssignedContent = (slot: HTMLSlotElement | null): boolean => {
        if (!slot) return false;
        return slot.assignedNodes({ flatten: true }).some((node: Node) => {
          return (
            node.nodeType === Node.ELEMENT_NODE || (node.nodeType === Node.TEXT_NODE && !!node.textContent?.trim())
          );
        });
      };

      const hasBefore = hasAssignedContent(slotBefore);
      const hasAfter = hasAssignedContent(slotAfter);

      this.toggleAttribute("has-before", hasBefore);
      this.toggleAttribute("has-after", hasAfter);

      this.forceAvatarSize(slotBefore);
      this.forceAvatarSize(slotAfter);
    });
  }

  forceAvatarSize(slot: HTMLSlotElement | null) {
    if (!slot) return;

    const size = this.getAttribute("size") || "medium";
    const iconSizeMap: Record<string, string> = {
      "x-small": "x-small",
      small: "small",
      medium: "medium",
      large: "large",
    };
    const iconSize = iconSizeMap[size] || "medium";

    const assignedNodes = slot.assignedNodes({ flatten: true });
    assignedNodes.forEach((node: Node) => {
      if (node.nodeType === Node.ELEMENT_NODE) {
        const element = node as Element;
        const tagName = element.tagName.toLowerCase();

        if (tagName === "mui-avatar") {
          const avatarSizeMap: Record<string, string> = {
            "x-small": "xxx-small",
            small: "xx-small",
            medium: "xx-small",
            large: "x-small",
          };
          const avatarSize = avatarSizeMap[size] || "xx-small";
          element.setAttribute("size", avatarSize);
        } else if (tagName === "mui-badge") {
          const badgeSizeMap: Record<string, string> = {
            "x-small": "xx-small",
            small: "small",
            medium: "medium",
            large: "large",
          };
          const badgeSize = badgeSizeMap[size] || "medium";
          element.setAttribute("size", badgeSize);
        } else if (tagName.startsWith("mui-icon-")) {
          element.setAttribute("size", iconSize);
        }
      }
    });
  }

  render() {
    const size = this.getAttribute("size") || "medium";
    const bodySizeMap: Record<string, string> = {
      "x-small": "xx-small",
      small: "x-small",
      medium: "small",
      large: "medium",
    };
    const dismissIconSizeMap: Record<string, string> = {
      "x-small": "xx-small",
      small: "xx-small",
      medium: "x-small",
      large: "small",
    };
    const dismissButtonSizeMap: Record<string, string> = {
      "x-small": "x-small",
      small: "x-small",
      medium: "small",
      large: "small",
    };
    const bodySize = bodySizeMap[size] || "small";
    const dismissIconSize = dismissIconSizeMap[size] || "x-small";
    const dismissButtonSize = dismissButtonSizeMap[size] || "small";

    const styles = /*css*/ `
      :host {
        display: inline-flex;
        box-sizing: border-box;
        min-width: 0;
        max-width: 100%;
        --chip-focus-outline: var(--stroke-size-300) var(--stroke-outset) var(--outline-color);
        --chip-focus-outline-offset: calc(-1 * var(--stroke-size-300));
        --chip-dismiss-action-size: var(--avatar-xx-small);
      }
      :host([disabled]) {
        --chip-background: var(--chip-background-disabled);
        --chip-text-color: var(--chip-text-color-disabled);
        --chip-dismiss-action-background: var(--chip-dismiss-action-background-disabled);
      }

      .container {
        display: inline-grid;
        align-items: center;
        box-sizing: border-box;
        border: var(--border-thin);
        background: var(--chip-background);
        border-color: var(--chip-border-color);
        min-width: 0;
        max-width: 100%;
        filter: var(
          --chip-filter,
          drop-shadow(0 var(--stroke-size-100) var(--stroke-size-200) color-mix(in oklab, var(--black) 20%, transparent))
        );
      }

      mui-body {
        min-width: 0;
        max-width: 100%;
      }

      mui-body::part(color) {
        color: var(--chip-text-color, var(--text-color));
      }

      /* Base Before & After Slot Layout
      ========================================= */
      
      :host([has-after][has-before]) .container {
        grid-template-columns: auto 1fr auto;
      }

      :host([has-after]) .container {
        grid-template-columns: 1fr auto;
      }

      :host([has-before]) .container {
        grid-template-columns: auto 1fr;
      }

      :host([size="x-small"]) .container {
        height: var(--chip-height-x-small);
        padding: var(--chip-padding-x-small);
        gap: var(--chip-gap-x-small);
        border-radius: var(--chip-radius-x-small);
        --chip-dismiss-action-size: var(--avatar-xxx-small);
      }

      :host([size="x-small"][has-before]) .container {
        padding-left: calc(var(--space-025) + var(--space-025));
      }
      :host([size="x-small"][has-after]) .container {
        padding-right: calc(var(--space-025) + var(--space-025));
      }

      :host([size="small"]) .container {
        height: var(--chip-height-small);
        padding: var(--chip-padding-small);
        gap: var(--chip-gap-small);
        border-radius: var(--chip-radius-small);
      }

      :host([size="small"][has-before]) .container {
        padding-left: calc(var(--space-050) + var(--space-025));
      }
      :host([size="small"][has-after]) .container {
        padding-right: calc(var(--space-050) + var(--space-025));
      }

      :host([size="medium"]) .container {
        height: var(--chip-height-medium);
        padding: var(--chip-padding-medium);
        gap: var(--chip-gap-medium);
        border-radius: var(--chip-radius-medium);
      }

      :host([size="medium"][has-before]) .container {
        padding-left: calc(var(--space-200) + var(--space-025));
      }
      :host([size="medium"][has-after]) .container {
        padding-right: calc(var(--space-200) + var(--space-025));
      }

      :host([size="large"]) .container {
        height: var(--chip-height-large);
        padding: var(--chip-padding-large);
        gap: var(--chip-gap-large);
        border-radius: var(--chip-radius-large);
        --chip-dismiss-action-size: var(--avatar-x-small);
      }

      :host([size="large"][has-before]) .container {
        padding-left: var(--space-300);
      }
      :host([size="large"][has-after]) .container {
        padding-right: var(--space-300);
      }

      :host([size="x-small"]) {
        --chip-input-border-radius: var(--form-radius-x-small);
      }
      :host([size="small"]) {
        --chip-input-border-radius: var(--form-radius-small);
      }
      :host([size="medium"]) {
        --chip-input-border-radius: var(--form-radius-medium);
      }
      :host([size="large"]) {
        --chip-input-border-radius: var(--form-radius-large);
      }

      /* CLICKABLE */
      :host([variant="clickable"]) {
        cursor: pointer;
        transition: border-color var(--speed-200), background-color var(--speed-200);
      }
      :host([variant="ghost"]) {
        cursor: pointer;
        transition: border-color var(--speed-200), background-color var(--speed-200);
      }



      /* Usage: input */
      :host([usage="input"]) .container {
        border-radius: var(--radius-000);
        border-top-left-radius: calc(var(--chip-radius-top-left, var(--chip-radius-left, 0px)) - var(--stroke-size-300));
        border-bottom-left-radius: calc(var(--chip-radius-bottom-left, var(--chip-radius-left, 0px)) - var(--stroke-size-300));
        border-top-right-radius: calc(var(--chip-radius-top-right, var(--chip-radius-right, 0px)) - var(--stroke-size-300));
        border-bottom-right-radius: calc(var(--chip-radius-bottom-right, var(--chip-radius-right, 0px)) - var(--stroke-size-300));
        border: none;
      }

      :host([usage="input"][slot="before"]),
      :host([usage="input"][slot="after"]) {
        background: var(--chip-input-background, #333333);
        padding: var(--chip-input-shell-padding, var(--stroke-size-000));
        border: var(--chip-input-shell-border, var(--stroke-size-100) solid var(--form-default-border-color));
        box-sizing: border-box;
      }

      :host([usage="input"][slot="before"]) {
        border-right: none;
        border-top-left-radius: var(--chip-input-border-radius, var(--form-radius-medium));
        border-bottom-left-radius: var(--chip-input-border-radius, var(--form-radius-medium));
      }

      :host([usage="input"][slot="before"]) .container {
        border-top-left-radius: calc(var(--chip-input-border-radius, var(--form-radius-medium)) - var(--stroke-size-100));
        border-bottom-left-radius: calc(var(--chip-input-border-radius, var(--form-radius-medium)) - var(--stroke-size-100));
      }

      :host([usage="input"][slot="after"]) {
        border-left: none;
        border-top-right-radius: var(--chip-input-border-radius, var(--form-radius-medium));
        border-bottom-right-radius: var(--chip-input-border-radius, var(--form-radius-medium));
      }

      :host([usage="input"][slot="after"]) .container {
        border-top-right-radius: calc(var(--chip-input-border-radius, var(--form-radius-medium)) - var(--stroke-size-100));
        border-bottom-right-radius: calc(var(--chip-input-border-radius, var(--form-radius-medium)) - var(--stroke-size-100));
      }

      /* Hover and focus (natural) */
      :host([variant="clickable"]:hover) .container {
        background: var(--chip-background-hover);
        border-color: var(--chip-border-color-hover);
        box-shadow: inset 0 0 0 1px var(--chip-border-color-hover);
      }

      :host([variant="clickable"]:hover) mui-body::part(color) {
        color: var(--chip-text-color-hover, var(--chip-text-color, var(--text-color)));
      }

      :host([variant="ghost"]) .container {
        background: var(--chip-ghost-background, transparent);
        border-color: var(--chip-ghost-border-color, color-mix(in srgb, var(--border-color) 50%, transparent));
      }
      :host([variant="ghost"]:hover) .container {
        background: var(--chip-ghost-background-hover, color-mix(in srgb, var(--surface-elevated-100) 55%, transparent));
        border-color: var(--chip-ghost-border-color-hover, color-mix(in srgb, var(--border-color) 70%, transparent));
      }

      :host([variant="clickable"]:focus) {
        outline: none;
      }

      :host([variant="clickable"]:focus-visible) .container {
        background: var(--chip-background-focus);
        border-color: var(--chip-border-color-focus);
        outline: var(--chip-focus-outline, var(--outline-thick));
        outline-offset: var(--chip-focus-outline-offset, 0px);
      }

      :host([variant="clickable"]:focus-visible) mui-body::part(color) {
        color: var(--chip-text-color-focus, var(--chip-text-color, var(--text-color)));
      }

      :host([variant="ghost"]:focus-visible) .container {
        background: var(--chip-ghost-background-focus, color-mix(in srgb, var(--surface-elevated-100) 62%, transparent));
        border-color: var(--chip-ghost-border-color-focus, color-mix(in srgb, var(--border-color) 80%, transparent));
        outline: var(--chip-focus-outline, var(--outline-thick));
        outline-offset: var(--chip-focus-outline-offset, 0px);
      }

      /* Active: mouse down OR programmatic */
      :host([variant="clickable"]:active) .container,
      :host([variant="clickable"][active]) .container {
        background: var(--chip-background-active);
        box-shadow: inset 0 0 0 1px var(--chip-border-color-active);
        border-color: var(--chip-border-color-active);
      }
      :host([variant="ghost"]:active) .container,
      :host([variant="ghost"][active]) .container {
        background: var(--chip-ghost-background-active, color-mix(in srgb, var(--surface-elevated-100) 68%, transparent));
        box-shadow: inset 0 0 0 1px var(--chip-ghost-border-color-active, color-mix(in srgb, var(--border-color) 85%, transparent));
        border-color: var(--chip-ghost-border-color-active, color-mix(in srgb, var(--border-color) 85%, transparent));
      }

      :host([variant="clickable"]:active) mui-body::part(color),
      :host([variant="clickable"][active]) mui-body::part(color) {
        color: var(--chip-text-color-active, var(--chip-text-color, var(--text-color)));
      }

      ::slotted(.mui-icon) {
        box-sizing: border-box;
        padding: var(--space-025);
        fill: var(--chip-icon-fill);
        flex-shrink: 0;
      }

      :host([variant="clickable"]:active) ::slotted(.mui-icon),
      :host([variant="clickable"][active]) ::slotted(.mui-icon) {
        fill: var(--chip-text-color-active, var(--chip-icon-fill));
      }

      :host([size="x-small"]) ::slotted(.mui-icon) {
        padding: var(--space-025);
      }

      :host([size="small"]) ::slotted(.mui-icon) {
        padding: var(--space-025);
      }

      :host([size="medium"]) ::slotted(.mui-icon) {
        padding: var(--space-025);
      }

      :host([size="large"]) ::slotted(.mui-icon) {
        padding: var(--space-025);
      }

      slot[name="before"]::slotted(.mui-icon) { 
        margin-right: calc(var(--space-050) * -1);
      }
      slot[name="after"]::slotted(.mui-icon) { 
        margin-left: calc(var(--space-050) * -1);
      }

      :host([size="x-small"]) slot[name="before"]::slotted(.mui-icon) { 
        margin-left: var(--space-050);
      }
      :host([size="x-small"]) slot[name="after"]::slotted(.mui-icon) { 
        margin-right: var(--space-050);
      }

      :host([size="small"]) slot[name="before"]::slotted(.mui-icon) { 
        margin-left: var(--space-025);
      }
      :host([size="small"]) slot[name="after"]::slotted(.mui-icon) { 
        margin-right: var(--space-025);
      }

      :host([size="medium"]) slot[name="before"]::slotted(.mui-icon) { 
        margin-left: var(--space-025);
      }
      :host([size="medium"]) slot[name="after"]::slotted(.mui-icon) { 
        margin-right: var(--space-025);
      }

      :host([size="large"]) slot[name="before"]::slotted(.mui-icon) { 
        margin-left: var(--space-025);
      }
      :host([size="large"]) slot[name="after"]::slotted(.mui-icon) { 
        margin-right: var(--space-025);
      }

          

      /* DISMISS */

      /* Disable pointer and focus styles when dismiss attribute is present */
      :host([dismiss]) .container {
        grid-template-columns: 1fr auto;
      }

      :host([dismiss][size="x-small"]) .container {
        padding-right: calc(var(--space-050) - var(--stroke-size-100));
      }

      :host([dismiss][size="small"]) .container {
        padding-right: var(--space-050);
      }

      :host([dismiss][size="medium"]) .container {
        padding-right: calc(var(--space-200) + 0.1rem);
      }

      :host([dismiss][size="large"]) .container {
        padding-right: calc(var(--space-200) + 0.1rem);
      }

      /* Has Before */
      :host([dismiss][has-before]) .container {
        grid-template-columns: auto 1fr auto;
      }

      /* Dismiss Icon */
      mui-button::part(background) {
        height: var(--chip-dismiss-action-size);
        width: var(--chip-dismiss-action-size);
        min-height: var(--chip-dismiss-action-size);
        padding: var(--space-000);
        border-radius: var(--radius-400);
        background: var(--chip-dismiss-action-background);
        filter: var(--chip-dismiss-action-filter, var(--chip-filter));
      }
      mui-button::part(background):hover {
        background: var(--chip-dismiss-action-background-hover);
      }
      :host([disabled]) mui-button {
        pointer-events: none;
      }
    `;

    if (this.hasAttribute("dismiss")) {
      // Dismiss mode
      this.shadowRoot!.innerHTML = /*html*/ `
        <style>${styles}</style>
        <span class="container">
          <slot name="before"></slot>
          <mui-body size="${bodySize}" weight="bold" truncate>
            <slot></slot>
          </mui-body>
          <mui-button
            part="dismiss-btn"
            variant="tertiary"
            size="${dismissButtonSize}"
            aria-label="Remove chip"
            ${this.hasAttribute("disabled") ? "disabled" : ""}
          >
            <mui-icon-close size="${dismissIconSize}"></mui-icon-close>
          </mui-button>
        </span>
      `;

      this.shadowRoot!.querySelector('[part="dismiss-btn"]')?.addEventListener("click", (e) => {
        if (this.hasAttribute("disabled")) return;
        e.stopPropagation();
        this.dispatchEvent(
          new CustomEvent("dismiss", {
            bubbles: true,
            composed: true,
            detail: { id: this.id },
          }),
        );
      });
    } else {
      // Default mode
      if (!this.hasAttribute("variant")) this.setAttribute("variant", "clickable");
      this.shadowRoot!.innerHTML = /*html*/ `
          <style>${styles}</style>
          <span class="container">
            <slot name="before"></slot>
            <mui-body size="${bodySize}" weight="bold" truncate>
              <slot></slot>
            </mui-body>
            <slot name="after"></slot>
          </span>
        `;
    }
  }
}

if (!customElements.get("mui-chip")) {
  customElements.define("mui-chip", MuiChip);
}
