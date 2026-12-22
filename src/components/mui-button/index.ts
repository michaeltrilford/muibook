import { getPartMap } from "../../utils/part-map";
import { finishStyles } from "../../utils/button-finishes/finishes";
import type { GlassController } from "../../utils/button-finishes/glass";

/* Mui Button */
class MuiButton extends HTMLElement {
  private autoSizedIcons = new WeakMap<HTMLElement, string>();
  private hasAuthoredSize = this.hasAttribute("size");

  static get observedAttributes() {
    return [
      "onclick",
      "type",
      "aria-label",
      "aria-expanded",
      "aria-keyshortcuts",
      "disabled",
      "pending",
      "variant",
      "finish",
      "contrast",
      "glass-depth",
      "stroke",
      "stroke-ring-size",
      "focus-ring",
      "size",
      "usage",
      "width",
      "shape",
      "gap",
      "align",
    ];
  }

  get finish() {
    const value = this.getAttribute("finish");
    return value === "glass" || value === "raised" || value === "gloss" ? value : "flat";
  }
  set finish(value: "flat" | "raised" | "gloss" | "glass") {
    this.setAttribute("finish", value);
  }

  get contrast() {
    return this.getAttribute("contrast")?.toLowerCase() === "aa" ? "aa" : "aaa";
  }
  set contrast(value: "aa" | "aaa") {
    this.setAttribute("contrast", value);
  }

  private glass?: GlassController;
  private backdrop: HTMLCanvasElement | null = null;
  get glassBackdrop() { return this.backdrop; }
  set glassBackdrop(value: HTMLCanvasElement | null) {
    if (this.backdrop !== value) this.stopGlass();
    this.backdrop = value;
    this.refreshGlass();
  }

  private canUseGlass() {
    return this.isConnected && this.finish === "glass" &&
      !this.matches('[disabled],[variant="unstyled"],[has-video],[avatar-only],.mui-reveal-pocketed');
  }

  /** Call after redrawing a supplied canvas. Ordinary DOM backdrops update natively. */
  refreshGlass() {
    const button = this.shadowRoot?.querySelector("button");
    if (!button || !this.canUseGlass()) {
      this.stopGlass();
      return;
    }
    if (this.glass) return this.glass.update();
    void import("../../utils/button-finishes/glass").then(({ mountGlass }) => {
      if (this.glass || !this.canUseGlass() || button !== this.shadowRoot?.querySelector("button")) return;
      this.glass = mountGlass(this, button, this.backdrop);
    });
  }

  private stopGlass() {
    this.glass?.dispose();
    this.glass = undefined;
  }

  disconnectedCallback() {
    this.stopGlass();
  }

  get width(): string | null {
    return this.getAttribute("width");
  }
  set width(val: string | null) {
    if (val) {
      this.setAttribute("width", val);
    } else {
      this.removeAttribute("width");
    }
  }

  get shape(): string | null {
    return this.getAttribute("shape");
  }
  set shape(val: string | null) {
    if (val) {
      this.setAttribute("shape", val);
    } else {
      this.removeAttribute("shape");
    }
  }

  get gap(): string | null {
    return this.getAttribute("gap");
  }
  set gap(val: string | null) {
    if (val) {
      this.setAttribute("gap", val);
    } else {
      this.removeAttribute("gap");
    }
  }

