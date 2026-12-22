import surfaceFinishes from "../../../public/css/mui-finishes.css?raw";
import { glassRim } from "../../utils/button-finishes/finishes";
import type { GlassController } from "../../utils/button-finishes/glass";

export const stackFinishes = /* css */ `
  ${surfaceFinishes}
  :host([finish="glass"]) {
    position: relative;
    isolation: isolate;
  }
  /* Use the button's own icon detection. Restrict the default to direct
     children so nested controls and authored shapes keep their own radii. */
  :host([finish="glass"]:is([data-mui-radius="400"], [data-mui-radius="500"], [data-mui-radius="600"]))
    ::slotted(mui-button[icon-only]:not([shape], [variant="unstyled"])) {
    --action-radius-x-small: 50%;
    --action-radius-small: 50%;
    --action-radius-medium: 50%;
    --action-radius-large: 50%;
  }
  :host([finish="glass"])::before {
    color: var(--mui-glass-ink);
    border-color: var(--mui-glass-face);
  }
  @media not (forced-colors: active) {
    @supports (mask-composite: exclude) {
      :host([finish="glass"]:not(.glass-ready,[glass-depth="inset"]))::before {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        pointer-events: none;
        --glass-reflection: 22%;
        ${glassRim}
      }
    }
    :host([finish="glass"].glass-ready) {
      background: transparent;
      box-shadow: none;
      -webkit-backdrop-filter: none;
      backdrop-filter: none;
    }
  }
  canvas.lens { position: absolute; pointer-events: none; z-index: -1; }
  :host(:not(.glass-ready)) canvas.lens { display: none; }
  @media (forced-colors: active) { canvas.lens { display: none; } }
`;

/** Share a single lens across all slotted children, regardless of layout. */
export abstract class GlassStack extends HTMLElement {
  private backdrop: HTMLCanvasElement | null = null;
  private glass?: GlassController;

  get glassBackdrop() { return this.backdrop; }
  set glassBackdrop(canvas: HTMLCanvasElement | null) {
    if (this.backdrop !== canvas) this.stopGlass();
    this.backdrop = canvas;
    this.refreshGlass();
  }

  refreshGlass() {
    const canvas = this.backdrop;
    if (!canvas || !this.isConnected || this.getAttribute("finish") !== "glass") {
      this.stopGlass();
      return;
    }
    if (!this.shadowRoot?.querySelector("slot")) return;
    if (this.glass) return this.glass.update();
    void import("../../utils/button-finishes/glass").then(({ mountGlass }) => {
      if (this.glass || !this.isConnected || this.backdrop !== canvas || this.getAttribute("finish") !== "glass") return;
      this.glass = mountGlass(this, this, canvas);
    });
  }

  disconnectedCallback() { this.stopGlass(); }

  private stopGlass() {
    this.glass?.dispose();
    this.glass = undefined;
  }
}
