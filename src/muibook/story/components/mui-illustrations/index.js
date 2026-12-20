import { getComponentDocs } from "../../../utils/story-data";

class StoryIllustration extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  async connectedCallback() {
    const data = await getComponentDocs("Illustrations");
    const storyItems = data?.stories?.items;
    if (!storyItems?.length) {
      this.shadowRoot.innerHTML = `<story-metadata-empty component="Illustrations"></story-metadata-empty>`;
      return;
    }
    const storyMeta = Object.fromEntries(storyItems.map((story) => [story.key, { ...story, usage: story.list.join("|||") }]));

    const groups = [
      { label: "Empty states", keys: ["trash", "empty-inbox", "no-results", "empty-folder"] },
      { label: "Communication", keys: ["mail", "sent", "chat", "no-notifications"] },
      { label: "Files and media", keys: ["empty-document", "photo", "camera", "saved"] },
      { label: "Accounts and access", keys: ["team", "profile", "locked", "key"] },
      { label: "Shopping", keys: ["shopping-bag", "cart", "gift", "no-favourites"] },
      { label: "Status", keys: ["pending", "warning", "success", "offline"] },
      { label: "Places", keys: ["home", "map", "location", "globe"] },
      { label: "Planning", keys: ["calendar", "timer", "flag", "tasks"] },
      { label: "Storage and transfers", keys: ["archive", "cloud", "download", "upload"] },
      { label: "Entertainment", keys: ["headphones", "movie", "microphone", "games"] },
      { label: "Payments and offers", keys: ["payment-card", "price-tag", "barcode", "qr-code"] },
      { label: "Progress", keys: ["chart", "trend", "star", "bolt"] },
      { label: "Collections", keys: ["no-data", "no-activity", "no-connections", "empty-box"] },
      { label: "Errors", keys: ["error", "page-not-found", "connection-lost", "broken-link"] },
      { label: "Security", keys: ["verified", "access-denied", "privacy", "fingerprint"] },
      { label: "Productivity", keys: ["notes", "projects", "reminder", "clipboard"] },
      { label: "AI and creation", keys: ["generate", "thinking", "magic", "assistant"] },
      { label: "Finance", keys: ["wallet", "savings", "transactions", "receipt"] },
      { label: "Travel", keys: ["boarding-pass", "luggage", "passport", "flight"] },
      { label: "Celebration", keys: ["trophy", "confetti", "medal", "crown"] },
      { label: "Learning", keys: ["book", "graduation", "idea", "pencil"] },
      { label: "Nature", keys: ["sun", "moon", "rain", "leaf"] },
      { label: "Help and support", keys: ["support", "feedback", "help", "announcement"] },
      { label: "Orders", keys: ["parcel", "delivery", "store", "returns"] },
    ];
    const titles = new Map(data.variants.items.map(({ key, title }) => [key, title]));
    const options = groups.map(({ label, keys }) => ({ label, value: keys[0] }));
    const galleryOptions = [{ label: "All groups", value: "all" }, ...options];
    const motionExamples = (motion, group = groups[0]) =>
      group.keys.map((key) => `<mui-illustration-${key} motion="${motion}"></mui-illustration-${key}>`).join("");

    const styles = /*css*/ `
      :host { display: block; }

      .swatch-grid::part(internal) {
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 24rem), 1fr));
      }

      .illustration-shell {
        display: grid;
        place-items: center;
        width: 100%;
        min-height: 18rem;
        padding: var(--space-500);
        box-sizing: border-box;
        border-radius: var(--radius-300);
        background: var(--surface-elevated-100);
      }

      [data-gallery-row][hidden] { display: none; }

      .motion-group {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: var(--space-300);
      }

      .illustration-shell.contrast {
        background: var(--app-illustration-background-inverse, color-mix(in oklab, var(--grey) 64.88392501%, var(--black)));
      }

      :host([data-theme="dark"]) .illustration-shell.contrast {
        background: var(--app-illustration-background-inverse, color-mix(in oklab, var(--grey) 70.18888145%, var(--white)));
      }

      .size-grid::part(internal) {
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
      }
    `;