  get align(): string | null {
    return this.getAttribute("align");
  }
  set align(val: string | null) {
    if (val) {
      this.setAttribute("align", val);
    } else {
      this.removeAttribute("align");
    }
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  focus(options?: FocusOptions) {
    const btn = this.shadowRoot?.querySelector("button");
    if (btn) {
      btn.focus(options);
    } else {
      super.focus(options);
    }
  }

  async connectedCallback() {
    if (!this.hasAttribute("size")) this.setAttribute("size", "medium");
    this.syncRingSizeAttribute();
    this.syncWidth();

    await this.waitForPartMap();

    if (!this.shadowRoot) return;

    const partMap = getPartMap("text", "spacing", "layout", "visual");

    let html = /*html*/ `
    <style>


    :host {
      display: inline-block;
      width: var(--button-width, auto);
      text-align: center;
      --action-focus-outline: var(--stroke-size-400) var(--stroke-outset) var(--outline-color);
      --action-focus-outline-inset-offset: var(--stroke-size-400);
      --action-focus-outline-offset: calc(-1 * var(--action-focus-outline-inset-offset));
    }
    button {
      position: relative;
      vertical-align: baseline;
      border: none;
      cursor: pointer;
      width: 100%;
      border-radius: var(--action-radius-medium);
      padding: var(--action-padding);
      min-height: var(--action-size-medium);
      text-decoration: none;
      line-height: var(--action-line-height);
      display: inherit;
      text-transform: none;
      overflow: visible;
      -webkit-appearance: button;
      font-family: var(--font-family);
      font-size: var(--action-font-size);
      font-weight: var(--action-font-weight);
      background: var(--action-primary-background);
      color: var(--action-primary-text-color);
      border: var(--action-primary-border);
      text-align: inherit;
    }

    :host([align="start"]) button {
      justify-content: flex-start;
      text-align: left;
    }

    :host([align="start"][has-after]) button ::slotted([slot="after"]) {
      margin-inline-start: auto;
    }

    /* Turned back on for focus-visible
    ========================================= */
    button:focus-visible, button:active, button:hover { outline: var(--space-000); }

    button:hover {
      background: var(--action-primary-background-hover);
      color: var(--action-primary-text-color-hover);
      border: var(--action-primary-border-hover);
    }

    button:focus-visible {
      background: var(--action-primary-background-focus);
      color: var(--action-primary-text-color-focus);
      border: var(--action-primary-border-focus);
    }

    button:disabled {
      background: var(--action-primary-background-disabled);
      color: var(--action-primary-text-color-disabled);
      border: var(--action-primary-border-disabled);
      cursor: not-allowed;
    }

    :host([pending]) {
      pointer-events: none;
    }

    :host([pending]) button {
      cursor: progress;
    }

    button, button:before, button:after {box-sizing: border-box;}

    button:focus-visible {
      outline: var(--action-focus-outline);
      outline-offset: var(--action-focus-outline-offset);
    }

    /* Inset focus sits on the action fill, so use its contrasting label colour. */
    :host(:not([variant]):not([focus-ring="outset"]):not([has-video])) button:focus-visible,
    :host([variant="primary"]:not([focus-ring="outset"]):not([has-video])) button:focus-visible,
    :host([variant="attention"]:not([focus-ring="outset"]):not([has-video])) button:focus-visible {
      outline: var(--stroke-size-200) solid currentColor;
    }

    :host button ::slotted(.mui-icon) { fill: var(--action-primary-text-color); }
    :host button:hover ::slotted(.mui-icon) { fill: var(--action-primary-text-color-hover); }
    :host button:focus-visible ::slotted(.mui-icon) { fill: var(--action-primary-text-color-focus); }
    :host button:disabled ::slotted(.mui-icon) { fill: var(--action-primary-text-color-disabled); }

    /* Primary 
    ========================================= */
    :host([variant="primary"]) button {
      background: var(--action-primary-background);
      color: var(--action-primary-text-color);
      border: var(--action-primary-border);
    }

    :host([variant="primary"]) button:hover {
      background: var(--action-primary-background-hover);
      color: var(--action-primary-text-color-hover);
      border: var(--action-primary-border-hover);
    }

    :host([variant="primary"]) button:focus-visible {
      background: var(--action-primary-background-focus);
      color: var(--action-primary-text-color-focus);
      border: var(--action-primary-border-focus);
    }

    :host([variant="primary"]) button:disabled {
      background: var(--action-primary-background-disabled);
      color: var(--action-primary-text-color-disabled);
      border: var(--action-primary-border-disabled);
      cursor: not-allowed;
    }

    :host([variant="primary"]) button ::slotted(.mui-icon) { fill: var(--action-primary-text-color); }
    :host([variant="primary"]) button:hover ::slotted(.mui-icon) { fill: var(--action-primary-text-color-hover); }
    :host([variant="primary"]) button:focus-visible ::slotted(.mui-icon) { fill: var(--action-primary-text-color-focus); }
    :host([variant="primary"]) button:disabled ::slotted(.mui-icon) { fill: var(--action-primary-text-color-disabled); }

    /* Secondary
    ========================================= */

    :host([variant="secondary"]) button {
      background: var(--action-secondary-background);
      color: var(--action-secondary-text-color);
      border: var(--action-secondary-border); 
    }

    :host([variant="secondary"]) button:hover {
      background: var(--action-secondary-background-hover);
      color: var(--action-secondary-text-color-hover);
      border: var(--action-secondary-border-hover); 
    }

    :host([variant="secondary"]) button:focus-visible {
      background: var(--action-secondary-background-focus);
      color: var(--action-secondary-text-color-focus);
      border: var(--action-secondary-border-focus); 
    }

    :host([variant="secondary"]) button:disabled {
      background: var(--action-secondary-background-disabled);
      color: var(--action-secondary-text-color-disabled);
      border: var(--action-secondary-border-disabled); 
      cursor: not-allowed;
    }

    :host([variant="secondary"]) button ::slotted(.mui-icon) { fill: var(--action-secondary-text-color); }
    :host([variant="secondary"]) button:hover ::slotted(.mui-icon) { fill: var(--action-secondary-text-color-hover); }
    :host([variant="secondary"]) button:focus-visible ::slotted(.mui-icon) { fill: var(--action-secondary-text-color-focus); }
    :host([variant="secondary"]) button:disabled ::slotted(.mui-icon) { fill: var(--action-secondary-text-color-disabled); }

    /* Tertiary
    ========================================= */

    :host([variant="tertiary"]) button {
      background: var(--action-tertiary-background);
      color: var(--action-tertiary-text-color);
      border: var(--action-tertiary-border);
    }

    :host([variant="tertiary"]) button:hover {
      background: var(--action-tertiary-background-hover);
      color: var(--action-tertiary-text-color-hover);
      border: var(--action-tertiary-border-hover);
    }

    :host([variant="tertiary"]) button:focus-visible {
      background: var(--action-tertiary-background-focus);
      color: var(--action-tertiary-text-color-focus);
      border: var(--action-tertiary-border-focus);
    }

    :host([variant="tertiary"]) button:disabled {
      background: var(--action-tertiary-background-disabled);
      color: var(--action-tertiary-text-color-disabled);
      border: var(--action-tertiary-border-disabled);
      cursor: not-allowed;
    }

    :host([variant="tertiary"]) button ::slotted(.mui-icon) { fill: var(--action-tertiary-text-color); }
    :host([variant="tertiary"]) button:hover ::slotted(.mui-icon) { fill: var(--action-tertiary-text-color-hover); }
    :host([variant="tertiary"]) button:focus-visible ::slotted(.mui-icon) { fill: var(--action-tertiary-text-color-focus); }
    :host([variant="tertiary"]) button:disabled ::slotted(.mui-icon) { fill: var(--action-tertiary-text-color-disabled); }

    /* Overlay
    ========================================= */
    :host([variant="overlay"]) button {
      background: color-mix(in srgb, var(--action-overlay-background) 85%, transparent);
      color: var(--action-overlay-text-color);
      border: var(--action-overlay-border);
      -webkit-backdrop-filter: blur(var(--space-100)) saturate(120%);
      backdrop-filter: blur(var(--space-100)) saturate(120%);
    }

    :host([variant="overlay"]) button:hover {
      background: color-mix(in srgb, var(--action-overlay-background-hover) 85%, transparent);
      color: var(--action-overlay-text-color-hover);
      border: var(--action-overlay-border-hover);
      -webkit-backdrop-filter: blur(var(--space-100)) saturate(120%);
      backdrop-filter: blur(var(--space-100)) saturate(120%);
    }

    :host([variant="overlay"]) button:focus-visible {
      background: color-mix(in srgb, var(--action-overlay-background-focus) 85%, transparent);
      color: var(--action-overlay-text-color-focus);
      border: var(--action-overlay-border-focus);
      -webkit-backdrop-filter: blur(var(--space-100)) saturate(120%);
      backdrop-filter: blur(var(--space-100)) saturate(120%);
    }

    :host([variant="overlay"]) button:disabled {
      background: color-mix(in srgb, var(--action-overlay-background-disabled) 85%, transparent);
      color: var(--action-overlay-text-color-disabled);
      border: var(--action-overlay-border-disabled);
      -webkit-backdrop-filter: blur(var(--space-100)) saturate(120%);
      backdrop-filter: blur(var(--space-100)) saturate(120%);
      cursor: not-allowed;
    }

    :host([variant="overlay"]) button ::slotted(.mui-icon) { fill: var(--action-overlay-text-color); }
    :host([variant="overlay"]) button:hover ::slotted(.mui-icon) { fill: var(--action-overlay-text-color-hover); }
    :host([variant="overlay"]) button:focus-visible ::slotted(.mui-icon) { fill: var(--action-overlay-text-color-focus); }
    :host([variant="overlay"]) button:disabled ::slotted(.mui-icon) { fill: var(--action-overlay-text-color-disabled); }

    /* Attention
    ========================================= */
    :host([variant="attention"]) button {
      background: var(--action-attention-background);
      color: var(--action-attention-text-color);
      border: var(--action-attention-border);
    }

    :host([variant="attention"]) button:hover {
      background: var(--action-attention-background-hover);
      color: var(--action-attention-text-color-hover);
      border: var(--action-attention-border-hover);
    }

    :host([variant="attention"]) button:focus-visible {
      background: var(--action-attention-background-focus);
      color: var(--action-attention-text-color-focus);
      border: var(--action-attention-border-focus);
    }

    :host([variant="attention"]) button:disabled {
      background: var(--action-attention-background-disabled);
      color: var(--action-attention-text-color-disabled);
      border: var(--action-attention-border-disabled);
      cursor: not-allowed;
    }

    :host([variant="attention"]) button ::slotted(.mui-icon) { fill: var(--action-attention-text-color); }
    :host([variant="attention"]) button:hover ::slotted(.mui-icon) { fill: var(--action-attention-text-color-hover); }
    :host([variant="attention"]) button:focus-visible ::slotted(.mui-icon) { fill: var(--action-attention-text-color-focus); }
    :host([variant="attention"]) button:disabled ::slotted(.mui-icon) { fill: var(--action-attention-text-color-disabled); }

    :host,
    :host([variant="primary"]) {
      --action-ring-color: var(--action-primary-border-color);
      --action-ring-color-hover: var(--action-primary-border-color-hover);
      --action-ring-color-focus: var(--action-primary-border-color-focus);
      --action-ring-color-disabled: var(--action-primary-border-color-disabled);
    }

    :host([variant="secondary"]) {
      --action-ring-color: var(--action-secondary-border-color);
      --action-ring-color-hover: var(--action-secondary-border-color-hover);
      --action-ring-color-focus: var(--action-secondary-border-color-focus);
      --action-ring-color-disabled: var(--action-secondary-border-color-disabled);
    }

    :host([variant="tertiary"]) {
      --action-ring-color: var(--action-tertiary-border-color);
      --action-ring-color-hover: var(--action-tertiary-border-color-hover);
      --action-ring-color-focus: var(--action-tertiary-border-color-focus);
      --action-ring-color-disabled: var(--action-tertiary-border-color-disabled);
    }

    :host([variant="overlay"]) {
      --action-ring-size: var(--stroke-size-100);
      --action-ring-color: var(--action-overlay-border-color);
      --action-ring-color-hover: var(--action-overlay-border-color-hover);
      --action-ring-color-focus: var(--action-overlay-border-color-focus);
      --action-ring-color-disabled: var(--action-overlay-border-color-disabled);
    }

    :host([variant="attention"]) {
      --action-ring-color: var(--action-attention-border-color);
      --action-ring-color-hover: var(--action-attention-border-color-hover);
      --action-ring-color-focus: var(--action-attention-border-color-focus);
      --action-ring-color-disabled: var(--action-attention-border-color-disabled);
    }

    :host([stroke="ring"]:not([usage="input"])) button {
      border: none;
      box-shadow: var(
        --action-ring-shadow,
        inset 0 0 0 var(--action-ring-size, var(--stroke-size-100)) var(--action-ring-color)
      );
    }

    :host([stroke="ring"]:not([usage="input"])) button:hover {
      border: none;
      box-shadow: var(
        --action-ring-shadow-hover,
        inset 0 0 0 var(--action-ring-size, var(--stroke-size-100)) var(--action-ring-color-hover)
      );
    }

    :host([stroke="ring"]:not([usage="input"])) button:focus-visible {
      border: none;
      box-shadow: var(
        --action-ring-shadow-focus,
        inset 0 0 0 var(--action-ring-size, var(--stroke-size-100)) var(--action-ring-color-focus)
      );
    }

    :host([stroke="ring"]:not([usage="input"])) button:disabled {
      border: none;
      box-shadow: var(
        --action-ring-shadow-disabled,
        inset 0 0 0 var(--action-ring-size, var(--stroke-size-100)) var(--action-ring-color-disabled)
      );
    }

    /* Icon only
    ========================================= */
    :host([icon-only]) button {
      display: flex;
      justify-content: center;
      align-items: center;
      height: var(--action-size-medium);
      width: var(--action-size-medium);
      padding: var(--action-icon-only-padding);
    }
    /* ===================================== */


    /* ========================================================================== */
    /* STYLE ADJUSTMENTS WHEN BUTTON IS SLOTTED WITHIN INPUT                      */
    /* Related styles unique to this usage is found in the mui-input/index.js     */
    /* ========================================================================== */
    :host([slot="before"][usage="input"]) button,
    :host([slot="after"][usage="input"]) button {
      border: var(--border-thin);
      min-height: var(--input-slot-min-height);
      background: var(--input-background);
      color: var(--action-secondary-text-color);
      border-color: var(--form-default-border-color);
    }

    :host([slot="before"][usage="input"]) button:hover,
    :host([slot="before"][usage="input"]) button:focus-visible,
    :host([slot="after"][usage="input"]) button:hover,
    :host([slot="after"][usage="input"]) button:focus-visible {
      background: var(--input-background);
      color: var(--action-secondary-text-color-hover);
      border-color: var(--form-default-border-color-hover);
      border-width: var(--stroke-size-100);
    }

    :host([slot="after"][usage="input"]) button ::slotted(.mui-icon),
    :host([slot="before"][usage="input"]) button ::slotted(.mui-icon) { 
      fill: var(--action-secondary-text-color); 
    }
    
    :host([slot="after"][usage="input"]) button:hover ::slotted(.mui-icon),
    :host([slot="before"][usage="input"]) button:hover ::slotted(.mui-icon) { 
      fill: var(--action-secondary-text-color-hover); 
    }

    :host([slot="after"][usage="input"]) button:focus-visible ::slotted(.mui-icon),
    :host([slot="before"][usage="input"]) button:focus-visible ::slotted(.mui-icon) { 
      fill: var(--action-secondary-text-color-focus); 
    }

    :host([slot="after"][usage="input"]) button:disabled ::slotted(.mui-icon),
    :host([slot="before"][usage="input"]) button:disabled ::slotted(.mui-icon) { 
      fill: var(--action-secondary-text-color-disabled); 
    }


    /* ========================================================================== */
    /* BEFORE: When a BUTTON has slot="before" applied to host for INPUT usage    */
    /* ========================================================================== */
    :host([slot="before"][usage="input"]) button {
      border-right: none;
      border-top-right-radius: var(--radius-000);
      border-bottom-right-radius: var(--radius-000);
    }

    :host([slot="before"][usage="input"]) button:hover,
    :host([slot="before"][usage="input"]) button:focus-visible {
      border-right: none;
      box-shadow: var(--stroke-size-100) 0 0 0 var(--form-default-border-color-hover);
    }

    /* ========================================================================== */
    /* AFTER: When a BUTTON has slot="after" applied to host for INPUT usage      */
    /* ========================================================================== */
    :host([slot="after"][usage="input"]) button {
      border-left: none;
      border-top-left-radius: var(--radius-000);
      border-bottom-left-radius: var(--radius-000);
    }

    :host([slot="after"][usage="input"]) button:hover,
    :host([slot="after"][usage="input"]) button:focus-visible {
      border-left: none;
      box-shadow: calc(-1 * var(--stroke-size-100)) 0 0 0 var(--form-default-border-color-hover);
    }

    /* ========================================================================== */


    :host([alert-positive-slot]) {
      --alert-text: var(--feedback-positive-text);
      --alert-icon: var(--feedback-positive-icon);
      --alert-bg-hover: var(--feedback-positive-action-background);
    }

    :host([alert-info-slot]) {
      --alert-text: var(--feedback-info-text);
      --alert-icon: var(--feedback-info-icon);
      --alert-bg-hover: var(--feedback-info-action-background);
    }

    :host([alert-warning-slot]) {
      --alert-text: var(--feedback-warning-text);
      --alert-icon: var(--feedback-warning-icon);
      --alert-bg-hover: var(--feedback-warning-action-background);
    }

    :host([alert-attention-slot]) {
      --alert-text: var(--feedback-attention-text);
      --alert-icon: var(--feedback-attention-icon);
      --alert-bg-hover: var(--feedback-attention-action-background);
    }

    :host([alert-slot]) button {
      font-weight: var(--font-weight-semi-bold);
      color: var(--alert-text);
    }

    :host([alert-slot]) button:hover,
    :host([alert-slot]) button:focus-visible {
      background: var(--alert-bg-hover);
      color: var(--alert-text);
    }

    /* Keep the icon paired with the alert background through hover and focus. */
    :host([alert-slot]) button:enabled ::slotted(.mui-icon) {
      fill: var(--alert-icon);
    }

    :host button ::slotted(mui-avatar) {
      --avatar-background-override: var(--action-avatar-background);
    }

    :host([size="xx-small"]) button ::slotted(mui-avatar),
    :host([size="x-small"]) button ::slotted(mui-avatar) {
      margin-right: var(--space-025);
    }
    :host([size="small"]) button ::slotted(mui-avatar),
    :host([size="medium"]) button ::slotted(mui-avatar),
    :host([size="large"]) button ::slotted(mui-avatar) {
      margin-right: var(--space-050);
    }

    :host button:disabled ::slotted(mui-avatar),
    :host button:disabled:hover ::slotted(mui-avatar),
    :host button:disabled:focus ::slotted(mui-avatar) {
      opacity: 0.5;
      --avatar-background-override: var(--action-avatar-background);
    }

    :host button:hover ::slotted(mui-avatar),
    :host button:focus ::slotted(mui-avatar) {
      --avatar-background-override: var(--action-avatar-background-hover);
    }

    /* Badge Spacing */
    :host button ::slotted([slot="badge"]) {
      position: absolute;
      top: 0;
      right: 0;
      transform: translate(50%, -40%);
      pointer-events: none;
      z-index: 1;
    }

    :host([shape="circle"]) button ::slotted([slot="badge"]) {
      transform: translate(25%, -25%);
    }

    :host([size="x-small"]) button ::slotted([slot="badge"]) {
      transform: translate(40%, -40%);
    }

    :host([size="small"]) button ::slotted([slot="badge"]) {
      transform: translate(32%, -32%);
    }

    :host([has-before]) button ::slotted(mui-badge[slot="before"]) {
      margin-right: var(--space-025);
    }

    :host([has-after]) button ::slotted(mui-badge[slot="after"]) {
      margin-left: var(--space-025);
    }

    :host([size="x-small"][has-before]) button ::slotted(mui-badge[slot="before"]) {
      margin-right: var(--space-025);
    }

    :host([size="x-small"][has-after]) button ::slotted(mui-badge[slot="after"]) {
      margin-left: var(--space-025);
    }

    :host([size="large"][has-before]) button ::slotted(mui-badge[slot="before"]) {
      margin-right: var(--space-050);
    }

    :host([size="large"][has-after]) button ::slotted(mui-badge[slot="after"]) {
      margin-left: var(--space-050);
    }

    /* Before & After Icon
    ========================================= */
    :host([has-after]) button,
    :host([has-before]) button,
    :host([has-after][has-before]) button { 
      display: grid; 
      align-items: center; 
      gap: var(--button-gap, var(--space-100));
    }

    :host([has-after][has-before]) button {
      grid-template-columns: auto 1fr auto;
      padding-right: var(--action-after-slot-padding);
      padding-left: var(--action-before-slot-padding);
    }

    :host([has-after]) button {
      grid-template-columns: 1fr auto;
      padding-right: var(--action-after-slot-padding);
    }

    :host([has-before]) button {
      grid-template-columns: auto 1fr;
      padding-left: var(--action-before-slot-padding);
    }

    /* Size Variants
    ========================================= */
    :host([size="xx-small"]) button,
    :host([size="xx-small"]) button:hover,
    :host([size="xx-small"]) button:focus,
    :host([size="xx-small"]) button:disabled {
      font-size: var(--text-font-size-xxs);
      line-height: var(--text-line-height-xxs);
      font-weight: var(--font-weight-semi-bold);
      min-height: var(--action-size-xx-small);
      padding: var(--space-025) var(--space-100);
      border-width: var(--stroke-size-100);
      border-radius: var(--action-radius-x-small);
    }

    :host([size="x-small"]) button,
    :host([size="x-small"]) button:hover,
    :host([size="x-small"]) button:focus,
    :host([size="x-small"]) button:disabled {
      font-size: var(--text-font-size-xs);
      line-height: var(--text-line-height-xs);
      font-weight: var(--font-weight-semi-bold);
      min-height: var(--action-size-x-small);
      padding: var(--action-padding-x-small);
      border-width: var(--stroke-size-100);
      border-radius: var(--action-radius-x-small);
    }

    :host([size="small"]) button {
      font-size: var(--text-font-size-s);
      line-height: var(--text-line-height-s);
      min-height: var(--action-size-small);
      padding: var(--action-padding-small);
      border-radius: var(--action-radius-small);
    }

    :host([size="medium"]) button {
      font-size: var(--text-font-size-m);
      line-height: var(--text-line-height-m);
      min-height: var(--action-size-medium);
      border-radius: var(--action-radius-medium);
    }

    :host([size="large"]) button {
      font-size: var(--text-font-size-l);
      line-height: var(--text-line-height-l);
      min-height: var(--action-size-large);
      padding: var(--action-padding-large);
      border-radius: var(--action-radius-large);
    }

    :host([size="x-small"][usage="input"]) { --input-action-radius: var(--input-composed-radius, min(var(--action-radius-x-small), var(--form-radius-x-small))); }
    :host([size="small"][usage="input"]) { --input-action-radius: var(--input-composed-radius, min(var(--action-radius-small), var(--form-radius-small))); }
    :host([size="medium"][usage="input"]) { --input-action-radius: var(--input-composed-radius, min(var(--action-radius-medium), var(--form-radius-medium))); }
    :host([size="large"][usage="input"]) { --input-action-radius: var(--input-composed-radius, min(var(--action-radius-large), var(--form-radius-large))); }

    :host([usage="input"]) button,
    :host([usage="input"]) button:hover,
    :host([usage="input"]) button:focus,
    :host([usage="input"]) button:focus-visible,
    :host([usage="input"]) button:disabled {
      border-radius: var(--input-action-radius);
    }

    /* Keep input-composed buttons flush against the input edge after radius capping. */
    :host([slot="before"][usage="input"]) button,
    :host([slot="before"][usage="input"]) button:hover,
    :host([slot="before"][usage="input"]) button:focus,
    :host([slot="before"][usage="input"]) button:focus-visible,
    :host([slot="before"][usage="input"]) button:disabled {
      border-top-right-radius: var(--radius-000);
      border-bottom-right-radius: var(--radius-000);
    }

    :host([slot="after"][usage="input"]) button,
    :host([slot="after"][usage="input"]) button:hover,
    :host([slot="after"][usage="input"]) button:focus,
    :host([slot="after"][usage="input"]) button:focus-visible,
    :host([slot="after"][usage="input"]) button:disabled {
      border-top-left-radius: var(--radius-000);
      border-bottom-left-radius: var(--radius-000);
    }

    :host([size="x-small"][menu-slot]) { --menu-action-radius: calc(min(var(--action-radius-x-small), var(--form-radius-x-small)) - var(--stroke-size-100)); }
    :host([size="small"][menu-slot]) { --menu-action-radius: calc(min(var(--action-radius-small), var(--form-radius-small)) - var(--stroke-size-100)); }
    :host([size="medium"][menu-slot]) { --menu-action-radius: calc(min(var(--action-radius-medium), var(--form-radius-medium)) - var(--stroke-size-100)); }
    :host([size="large"][menu-slot]) { --menu-action-radius: calc(min(var(--action-radius-large), var(--form-radius-large)) - var(--stroke-size-100)); }

    /* Menu slot corner radius must win over size radius rules */
    :host([size][menu-slot]) button,
    :host([size][menu-slot]) button:hover,
    :host([size][menu-slot]) button:focus,
    :host([size][menu-slot]) button:disabled {
      border-radius: var(--radius-000);
      font-weight: var(--font-weight-regular);
      white-space: nowrap;
    }

    :host([size][menu-slot-first]) button,
    :host([size][menu-slot-first]) button:hover,
    :host([size][menu-slot-first]) button:focus,
    :host([size][menu-slot-first]) button:disabled {
      border-top-left-radius: var(--menu-action-radius);
      border-top-right-radius: var(--menu-action-radius);
    }

    :host([size][menu-slot-last]) button,
    :host([size][menu-slot-last]) button:hover,
    :host([size][menu-slot-last]) button:focus,
    :host([size][menu-slot-last]) button:disabled {
      border-bottom-left-radius: var(--menu-action-radius);
      border-bottom-right-radius: var(--menu-action-radius);
    }

    :host([size="xx-small"][icon-only]) button {
      height: var(--action-size-xx-small);
      width: var(--action-size-xx-small);
      padding: var(--action-icon-only-padding);
    }

    :host([size="x-small"][icon-only]) button {
      height: var(--action-size-x-small);
      width: var(--action-size-x-small);
      padding: var(--action-icon-only-padding);
    }

    :host([size="small"][icon-only]) button {
      height: var(--action-size-small);
      width: var(--action-size-small);
      padding: var(--action-icon-only-padding);
    }

    :host([size="large"][icon-only]) button {
      height: var(--action-size-large);
      width: var(--action-size-large);
      padding: var(--action-icon-only-padding);
    }


    /* Before & After Icon
      ========================================= */
    :host([size="xx-small"][has-after]) button,
    :host([size="xx-small"][has-before]) button,
    :host([size="xx-small"][has-after][has-before]) button { 
      --mui-button-slot-padding: var(--action-before-slot-padding-x-small);
      gap: var(--button-gap, var(--space-050));
    }
    
    :host([size="xx-small"][has-after][has-before]) button {
      padding-right: var(--action-after-slot-padding-x-small);
      padding-left: var(--action-before-slot-padding-x-small);
    }

    :host([size="xx-small"][has-after]) button {
      padding-right: var(--action-after-slot-padding-x-small);
    }

    :host([size="xx-small"][has-before]) button {
      padding-left: var(--action-before-slot-padding-x-small);
    }

    :host([size="x-small"][has-after]) button,
    :host([size="x-small"][has-before]) button,
    :host([size="x-small"][has-after][has-before]) button { 
      --mui-button-slot-padding: var(--action-before-slot-padding-x-small);
      gap: var(--button-gap, var(--space-050));
    }
    
    :host([size="x-small"][has-after][has-before]) button {
      padding-right: var(--action-after-slot-padding-x-small);
      padding-left: var(--action-before-slot-padding-x-small);
    }

    :host([size="x-small"][has-after]) button {
      padding-right: var(--action-after-slot-padding-x-small);
    }

    :host([size="x-small"][has-before]) button {
      padding-left: var(--action-before-slot-padding-x-small);
    }

    :host([size="small"][has-after]) button,
    :host([size="small"][has-before]) button,
    :host([size="small"][has-after][has-before]) button { 
      --mui-button-slot-padding: var(--action-before-slot-padding-small);
      gap: var(--button-gap, var(--space-100));
    }
    
    :host([size="small"][has-after][has-before]) button {
      padding-right: var(--action-after-slot-padding-small);
      padding-left: var(--action-before-slot-padding-small);
    }

    :host([size="small"][has-after]) button {
      padding-right: var(--action-after-slot-padding-small);
    }

    :host([size="small"][has-before]) button {
      padding-left: var(--action-before-slot-padding-small);
    }

    :host([size="large"][has-after]) button,
    :host([size="large"][has-before]) button,
    :host([size="large"][has-after][has-before]) button { 
      --mui-button-slot-padding: var(--action-before-slot-padding-large);
      gap: var(--button-gap, var(--space-200));
    }
    
    :host([size="large"][has-after][has-before]) button {
      padding-right: var(--action-after-slot-padding-large);
      padding-left: var(--action-before-slot-padding-large);
    }

    :host([size="large"][has-after]) button {
      padding-right: var(--action-after-slot-padding-large);
    }

    :host([size="large"][has-before]) button {
      padding-left: var(--action-before-slot-padding-large);
    }

    /* Equal side tracks centre the label. The empty track can shrink on narrow buttons. */
    :host([width="100%"]:not([align="start"], [menu-slot], [usage])) button.single-icon {
      grid-template-columns: 1fr auto 1fr;
      padding-inline: var(--mui-button-slot-padding, var(--action-before-slot-padding));
    }

    :host([width="100%"]:not([align="start"], [menu-slot], [usage])) button.single-icon > slot[name="before"],
    :host([width="100%"]:not([align="start"], [menu-slot], [usage])) button.single-icon > slot[name="after"] {
      display: flex;
    }

    :host([width="100%"]) button.single-icon > slot[name="after"] {
      justify-content: flex-end;
    }

    :host([menu-slot][size="x-small"]:is([has-before], [has-after])) button {
      padding: var(--action-padding-x-small);
    }

    :host([menu-slot][size="small"]:is([has-before], [has-after])) button {
      padding: var(--action-padding-small);
    }

    :host([menu-slot][size="medium"]:is([has-before], [has-after])) button {
      padding: var(--action-padding);
    }

    :host([menu-slot][size="large"]:is([has-before], [has-after])) button {
      padding: var(--action-padding-large);
    }

    /* Submenu owns its fixed after-chevron, so retain the normal trailing slot spacing. */
    :host([submenu-trigger][menu-slot][size="x-small"][has-after]) button {
      padding-right: var(--action-after-slot-padding-x-small);
    }

    :host([submenu-trigger][menu-slot][size="small"][has-after]) button {
      padding-right: var(--action-after-slot-padding-small);
    }

    :host([submenu-trigger][menu-slot][size="medium"][has-after]) button {
      padding-right: var(--action-after-slot-padding);
    }

    :host([submenu-trigger][menu-slot][size="large"][has-after]) button {
      padding-right: var(--action-after-slot-padding-large);
    }

    :host([avatar-only]) {
      width: auto;
      display: flex;
    }

    :host([avatar-only]) button,
    :host([avatar-only]) button:hover,
    :host([avatar-only]) button:focus,
    :host([avatar-only]) button:focus-visible,
    :host([avatar-only]) button:disabled {
      width: auto;
      min-width: 0;
      min-height: 0;
      padding: var(--space-000);
      border: var(--action-avatar-border, none);
      background: transparent;
      box-shadow: var(--action-avatar-shadow, none);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--space-000);
      line-height: 0;
      border-radius: 999rem;
    }

    :host([avatar-only]) button ::slotted(mui-avatar) {
      margin-right: var(--space-000);
      margin-left: var(--space-000);
      --avatar-xx-small: var(--action-size-xx-small);
      --avatar-x-small: var(--action-size-x-small);
      --avatar-small: var(--action-size-small);
      --avatar-medium: var(--action-size-medium);
      --avatar-large: var(--action-size-large);
    }

    :host([has-avatar-chip]) {
      display: inline-flex;
      width: auto;
      text-align: left;
    }

    :host([has-avatar-chip]) button {
      display: inline-flex;
      width: auto;
      min-width: 0;
      align-items: center;
      justify-content: flex-start;
      text-align: left;
    }

    :host([usage="header-bar"]:not([shape="circle"]):not([avatar-only])) {
      height: var(--header-bar-current-height);
    }

    :host([usage="header-bar"]:not([shape="circle"]):not([avatar-only])) button,
    :host([usage="header-bar"]:not([shape="circle"]):not([avatar-only])) button:hover,
    :host([usage="header-bar"]:not([shape="circle"]):not([avatar-only])) button:focus,
    :host([usage="header-bar"]:not([shape="circle"]):not([avatar-only])) button:focus-visible,
    :host([usage="header-bar"]:not([shape="circle"]):not([avatar-only])) button:disabled {
      height: 100%;
      border-radius: var(--radius-000);
    }

    :host([usage="header-bar"]) button ::slotted(mui-avatar),
    :host([usage="header-bar"]) button ::slotted(mui-avatar-chip) {
      --avatar-x-small: var(--action-size-x-small);
      --avatar-small: var(--action-size-small);
      --avatar-medium: var(--action-size-medium);
      --avatar-large: var(--action-size-large);
    }

    :host([usage="header-bar"]) button ::slotted(mui-avatar-chip) {
      margin-inline-start: var(--space-100);
    }

    :host([usage="header-bar"][has-avatar-chip][size="small"]) button ::slotted(mui-avatar-chip) {
      margin-inline-start: var(--space-200);
    }

    :host([has-avatar-chip][has-after]) button ::slotted(mui-icon-down-chevron[slot="after"]) {
      margin-inline-end: var(--space-100);
    }

    :host([has-avatar-chip][has-after][size="x-small"]) button ::slotted(mui-icon-down-chevron[slot="after"]) {
      margin-inline-end: var(--space-300);
    }

    :host([has-avatar-chip][has-after][size="small"]) button ::slotted(mui-icon-down-chevron[slot="after"]) {
      margin-inline-end: var(--space-200);
    }

    :host([has-avatar-chip][size="x-small"]) button {
      padding-left: var(--space-100);
    }    
    :host([has-avatar-chip][size="small"]) button {
      padding-left: var(--space-200);
    }
    :host([has-avatar-chip][size="medium"]) button {
      padding-left: var(--space-300);
    }
    :host([has-avatar-chip][size="large"]) button {
      padding-left: var(--space-400);
    }

    :host([menu-inset][size="x-small"]) button {
      padding-inline: calc(var(--action-padding-inline-x-small) - var(--menu-inset)) !important;
      border-radius: var(--action-radius-x-small);
      font-weight: var(--font-weight-regular);
    }
    :host([menu-inset][size="small"]) button {
      padding-inline: calc(var(--action-padding-inline-small) - var(--menu-inset)) !important;
      border-radius: var(--action-radius-small);
      font-weight: var(--font-weight-regular);
    }
    :host([menu-inset][size="medium"]) button {
      padding-inline: calc(var(--action-padding-inline) - var(--menu-inset)) !important;
      border-radius: var(--action-radius-medium);
      font-weight: var(--font-weight-regular);
    }
    :host([menu-inset][size="large"]) button {
      padding-inline: calc(var(--action-padding-inline-large) - var(--menu-inset)) !important;
      border-radius: var(--action-radius-large);
      font-weight: var(--font-weight-regular);
    }

    :host([has-video]) {
      display: inline-block;
      width: auto;
      text-align: initial;
    }

    :host([has-video]) button,
    :host([has-video]) button:hover,
    :host([has-video]) button:focus,
    :host([has-video]) button:focus-visible,
    :host([has-video]) button:disabled {
      display: block;
      width: 100%;
      min-height: 0;
      padding: var(--space-000);
      border: none;
      border-radius: var(--radius-000);
      background: transparent;
      color: inherit;
      font-size: inherit;
      font-weight: inherit;
      line-height: inherit;
      text-align: initial;
      box-shadow: none;
      outline-offset: var(--video-thumbnail-action-focus-outline-offset, var(--space-300));
      -webkit-backdrop-filter: none;
      backdrop-filter: none;
    }

    :host([variant="unstyled"]) {
      display: block;
      width: 100%;
      text-align: initial;
    }

    :host([variant="unstyled"]) button,
    :host([variant="unstyled"]) button:hover,
    :host([variant="unstyled"]) button:focus,
    :host([variant="unstyled"]) button:focus-visible,
    :host([variant="unstyled"]) button:disabled {
      display: block;
      width: 100%;
      min-height: 0;
      padding: var(--space-000);
      border: none;
      border-radius: var(--radius-000);
      background: transparent;
      color: inherit;
      font: inherit;
      line-height: inherit;
      text-align: initial;
      box-shadow: none;
      -webkit-backdrop-filter: none;
      backdrop-filter: none;
    }

    :host([focus-ring="outset"]) button:focus-visible {
      outline-offset: var(--action-focus-outline-outset-offset, var(--stroke-size-200));
    }

    /* Shape: Circle
    ========================================= */
    :host([shape="circle"]) {
      display: inline-block;
      width: var(--button-width, auto);
      height: var(--button-width, auto);
    }

    :host([shape="circle"]) button,
    :host([shape="circle"]) button:hover,
    :host([shape="circle"]) button:focus,
    :host([shape="circle"]) button:focus-visible,
    :host([shape="circle"]) button:disabled {
      border-radius: var(--radius-full, 9999px) !important;
      aspect-ratio: 1 / 1;
      padding: var(--space-000) !important;
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      width: var(--button-width, var(--action-size-medium));
      height: var(--button-width, var(--action-size-medium));
      min-width: var(--action-size-medium);
      min-height: var(--action-size-medium);
    }

    :host([shape="circle"][size="xx-small"]) button,
    :host([shape="circle"][size="xx-small"]) button:hover,
    :host([shape="circle"][size="xx-small"]) button:focus,
    :host([shape="circle"][size="xx-small"]) button:disabled {
      width: var(--button-width, var(--action-size-xx-small));
      height: var(--button-width, var(--action-size-xx-small));
      min-width: var(--action-size-xx-small);
      min-height: var(--action-size-xx-small);
    }

    :host([shape="circle"][size="x-small"]) button,
    :host([shape="circle"][size="x-small"]) button:hover,
    :host([shape="circle"][size="x-small"]) button:focus,
    :host([shape="circle"][size="x-small"]) button:disabled {
      width: var(--button-width, var(--action-size-x-small));
      height: var(--button-width, var(--action-size-x-small));
      min-width: var(--action-size-x-small);
      min-height: var(--action-size-x-small);
    }

    :host([shape="circle"][size="small"]) button,
    :host([shape="circle"][size="small"]) button:hover,
    :host([shape="circle"][size="small"]) button:focus,
    :host([shape="circle"][size="small"]) button:disabled {
      width: var(--button-width, var(--action-size-small));
      height: var(--button-width, var(--action-size-small));
      min-width: var(--action-size-small);
      min-height: var(--action-size-small);
    }

    :host([shape="circle"][size="medium"]) button,
    :host([shape="circle"][size="medium"]) button:hover,
    :host([shape="circle"][size="medium"]) button:focus,
    :host([shape="circle"][size="medium"]) button:disabled {
      width: var(--button-width, var(--action-size-medium));
      height: var(--button-width, var(--action-size-medium));
      min-width: var(--action-size-medium);
      min-height: var(--action-size-medium);
    }

    :host([shape="circle"][size="large"]) button,
    :host([shape="circle"][size="large"]) button:hover,
    :host([shape="circle"][size="large"]) button:focus,
    :host([shape="circle"][size="large"]) button:disabled {
      width: var(--button-width, var(--action-size-large));
      height: var(--button-width, var(--action-size-large));
      min-width: var(--action-size-large);
      min-height: var(--action-size-large);
    }

    ${finishStyles}
    </style>

    <button 
      part="${partMap}"
      onclick="${this.getAttribute("onclick")}" 
      type="${this.getAttribute("type") || "button"}" 
      aria-busy="${this.hasAttribute("pending") ? "true" : "false"}"
      ${this.hasAttribute("disabled") ? "disabled" : ""}
    >
      <slot name="before"></slot>
      <slot></slot>
      <slot name="after"></slot>
      <slot name="badge"></slot>
    </button>

    `;

    this.shadowRoot.innerHTML = html;

    const button = this.shadowRoot.querySelector("button");
    for (const name of ["aria-label", "aria-expanded", "aria-keyshortcuts"]) {
      const value = this.getAttribute(name);
      if (value !== null) button?.setAttribute(name, value);
    }
    button?.addEventListener("click", (event) => {
      if (this.hasAttribute("pending")) {
        event.preventDefault();
        event.stopImmediatePropagation();
        return;
      }

      const path = event.composedPath();
      if (path.some((node) => node instanceof HTMLElement && node.tagName.toLowerCase() === "mui-switch")) return;

      const slottedSwitch = this.querySelector(":scope > mui-switch") as (HTMLElement & { checked: boolean }) | null;
      if (!slottedSwitch || slottedSwitch.hasAttribute("disabled")) return;
      slottedSwitch.checked = !slottedSwitch.checked;
      slottedSwitch.dispatchEvent(
        new CustomEvent("change", {
          detail: { checked: slottedSwitch.checked },
          bubbles: true,
          composed: true,
        }),
      );
    });

    await customElements.whenDefined("mui-button");

    const slots = [
      this.shadowRoot.querySelector("slot:not([name])"),
      this.shadowRoot.querySelector('slot[name="before"]'),
      this.shadowRoot.querySelector('slot[name="after"]'),
      this.shadowRoot.querySelector('slot[name="badge"]'),
    ] as (HTMLSlotElement | null)[];

    slots.forEach((slot) => slot?.addEventListener("slotchange", () => this.syncButtonState()));

    requestAnimationFrame(() => this.syncButtonState());
  }

  attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null) {
    if (oldValue !== newValue && (name === "finish" || name === "contrast" || name === "glass-depth" || name === "variant" || name === "disabled")) {
      this.refreshGlass();
    }
    if (name === "aria-label" || name === "aria-expanded" || name === "aria-keyshortcuts") {
      const button = this.shadowRoot?.querySelector("button");
      if (newValue === null) button?.removeAttribute(name);
      else button?.setAttribute(name, newValue);
      return;
    }

    if (name === "disabled") {
      const button = this.shadowRoot?.querySelector("button");
      if (button) {
        if (this.hasAttribute("disabled")) {
          button.setAttribute("disabled", "");
        } else {
          button.removeAttribute("disabled");
        }
      }
    }

    if (name === "pending") {
      const button = this.shadowRoot?.querySelector("button");
      if (button) {
        button.setAttribute("aria-busy", this.hasAttribute("pending") ? "true" : "false");
      }
    }

    if ((name === "size" || name === "usage") && oldValue !== newValue && this.shadowRoot) {
      requestAnimationFrame(() => this.syncButtonState());
    }

    if (name === "stroke-ring-size" && oldValue !== newValue) {
      this.syncRingSizeAttribute();
    }

    if (name === "width" && oldValue !== newValue) {
      this.syncWidth();
    }

    if (name === "gap" && oldValue !== newValue) {
      this.syncGap();
    }
  }

