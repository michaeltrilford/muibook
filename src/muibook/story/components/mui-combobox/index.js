import { getComponentDocs } from "../../../utils/story-data";

const examples = {
  simple: {
    label: "Team",
    placeholder: "Find a team",
    options: ["Design", "Engineering", "Finance", "Marketing", "Operations", "Support"],
    selected: ["Design", "Engineering"],
    itemStyle: "chip",
  },
  rich: {
    label: "Reviewer",
    placeholder: "Find a reviewer",
    options: [
      { value: "ak", label: "Ava Kim", description: "Product designer", detail: "Auckland", color: "purple" },
      { value: "jl", label: "James Lee", description: "Design engineer", detail: "Melbourne", color: "blue" },
      { value: "mt", label: "Mara Taylor", description: "Research lead", detail: "Auckland", color: "teal" },
      { value: "rs", label: "Ravi Singh", description: "Product manager", detail: "Sydney", color: "orange" },
    ],
    selected: ["ak", "jl"],
  },
  gst: {
    label: "GST code",
    placeholder: "Find a tax type or code",
    columns: [
      { key: "value", label: "Code" },
      { key: "label", label: "Tax type" },
      { key: "rate", label: "Rate", align: "end" },
    ],
    options: [
      { value: "GST01", label: "GST on Income", rate: "15%", color: "blue" },
      { value: "GST02", label: "GST on Expenses", rate: "15%", color: "purple" },
      { value: "GST03", label: "Zero-rated", rate: "0%", color: "teal" },
      { value: "GST04", label: "Exempt", rate: "—" },
    ],
    selected: ["GST01", "GST02"],
  },
};

function field(example, multiple) {
  const { label, placeholder, columns, options, selected, itemStyle } = example;
  const attributes = [
    `label="${label} · ${multiple ? "Multiple" : "Single"}"`,
    `placeholder="${multiple ? "Add another" : placeholder}"`,
    ...(multiple ? ["multiple", `value='${JSON.stringify(selected)}'`] : []),
    ...(multiple && itemStyle ? [`item-style="${itemStyle}"`] : []),
    ...(columns ? [`columns='${JSON.stringify(columns)}'`] : []),
    `options='[\n    ${options.map(item => JSON.stringify(item)).join(",\n    ")}\n  ]'`,
  ];
  return `<mui-combobox\n  ${attributes.join("\n  ")}\n></mui-combobox>`;
}

class StoryCombobox extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  async connectedCallback() {
    const docs = await getComponentDocs("Combobox");
    const items = docs?.stories?.items;
    if (!items?.length) {
      this.shadowRoot.innerHTML = '<story-metadata-empty component="Combobox"></story-metadata-empty>';
      return;
    }
    const cards = items.map(({ key, title, description, list }) => {
      const fields = [field(examples[key], false), field(examples[key], true)].join("\n\n");
      const code = fields.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
        .replaceAll("\n", "<br />").replaceAll("  ", "&nbsp;&nbsp;");
      return /*html*/ `
        <story-card id="${key}" title="${title}" description="${description}" usage="${list.join("|||")}">
          <div class="pair" slot="body">${fields}</div>
          <story-code-block slot="footer" scrollable>${code}</story-code-block>
        </story-card>
      `;
    }).join("");

    this.shadowRoot.innerHTML = /*html*/ `
      <style>
        :host { display: block; }
        .pair {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 32rem), 1fr));
          gap: var(--space-400);
          align-items: start;
        }
      </style>
      <story-template title="Combobox" description="${docs.description}"
        accessibility="${docs.accessibility.engineerList.join("|||")}"
        imports='["@muibook/components/mui-combobox"]'>
        <story-quicklinks slot="message" heading="Quicklinks" links="${items.map(item => item.key + "::" + item.title).join("|||")}"></story-quicklinks>
        <story-api-types tag="mui-combobox" title="Combobox"></story-api-types>
        ${cards}
      </story-template>
    `;
  }
}

customElements.define("story-combobox", StoryCombobox);
