import { getComponentDocs } from "../../../utils/story-data";

class storyChipInput extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  async connectedCallback() {
    const data = await getComponentDocs("ChipInput");
    const storyItems = data?.stories?.items;
    if (!storyItems?.length) {
      this.shadowRoot.innerHTML = `<story-metadata-empty component="Chip Input"></story-metadata-empty>`;
      return;
    }
    const styles = /*css*/ `
      :host { display: block; }
      .comparison {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: var(--space-300);
        align-items: start;
      }
      .examples { container-type: inline-size; }
      @container (width < 64rem) {
        .comparison { grid-template-columns: minmax(0, 1fr); }
      }
    `;

    const placements = ["before", "after"];
    const topics = '[{"value":"Design","color":"purple"},{"value":"Mobile","color":"blue"},{"value":"Web","color":"orange"}]';
    const files = '["PDF","JPG","PNG","SVG"]';
    const assets = '[{"value":"vid_1","label":"Video","type":"media"},{"value":"img_1","label":"Image","type":"media"},{"value":"doc_1","label":"Docs","type":"resource"}]';

    const sizes = ["x-small", "small", "medium", "large"];
    const sizeLabel = (size) => size === "x-small" ? "X-Small" : size[0].toUpperCase() + size.slice(1);
    const projectTags = (size, disabled = false) => /*html*/ `
        <mui-chip-input
          label="${disabled ? "Project tags" : "Tags"} · ${sizeLabel(size)}"
          size="${size}"
          item-style="status"
          placeholder="Add tag"
          options='${topics}'
          value='["Design","Mobile"]'${disabled ? "\n          disabled" : ""}
        ></mui-chip-input>`;

    const examples = {
      "status-tags": placements.map((placement) => /*html*/ `
        <mui-chip-input
          label="Project tags · ${placement === "before" ? "Before" : "After"}"
          item-style="status"
          placement="${placement}"
          size="x-small"
          placeholder="Add tag"
          options='${topics}'
          value='["Design","Mobile"]'
          allow-custom
        ></mui-chip-input>`),
      default: placements.map((placement) => /*html*/ `
        <mui-chip-input
          label="File types · ${placement === "before" ? "Before" : "After"}"
          item-style="chip"
          placement="${placement}"
          size="x-small"
          placeholder="Filter"
          options='${files}'
          value='["PDF","JPG"]'
        ></mui-chip-input>`),
      "allow-custom": [/*html*/ `
        <mui-chip-input
          label="Topics"
          item-style="status"
          placeholder="Add topic"
          options='["Design","Accessibility","Performance"]'
          allow-custom
        ></mui-chip-input>`],
      "breakpoint-layout": placements.map((placement) => /*html*/ `
        <mui-chip-input
          label="${placement === "before" ? "Before" : "After"} · 900 px"
          placement="${placement}"
          breakpoint="900"
          options='["Video","Image","Audio","Docs","Tutorial"]'
          value='["Image","Docs","Audio"]'
        ></mui-chip-input>`),
      "object-data": [/*html*/ `
        <mui-chip-input
          label="Assets"
          item-style="status"
          options='${assets}'
          value='["img_1","doc_1"]'
        ></mui-chip-input>`],
      sizes: sizes.flatMap((size) => [
        projectTags(size),
        /*html*/ `
        <mui-chip-input
          label="Chips · ${sizeLabel(size)}"
          size="${size}"
          placeholder="Filter"
          options='${files}'
          value='["PDF"]'
        ></mui-chip-input>`,
      ]),
      disabled: sizes.map((size) => projectTags(size, true)),
    };

    // Keep the copyable markup identical to the controls in each example.
    const stories = storyItems.map(({ key, title, description, list }) => {
      const fields = examples[key].join("\n").trim();
      const code = fields.replace(/\n {8}/g, "\n").replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll("\n", "<br />").replaceAll("  ", "&nbsp;&nbsp;");
      const body = key === "sizes" || key === "disabled"
        ? `<div slot="body" class="examples"><div class="comparison">${fields}</div></div>`
        : `<mui-v-stack slot="body" space="var(--space-200)">${fields}</mui-v-stack>`;
      return /*html*/ `
        <story-card id="${key}" title="${title}" description="${description}" usage="${list.join("|||")}">
          ${body}
          <story-code-block slot="footer" scrollable>${code}</story-code-block>
        </story-card>
      `;
    }).join("");

    this.shadowRoot.innerHTML = /*html*/ `
      <style>${styles}</style>

      <story-template
        title="${data?.title || "Chip Input"}"
        description="${data?.description || ""}"
        github="${(data?.github || []).join("|||")}"
        figma="${(data?.figma || []).join("|||")}"
        guides="${(data?.guides || []).join("|||")}"
        storybook="${(data?.storybook || []).join("|||")}"
        accessibility="${(data?.accessibility?.engineerList || []).join("|||")}"

        imports='["@muibook/components/mui-chip-input"]'>
        <story-quicklinks slot="message" heading="Quicklinks" links="${storyItems.map((story) => `${story.key}::${story.title}`).join("|||")}"></story-quicklinks>
        <story-api-types tag="mui-chip-input" title="Chip Input"></story-api-types>
        ${stories}
      </story-template>
    `;
  }
}

customElements.define("story-chip-input", storyChipInput);