  private syncWidth(): void {
    const raw = this.getAttribute("width")?.trim();
    if (!raw) {
      this.style.removeProperty("--button-width");
      return;
    }
    this.style.setProperty("--button-width", raw);
  }

  private syncGap(): void {
    const raw = this.getAttribute("gap")?.trim();
    const button = this.shadowRoot?.querySelector("button");
    if (!raw) {
      this.style.removeProperty("--button-gap");
      button?.style.removeProperty("--button-gap");
      return;
    }
    this.style.setProperty("--button-gap", raw);
    button?.style.setProperty("--button-gap", raw);
  }

  private syncRingSizeAttribute(): void {
    const raw = this.getAttribute("stroke-ring-size")?.trim();

    if (!raw) {
      this.style.removeProperty("--action-ring-size");
      return;
    }

    const tokenValue = raw.startsWith("stroke-size-") ? raw.replace("stroke-size-", "") : raw;
    const isStrokeToken = /^(100|200|300|400|500)$/.test(tokenValue);
    this.style.setProperty("--action-ring-size", isStrokeToken ? `var(--stroke-size-${tokenValue})` : raw);
  }

  syncButtonState(): void {
    const shadow = this.shadowRoot;
    if (!shadow) return;
    this.syncGap();

    const slotDefault = shadow.querySelector("slot:not([name])") as HTMLSlotElement | null;
    const slotBefore = shadow.querySelector('slot[name="before"]') as HTMLSlotElement | null;
    const slotAfter = shadow.querySelector('slot[name="after"]') as HTMLSlotElement | null;
    const slotBadge = shadow.querySelector('slot[name="badge"]') as HTMLSlotElement | null;

    const hasAssignedContent = (slot: HTMLSlotElement | null): boolean => {
      if (!slot) return false;
      return slot.assignedNodes({ flatten: true }).some((node: Node) => {
        return node.nodeType === Node.ELEMENT_NODE || (node.nodeType === Node.TEXT_NODE && !!node.textContent?.trim());
      });
    };

    const hasBefore = hasAssignedContent(slotBefore);
    const hasAfter = hasAssignedContent(slotAfter);
    const hasBadge = hasAssignedContent(slotBadge);

    this.toggleAttribute("has-before", hasBefore);
    this.toggleAttribute("has-after", hasAfter);
    this.toggleAttribute("has-badge", hasBadge);

    const assignedNodes = slotDefault?.assignedNodes({ flatten: true }) ?? [];
    const assignedElements = slotDefault?.assignedElements({ flatten: true }) ?? [];
    const hasVideo = assignedElements.some((element) => element.tagName.toLowerCase() === "mui-video-thumbnail");
    const hasAvatarChip = assignedElements.some((element) => element.tagName.toLowerCase() === "mui-avatar-chip");

    this.toggleAttribute("has-video", hasVideo);
    this.toggleAttribute("has-avatar-chip", hasAvatarChip);

    const avatarOnly =
      !hasVideo &&
      !hasAvatarChip &&
      assignedElements.length === 1 &&
      assignedElements[0].tagName.toLowerCase() === "mui-avatar" &&
      assignedNodes.every((node: Node) => {
        if (node.nodeType === Node.TEXT_NODE) return !node.textContent?.trim();
        if (node.nodeType === Node.ELEMENT_NODE) {
          return (node as HTMLElement).tagName.toLowerCase() === "mui-avatar";
        }
        return false;
      });

    this.toggleAttribute("avatar-only", avatarOnly);

    const iconOnly =
      !avatarOnly &&
      !hasVideo &&
      !hasAvatarChip &&
      assignedNodes.every((node: Node) => {
        if (node.nodeType === Node.ELEMENT_NODE) {
          const el = node as HTMLElement;
          const tagName = el.tagName.toLowerCase();
          return tagName === "svg" || tagName === "mui-file-icon" || el.classList.contains("mui-icon");
        }
        return node.nodeType === Node.TEXT_NODE && !node.textContent?.trim();
      });

    if (iconOnly) {
      this.setAttribute("icon-only", "");
      this.updateIconSizes(assignedNodes, true);
      this.updateComposedControlSizes(assignedNodes);
    } else {
      this.removeAttribute("icon-only");
    }

    const side = hasBefore !== hasAfter ? (hasBefore ? slotBefore : slotAfter) : null;
    const icons = side?.assignedElements({ flatten: true }) ?? [];
    shadow.querySelector("button")?.classList.toggle(
      "single-icon",
      !iconOnly && !avatarOnly && !hasAvatarChip && !hasVideo && icons.length === 1 &&
        icons[0].matches(".mui-icon, svg, mui-file-icon"),
    );

    const allSlots = [slotBefore, slotDefault, slotAfter, slotBadge];
    allSlots.forEach((slot) => {
      if (!slot) return;
      const nodes = slot.assignedNodes({ flatten: true });
      if (!iconOnly) {
        this.updateIconSizes(nodes, false);
      }
      this.updateAvatarSizes(nodes);
      this.updateBadgeSizes(nodes);
      this.updateComposedControlSizes(nodes);
    });
    if (this.finish === "glass") this.refreshGlass();
  }

