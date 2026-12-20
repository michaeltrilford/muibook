import { figmaPages } from "../../utils/figma.js";
class DesignGuidelines extends HTMLElement {
  constructor() {
    super();
    const shadowRoot = this.attachShadow({ mode: "open" });
    const styles = /*css*/ `
      :host { display: block; }
      .panel {
        padding: var(--space-600);
        border: var(--border-thin);
        border-radius: var(--radius-400);
        background: var(--surface-elevated-200);
      }
    
    `;

    shadowRoot.innerHTML = /*html*/ `
      <style>${styles}</style>
      <story-template title="Guidelines" description="Access the UX Guidelines in browser or direct within Figma." figma="${figmaPages.guidelines}" x-large>
        <page-banner-plugin></page-banner-plugin>    
        <page-banner-browser></page-banner-browser>
      </story-template>
    `;
  }
}

customElements.define("design-guidelines", DesignGuidelines);
