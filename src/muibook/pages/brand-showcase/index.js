import { figmaPages } from "../../utils/figma.js";
import "../../images/mui/mui-logo";
import "../../images/mui/ana-logo";
import "../../images/mui/jal-logo";
import "../../images/mui/sensei-logo";
import "../../images/mui/paperclip-punks-logo";
import { previewCSS } from "../../story/tokens/preview-themes.js";
import { fallbackCSS } from "../../css/storefront-colours.js";
import styles from "./showcase.css?inline";
import printStyles from "./paperclip.css?inline";
import { printProof } from "./paperclip.js";
import { componentBuilder, boardingPass, destinations, vocabulary } from "./stories.js";

const brands = [
  { id: "mui", name: "Mui", title: "Component builder", render: componentBuilder },
  { id: "jal", name: "JAL", title: "Boarding pass", render: boardingPass },
  { id: "ana", name: "ANA", title: "Island guide", render: destinations },
  { id: "sensei", name: "Sensei", title: "Nature words", render: vocabulary },
  { id: "paperclip", name: "Paperclip Punks", title: "Print proof", render: printProof },
];

class BrandShowcase extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    const root = this.shadowRoot;
    root.innerHTML = `
      <style>${previewCSS}\n${fallbackCSS(styles)}\n${printStyles}</style>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Aleo:wght@400;700&family=Archivo:wght@400;700;900&family=Montserrat:wght@700&family=Noto+Sans+JP:wght@400;700&family=Space+Mono:wght@400;700&display=swap">
      <story-template title="Brand showcase" description="Five ways to use Muibook. Pick a brand and try its components in light or dark mode." figma="${figmaPages.themes}" x-large>
        <section class="gallery">
          <nav aria-label="Brand previews">
            <mui-grid col="repeat(var(--brands), minmax(0,1fr))" space="clamp(6px,1.2cqw,20px)">
              ${brands.map(({id, name, title}) => {
                const logo = id === "paperclip" ? "paperclip-punks-logo" : id + "-logo";
                return `<mui-button variant="tertiary" data-id="${id}" aria-controls="story">
                  <span class="art" aria-hidden="true"><${logo} color="currentColor"></${logo}></span>
                  <mui-body class="caption" size="small" weight="bold">${name}</mui-body>
                  <span class="visually-hidden">${title}</span>
                </mui-button>`;
              }).join("")}
            </mui-grid>
          </nav>
          <mui-h-stack class="toolbar" alignx="space-between" aligny="center" wrap space="var(--space-300)">
            <mui-heading level="2" size="4" aria-live="polite"></mui-heading>
            <mui-button id="mode" variant="tertiary" size="small" icon-only
              aria-label="Dark preview mode" aria-pressed="false">
              <mui-icon-toggle size="small" rotate>
                <mui-icon-sun slot="start"></mui-icon-sun>
                <mui-icon-moon slot="end"></mui-icon-moon>
              </mui-icon-toggle>
            </mui-button>
          </mui-h-stack>
          <figure id="story"></figure>
        </section>
      </story-template>`;
    const scene = root.querySelector("figure");
    const mode = root.getElementById("mode");
    const choices = root.querySelectorAll("nav mui-button");
    const setMode = dark => {
      scene.dataset.theme = dark ? "dark" : "light";
      mode.querySelector("mui-icon-toggle").toggleAttribute("toggle", dark);
      mode.setAttribute("aria-pressed", String(dark));
    };
    const show = brand => {
      choices.forEach((button, i) => {
        const selected = button.dataset.id === brand.id;
        button.setAttribute("aria-pressed", String(selected));
        button.querySelector(".visually-hidden").textContent = brands[i].title + (selected ? ", selected" : "");
      });
      const label = brand.name + " · " + brand.title;
      root.querySelector(".toolbar mui-heading").textContent = label;
      scene.setAttribute("aria-label", label);
      scene.dataset.brand = brand.id;
      brand.render(scene);
    };
    const save = () => history.replaceState(history.state, "", "#" + scene.dataset.brand + "-" + scene.dataset.theme);
    mode.onclick = () => {
      setMode(scene.dataset.theme !== "dark");
      save();
    };
    choices.forEach((button, i) => {
      button.onclick = () => {
        if (scene.dataset.brand === button.dataset.id) return;
        show(brands[i]);
        save();
      };
    });
    this.syncLocation = () => {
      const [id, theme] = location.hash.slice(1).split("-");
      const current = document.documentElement.dataset;
      const brand = brands.find(b => b.id === (id || current.brand)) || brands[0];
      setMode((theme || current.theme) === "dark");
      if (brand.id !== scene.dataset.brand) show(brand);
    };
    this.syncLocation();
    window.addEventListener("hashchange", this.syncLocation);
  }

  disconnectedCallback() {
    window.removeEventListener("hashchange", this.syncLocation);
  }
}

customElements.define("brand-showcase", BrandShowcase);