  updateComposedControlSizes(nodes: Node[]): void {
    const buttonSize = this.getAttribute("size") || "medium";
    const fileIconSizeMap: Record<string, string> = {
      "xx-small": "x-small",
      "x-small": "x-small",
      small: "x-small",
      medium: "small",
      large: "medium",
    };
    const switchSizeMap: Record<string, string> = {
      "xx-small": "x-small",
      "x-small": "x-small",
      small: "x-small",
      medium: "small",
      large: "medium",
    };

    nodes.forEach((node) => {
      if (!(node instanceof HTMLElement)) return;
      const tagName = node.tagName.toLowerCase();
      if (tagName === "mui-file-icon") node.setAttribute("size", fileIconSizeMap[buttonSize] || "medium");
      if (tagName === "mui-switch") node.setAttribute("size", switchSizeMap[buttonSize] || "small");
    });
  }

  // Update avatar sizes based on button size
  updateAvatarSizes(nodes: Node[]): void {
    const buttonSize = this.getAttribute("size") || "medium";

    // Map button sizes to avatar sizes
    const avatarSizeMap: Record<string, string> = {
      "xx-small": "xx-small",
      "x-small": "xx-small",
      small: "xx-small",
      medium: "small",
      large: "medium",
    };

    const targetAvatarSize = avatarSizeMap[buttonSize] || "small";

    nodes.forEach((node: Node) => {
      if (node.nodeType === Node.ELEMENT_NODE) {
        const el = node as HTMLElement;
        const tagName = el.tagName.toLowerCase();
        const isAvatar = tagName === "mui-avatar";
        const isAvatarChip = tagName === "mui-avatar-chip";

        if ((this.getAttribute("usage") === "header-bar" || this.hasAttribute("avatar-only")) && (isAvatar || isAvatarChip)) {
          el.setAttribute("size", buttonSize);
        } else if (isAvatar) {
          el.setAttribute("size", targetAvatarSize);
        }
      }
    });
  }

