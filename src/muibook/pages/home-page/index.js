import pkg from "../../../../package.json";

import "../../images/mui/mui-logo-mobile";
import "../../images/mui/mui-logo";
import "../../images/mui/ana-logo";
import "../../images/mui/jal-logo";
import "../../images/mui/jal-logo-mobile";
import "../../images/mui/ana-logo-mobile";
import "../../images/mui/paperclip-punks-logo";
import "../../images/mui/sensei-logo";
import Jal from "../../images/jal/bg-plane.webp";
import AnaLight from "../../images/ana/light.webp";
import AnaNight from "../../images/ana/night.webp";

class HomePage extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  static get observedAttributes() {
    return ["data-brand", "data-theme"];
  }

  attributeChangedCallback(_name, oldValue, newValue) {
    if (oldValue !== newValue) {
      this.render();
    }
  }

  connectedCallback() {
    const html = document.documentElement;
    this.setAttribute("data-brand", html.getAttribute("data-brand") || "mui");
    this.setAttribute("data-theme", html.getAttribute("data-theme") || "light");
    this.render();
  }

  getLogos() {
    // Get the brand from attribute or fallback to "mui"
    let brand = this.getAttribute("data-brand") || document.documentElement.getAttribute("data-brand") || "mui";
    if (!brand) brand = "mui";

    // Define the allowed brands and their component tags
    const LOGO_TAGS = {
      mui: "mui-logo",
      jal: "jal-logo",
      ana: "ana-logo",
      paperclip: "paperclip-punks-logo",
      sensei: "sensei-logo",
    };

    const LOGO_MOBILE_TAGS = {
      mui: "mui-logo-mobile",
      jal: "jal-logo-mobile",
      ana: "ana-logo-mobile",
      paperclip: "paperclip-punks-logo",
      sensei: "sensei-logo",
    };

    // Resolve the correct tag names, fallback to mui
    const desktopTag = LOGO_TAGS[brand] || LOGO_TAGS.mui;
    const phoneTag = LOGO_MOBILE_TAGS[brand] || LOGO_MOBILE_TAGS.mui;

    return {
      desktop: `<${desktopTag} color="var(--app-logo-color)"></${desktopTag}>`,
      tablet: `<${desktopTag} color="var(--app-logo-color)" slot="show-above" style="max-width:26rem;"></${desktopTag}>`,
      phone: `<${phoneTag} color="var(--app-logo-color)" slot="show-below"></${phoneTag}>`,
    };
  }

  getActions() {
    let brand = this.getAttribute("data-brand") || "mui";

    // Return different HTML depending on brand
    if (brand === "mui") {
      return `
      <mui-link
        href="/create-mui-app"
        variant="primary">
        Get Started
      </mui-link>
      <mui-link
        href="/npm"
        variant="secondary">
        NPM Package
      </mui-link>
    `;
    } else {
      return `
      <mui-link
        href="/create-mui-app"
        variant="primary">
        Get Started
      </mui-link>
      <mui-link
        class="link-secondary"
        href="/multi-brand-theme"
        variant="secondary">
        Theming Guide
      </mui-link>
    `;
    }
  }

  render() {
    const { desktop, tablet, phone } = this.getLogos();

    const releaseLinks = (size, weight = "regular") => `
      <mui-link size="${size}" weight="${weight}" href="/changelog">Changelog v${pkg.version}</mui-link> •
      <mui-link size="${size}" weight="${weight}" href="https://www.npmjs.com/package/@muibook/components">npm</mui-link>
    `;
    const intro = /*html*/ `
      Muibook is the MichaelUI Design System. Native Web Components with clean, composable patterns to help you write less code.
    `;

    const styles = /*css*/ `

      :host {
        display: flex;
        width: 100%;
        min-height: var(--drawer-height, 100dvh);
        align-items: stretch;
        position: relative;
        container-name: home-page;
        container-type: inline-size;
      }

      .main-content__grid {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        grid-template-rows: 1fr;
        min-height: var(--drawer-height, 100dvh);
        width: 100%;
        box-sizing: border-box;
      }

      .body-text::part(color) {
        color: var(--home-page-body-text)
      }

      main {
        display: grid;
        margin-bottom: var(--space-000);
        gap: var(--space-800);
      }

      main[slot="show-below"] {
        place-content: center;
      }

      main[slot="show-above"] {
        box-sizing: border-box;
        width: 100%;
        min-height: var(--drawer-height, 100dvh);
        grid-template-columns: repeat(12, minmax(0, 1fr));
        grid-template-rows: auto 1fr;
        gap: var(--space-400) var(--space-200);
        padding: var(--space-800);
        padding-top: calc(var(--space-800) + env(safe-area-inset-top, 0px));
        padding-bottom: calc(var(--space-800) + env(safe-area-inset-bottom, 0px));
      }

      .logo-wrapper {
        align-self: center;
        position: relative;
        margin: 0;
        display: flex;
        justify-content: center;
      }

      @container home-page (min-width: 720px) {
        :host([data-brand="jal"][data-theme="dark"]) .logo-wrapper {
          --app-logo-color: var(--app-home-logo-color);
        }

        .logo-wrapper { grid-column: 7 / 13; }

        .introduction {
          grid-column: 1 / 13;
          align-self: end;
        }

      }

      @container home-page (min-width: 1200px) {
        main[slot="show-above"] {
          gap: var(--space-800);
          padding-inline: calc(var(--space-800) * 2);
          padding-top: calc(var(--space-600) * 2 + env(safe-area-inset-top, 0px));
        }
      }

      @container home-page (min-width: 1460px) {
        .logo-wrapper { grid-column: 9 / 13; }
      }

      /* Brand + theme combinations */
      :host([data-brand="jal"]) .main-content__grid,
      :host([data-brand="ana"]) .main-content__grid {
        background-size: cover;
        background-position: center;
        background-attachment: fixed;
      }

      :host([data-brand="jal"][data-theme="light"]) .link-secondary::part(background),
      :host([data-brand="ana"][data-theme="light"]) .link-secondary::part(background) {
         background: color-mix(in oklab, var(--mui-overlay-light) 30%, transparent);
      }

      :host([data-brand="jal"][data-theme="dark"]) .link-secondary::part(background),
      :host([data-brand="ana"][data-theme="dark"]) .link-secondary::part(background) {
         background: color-mix(in oklab, var(--black) 30%, transparent);
      }

      /* Brand logo layouts */
      @container home-page (min-width: 720px) {
        :host([data-brand="jal"]) .logo-wrapper { grid-column: 9 / 13; }

        :host([data-brand="ana"]) .logo-wrapper { grid-column: 8 / 13; }

        :host([data-brand="paperclip"]) .logo-wrapper { grid-column: 6 / 13; }

        :host([data-brand="sensei"]) .logo-wrapper { grid-column: 6 / 13; }

      }


      @container home-page (min-width: 1040px) {
        :host([data-brand="jal"]) main,
        :host([data-brand="ana"]) main,
        :host([data-brand="paperclip"]) main,
        :host([data-brand="sensei"]) main {
          column-gap: var(--space-800);
          row-gap: var(--space-800);
        }
      }

      @container home-page (min-width: 1200px) {
        :host([data-brand="jal"]) .logo-wrapper {
          grid-column: 10 / 13;
        }
        :host([data-brand="ana"]) .logo-wrapper {
          grid-column: 9 / 13;
        }
        :host([data-brand="paperclip"]) .logo-wrapper {
          grid-column: 7 / 13;
        }
        :host([data-brand="sensei"]) .logo-wrapper {
          grid-column: 7 / 13;
        }

      }

      /* Brand logo layouts - GRID END */

      :host([data-brand="jal"][data-theme="light"]) .main-content__grid {
        background-image:
          linear-gradient(to top, color-mix(in oklab, var(--mui-overlay-light) 70%, transparent) 0%, color-mix(in oklab, var(--mui-overlay-light) 70%, transparent) 100%),
          url(${Jal});
      }
      :host([data-brand="jal"][data-theme="dark"]) .main-content__grid {
        background-image:
          linear-gradient(to top, color-mix(in oklab, var(--black) 70%, transparent) 0%, color-mix(in oklab, var(--black) 70%, transparent) 100%),
          url(${Jal});
      }
      :host([data-brand="ana"][data-theme="light"]) .main-content__grid {
        background-image:
          linear-gradient(to top, color-mix(in oklab, var(--mui-overlay-light) 50%, transparent) 0%, color-mix(in oklab, var(--mui-overlay-light) 50%, transparent) 100%),
          url(${AnaLight});
      }
      :host([data-brand="ana"][data-theme="dark"]) .main-content__grid {
        background-image:
          linear-gradient(to top, color-mix(in oklab, var(--black) 80%, transparent) 0%, color-mix(in oklab, var(--black) 80%, transparent) 100%),
          url(${AnaNight});
      }

      @container home-page (min-width: 720px) {
        :host([data-brand="jal"][data-theme="light"]) .main-content__grid {
          background-image:
            linear-gradient(to top, color-mix(in oklab, var(--mui-overlay-light) 80%, transparent) 0%, transparent 40%),
            url(${Jal});
        }
        :host([data-brand="jal"][data-theme="dark"]) .main-content__grid {
          background-image:
            linear-gradient(to top, color-mix(in oklab, var(--black) 90%, transparent) 0%, transparent 40%),
            url(${Jal});
        }
        :host([data-brand="ana"][data-theme="light"]) .main-content__grid {
          background-image:
            linear-gradient(45deg, color-mix(in oklab, var(--mui-overlay-light) 60%, transparent) 0%, color-mix(in oklab, var(--mui-overlay-light) 80%, transparent) 100%),
            url(${AnaLight});
        }
        :host([data-brand="ana"][data-theme="dark"]) .main-content__grid {
          background-image:
            linear-gradient(45deg, color-mix(in oklab, var(--black) 50%, transparent) 0%, transparent 100%),
            url(${AnaNight});
        }
      }

      .intro-outer {
        display: flex;
        justify-content: end;
      }

      @container home-page (min-width: 1200px) {
        .intro-outer {
          display: block;
        }
      }

    `;

    const actions = this.getActions();

    this.shadowRoot.innerHTML = /*html*/ `
      <style>${styles}</style>

        <mui-responsive variant="container" breakpoint="719" class="main-content__grid">

          <!-- Main content above -->
          <main slot="show-above">

            <div class="logo-wrapper">
              ${desktop}
            </div>
            <div class="introduction">
              <mui-responsive variant="container" observe=".main-content__grid" breakpoint-high="1460" breakpoint-low="1200">
                <mui-grid col="1fr auto" aligny="center" slot="show-above">
                  <mui-body style="max-width: 75ch;" size="large" weight="bold">
                    ${intro}${releaseLinks("large")}
                  </mui-body>
                  <mui-h-stack space="var(--space-300)">
                    ${actions}
                  </mui-h-stack>
                </mui-grid>
                <mui-grid slot="show-middle" col="1fr" aligny="end" alignx="end" space="var(--space-600)">
                  <mui-body size="medium" weight="bold" style="text-align: right; max-width: 70ch;">
                    ${intro}${releaseLinks("medium")}
                  </mui-body>
                  <mui-h-stack space="var(--space-300)">
                    ${actions}
                  </mui-h-stack>
                </mui-grid>
                <mui-grid slot="show-below" col="1fr" aligny="end" alignx="end" space="var(--space-600)">
                  <mui-body size="small" weight="bold" style="text-align: right; max-width: 60ch;">
                    ${intro}${releaseLinks("small")}
                  </mui-body>
                  <mui-h-stack space="var(--space-300)">
                    ${actions}
                  </mui-h-stack>
                </mui-grid>
              </mui-responsive>
            </div>

          </main>

          <!-- Main content below -->
          <main slot="show-below">
            <mui-v-stack space="var(--space-600)" style="text-align: center;" alignX="center">
              <div class="logo-wrapper">
                <mui-responsive variant="container" observe="parent" breakpoint="420">
                  ${phone}
                  ${tablet}
                </mui-responsive>
              </div>
              <mui-v-stack space="var(--space-500)" style="max-width: 31rem; padding-left: var(--space-300); padding-right: var(--space-300);">
                <mui-body size="small" weight="bold">
                  ${intro}${releaseLinks("small", "bold")}
                </mui-body>
              </mui-v-stack>

              <mui-responsive variant="container" observe=".main-content__grid" breakpoint="420">
              <mui-h-stack slot="show-above" space="var(--space-300)">
                ${actions}
              </mui-h-stack>
                <mui-v-stack slot="show-below" space="var(--space-300)">
                ${actions}
              </mui-v-stack>
              </mui-responsive>

            </mui-v-stack>
          </main>

        </mui-responsive>
      </div>

    `;
  }

  connectedCallback() {
    this.render();
  }
}

customElements.define("home-page", HomePage);
