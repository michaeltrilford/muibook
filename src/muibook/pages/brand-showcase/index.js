import "../../images/mui/mui-logo";
import "../../images/mui/ana-logo";
import "../../images/mui/jal-logo";
import "../../images/mui/sensei-logo";
import "../../images/mui/paperclip-punks-logo";
import { previewCSS } from "../../story/tokens/preview-themes.js";
import colourFunction from "../../story/tokens/colour-preview.css?raw";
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
      <style>${colourFunction}\n${previewCSS}\n${styles}\n${printStyles}</style>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Aleo:wght@400;700&family=Archivo:wght@400;700;900&family=Montserrat:wght@700&family=Noto+Sans+JP:wght@400;700&family=Space+Mono:wght@400;700&display=swap">
      <story-template title="Brand showcase" description="Five ways to use Muibook. Pick a brand and try its components in light or dark mode." x-large>
        <section class="gallery">
          <nav aria-label="Brand previews">
            ${brands.map(({id, name, title}) => {
              const logo = id === "paperclip" ? "paperclip-punks-logo" : id + "-logo";
              return `<button data-id="${id}" aria-label="${name} · ${title}" aria-controls="story">
                <span class="art" aria-hidden="true"><${logo} color="currentColor"></${logo}></span>
                <span class="caption">${name}</span>
              </button>`;
            }).join("")}
          </nav>
          <header class="toolbar">
            <mui-heading level="2" size="4" aria-live="polite"></mui-heading>
            <mui-button id="mode" variant="tertiary" size="small" icon-only
              aria-label="Dark preview mode" aria-pressed="false">
              <mui-icon-toggle size="small" rotate>
                <mui-icon-sun slot="start"></mui-icon-sun>
                <mui-icon-moon slot="end"></mui-icon-moon>
              </mui-icon-toggle>
            </mui-button>
          </header>
          <figure id="story"></figure>
        </section>
      </story-template>`;
    const scene = root.querySelector("figure");
    const mode = root.getElementById("mode");
    const choices = root.querySelectorAll("nav button");
    const setMode = dark => {
      scene.dataset.theme = dark ? "dark" : "light";
      mode.querySelector("mui-icon-toggle").toggleAttribute("toggle", dark);
      mode.setAttribute("aria-pressed", String(dark));
    };
    const show = brand => {
      choices.forEach(button => button.setAttribute("aria-pressed", button.dataset.id === brand.id));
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