  applyHeaderBarContext(size: string): void {
    this.setAttribute("usage", "header-bar");
    if (!this.hasAuthoredSize && ["x-small", "small", "medium", "large"].includes(size)) {
      this.setAttribute("size", size);
    }
  }

  updateIconSizes(nodes: Node[], isIconOnly: boolean): void {
    const buttonSize = this.getAttribute("size") || "medium";

    // Map button sizes to icon sizes
    const iconSizeMap: Record<string, string> = {
      "xx-small": "xx-small",
      "x-small": "xx-small",
      small: "x-small",
      medium: isIconOnly ? "medium" : "small", // small for regular, medium for icon-only
      large: isIconOnly ? "large" : "medium",
    };

    const targetIconSize = iconSizeMap[buttonSize] || "small";

    nodes.forEach((node: Node) => {
      if (node.nodeType === Node.ELEMENT_NODE) {
        const el = node as HTMLElement;
        const isIcon =
          el.tagName.toLowerCase() === "svg" ||
          el.classList.contains("mui-icon") ||
          el.tagName.toLowerCase() === "mui-icon";

        if (!isIcon) return;

        const currentSize = el.getAttribute("size");
        const previousAutoSize = this.autoSizedIcons.get(el);
        if (currentSize === null || currentSize === previousAutoSize) {
          el.setAttribute("size", targetIconSize);
          this.autoSizedIcons.set(el, targetIconSize);
        } else {
          this.autoSizedIcons.delete(el);
        }
      }
    });
  }