    const stories = /*html*/ `
      <story-api-types tag="mui-illustration-trash" title="Illustrations"></story-api-types>

      <story-card id="default" title="${storyMeta["default"].title}" description="${storyMeta["default"].description}" usage="${storyMeta["default"].usage}">
        <mui-v-stack slot="body" space="var(--space-600)">
          <mui-select data-gallery-group label="Illustration group" value="all" options='${JSON.stringify(galleryOptions)}'></mui-select>
          ${groups.map(({ label, keys }) => `
            <mui-v-stack data-gallery-row="${keys[0]}" space="var(--space-300)">
              <mui-heading size="5" level="3">${label}</mui-heading>
              <mui-grid class="swatch-grid" col="repeat(auto-fit, minmax(24rem, 1fr))" space="var(--space-400)">
                ${keys.map((key) => `
                  <mui-card>
                    <mui-card-body inner-space>
                      <mui-v-stack space="var(--space-300)" alignx="center">
                        <mui-body size="small" variant="secondary">${titles.get(key)}</mui-body>
                        <div class="illustration-shell"><mui-illustration-${key}></mui-illustration-${key}></div>
                        <div class="illustration-shell contrast"><mui-illustration-${key} color="inverted"></mui-illustration-${key}></div>
                      </mui-v-stack>
                    </mui-card-body>
                  </mui-card>
                `).join("")}
              </mui-grid>
            </mui-v-stack>
          `).join("")}
        </mui-v-stack>
        <story-code-block slot="footer" scrollable>
          ${groups.flatMap(({ keys }) => keys).map((key) => `
            &lt;mui-illustration-${key}&gt;&lt;/mui-illustration-${key}&gt;<br />
            &lt;mui-illustration-${key} color="inverted"&gt;&lt;/mui-illustration-${key}&gt;
          `).join("<br />")}
        </story-code-block>
      </story-card>

      <story-card id="motion" title="${storyMeta["motion"].title}" description="${storyMeta["motion"].description}" usage="${storyMeta["motion"].usage}">
        <mui-v-stack slot="body" space="var(--space-400)">
          <mui-select data-motion-group label="Illustration group" value="${options[0].value}" options='${JSON.stringify(options)}'></mui-select>
          <mui-grid class="swatch-grid" col="repeat(auto-fit, minmax(24rem, 1fr))" space="var(--space-400)">
            ${[["none", "Static"], ["once", "Once"], ["loop", "Loop"]].map(([motion, label]) => `
              <mui-card>
                <mui-card-body size="small">
                  <mui-v-stack space="var(--space-300)" alignx="center">
                    <mui-body size="small" variant="secondary">${label}</mui-body>
                    <div class="illustration-shell motion-group" data-mode="${motion}">${motionExamples(motion)}</div>
                    ${motion === "once" ? '<mui-button data-replay-motion size="small" variant="secondary">Replay</mui-button>' : ""}
                  </mui-v-stack>
                </mui-card-body>
              </mui-card>
            `).join("")}
          </mui-grid>
        </mui-v-stack>
        <story-code-block slot="footer" scrollable>
          &lt;mui-illustration-empty-inbox motion="none"&gt;&lt;/mui-illustration-empty-inbox&gt;<br />
          &lt;mui-illustration-empty-inbox motion="once"&gt;&lt;/mui-illustration-empty-inbox&gt;<br />
          &lt;mui-illustration-empty-inbox motion="loop"&gt;&lt;/mui-illustration-empty-inbox&gt;<br /><br />
          &lt;script&gt;<br />
          &nbsp;&nbsp;document.querySelector('mui-illustration-empty-inbox[motion="once"]').restart();<br />
          &lt;/script&gt;
        </story-code-block>
      </story-card>

      <story-card id="sizes" title="${storyMeta["sizes"].title}" description="${storyMeta["sizes"].description}" usage="${storyMeta["sizes"].usage}">
        <mui-grid slot="body" class="size-grid" col="repeat(auto-fit, minmax(28rem, 1fr))" space="var(--space-400)">
          <mui-card>
            <mui-card-body inner-space>
              <mui-v-stack space="var(--space-300)" alignx="center">
                <mui-body size="small" variant="secondary">X-Small</mui-body>
                <mui-illustration-trash size="x-small"></mui-illustration-trash>
              </mui-v-stack>
            </mui-card-body>
          </mui-card>
          <mui-card>
            <mui-card-body inner-space>
              <mui-v-stack space="var(--space-300)" alignx="center">
                <mui-body size="small" variant="secondary">Small</mui-body>
                <mui-illustration-trash size="small"></mui-illustration-trash>
              </mui-v-stack>
            </mui-card-body>
          </mui-card>
          <mui-card>
            <mui-card-body inner-space>
              <mui-v-stack space="var(--space-300)" alignx="center">
                <mui-body size="small" variant="secondary">Medium</mui-body>
                <mui-illustration-trash size="medium"></mui-illustration-trash>
              </mui-v-stack>
            </mui-card-body>
          </mui-card>
          <mui-card>
            <mui-card-body inner-space>
              <mui-v-stack space="var(--space-300)" alignx="center">
                <mui-body size="small" variant="secondary">Large</mui-body>
                <mui-illustration-trash size="large"></mui-illustration-trash>
              </mui-v-stack>
            </mui-card-body>
          </mui-card>
          <mui-card>
            <mui-card-body inner-space>
              <mui-v-stack space="var(--space-300)" alignx="center">
                <mui-body size="small" variant="secondary">X-Large</mui-body>
                <mui-illustration-trash size="x-large"></mui-illustration-trash>
              </mui-v-stack>
            </mui-card-body>
          </mui-card>
        </mui-grid>
        <story-code-block slot="footer" scrollable>
          &lt;mui-illustration-trash size="x-small"&gt;&lt;/mui-illustration-trash&gt;<br />
          &lt;mui-illustration-trash size="small"&gt;&lt;/mui-illustration-trash&gt;<br />
          &lt;mui-illustration-trash size="medium"&gt;&lt;/mui-illustration-trash&gt;<br />
          &lt;mui-illustration-trash size="large"&gt;&lt;/mui-illustration-trash&gt;<br />
          &lt;mui-illustration-trash size="x-large"&gt;&lt;/mui-illustration-trash&gt;
        </story-code-block>
      </story-card>

      <story-card id="custom-color" title="${storyMeta["custom-color"].title}" description="${storyMeta["custom-color"].description}" usage="${storyMeta["custom-color"].usage}">
        <mui-grid slot="body" class="swatch-grid" col="repeat(auto-fit, minmax(28rem, 1fr))" space="var(--space-400)">
          <mui-card>
            <mui-card-body inner-space>
              <div class="illustration-shell">
                <mui-illustration-trash color="var(--mui-brand-500)"></mui-illustration-trash>
              </div>
            </mui-card-body>
          </mui-card>
          <mui-card>
            <mui-card-body inner-space>
              <div class="illustration-shell">
                <mui-illustration-trash style="--illustration-main-color-default: color-mix(in oklch, var(--green) 45%, oklch(57.27272727% 0.18363636 145)); --illustration-detail-color-default: color-mix(in srgb, var(--illustration-main-color-default) 35%, transparent);"></mui-illustration-trash>
              </div>
            </mui-card-body>
          </mui-card>
        </mui-grid>
        <story-code-block slot="footer" scrollable>
          &lt;mui-illustration-trash color="var(--mui-brand-500)"&gt;&lt;/mui-illustration-trash&gt;<br />
          &lt;mui-illustration-trash style="--illustration-main-color-default: color-mix(in oklch, var(--green) 45%, oklch(57.27272727% 0.18363636 145));"&gt;&lt;/mui-illustration-trash&gt;
        </story-code-block>
      </story-card>

      <story-card id="empty-state" title="${storyMeta["empty-state"].title}" description="${storyMeta["empty-state"].description}" usage="${storyMeta["empty-state"].usage}">
        <mui-card slot="body">
          <mui-card-body inner-space>
            <mui-v-stack space="var(--space-600)" alignx="center" style="margin-block-start: var(--space-400); margin-block-end: var(--space-500);">
              <mui-illustration-trash size="large"></mui-illustration-trash>
              <mui-v-stack space="var(--space-100)" alignx="center" style="text-wrap: balance;">
                <mui-heading size="4" level="2">Trash is empty</mui-heading>
                <mui-body size="medium" variant="secondary" style="max-width: 42ch; text-align: center;">
                  Deleted items will appear here until they are permanently removed.
                </mui-body>
              </mui-v-stack>
            </mui-v-stack>
          </mui-card-body>
        </mui-card>
        <story-code-block slot="footer" scrollable>
          &lt;mui-card&gt;<br />
          &nbsp;&nbsp;&lt;mui-card-body inner-space&gt;<br />
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-v-stack space="var(--space-400)" alignx="center"&gt;<br />
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-illustration-trash size="large"&gt;&lt;/mui-illustration-trash&gt;<br />
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-heading size="4" level="2"&gt;Trash is empty&lt;/mui-heading&gt;<br />
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-body size="medium" variant="secondary"&gt;Deleted items will appear here...&lt;/mui-body&gt;<br />
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-button variant="secondary"&gt;Browse items&lt;/mui-button&gt;<br />
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-v-stack&gt;<br />
          &nbsp;&nbsp;&lt;/mui-card-body&gt;<br />
          &lt;/mui-card&gt;
        </story-code-block>
      </story-card>
    `;

