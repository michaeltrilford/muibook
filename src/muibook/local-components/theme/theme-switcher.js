import { savedBrand } from "./brand.js";

class ThemeSwitcher extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    // Define brand capabilities
    this.brandCapabilities = {
      mui: { theme: true },
      jal: { theme: true },
      ana: { theme: true },
      sensei: { theme: true },
      paperclip: { theme: true },
    };

    // Define font links per brand
    this.brandFontLinks = {
      jal: [
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
          crossOrigin: "anonymous",
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,700;1,700&family=Noto+Sans+JP:wght@100..900&display=swap",
        },
      ],
      sensei: [
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
          crossOrigin: "anonymous",
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@400&family=Aleo:ital,wght@0,100..900;1,100..900&family=Open+Sans:ital,wght@0,600;1,600&family=Sansita+Swashed:wght@300..900&display=swap",
        },
      ],
      paperclip: [
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
          crossOrigin: "anonymous",
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,100..900;1,100..900&family=Golos+Text:wght@400..900&family=Space+Mono:ital,wght@0,400;0,700;1,400;1,700&display=swap",
        },
      ],
    };
  }

  refreshBrand = () => {
    if (savedBrand) this.brandCapabilities.custom = { theme: true };
    this.render();
    this.setupListeners();
    this.applySettings();
  };

  connectedCallback() {
    window.addEventListener("muibook-brand-applied", this.refreshBrand);
    this.refreshBrand();
  }

  disconnectedCallback() {
    window.removeEventListener("muibook-brand-applied", this.refreshBrand);
  }

  render() {
    this.shadowRoot.innerHTML = /*html*/ `
      <style>
        :host {display: block;}
        .grid {gap: var(--space-000);}
        .vh {
          position: absolute;
          width: 1px;
          height: 1px;
          margin: -1px;
          padding: 0;
          overflow: hidden;
          clip: rect(0 0 0 0);
          white-space: nowrap;
          border: 0;
        }
        mui-select {
          --input-background: var(--app-navbar-surface-100);
        }
        
      </style>
      <mui-grid class="grid" col="1fr" space="var(--space-100)">
        <mui-select
          size="small"
          id="brand-switcher" 
          label="Brand"
          hide-label
          options='[
            {"value": "mui", "label": "Mui"},
            {"value": "paperclip", "label": "Paperclip"},
            {"value": "sensei", "label": "Sensei"},
            {"value": "jal", "label": "JAL"},
            {"value": "ana", "label": "ANA"}
            ${savedBrand ? ',{"value":"custom","label":"Custom"}' : ""}
          ]'>
        </mui-select>
      </mui-grid>
    `;
  }

  setupListeners() {
    const brandSwitcher = this.shadowRoot.getElementById("brand-switcher");

    brandSwitcher.addEventListener("change", (e) => {
      const val = e.detail.value;
      localStorage.setItem("brand", val);
      document.documentElement.setAttribute("data-brand", val);
      // Update theme switchers based on brand capabilities
      this.updateSwitchers(val);
    });
  }

  applySettings() {
    const storedBrand = localStorage.getItem("brand") || "mui";
    const normalizedBrand = storedBrand === "paperclip-punks" ? "paperclip" : storedBrand;
    const brand = this.brandCapabilities[normalizedBrand] ? normalizedBrand : "mui";
    if (brand !== storedBrand) localStorage.setItem("brand", brand);
    document.documentElement.setAttribute("data-brand", brand);

    const brandSwitcher = this.shadowRoot.getElementById("brand-switcher");
    if (brandSwitcher) {
      brandSwitcher.setAttribute("value", brand);
    }

    this.updateSwitchers(brand);
  }

  updateSwitchers(brand) {
    const capabilities = this.brandCapabilities[brand] || {
      theme: true,
    };

    this.removeFontLinks();
    this.injectFontLinksForBrand(brand);

    // Dispatch event to inform dark-mode-toggle about theme capability
    this.dispatchEvent(
      new CustomEvent("brand-theme-capability", {
        detail: { themeEnabled: capabilities.theme },
        bubbles: true,
        composed: true,
      }),
    );
  }

  injectFontLinksForBrand(brand) {
    const links = this.brandFontLinks[brand];
    if (!links) return;

    const alreadyInjected = links.some((link) => document.head.querySelector(`link[href="${link.href}"]`));
    if (alreadyInjected) return;

    links.forEach(({ rel, href, crossOrigin }) => {
      const linkEl = document.createElement("link");
      linkEl.rel = rel;
      linkEl.href = href;
      if (crossOrigin) linkEl.crossOrigin = crossOrigin;
      document.head.appendChild(linkEl);
    });
  }

  removeFontLinks() {
    Object.values(this.brandFontLinks)
      .flat()
      .forEach(({ href }) => {
        const link = document.head.querySelector(`link[href="${href}"]`);
        if (link) document.head.removeChild(link);
      });
  }
}

customElements.define("theme-switcher", ThemeSwitcher);
