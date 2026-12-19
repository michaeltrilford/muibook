import "../mui-heading";
import "../mui-body";
import "../mui-slide-section";
import "../mui-stack/vstack";
import "../mui-stack/hstack";
import "../mui-button";
import "../mui-grid";
import "../mui-icons/left-chevron";
import "../mui-icons/right-chevron";
import "../mui-select";

class MuiSlideFrame extends HTMLElement {
  static get observedAttributes() {
    return [
      "ratio",
      "present",
      "active-section",
      "padding",
      "notes-open",
      "variant",
      "title",
      "footer-text",
      "hide-header",
      "hide-footer",
      "scroll",
      "fullscreen",
    ];
  }

  private defaultSlot: HTMLSlotElement | null = null;
  private headerSlot: HTMLSlotElement | null = null;
  private headerAfterSlot: HTMLSlotElement | null = null;
  private headerDescriptionSlot: HTMLSlotElement | null = null;
  private footerSlot: HTMLSlotElement | null = null;
  private footerAfterSlot: HTMLSlotElement | null = null;
  private notesSlot: HTMLSlotElement | null = null;
  private surface: HTMLElement | null = null;
  private activeSectionEl: Element | null = null;
  private nativeFullscreenActive = false;
  private wasPresent = false;
  private onFullscreenChange = () => this.handleFullscreenChange();

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.addEventListener("keydown", (event) => this.handleArrowNavigation(event));
  }

  connectedCallback() {
    if (!this.hasAttribute("ratio")) this.setAttribute("ratio", "16:9");
    if (!this.hasAttribute("padding")) this.setAttribute("padding", "medium");
    if (!this.hasAttribute("active-section")) this.setAttribute("active-section", "0");
    if (!this.hasAttribute("variant")) this.setAttribute("variant", "default");
    if (!this.surface) this.render();
    this.syncRatio();
    this.syncSections();
    this.ownerDocument.addEventListener("fullscreenchange", this.onFullscreenChange);
  }

  disconnectedCallback() {
    this.ownerDocument.removeEventListener("fullscreenchange", this.onFullscreenChange);
    if (this.nativeFullscreenActive) this.handleFullscreenChange();
  }

  attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null) {
    if (oldValue === newValue || !this.surface || !this.isConnected) return;
    if (name === "active-section") return this.syncSections();
    if (name === "ratio") return this.syncRatio();
    if (name === "scroll" && newValue === null) this.surface.scrollTo(0, 0);
    if (name === "fullscreen" && newValue === null && this.isNativeFullscreen()) {
      void this.exitFullscreen();
      return;
    }
    this.syncChromeState();
  }

  private isNativeFullscreen() {
    // The document sees the outer host when a frame lives in a shadow tree.
    return (this.getRootNode() as Document | ShadowRoot).fullscreenElement === this;
  }

  private fullscreenError() {
    this.dispatchEvent(new CustomEvent("fullscreen-error", { bubbles: true, composed: true }));
    return false;
  }

  async enterFullscreen() {
    if (this.isNativeFullscreen()) return true;
    if (typeof this.requestFullscreen !== "function") return this.fullscreenError();
    try {
      await this.requestFullscreen();
    } catch {
      return this.fullscreenError();
    }
    this.handleFullscreenChange();
    return this.nativeFullscreenActive;
  }

  async exitFullscreen() {
    if (!this.isNativeFullscreen()) {
      this.removeAttribute("fullscreen");
      return true;
    }
    try {
      await this.ownerDocument.exitFullscreen();
    } catch {
      this.toggleAttribute("fullscreen", this.isNativeFullscreen());
      return this.fullscreenError();
    }
    this.handleFullscreenChange();
    return !this.nativeFullscreenActive;
  }

  async toggleFullscreen(force?: boolean) {
    const shouldEnable = force ?? !(this.hasAttribute("fullscreen") || this.isNativeFullscreen());
    return shouldEnable ? this.enterFullscreen() : this.exitFullscreen();
  }

  private handleFullscreenChange() {
    const active = this.isNativeFullscreen();
    if (active === this.nativeFullscreenActive) return;
    this.nativeFullscreenActive = active;
    if (active) this.wasPresent = this.hasAttribute("present");
    this.toggleAttribute("present", active || this.wasPresent);
    this.toggleAttribute("fullscreen", active);
    if (active) this.surface?.focus({ preventScroll: true });
    else this.shadowRoot?.querySelector<HTMLElement>("#slideFrameToggleFullscreenBtn")?.focus({ preventScroll: true });
    this.dispatchEvent(new CustomEvent("fullscreen-change", { detail: { active }, bubbles: true, composed: true }));
  }

  private getSections() {
    const sections = this.defaultSlot?.assignedElements({ flatten: true }) || [];
    const explicitSections = sections.filter((el) => el.localName === "mui-slide-section");
    return explicitSections.length > 0 ? explicitSections : sections;
  }

  private getActiveSectionIndex() {
    const sections = this.getSections();
    const parsed = parseInt(this.getAttribute("active-section") || "0", 10);
    if (!Number.isFinite(parsed) || sections.length === 0) return 0;
    return Math.max(0, Math.min(parsed, sections.length - 1));
  }

  private moveSection(delta: number) {
    const total = this.getSections().length;
    const index = this.getActiveSectionIndex() + delta;
    if (index < 0 || index >= total) return;
    this.setAttribute("active-section", String(index));
    this.dispatchEvent(new CustomEvent("section-change", { detail: { index, total }, bubbles: true, composed: true }));
  }

  nextSection() {
    this.moveSection(1);
  }

  prevSection() {
    this.moveSection(-1);
  }

  toggleNotes(force?: boolean) {
    const next = typeof force === "boolean" ? force : !this.hasAttribute("notes-open");
    this.toggleAttribute("notes-open", next);
    this.dispatchEvent(
      new CustomEvent("notes-toggle", {
        detail: { open: next },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private syncRatio() {
    const parts = (this.getAttribute("ratio") || "").split(":").map(Number);
    const valid = parts.length === 2 && parts.every((part) => Number.isFinite(part) && part > 0);
    const ratio = valid ? parts.join(":") : "16:9";
    this.style.setProperty("--slide-frame-ratio", ratio.replace(":", " / "));
    const presets = ["16:9", "4:3", "3:2", "1:1", "9:16", "297:210"];
    if (!presets.includes(ratio)) presets.push(ratio);
    const options = presets.map((value) => ({ label: value === "297:210" ? "A4 landscape" : value, value }));
    const select = this.shadowRoot?.querySelector("#slideFrameRatioSelect");
    select?.setAttribute("options", JSON.stringify(options));
    select?.setAttribute("value", ratio);
  }

  private syncSections(preserveSelection = false) {
    const sections = this.getSections();
    const previous = this.activeSectionEl;
    const previousIndex = preserveSelection && previous ? sections.indexOf(previous) : -1;
    const index = previousIndex >= 0 ? previousIndex : this.getActiveSectionIndex();
    // Wait for slotted children before normalising an authored index.
    if (sections.length && (this.getAttribute("active-section") ?? "0") !== String(index)) {
      this.setAttribute("active-section", String(index));
      return;
    }
    sections.forEach((section, i) => {
      section.toggleAttribute("data-slide-section", true);
      section.toggleAttribute("slide-active", i === index);
      section.toggleAttribute("slide-hidden", i !== index);
    });
    this.activeSectionEl = sections[index] ?? null;
    if (previous !== this.activeSectionEl) this.surface?.scrollTo(0, 0);
    this.syncChromeState();
  }

  private handleArrowNavigation(event: KeyboardEvent) {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === "Escape" && !this.isNativeFullscreen()) {
      if (!this.hasAttribute("present") && !this.hasAttribute("fullscreen")) return;
      event.preventDefault();
      this.removeAttribute("fullscreen");
      this.removeAttribute("present");
      return;
    }
    // Only the focused slide owns arrow keys. Slotted controls keep their own shortcuts.
    const origin = event.composedPath()[0];
    if (origin !== this.surface && origin !== this) return;
    if (!event.key.startsWith("Arrow") || this.getSections().length < 2) return;
    if (this.hasAttribute("scroll") && (event.key === "ArrowDown" || event.key === "ArrowUp")) return;
    event.preventDefault();
    this.moveSection(event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1);
  }

  private render() {
    if (!this.shadowRoot) return;
    this.shadowRoot.innerHTML = /*html*/ `
      <style>
        :host {
          display: block;
          width: 100%;
          --slide-frame-ratio: 16 / 9;
          --slide-frame-padding-small: var(--space-300);
          --slide-frame-padding-medium: var(--space-400);
          --slide-frame-padding-large: var(--space-500);
          --slide-frame-radius: var(--radius-300);
          --slide-frame-border-color: var(--border-color);
          --slide-frame-background: var(--surface-elevated-100);
          --slide-frame-background-ghost: transparent;
          --slide-frame-shadow: none;
          --slide-frame-leading-offset: var(--space-025);
          --slide-frame-surface-padding-active: var(--slide-frame-padding-medium);
          --slide-frame-header-padding-inline: var(--slide-frame-surface-padding-active);
          --slide-frame-header-padding-block: var(--slide-frame-surface-padding-active);
          --slide-frame-header-padding-top: var(--slide-frame-header-padding-block);
          --slide-frame-header-padding-bottom: 0;
          --slide-frame-footer-padding-inline: var(--slide-frame-surface-padding-active);
          --slide-frame-footer-padding-block: var(--slide-frame-surface-padding-active);
          --slide-frame-footer-padding-top: 0;
          --slide-frame-footer-padding-bottom: var(--space-400);
        }
        :host([padding="none"]) { --slide-frame-surface-padding-active: 0; }
        :host([padding="small"]) { --slide-frame-surface-padding-active: var(--slide-frame-padding-small); }
        :host([padding="medium"]),
        :host(:not([padding])) { --slide-frame-surface-padding-active: var(--slide-frame-padding-medium); }
        :host([padding="large"]) { --slide-frame-surface-padding-active: var(--slide-frame-padding-large); }
        :host([fullscreen]) {
          position: fixed;
          inset: 0;
          width: 100vw;
          height: 100dvh;
          z-index: var(--slide-frame-fullscreen-z-index, 1000);
        }
        :host([padding="none"]) .surface { padding: 0; }
        :host([padding="small"]) .surface { padding: var(--slide-frame-padding-small); }
        :host([padding="large"]) .surface { padding: var(--slide-frame-padding-large); }
        :host([padding="medium"]) .surface,
        :host(:not([padding])) .surface { padding: var(--slide-frame-padding-medium); }

        :host([variant="plain"]) .stage {
          border: none;
          border-color: transparent;
          background: transparent;
          box-shadow: none;
        }
        :host([variant="ghost"]) .stage {
          border: none;
          border-color: transparent;
          background: var(--slide-frame-background-ghost);
          box-shadow: none;
        }
        .frame {
          display: flex;
          flex-direction: column;
          width: 100%;
          gap: 0;
          padding: var(--space-400);
          background: var(--surface);
          box-sizing: border-box;
        }
        :host([present]) .frame,
        :host([fullscreen]) .frame {
          height: 100%;
        }
        :host([fullscreen]) .frame {
          overflow: hidden;
          padding: 0;
        }
        :host([has-chrome]) .frame {
          gap: var(--slide-frame-gap, var(--space-300));
        }
        .present-controls, .notes { flex: none; }
        .viewport {
          display: grid;
          place-items: center;
          grid-template: minmax(0, 1fr) / minmax(0, 1fr);
          container-type: size;
          width: 100%;
          min-height: 0;
          aspect-ratio: var(--slide-frame-ratio);
        }
        :host([present]) .viewport,
        :host([fullscreen]) .viewport {
          flex: 1 1 auto;
        }
        .stage {
          position: relative;
          width: 100%;
          width: min(100%, calc(100cqh * var(--slide-frame-ratio)));
          min-width: 0;
          min-height: 0;
          aspect-ratio: var(--slide-frame-ratio);
          grid-template-columns: minmax(0, 1fr);
          border: var(--border-thin);
          border-color: var(--slide-frame-border-color);
          border-radius: var(--slide-frame-radius);
          background: var(--slide-frame-background);
          box-shadow: var(--slide-frame-shadow);
          box-sizing: border-box;
          overflow: hidden;
          display: grid;
          grid-template-rows: auto minmax(0, 1fr) auto;
        }
        :host(:not([has-header])) .stage {
          grid-template-rows: minmax(0, 1fr) auto;
        }
        :host(:not([has-footer])) .stage {
          grid-template-rows: auto minmax(0, 1fr);
        }
        :host(:not([has-header]):not([has-footer])) .stage {
          grid-template-rows: minmax(0, 1fr);
        }
        :host([fullscreen]) .stage,
        :host(:fullscreen) .stage {
          border: none;
          border-radius: 0;
        }
        .surface {
          position: relative;
          width: 100%;
          min-width: 0;
          min-height: 0;
          box-sizing: border-box;
          overflow: hidden;
          display: block;
        }
        :host([scroll]) .surface {
          overflow: auto;
        }
        .header,
        .footer {
          display: block;
          width: 100%;
          box-sizing: border-box;
        }
        .header[hidden],
        .footer[hidden] {
          display: none !important;
        }
        .header {
          padding:
            var(--slide-frame-header-padding-top)
            var(--slide-frame-header-padding-inline)
            var(--slide-frame-header-padding-bottom);
        }
        .footer {
          padding:
            var(--slide-frame-footer-padding-top)
            var(--slide-frame-footer-padding-inline)
            var(--slide-frame-footer-padding-bottom);
        }
        .leading {
          margin-inline: var(--slide-frame-leading-offset);
        }

        .leading_top {
          margin-block-start: var(--space-050);
          margin-block-end: var(--space-100);
        }

        .header-main,
        .footer-main {
          min-width: 0;
          width: 100%;
        }
        .header-leading,
        .footer-leading {
          display: inline-flex;
          align-items: center;
          justify-content: flex-start;
          gap: var(--space-200);
          min-width: 0;
          flex: 1 1 auto;
        }
        
        .header-title,
        .footer-copy {
          min-width: 0;
        }
        .header-description {
          min-width: 0;
        }
        .header-after,
        .footer-after {
          justify-content: flex-end;
          min-width: 0;
        }
        .footer-counter {
          white-space: nowrap;
        }
        .footer-counter .counter-value {
          display: inline-block;
          min-width: calc(var(--slide-frame-counter-digits, 1) * 1ch);
          text-align: right;
        }
        .footer-counter::part(text) {
          font-variant-numeric: tabular-nums;
          font-feature-settings: "tnum" 1;
        }
        .notes {
          display: none;
        }
        :host([notes-open]) .notes {
          display: block;
          padding: var(--space-400);
          border: var(--border-thin);
          border-color: var(--slide-frame-border-color);
          border-radius: var(--slide-frame-radius);
          background: var(--slide-frame-background);
          box-shadow: var(--slide-frame-shadow);
          box-sizing: border-box;
        }

        :host([fullscreen]) .notes,
        :host(:fullscreen) .notes {
          display: none !important;
        }

        :host([present]) .stage {
          background: var(--slide-frame-background-present, var(--slide-frame-background));
        }
        .present-controls {
          display: grid;
        }
        .present-controls[hidden],
        :host([fullscreen]) #slideFrameToggleNotesBtn {
          display: none !important;
        }
        :host(:not([fullscreen])) #slideFrameExitPresentBtn {
          display: none !important;
        }

        ::slotted([data-slide-section][slide-hidden]) {
          display: none !important;
        }
      </style>
      <div class="frame">
        <mui-grid col="1fr auto" class="present-controls" aligny="center">
          <mui-h-stack space="var(--space-050)" aligny="center">
            <mui-button id="slideFrameToggleFullscreenBtn" variant="tertiary" size="x-small">Full Screen</mui-button>
            <mui-button id="slideFrameToggleNotesBtn" variant="tertiary" size="x-small">Notes</mui-button>
          </mui-h-stack>
          <mui-h-stack space="var(--space-050)" aligny="center">
            <mui-button id="slideFramePrevSectionBtn" variant="tertiary" size="x-small"><mui-icon-left-chevron slot="before"></mui-icon-left-chevron>Previous</mui-button>
            <mui-button id="slideFrameNextSectionBtn" variant="tertiary" size="x-small">Next<mui-icon-right-chevron slot="after"></mui-icon-right-chevron></mui-button>
          </mui-h-stack>
        </mui-grid>
        <div class="viewport">
          <div class="stage">
            <div class="header" id="headerRegion">
              <mui-v-stack class="leading leading_top" space="var(--space-100)" alignx="stretch" aligny="center">
                <mui-h-stack class="header-main" alignx="space-between" aligny="center" space="var(--space-300)">
                  <div class="header-leading">
                    <mui-heading class="header-title" size="4" level="4" id="headerTitle" hidden></mui-heading>
                    <slot name="header"></slot>
                  </div>
                  <mui-h-stack class="header-after" alignx="end" aligny="center" space="var(--space-200)">
                    <slot name="header-after"></slot>
                  </mui-h-stack>
                </mui-h-stack>
                <mui-h-stack class="header-description" alignx="start" aligny="start" space="var(--space-200)">
                  <slot name="header-description"></slot>
                </mui-h-stack>
              </mui-v-stack>
            </div>
            <div class="surface" tabindex="0" role="region" aria-label="Slide frame">
              <slot name="image"></slot>
              <slot></slot>
            </div>
            <div class="footer" id="footerRegion">
              <mui-v-stack class="leading leading_bottom" space="var(--space-400)">
                <mui-h-stack class="footer-main" alignx="space-between" aligny="center" space="var(--space-300)">
                  <div class="footer-leading">
                    <mui-body class="footer-copy" size="small" id="footerText" hidden></mui-body>
                    <slot name="footer"></slot>
                  </div>
                  <mui-h-stack class="footer-after" alignx="end" aligny="center" space="var(--space-200)">
                    <mui-select
                      id="slideFrameRatioSelect"
                      size="x-small"
                      style="width: 11rem; margin-right: var(--space-025)"
                      aria-label="Slide ratio">
                    </mui-select>
                    <mui-button id="slideFrameExitPresentBtn" size="x-small" variant="tertiary" hidden style="margin-right: var(--space-025)">Exit Fullscreen</mui-button>
                    <mui-body class="footer-counter" id="footerCounter" size="x-small" variant="secondary" hidden>Section 1/1</mui-body>
                    <slot name="footer-after"></slot>
                  </mui-h-stack>
                </mui-h-stack>
              </mui-v-stack>
            </div>
          </div>
        </div>
        <div class="notes"><mui-body variant="secondary" size="x-small">Notes...</mui-body><slot name="notes"></slot></div>
      </div>
    `;
    this.defaultSlot = this.shadowRoot.querySelector("slot:not([name])");
    this.headerSlot = this.shadowRoot.querySelector('slot[name="header"]');
    this.headerAfterSlot = this.shadowRoot.querySelector('slot[name="header-after"]');
    this.headerDescriptionSlot = this.shadowRoot.querySelector('slot[name="header-description"]');
    this.footerSlot = this.shadowRoot.querySelector('slot[name="footer"]');
    this.footerAfterSlot = this.shadowRoot.querySelector('slot[name="footer-after"]');
    this.notesSlot = this.shadowRoot.querySelector('slot[name="notes"]');
    this.shadowRoot.addEventListener("slotchange", (event) => {
      if (event.target === this.defaultSlot) this.syncSections(true);
      else this.syncChromeState();
    });
    this.surface = this.shadowRoot.querySelector(".surface");
    this.shadowRoot.querySelector("#slideFramePrevSectionBtn")?.addEventListener("click", () => {
      this.prevSection();
    });
    this.shadowRoot.querySelector("#slideFrameNextSectionBtn")?.addEventListener("click", () => {
      this.nextSection();
    });
    this.shadowRoot.querySelector("#slideFrameToggleFullscreenBtn")?.addEventListener("click", () => {
      void this.toggleFullscreen();
    });
    this.shadowRoot.querySelector("#slideFrameExitPresentBtn")?.addEventListener("click", () => {
      void this.exitFullscreen();
    });
    this.shadowRoot.querySelector("#slideFrameToggleNotesBtn")?.addEventListener("click", () => {
      this.toggleNotes();
    });
    this.shadowRoot.querySelector("#slideFrameRatioSelect")?.addEventListener("change", (event) => {
      this.setAttribute("ratio", (event as CustomEvent<{ value: string }>).detail.value);
    });
  }

  private syncChromeState() {
    if (!this.shadowRoot) return;
    const hasNodes = (slot: HTMLSlotElement | null) =>
      (slot?.assignedNodes({ flatten: true }) || []).some(
        (node) => node.nodeType === Node.ELEMENT_NODE || (node.textContent || "").trim().length > 0,
      );
    const title = this.shadowRoot.querySelector<HTMLElement>("#headerTitle")!;
    const footerText = this.shadowRoot.querySelector<HTMLElement>("#footerText")!;
    title.textContent = (this.getAttribute("title") || "").trim();
    footerText.textContent = (this.getAttribute("footer-text") || "").trim();
    title.hidden = !title.textContent;
    footerText.hidden = !footerText.textContent;
    const forceHideHeader = this.hasAttribute("hide-header");
    const forceHideFooter = this.hasAttribute("hide-footer");
    const showCounter = !forceHideFooter && this.getSections().length > 0;
    const hasHeader =
      !forceHideHeader &&
      (!title.hidden ||
        hasNodes(this.headerSlot) ||
        hasNodes(this.headerAfterSlot) ||
        hasNodes(this.headerDescriptionSlot));
    const hasFooter =
      !forceHideFooter &&
      (!footerText.hidden ||
        hasNodes(this.footerSlot) ||
        hasNodes(this.footerAfterSlot) ||
        showCounter ||
        this.hasAttribute("present") ||
        this.hasAttribute("fullscreen"));
    const hasNotes = hasNodes(this.notesSlot);
    const isFullscreen = this.hasAttribute("fullscreen");
    const notesVisible = this.hasAttribute("notes-open") && !isFullscreen;
    const headerRegion = this.shadowRoot.querySelector<HTMLElement>("#headerRegion");
    const footerRegion = this.shadowRoot.querySelector<HTMLElement>("#footerRegion");
    const counter = this.shadowRoot.querySelector<HTMLElement>("#footerCounter");
    const exitPresent = this.shadowRoot.querySelector<HTMLElement>("#slideFrameExitPresentBtn");
    const fullscreenBtn = this.shadowRoot.querySelector<HTMLElement>("#slideFrameToggleFullscreenBtn");
    const controls = this.shadowRoot.querySelector<HTMLElement>(".present-controls");
    const total = Math.max(this.getSections().length, 1);
    const index = this.getActiveSectionIndex() + 1;
    if (controls) {
      controls.hidden = isFullscreen && !forceHideFooter;
    }
    if (counter) {
      counter.hidden = !showCounter;
      const current = Math.min(index, total);
      const digits = String(total).length;
      counter.style.setProperty("--slide-frame-counter-digits", String(digits));
      counter.setAttribute("aria-label", `Section ${current} of ${total}`);
      counter.innerHTML = `Section <span class="counter-value">${current}</span>/<span class="counter-value">${total}</span>`;
    }
    if (exitPresent) {
      exitPresent.hidden = !this.hasAttribute("fullscreen");
    }
    if (fullscreenBtn) {
      fullscreenBtn.textContent = this.hasAttribute("fullscreen") ? "Exit Fullscreen" : "Full Screen";
    }
    if (headerRegion) headerRegion.hidden = !hasHeader;
    if (footerRegion) footerRegion.hidden = !hasFooter;
    this.toggleAttribute("has-header", hasHeader);
    this.toggleAttribute("has-footer", hasFooter);
    this.toggleAttribute("has-notes", hasNotes);
    this.toggleAttribute("notes-visible", notesVisible);
    this.toggleAttribute("has-chrome", hasHeader || hasFooter || notesVisible);
  }
}

if (!customElements.get("mui-slide-frame")) {
  customElements.define("mui-slide-frame", MuiSlideFrame);
}