    this.shadowRoot.innerHTML = /*html*/ `
      <style>${styles}</style>
      <story-template
        title="${data?.title || "Illustrations"}"
        description="${data?.description || ""}"
        github="${data?.github || ""}"
        figma="${data?.figma || ""}"
        guides="${data?.guides || ""}"
        storybook="${data?.storybook || ""}"
        accessibility="${data?.accessibility?.engineerList?.join("|||") || ""}"
        imports='["@muibook/components/mui-illustrations"]'>
        <story-quicklinks slot="message" heading="Quicklinks" links="${storyItems.map((story) => `${story.key}::${story.title}`).join("|||")}"></story-quicklinks>
        ${stories}
      </story-template>
    `;

    this.shadowRoot.querySelector("[data-gallery-group]").addEventListener("change", (event) => {
      const value = event.currentTarget.value;
      this.shadowRoot.querySelectorAll("[data-gallery-row]").forEach((row) => {
        row.hidden = value !== "all" && row.dataset.galleryRow !== value;
      });
    });

    this.shadowRoot.querySelector("[data-motion-group]").addEventListener("change", (event) => {
      const group = groups.find(({ keys }) => keys[0] === event.currentTarget.value);
      if (!group) return;
      this.shadowRoot.querySelectorAll(".motion-group").forEach((shell) => {
        shell.innerHTML = motionExamples(shell.dataset.mode, group);
      });
    });

    this.shadowRoot.querySelector("[data-replay-motion]")?.addEventListener("click", () => {
      this.shadowRoot.querySelectorAll('#motion [motion="once"]').forEach((illustration) => illustration.restart());
    });
  }
}

customElements.define("story-illustration", StoryIllustration);
