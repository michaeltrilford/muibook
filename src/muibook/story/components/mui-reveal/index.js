import "./playground";
import { getComponentDocs } from "../../../utils/story-data";

class StoryReveal extends HTMLElement {
  static observedAttributes = ["data-brand"];

  attributeChangedCallback() {
    this.syncBrand();
  }

  syncBrand() {
    const playground = this.shadowRoot.querySelector("story-reveal-playground");
    const brand = this.dataset.brand || "mui";
    if (playground && playground.dataset.brand !== brand) playground.dataset.brand = brand;
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  async connectedCallback() {
    const data = await getComponentDocs("Reveal");
    const items = data?.stories?.items;
    if (!items?.length) {
      this.shadowRoot.innerHTML =
        '<story-metadata-empty component="Reveal"></story-metadata-empty>';
      return;
    }

    const choices = ["Heart", "Star", "Bookmark", "Bolt"]
      .map((label) => {
        const icon = "mui-icon-" + label.toLowerCase();
        return `  <mui-button slot="content" icon-only size="small" variant="secondary" aria-label="${label}">
    <${icon} size="small"></${icon}>
  </mui-button>`;
      })
      .join("\n");
    const examples = {
      fade: `<mui-reveal placement="right">
  <mui-button slot="trigger" size="small">Delivery</mui-button>
  <mui-body slot="content" size="small">Arrives in 2–3 days</mui-body>
</mui-reveal>`,
      slide: `<mui-reveal variant="slide" placement="right" close-on-select>
  <mui-button slot="trigger" size="small">Pick</mui-button>
${choices}
</mui-reveal>`,
      fan: `<mui-reveal variant="fan" trigger-gap="8" activation="hover" close-on-select>
  <mui-button slot="trigger" size="small">Pick</mui-button>
${choices}
</mui-reveal>`,
    };
    const select = `reveal.addEventListener("reveal-select", (event) => {
  const trigger = reveal.querySelector('[slot="trigger"]');
  trigger.textContent = event.detail.item.getAttribute("aria-label");
});`;
    this.shadowRoot.innerHTML = /*html*/ `
      <style>
        .demo { display: flex; align-items: center; min-height: 64px; }
        .fan { min-height: 224px; align-items: flex-end; justify-content: center; }
      </style>
      <story-template
        title="${data.title}"
        description="${data.description}"
        github="${data.github}"
        accessibility="${data.accessibility.engineerList.join("|||")}"
        imports='["@muibook/components/mui-reveal","@muibook/components/mui-button","@muibook/components/mui-body","@muibook/components/mui-icons"]'>
        <story-quicklinks
          slot="message" heading="Quicklinks"
          links="playground::Playground|||${items.map((item) => item.key + "::" + item.title).join("|||")}"
        ></story-quicklinks>
        <story-api-types tag="mui-reveal" title="Reveal"></story-api-types>
        <story-reveal-playground id="playground"></story-reveal-playground>
        ${items
          .map(({ key, title, description, list }) => {
            const code =
              examples[key] +
              (key === "fade"
                ? ""
                : "\n\n<script>\nconst reveal = document.querySelector('mui-reveal[variant=\"" +
                  key +
                  "\"]');\n" +
                  select +
                  "\n</script>");
            return `
            <story-card id="${key}" title="${title}" description="${description}" usage="${list.join("|||")}">
              <div slot="body" class="demo ${key}">${examples[key]}</div>
              <story-code-block slot="footer" scrollable>${code.replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll("\n", "<br />")}</story-code-block>
            </story-card>`;
          })
          .join("")}
      </story-template>
    `;
    this.syncBrand();
    for (const reveal of this.shadowRoot.querySelectorAll(
      ".demo mui-reveal[close-on-select]",
    )) {
      reveal.addEventListener("reveal-select", (event) => {
        const trigger = reveal.querySelector('[slot="trigger"]');
        trigger.textContent = event.detail.item.getAttribute("aria-label");
      });
    }
  }
}

customElements.define("story-reveal", StoryReveal);
