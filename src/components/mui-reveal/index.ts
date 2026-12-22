/** A disclosure for a group of independently interactive, slotted items. */
export class MuiReveal extends HTMLElement {
  static get observedAttributes() {
    return ["open", "trigger-gap", "stacked"];
  }

  private triggerSlot: HTMLSlotElement;
  private contentSlot: HTMLSlotElement;
  private trigger?: HTMLElement;
  private listeners?: AbortController;
  private leaveTimer?: number;
  private restoring = false;
  private pocketed = new Set<Element>();

  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = /*html*/ `
      <style>
        :host { display: inline-flex; position: relative; vertical-align: middle; }
        :host([hidden]) { display: none; }
        :host([open]) { z-index: 1; }
        slot[name="trigger"] { display: contents; }
        .tray {
          --gap: var(--reveal-gap, var(--space-200, 8px));
          --trigger-gap: var(--gap);
          --slide-distance: clamp(32px, 25%, 96px);
          --dx: 0px;
          --dy: var(--slide-distance);
          --fan-direction: 1;
          --fan-x: 1;
          --fan-y: 0;
          position: absolute;
          display: flex;
          flex-direction: column-reverse;
          align-items: center;
          gap: var(--gap);
          width: max-content;
          bottom: 100%;
          left: 50%;
          translate: -50% 0;
          padding-bottom: var(--trigger-gap);
          transform-origin: bottom center;
          visibility: hidden;
          opacity: 0;
          pointer-events: none;
        }
        :host([placement="down"]) .tray {
          top: 100%;
          bottom: auto;
          flex-direction: column;
          padding: var(--trigger-gap) 0 0;
          transform-origin: top center;
          --fan-direction: -1;
          --dy: calc(-1 * var(--slide-distance));
        }
        :host(:is([placement="left"], [placement="right"])) .tray {
          top: 50%;
          bottom: auto;
          left: 100%;
          translate: 0 -50%;
          padding: 0 0 0 var(--trigger-gap);
          flex-direction: row;
          transform-origin: left center;
          --dx: calc(-1 * var(--slide-distance));
          --dy: 0px;
          --fan-direction: -1;
          --fan-x: 0;
          --fan-y: 1;
        }
        :host([placement="left"]) .tray {
          right: 100%;
          left: auto;
          flex-direction: row-reverse;
          padding: 0 var(--trigger-gap) 0 0;
          transform-origin: right center;
          --fan-direction: 1;
          --dx: var(--slide-distance);
        }
        :host([open]) .tray {
          visibility: visible;
          opacity: 1;
          pointer-events: auto;
        }
        /* Cap the curve so extra items stay in reach. */
        ::slotted(:nth-child(1 of [slot="content"])) { --reveal-rank: 0; }
        ::slotted(:nth-child(2 of [slot="content"])) { --reveal-rank: 1; }
        ::slotted(:nth-child(3 of [slot="content"])) { --reveal-rank: 2; }
        ::slotted(:nth-child(4 of [slot="content"])) { --reveal-rank: 3; }
        ::slotted(:nth-child(5 of [slot="content"])) { --reveal-rank: 4; }
        ::slotted(:nth-child(6 of [slot="content"])) { --reveal-rank: 5; }
        ::slotted(:nth-child(7 of [slot="content"])) { --reveal-rank: 6; }
        ::slotted(:nth-child(n + 8 of [slot="content"])) { --reveal-rank: 7; }
        :host(:is([stacked], [variant="fan"])) ::slotted([slot="content"]) {
          z-index: calc(8 - var(--reveal-rank));
        }
        :host([variant="fan"]) ::slotted([slot="content"]) {
          /* Each chord matches the straight layout's item size plus gap.
             Subtract the existing flex offset along the opening axis. */
          --pitch: calc(100% + var(--gap));
          /* Interpolate the position on the path, never the chord between endpoints.
             Negative positions move from the folded stack to the first stop. */
          --mui-reveal-position: -.5;
          --entry: max(0, -2 * var(--mui-reveal-position));
          --angle: calc(6deg * max(0, var(--mui-reveal-position)));
          --origin: calc(50% + var(--trigger-gap) + var(--reveal-fan-inset, 0px));
          --radius: calc(var(--pitch) / (2 * sin(3deg)));
          --bend: calc(var(--radius) * (cos(var(--angle)) - 1) + var(--entry) * var(--side, 0px));
          --shift: calc(var(--fan-direction) * (var(--pitch) * var(--reveal-rank) + var(--entry) * var(--origin) - var(--radius) * sin(var(--angle))));
          translate: calc(var(--fan-x) * var(--bend) + var(--fan-y) * var(--shift))
                     calc(var(--fan-y) * var(--bend) + var(--fan-x) * var(--shift));
          rotate: calc((var(--fan-y) - var(--fan-x)) * var(--fan-direction) * var(--angle) + var(--entry) * var(--tilt, 0deg));
        }
        :host([variant="fan"][open]) ::slotted([slot="content"]) {
          --mui-reveal-position: var(--reveal-rank);
        }
        :host([variant="fan"][stacked]) ::slotted([slot="content"]) {
          --origin: calc(50% + var(--trigger-gap) + var(--reveal-stack-inset, 16px) + var(--drop, 4.5px));
        }
        /* Fold the actual items over the trigger. The slot stays inert until opened. */
        :host([stacked]) .tray { visibility: visible; opacity: 1; }
        :host([stacked]) ::slotted(:nth-child(1 of [slot="content"])) { --fold: .68; --drop: 0px; }
        :host([stacked]) ::slotted(:nth-child(2 of [slot="content"])) { --side: 12.5px; --tilt: 18deg; }
        :host([stacked]) ::slotted(:nth-child(3 of [slot="content"])) { --side: -12.5px; --tilt: -18deg; }
        :host([stacked]:not([open])) ::slotted([slot="content"]) {
          scale: var(--fold, .64);
        }
        :host([stacked]:not([open], [variant="fan"])) ::slotted([slot="content"]) {
          --travel: calc((100% + var(--gap)) * var(--reveal-rank) + 50% + var(--trigger-gap) + var(--reveal-stack-inset, 16px) + var(--drop, 4.5px));
          --start: calc(var(--fan-direction) * var(--travel));
          translate: calc(var(--fan-y) * var(--start) + var(--fan-x) * var(--side, 0px))
                     calc(var(--fan-x) * var(--start) + var(--fan-y) * var(--side, 0px));
          rotate: var(--tilt, 0deg);
        }
        :host([stacked]:not([open])) ::slotted(:nth-child(n + 4 of [slot="content"])) {
          --fold: .25;
          opacity: 0;
        }
        @media (prefers-reduced-motion: no-preference) {
          .tray {
            transition: opacity var(--speed-200, 180ms), visibility var(--speed-200, 180ms),
                        transform var(--speed-200, 180ms) ease-out;
          }
          /* Fade in from the trigger outwards. Keep dismissal quick. */
          :host(:not([stacked], [variant="fan"], [variant="slide"]):not([open])) ::slotted([slot="content"]) {
            opacity: 0;
            transition: opacity var(--speed-200, 180ms);
          }
          :host(:not([stacked], [variant="fan"], [variant="slide"])[open]) ::slotted([slot="content"]) {
            transition: opacity var(--speed-400, 400ms) ease-in-out calc(var(--reveal-rank) * 45ms);
          }
          :host(:not([stacked])[variant="slide"][open]) .tray {
            transition: opacity var(--speed-200, 180ms), transform var(--speed-400, 400ms) cubic-bezier(.2,.7,.2,1);
          }
          :host(:not([stacked])[variant="slide"]:not([open])) .tray { transform: translate(var(--dx), var(--dy)); }
          :host(:not([stacked])[variant="fan"]:not([open])) ::slotted([slot="content"]) { scale: .58; }
          :host([stacked]) ::slotted([slot="content"]) {
            transition-property: translate, rotate, scale, opacity;
            transition-duration: 360ms, 360ms, 360ms, 100ms;
            transition-timing-function: cubic-bezier(.2,.85,.3,1.2);
          }
          :host([stacked]:not([open])) ::slotted([slot="content"]) {
            /* Land inside the folded stack. Only the opening motion should overshoot. */
            transition-duration: 280ms, 280ms, 280ms, 100ms;
            transition-timing-function: cubic-bezier(.32, 0, .2, 1);
            transition-delay: 0s, 0s, 0s, 160ms;
          }
          :host([stacked][open]:not([variant="fan"], [variant="slide"])) ::slotted([slot="content"]) {
            transition-delay: calc(var(--reveal-rank) * 45ms);
            transition-duration: 360ms, 360ms, 360ms, var(--speed-400, 400ms);
            transition-timing-function: cubic-bezier(.2,.85,.3,1.2), ease-out, ease-out, ease-in-out;
          }
          :host([variant="fan"]) ::slotted([slot="content"]) {
            transition-property: --mui-reveal-position, scale, opacity;
            transition-duration: var(--speed-200, 180ms);
          }
          :host([stacked][variant="fan"]:not([open])) ::slotted([slot="content"]) {
            transition-property: --mui-reveal-position, scale, opacity;
            transition-duration: 280ms, 280ms, 100ms;
            transition-delay: 0s, 0s, 160ms;
          }
          :host([variant="fan"][open]) ::slotted([slot="content"]) {
            --duration: calc(300ms + 34ms * var(--reveal-rank));
            transition-duration: var(--duration), var(--duration), 100ms;
            transition-delay: calc((var(--last-rank, 7) - var(--reveal-rank)) * 18ms);
            transition-timing-function: cubic-bezier(.25,.7,.35,1.15);
          }
          :host([stacked][open]) ::slotted(:nth-child(1 of [slot="content"])) {
            transition-duration: 560ms;
            transition-timing-function: cubic-bezier(.45,0,.22,1.2);
          }
        }
      </style>
      <slot name="trigger"></slot>
      <slot class="tray" part="tray" name="content" inert></slot>
    `;
    this.triggerSlot = root.querySelector('slot[name="trigger"]')!;
    this.contentSlot = root.querySelector('slot[name="content"]')!;
    this.triggerSlot.addEventListener("slotchange", this.syncSlots);
    this.contentSlot.addEventListener("slotchange", this.syncFanLength);
    this.triggerSlot.addEventListener("click", (event) => {
      if (event.defaultPrevented || this.activation === "manual") return;
      if (this.activation === "click" || !this.open) this.open = !this.open;
    });
    this.contentSlot.addEventListener("click", (event) => {
      if (!this.open || event.defaultPrevented) return;
      const path = event.composedPath();
      const items = this.contentSlot.assignedElements();
      const index = items.findIndex((item) => path.includes(item));
      if (index < 0) return;
      const selected = this.dispatchEvent(
        new CustomEvent("reveal-select", {
          bubbles: true,
          composed: true,
          cancelable: true,
          detail: { item: items[index], index },
        }),
      );
      if (selected && this.hasAttribute("close-on-select"))
        this.closeAndFocus();
    });
    this.addEventListener("pointerenter", (event) => {
      window.clearTimeout(this.leaveTimer);
      if (this.activation === "hover" && event.pointerType !== "touch")
        this.open = true;
    });
    this.addEventListener("pointerleave", (event) => {
      if (this.activation !== "hover" || event.pointerType === "touch") return;
      // Allow travel across the small gaps between curved items.
      this.leaveTimer = window.setTimeout(() => {
        if (this.activation === "hover" && !this.matches(":focus-within"))
          this.open = false;
      }, 140);
    });
    this.addEventListener("focusin", () => {
      if (!this.restoring && this.activation === "hover") this.open = true;
    });
    this.addEventListener("keydown", (event) => {
      if (!this.open || event.key !== "Escape" || event.defaultPrevented)
        return;
      event.stopPropagation();
      this.closeAndFocus();
    });
  }

  get open() {
    return this.hasAttribute("open");
  }
  set open(value: boolean) {
    this.toggleAttribute("open", value);
  }

  get triggerGap(): number | null {
    const value = this.getAttribute("trigger-gap")?.trim();
    if (!value) return null;
    const gap = Number(value);
    return Number.isFinite(gap) && gap >= 0 ? gap : null;
  }
  set triggerGap(value: number | null) {
    if (value === null) this.removeAttribute("trigger-gap");
    else this.setAttribute("trigger-gap", String(value));
  }

  get activation() {
    const mode = this.getAttribute("activation");
    return mode === "hover" || mode === "manual" ? mode : "click";
  }

  // React 19 assigns DOM properties when present, including activation.
  set activation(value: "click" | "hover" | "manual" | null) {
    if (value == null) this.removeAttribute("activation");
    else this.setAttribute("activation", value);
  }

  connectedCallback() {
    this.syncSlots();
    this.syncFanLength();
    this.syncOpen();
  }

  disconnectedCallback() {
    window.clearTimeout(this.leaveTimer);
    this.listeners?.abort();
    this.trigger?.removeAttribute("aria-expanded");
    this.syncPocket([]);
  }

  attributeChangedCallback(
    name: string,
    previous: string | null,
    next: string | null,
  ) {
    if (name === "trigger-gap") {
      const gap = this.triggerGap;
      this.contentSlot.style.setProperty("--trigger-gap", gap === null ? "" : gap + "px");
      return;
    }
    if (!this.isConnected || (previous === null) === (next === null)) return;
    if (name === "stacked") {
      this.syncPocket();
      return;
    }
    this.syncOpen();
    this.dispatchEvent(
      new CustomEvent("reveal-toggle", {
        bubbles: true,
        composed: true,
        detail: { open: this.open },
      }),
    );
  }

  private syncFanLength = () => {
    const items = this.contentSlot.assignedElements();
    this.syncPocket(items);
    const last = items.length - 1;
    this.contentSlot.style.setProperty("--last-rank", String(Math.max(0, Math.min(last, 7))));
  };

  private syncSlots = () => {
    const trigger = this.triggerSlot.assignedElements()[0] as
      | HTMLElement
      | undefined;
    if (trigger !== this.trigger)
      this.trigger?.removeAttribute("aria-expanded");
    this.trigger = trigger;
    this.trigger?.setAttribute("aria-expanded", String(this.open));
  };

  private syncPocket(items = this.contentSlot.assignedElements()) {
    const folded = this.isConnected && this.hasAttribute("stacked") && !this.open;
    const next = new Set(folded ? items.filter(item => item.localName === "mui-button") : []);
    for (const item of new Set([...this.pocketed, ...next])) {
      // A different reveal may already own a moved button.
      if (item.parentElement !== this && item.parentElement?.localName === "mui-reveal" &&
          item.slot === "content" && item.parentElement.matches("[stacked]:not([open])")) continue;
      if (item.classList.toggle("mui-reveal-pocketed", next.has(item)) === this.pocketed.has(item)) continue;
      (item as HTMLElement & { refreshGlass?: () => void }).refreshGlass?.();
    }
    this.pocketed = next;
  }

  private syncOpen() {
    this.syncPocket();
    this.trigger?.setAttribute("aria-expanded", String(this.open));
    this.contentSlot.inert = !this.open;
    this.listeners?.abort();
    if (!this.open) return;
    this.listeners = new AbortController();
    const options = { capture: true, signal: this.listeners.signal };
    const outside = (event: Event) => {
      if (!event.composedPath().includes(this)) this.open = false;
    };
    this.ownerDocument.addEventListener("pointerdown", outside, options);
    this.ownerDocument.addEventListener("focusin", outside, options);
    // A pointer-only hover may leave keyboard focus elsewhere.
    this.ownerDocument.addEventListener(
      "keydown",
      (event) => {
        if (
          event.key === "Escape" &&
          !event.defaultPrevented &&
          this.activation === "hover"
        )
          this.open = false;
      },
      { signal: this.listeners.signal },
    );
  }

  private closeAndFocus() {
    this.open = false;
    this.restoring = true;
    this.trigger?.focus({ preventScroll: true });
    this.restoring = false;
  }
}

if (!customElements.get("mui-reveal")) {
  CSS.registerProperty?.({
    name: "--mui-reveal-position",
    syntax: "<number>",
    inherits: false,
    initialValue: "-0.5",
  });
  customElements.define("mui-reveal", MuiReveal);
}
