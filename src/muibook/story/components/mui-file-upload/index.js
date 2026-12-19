import { getComponentDocs } from "../../../utils/story-data";
import sampleImage from "../../../images/card/image-220.png";

import { simulateUploads } from "./simulation";
import simulation from "./simulation.js?raw";

const examples = {
  default: '<mui-file-upload accepted-file-types="image/*,.pdf" current-file-name="Choose a document"></mui-file-upload>',
  dropzone: `<mui-file-upload
  variant="dropzone"
  accepted-file-types="image/*,.pdf,.txt"
  multiple
  max-files="5"
  max-file-size="10MB"
  preview
></mui-file-upload>`,
  compact: '<mui-file-upload variant="compact" multiple preview></mui-file-upload>',
};

class StoryFileUpload extends HTMLElement {
  stopDemo;

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  disconnectedCallback() {
    this.stopDemo?.();
  }

  async connectedCallback() {
    const data = await getComponentDocs("FileUpload");
    if (!this.isConnected) return;
    const stories = data?.stories?.items;
    if (!stories?.length) {
      this.shadowRoot.innerHTML = '<story-metadata-empty component="File Upload"></story-metadata-empty>';
      return;
    }
    this.shadowRoot.innerHTML = /*html*/ `
      <style>
        :host { display: block; }
        .actions { display: flex; gap: var(--space-200); flex-wrap: wrap; }
      </style>
      <story-template
        title="${data.title}"
        description="${data.description}"
        github="${data.github}"
        figma="${data.figma}"
        guides="${data.guides}"
        storybook="${data.storybook}"
        accessibility="${data.accessibility.engineerList.join("|||")}"
        imports='["@muibook/components/mui-file-upload"]'>
        <story-quicklinks slot="message" heading="Quicklinks" links="${stories.map(s => `${s.key}::${s.title}`).join("|||")}"></story-quicklinks>
        <story-api-types tag="mui-file-upload" title="File Upload"></story-api-types>
        ${stories.map(({ key, title, description, list }) => `
          <story-card id="${key}" title="${title}" description="${description}" usage="${list.join("|||")}">
            <mui-v-stack slot="body" alignx="stretch" space="var(--space-400)">
              ${examples[key]}
              ${key === "dropzone" ? `
                <div class="actions">
                  <mui-button size="small" variant="secondary" id="samples">Try sample files</mui-button>
                  <mui-button size="small" variant="tertiary" id="reset">Clear files</mui-button>
                </div>` : ""}
            </mui-v-stack>
            <story-code-block slot="footer" scrollable></story-code-block>
          </story-card>`).join("")}
      </story-template>
    `;
    for (const { key } of stories) {
      const code = this.shadowRoot.querySelector(`#${key} story-code-block`);
      code.textContent = examples[key] + (key === "dropzone" ? `\n\n<script type="module">\n${simulation}\nsimulateUploads(document.querySelector('mui-file-upload[variant="dropzone"]'));\n</script>` : "");
    }
    this.setupDemo();
  }

  setupDemo() {
    const picker = this.shadowRoot.querySelector("#dropzone mui-file-upload");
    const failOnce = new WeakSet();
    this.stopDemo = simulateUploads(picker, failOnce);
    const samples = this.shadowRoot.querySelector("#samples");
    samples.addEventListener("click", async () => {
      samples.setAttribute("pending", "");
      try {
        const image = await fetch(sampleImage).then(response => response.blob());
        if (!picker.isConnected) return;
        const brief = new File(["Campaign brief\nPrepare the launch artwork."], "Campaign brief.txt", { type: "text/plain" });
        failOnce.add(brief);
        picker.addFiles([new File([image], "Artwork.png", { type: "image/png" }), brief]);
      } finally {
        samples.removeAttribute("pending");
      }
    });
    this.shadowRoot.querySelector("#reset").addEventListener("click", () => picker.reset());
  }
}

customElements.define("story-file-upload", StoryFileUpload);
