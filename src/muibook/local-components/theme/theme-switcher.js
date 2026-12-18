import { applyBrand, brandOptions, currentBrand, endBrandPreview, savedBrand } from "./brand.js";
import { isCurrentRoute, navigateToRoute } from "../../utils/routes.js";

class ThemeSwitcher extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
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
    const brand = document.documentElement.dataset.brand;
    if (brand === "custom") this.renderPreview();
    else this.renderSelect(brand);
    this.updateSwitchers(brand);
  };

  connectedCallback() {
    document.documentElement.dataset.brand = currentBrand();
    window.addEventListener("muibook-brand-applied", this.refreshBrand);
    this.refreshBrand();
  }

  disconnectedCallback() {
    window.removeEventListener("muibook-brand-applied", this.refreshBrand);
  }

  renderPreview() {
    const root = this.shadowRoot;
    root.innerHTML = /*html*/ `
      <style>
        :host { display: block; min-width: 0; }
        .preview {
          box-sizing: border-box;
          display: flex;
          align-items: center;
          min-height: var(--action-size-small);
          padding-inline-end: var(--space-050);
          border: var(--border-thin);
          border-color: var(--form-default-border-color);
          border-radius: var(--form-radius-small);
          background: var(--app-navbar-surface-100);
          color: var(--form-default-text-color);
        }
        .preview:hover { border-color: var(--form-default-border-color-hover); }
        a {
          flex: 1;
          min-width: 0;
          align-self: stretch;
          display: flex;
          align-items: center;
          gap: var(--space-200);
          padding-inline: var(--space-200) var(--space-100);
          border-radius: inherit;
          color: inherit;
          font: var(--text-font-size-s) / var(--text-line-height-s) var(--font-family);
          text-decoration: none;
        }
        a::before {
          content: "";
          flex: none;
          width: var(--space-300);
          height: var(--space-300);
          border-radius: 50%;
          background: var(--brand-colour-1);
          box-shadow: 0 0 0 var(--stroke-size-100) var(--form-default-border-color);
        }
        a:hover { text-decoration: underline; }
        a:focus-visible {
          outline: var(--stroke-size-200) solid var(--outline-color);
          outline-offset: calc(-1 * var(--stroke-size-200));
        }
        span { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      </style>
      <div class="preview" role="group" aria-label="Theme preview">
        <a href="/theme-builder"><span></span></a>
        <mui-hint size="small" placement="bottom" disable-on-touch>
          <mui-button slot="trigger" size="x-small" variant="tertiary" icon-only aria-label="End theme preview">
            <mui-icon-close size="x-small"></mui-icon-close>
          </mui-button>
          End theme preview
        </mui-hint>
      </div>
    `;
    const edit = root.querySelector("a");
    const name = savedBrand.brand?.trim() || "My brand";
    edit.querySelector("span").textContent = name;
    edit.title = `Edit ${name} in Theme Builder`;
    edit.setAttribute("aria-label", edit.title);
    edit.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      // Reopening the current route would discard any unpreviewed edits.
      if (!isCurrentRoute(edit.pathname)) navigateToRoute(edit.pathname);
      else window.scrollTo(0, 0);
      this.dispatchEvent(new CustomEvent("app-navbar-link-activate", { bubbles: true, composed: true }));
    });
    root.querySelector("mui-button").addEventListener("click", () => {
      endBrandPreview();
      // The select renders its native control asynchronously.
      requestAnimationFrame(() => root.getElementById("brand-switcher")?.focus());
    });
  }

  renderSelect(brand) {
    // Older custom brands can be saved without being active.
    const options = savedBrand ? [...brandOptions, { value: "custom", label: "Custom" }] : brandOptions;
    this.shadowRoot.innerHTML = /*html*/ `
      <style>
        :host { display: block; min-width: 0; }
        mui-select { --input-background: var(--app-navbar-surface-100); }
      </style>
      <mui-select
        size="small"
        id="brand-switcher"
        label="Brand"
        hide-label
        value="${brand}"
        options='${JSON.stringify(options)}'>
      </mui-select>
    `;
    this.shadowRoot.getElementById("brand-switcher").addEventListener("change", event => {
      const value = event.detail.value;
      if (value === "custom") return applyBrand(savedBrand);
      localStorage.setItem("brand", value);
      document.documentElement.dataset.brand = value;
      this.updateSwitchers(value);
    });
  }

  updateSwitchers(brand) {
    this.removeFontLinks();
    this.injectFontLinksForBrand(brand);

    // Dispatch event to inform dark-mode-toggle about theme capability
    this.dispatchEvent(
      new CustomEvent("brand-theme-capability", {
        detail: { themeEnabled: true },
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