  updateBadgeSizes(nodes: Node[]): void {
    const buttonSize = this.getAttribute("size") || "medium";
    const inlineBadgeSizeMap: Record<string, string> = {
      "xx-small": "x-small",
      "x-small": "x-small",
      small: "small",
      medium: "medium",
      large: "large",
    };
    const notifBadgeSizeMap: Record<string, string> = {
      "xx-small": "xx-small",
      "x-small": "xx-small",
      small: "x-small",
      medium: "x-small",
      large: "small",
    };

    nodes.forEach((node: Node) => {
      if (node.nodeType === Node.ELEMENT_NODE) {
        const el = node as HTMLElement;
        if (el.tagName.toLowerCase() === "mui-badge") {
          const isNotificationSlot = el.getAttribute("slot") === "badge";
          const targetBadgeSize = isNotificationSlot
            ? (notifBadgeSizeMap[buttonSize] || "x-small")
            : (inlineBadgeSizeMap[buttonSize] || "medium");
          el.setAttribute("size", targetBadgeSize);
        }
      }
    });
  }

  waitForPartMap(): Promise<void> {
    return new Promise<void>((resolve) => {
      if (typeof getPartMap === "function") return resolve();
      const check = () => {
        if (typeof getPartMap === "function") {
          resolve();
        } else {
          requestAnimationFrame(check);
        }
      };
      check();
    });
  }
}

if (!customElements.get("mui-button")) {
  customElements.define("mui-button", MuiButton);
}
