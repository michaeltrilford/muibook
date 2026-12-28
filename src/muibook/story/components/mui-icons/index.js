import { getComponentDocs, getIconTags } from "../../../utils/story-data";
import { brandIconFamily, iconFamilies } from "../../../local-components/theme/icon-families";

const circularButtonSizes = ["xx-small", "x-small", "small", "medium", "large"];
const circularButtonIcons = [
  "left-chevron",
  "right-chevron",
  "up-chevron",
  "down-chevron",
  "puzzle-piece",
  "shapes",
  "sticky-note",
  "text",
  "share",
  "lock",
  "person",
  "pencil",
  "trash",
  "accessibility",
  "add",
  "ai",
  "attention",
  "calendar",
  "check",
  "checkmark",
  "close",
  "copy",
  "down-arrow-circle",
  "drag",
  "ellipsis",
  "exclamationmark",
  "fullscreen",
  "game-controller",
  "gear",
  "globe",
  "grid",
  "home",
  "info",
  "left-arrow",
  "left-sidebar",
  "list-and-film",
  "menu",
  "message",
  "moon",
  "movie-clapper",
  "music-microphone",
  "music-quarter-note",
  "notification",
  "panel",
  "pause",
  "picture-in-picture",
  "pin",
  "pin-slash",
  "play-fill",
  "play-rectangle",
  "play-stack",
  "rectangle",
  "rectangle-dashed",
  "rectangle-left-drawer",
  "rectangle-media-text",
  "rectangle-right-drawer",
  "reload",
  "search",
  "speaker-mute",
  "speaker-one-wave",
  "speaker-two-wave",
  "spinner",
  "stop",
  "stop-fill",
  "subtract",
  "sun",
  "text-below-folder",
  "timer",
  "translate",
  "up-arrow",
  "vertical-ellipsis",
  "warning",
];

const escapeHtml = (value) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

class storyIcon extends HTMLElement {
  static observedAttributes = ["data-brand"];

  attributeChangedCallback(_name, previous, next) {
    if (previous !== next && this.isConnected) this.resetFamilyPreview?.();
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  async connectedCallback() {
    const data = await getComponentDocs("Icons");
    const storyItems = data?.stories?.items;
    if (!storyItems?.length) {
      this.shadowRoot.innerHTML = `<story-metadata-empty component="Icons"></story-metadata-empty>`;
      return;
    }
    const iconTags = await getIconTags();
    const storyMeta = Object.fromEntries(storyItems.map((story) => [story.key, { ...story, usage: story.list.join("|||") }]));
    let themeFamily = brandIconFamily(this.dataset.brand);
    let selectedFamily = themeFamily.id;
    let selectedPalette = "tonal";
    const circularButtonGroups = circularButtonSizes.map((size) => /*html*/ `
      <mui-v-stack space="var(--space-300)" width="auto" height="auto">
        <mui-heading level="3" size="6">${size}</mui-heading>
        <mui-h-stack space="var(--space-300)" width="auto" height="auto" wrap>
          ${circularButtonIcons.map((icon) => /*html*/ `
            <mui-button variant="secondary" shape="circle" size="${size}" aria-label="${icon.replaceAll("-", " ")}">
              <mui-icon-${icon}></mui-icon-${icon}>
            </mui-button>
          `).join("")}
        </mui-h-stack>
      </mui-v-stack>
    `).join("");
    const familyButtons = iconFamilies.map(({ id, label }) => /*html*/ `
      <mui-button type="button" size="small" variant="${id === selectedFamily ? "primary" : "tertiary"}" data-icon-family="${id}" aria-pressed="${id === selectedFamily}">${label}</mui-button>
    `).join("");
    const familyExample = (family, palette, size) => {
      const familyAttribute = family === "sf-symbols" ? "" : ` family="${family}"`;
      const paletteAttribute = palette === "multicolour" ? ' palette="multicolour"' : "";
      const sizeAttribute = size === "small" ? "" : ` size="${size}"`;
      const example = [
        'import "@muibook/components/mui-icons/home";',
        family === "sf-symbols" ? "" : `import "@muibook/components/mui-icons/families/${family}";`,
        `<mui-icon-home${familyAttribute}${paletteAttribute}${sizeAttribute}></mui-icon-home>`,
      ].filter(Boolean).join("\n");
      return escapeHtml(example).replaceAll("\n", "<br />");
    };

    const styles = /*css*/ `
      :host { display: block; }

      mui-grid::part(internal) {
        grid-template-columns: 1fr;
      }

      @media (min-width: 600px) {
        mui-grid::part(internal) {
          grid-template-columns: 1fr 1fr;
        }
      }

      .color-options::part(color) {
        color: var(--app-story-icon-grid-text);
        margin-top: var(--space-100);
      }

      .color-options.inverted::part(color) {
        color: var(--app-story-icon-grid-text-inverted);
        margin-top: var(--space-100);
      }

      .variant.primary::part(color) {
        color: var(--action-primary-text-color);
      }
      .variant.secondary::part(color) {
        color: var(--action-secondary-text-color);
      }
      .variant.tertiary::part(color) {
        color: var(--action-tertiary-text-color);
      }
      .variant.attention::part(color) {
        color: var(--action-attention-text-color);
      }

      .icon-family-picker {
        background: var(--app-story-card);
        border: 1px solid var(--border-color);
        border-radius: var(--radius-300);
        padding: var(--space-200) var(--space-300);
      }
      .icon-family-options, .icon-palette-options {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: var(--space-100);
      }
      @media (min-height: 640px) {
        @container (min-width: 800px) {
          .icon-family-picker {
            position: sticky;
            top: var(--space-100);
            z-index: 2;
          }
          story-card { scroll-margin-top: 16rem; }
        }
      }
      .icon-filter {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 20rem), 1fr));
        gap: var(--space-200);
      }
      .icon-catalogue {
        max-height: 55vh;
        overflow-y: auto;
        padding: var(--space-050);
      }
      .icon-family-picker [hidden], #icon-type [hidden] { display: none; }

    `;

    const stories = /*html*/ `
      <mui-v-stack space="var(--space-100)">
        <story-api-types tag="mui-icon-add" title="Icon"></story-api-types>
        <story-api-types tag="mui-icon-toggle" title="Icon Toggle"></story-api-types>
      </mui-v-stack>

      <section class="icon-family-picker" aria-label="Icon family preview">
        <mui-v-stack space="var(--space-100)">
          <mui-h-stack alignX="space-between" alignY="center" wrap space="var(--space-100)">
            <mui-body size="small" weight="bold">Icon family for this page</mui-body>
            <mui-body size="x-small" id="theme-family">Theme default · ${themeFamily.label}</mui-body>
          </mui-h-stack>
          <div class="icon-family-options" role="group" aria-label="Icon family">${familyButtons}</div>
          <div class="icon-palette-options" role="group" aria-label="Palette" hidden>
            <mui-body size="small" weight="bold">Palette</mui-body>
            <mui-button type="button" size="small" variant="primary" data-icon-palette="tonal" aria-pressed="true">Tonal</mui-button>
            <mui-button type="button" size="small" variant="tertiary" data-icon-palette="multicolour" aria-pressed="false">Multicolour</mui-button>
          </div>
          <mui-body size="small" role="alert" id="icon-error" hidden></mui-body>
        </mui-v-stack>
      </section>

      <story-card id="icon-type" title="${storyMeta["icon-type"].title}" description="${storyMeta["icon-type"].description}" usage="${storyMeta["icon-type"].usage}">
        <mui-v-stack slot="body" space="var(--space-400)">
          <div class="icon-filter">
            <mui-input id="icon-search" label="Search icons" placeholder="Search by name"></mui-input>
            <mui-select id="icon-size" label="Catalogue size" value="small"
              options='${JSON.stringify(circularButtonSizes.map((value, i) => ({ value, label: value + " · " + [12, 16, 21, 24, 28][i] + "px" })))}'></mui-select>
          </div>
          <mui-body size="small" role="status" id="icon-count">${iconTags.length} icons</mui-body>
          <mui-grid class="icon-catalogue" tabindex="0" role="region" aria-label="Icon catalogue" space="var(--space-200)" col="repeat(auto-fit, minmax(min(100%, 23rem), 1fr))">
            ${iconTags.map((tag) => /*html*/ `
              <story-icon-grid center>
                <${tag} slot="body"></${tag}>
                <mui-code slot="footer" scrollable>${tag}</mui-code>
              </story-icon-grid>
            `).join("")}
          </mui-grid>
        </mui-v-stack>
        <story-code-block class="icon-family-example" slot="footer" scrollable>${familyExample(selectedFamily, selectedPalette, "small")}</story-code-block>

      </story-card>

      <story-card id="sizes" title="${storyMeta["sizes"].title}" description="${storyMeta["sizes"].description}" usage="${storyMeta["sizes"].usage}">

        <mui-grid space="var(--space-400)" slot="body" col="repeat(auto-fit, minmax(28rem, 1fr))">

          <story-icon-grid center>
            <mui-icon-add slot="body" size="xx-small"></mui-icon-add>
            <mui-code slot="footer" scrollable>mui-icon-add size="xx-small"</mui-code>
          </story-icon-grid>

          <story-icon-grid center>
            <mui-icon-add slot="body" size="x-small"></mui-icon-add>
            <mui-code slot="footer" scrollable>mui-icon-add size="x-small"</mui-code>
          </story-icon-grid>

          <story-icon-grid center>
            <mui-icon-add slot="body" size="small"></mui-icon-add>
            <mui-code slot="footer" scrollable>mui-icon-add size="small"</mui-code>
          </story-icon-grid>

          <story-icon-grid center>
            <mui-icon-add slot="body" size="medium"></mui-icon-add>
            <mui-code slot="footer" scrollable>mui-icon-add size="medium"</mui-code>
          </story-icon-grid>

          <story-icon-grid center>
            <mui-icon-add slot="body" size="large"></mui-icon-add>
            <mui-code slot="footer" scrollable>mui-icon-add size="large"</mui-code>
          </story-icon-grid>

        </mui-grid>

      </story-card>

      <story-card id="circle-buttons" title="${storyMeta["circle-buttons"].title}" description="${storyMeta["circle-buttons"].description}" usage="${storyMeta["circle-buttons"].usage}">
        <mui-v-stack slot="body" space="var(--space-600)" width="auto" height="auto">
          ${circularButtonGroups}
        </mui-v-stack>
        <story-code-block slot="footer" scrollable>
          &lt;mui-button variant="secondary" shape="circle" size="medium" aria-label="Move left"&gt;<br />
          &nbsp;&nbsp;&lt;mui-icon-left-chevron&gt;&lt;/mui-icon-left-chevron&gt;<br />
          &lt;/mui-button&gt;
        </story-code-block>
      </story-card>

      <story-card id="icon-toggle-default" title="${storyMeta["icon-toggle-default"].title}" description="${storyMeta["icon-toggle-default"].description}" usage="${storyMeta["icon-toggle-default"].usage}">
        <mui-v-stack slot="body" space="var(--space-400)">
          <mui-h-stack space="var(--space-100)" wrap>
            <mui-button variant="primary">
              <mui-icon-toggle>
                <mui-icon-add slot="start"></mui-icon-add>
                <mui-icon-subtract slot="end"></mui-icon-subtract>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="secondary">
              <mui-icon-toggle>
                <mui-icon-add slot="start"></mui-icon-add>
                <mui-icon-subtract slot="end"></mui-icon-subtract>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="tertiary">
              <mui-icon-toggle>
                <mui-icon-add slot="start"></mui-icon-add>
                <mui-icon-subtract slot="end"></mui-icon-subtract>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="attention">
              <mui-icon-toggle>
                <mui-icon-add slot="start"></mui-icon-add>
                <mui-icon-subtract slot="end"></mui-icon-subtract>
              </mui-icon-toggle>
            </mui-button>
          </mui-h-stack>
          <mui-h-stack space="var(--space-100)" wrap>
            <mui-button variant="primary">
              <mui-icon-toggle>
                <mui-icon-sun slot="start"></mui-icon-sun>
                <mui-icon-moon slot="end"></mui-icon-moon>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="primary">
              <mui-icon-toggle>
                <mui-icon-play-fill slot="start"></mui-icon-play-fill>
                <mui-icon-pause slot="end"></mui-icon-pause>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="primary">
              <mui-icon-toggle>
                <mui-icon-menu slot="start"></mui-icon-menu>
                <mui-icon-close slot="end"></mui-icon-close>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="primary">
              <mui-icon-toggle>
                <mui-icon-search slot="start"></mui-icon-search>
                <mui-icon-close slot="end"></mui-icon-close>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="primary">
              <mui-icon-toggle>
                <mui-icon-speaker-two-wave slot="start"></mui-icon-speaker-two-wave>
                <mui-icon-speaker-mute slot="end"></mui-icon-speaker-mute>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="primary">
              <mui-icon-toggle>
                <mui-icon-pin slot="start"></mui-icon-pin>
                <mui-icon-pin-slash slot="end"></mui-icon-pin-slash>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="primary">
              <mui-icon-toggle>
                <mui-icon-grid slot="start"></mui-icon-grid>
                <mui-icon-list-and-film slot="end"></mui-icon-list-and-film>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="primary">
              <mui-icon-toggle>
                <mui-icon-down-chevron slot="start"></mui-icon-down-chevron>
                <mui-icon-up-chevron slot="end"></mui-icon-up-chevron>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="primary">
              <mui-icon-toggle>
                <mui-icon-fullscreen slot="start"></mui-icon-fullscreen>
                <mui-icon-close slot="end"></mui-icon-close>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="primary">
              <mui-icon-toggle>
                <mui-icon-left-sidebar slot="start"></mui-icon-left-sidebar>
                <mui-icon-close slot="end"></mui-icon-close>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="primary">
              <mui-icon-toggle>
                <mui-icon-ellipsis slot="start"></mui-icon-ellipsis>
                <mui-icon-close slot="end"></mui-icon-close>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="primary">
              <mui-icon-toggle>
                <mui-icon-notification slot="start"></mui-icon-notification>
                <mui-icon-close slot="end"></mui-icon-close>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="primary">
              <mui-icon-toggle>
                <mui-icon-up-arrow slot="start"></mui-icon-up-arrow>
                <mui-icon-down-arrow-circle slot="end"></mui-icon-down-arrow-circle>
              </mui-icon-toggle>
            </mui-button>
          </mui-h-stack>
        </mui-v-stack>
        <story-code-block slot="footer" scrollable>
          const btn = document.getElementById('btn');<br />
          const toggle = btn.querySelector('mui-icon-toggle');<br />
          <br />
          btn.addEventListener('click', () =&gt; {<br />
          &nbsp;&nbsp;toggle.toggle = !toggle.toggle;<br />
          &nbsp;&nbsp;toggle.setAttribute('aria-pressed', toggle.toggle);<br />
          });
          <br />
          <br />
          &lt;mui-button id="btn" variant="primary"&gt;<br />
          &nbsp;&nbsp;&lt;mui-icon-toggle&gt;<br />
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-icon-add slot="start"&gt;&lt;/mui-icon-add&gt;<br />
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-icon-subtract slot="end"&gt;&lt;/mui-icon-subtract&gt;<br />
          &nbsp;&nbsp;&lt;/mui-icon-toggle&gt;<br />
          &lt;/mui-button&gt;
        </story-code-block>
      </story-card>

<story-card id="icon-toggle-morph" title="${storyMeta["icon-toggle-morph"].title}" description="${storyMeta["icon-toggle-morph"].description}" usage="${storyMeta["icon-toggle-morph"].usage}">
        <mui-v-stack slot="body" space="var(--space-400)">
          <mui-h-stack space="var(--space-100)" wrap>
            <mui-button variant="primary">
              <mui-icon-toggle morph>
                <mui-icon-add slot="start"></mui-icon-add>
                <mui-icon-subtract slot="end"></mui-icon-subtract>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="secondary">
              <mui-icon-toggle morph>
                <mui-icon-add slot="start"></mui-icon-add>
                <mui-icon-subtract slot="end"></mui-icon-subtract>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="tertiary">
              <mui-icon-toggle morph>
                <mui-icon-add slot="start"></mui-icon-add>
                <mui-icon-subtract slot="end"></mui-icon-subtract>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="attention">
              <mui-icon-toggle morph>
                <mui-icon-add slot="start"></mui-icon-add>
                <mui-icon-subtract slot="end"></mui-icon-subtract>
              </mui-icon-toggle>
            </mui-button>
          </mui-h-stack>
          <mui-h-stack space="var(--space-100)" wrap>
            <mui-button variant="primary">
              <mui-icon-toggle morph>
                <mui-icon-sun slot="start"></mui-icon-sun>
                <mui-icon-moon slot="end"></mui-icon-moon>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="primary">
              <mui-icon-toggle morph>
                <mui-icon-play-fill slot="start"></mui-icon-play-fill>
                <mui-icon-pause slot="end"></mui-icon-pause>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="primary">
              <mui-icon-toggle morph>
                <mui-icon-menu slot="start"></mui-icon-menu>
                <mui-icon-close slot="end"></mui-icon-close>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="primary">
              <mui-icon-toggle morph>
                <mui-icon-search slot="start"></mui-icon-search>
                <mui-icon-close slot="end"></mui-icon-close>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="primary">
              <mui-icon-toggle morph>
                <mui-icon-speaker-two-wave slot="start"></mui-icon-speaker-two-wave>
                <mui-icon-speaker-mute slot="end"></mui-icon-speaker-mute>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="primary">
              <mui-icon-toggle morph>
                <mui-icon-pin slot="start"></mui-icon-pin>
                <mui-icon-pin-slash slot="end"></mui-icon-pin-slash>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="primary">
              <mui-icon-toggle morph>
                <mui-icon-grid slot="start"></mui-icon-grid>
                <mui-icon-list-and-film slot="end"></mui-icon-list-and-film>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="primary">
              <mui-icon-toggle morph>
                <mui-icon-down-chevron slot="start"></mui-icon-down-chevron>
                <mui-icon-up-chevron slot="end"></mui-icon-up-chevron>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="primary">
              <mui-icon-toggle morph>
                <mui-icon-fullscreen slot="start"></mui-icon-fullscreen>
                <mui-icon-close slot="end"></mui-icon-close>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="primary">
              <mui-icon-toggle morph>
                <mui-icon-left-sidebar slot="start"></mui-icon-left-sidebar>
                <mui-icon-close slot="end"></mui-icon-close>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="primary">
              <mui-icon-toggle morph>
                <mui-icon-ellipsis slot="start"></mui-icon-ellipsis>
                <mui-icon-close slot="end"></mui-icon-close>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="primary">
              <mui-icon-toggle morph>
                <mui-icon-notification slot="start"></mui-icon-notification>
                <mui-icon-close slot="end"></mui-icon-close>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="primary">
              <mui-icon-toggle morph>
                <mui-icon-up-arrow slot="start"></mui-icon-up-arrow>
                <mui-icon-down-arrow-circle slot="end"></mui-icon-down-arrow-circle>
              </mui-icon-toggle>
            </mui-button>
          </mui-h-stack>
        </mui-v-stack>
        <story-code-block slot="footer" scrollable>
          const btn = document.getElementById('btn');<br />
          const toggle = btn.querySelector('mui-icon-toggle');<br />
          <br />
          btn.addEventListener('click', () =&gt; {<br />
          &nbsp;&nbsp;toggle.toggle = !toggle.toggle;<br />
          &nbsp;&nbsp;toggle.setAttribute('aria-pressed', toggle.toggle);<br />
          });
          <br />
          <br />
          &lt;mui-button id="btn" variant="primary"&gt;<br />
          &nbsp;&nbsp;&lt;mui-icon-toggle&gt;<br />
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-icon-add slot="start"&gt;&lt;/mui-icon-add&gt;<br />
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-icon-subtract slot="end"&gt;&lt;/mui-icon-subtract&gt;<br />
          &nbsp;&nbsp;&lt;/mui-icon-toggle&gt;<br />
          &lt;/mui-button&gt;
        </story-code-block>
      </story-card>

      <story-card id="icon-toggle-rotate" title="${storyMeta["icon-toggle-rotate"].title}" description="${storyMeta["icon-toggle-rotate"].description}" usage="${storyMeta["icon-toggle-rotate"].usage}">
        <mui-v-stack slot="body" space="var(--space-400)">
          <mui-h-stack space="var(--space-100)">
            <mui-button variant="primary">
              <mui-icon-toggle rotate>
                <mui-icon-add slot="start"></mui-icon-add>
                <mui-icon-subtract slot="end"></mui-icon-subtract>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="secondary">
              <mui-icon-toggle rotate>
                <mui-icon-add slot="start"></mui-icon-add>
                <mui-icon-subtract slot="end"></mui-icon-subtract>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="tertiary">
              <mui-icon-toggle rotate>
                <mui-icon-add slot="start"></mui-icon-add>
                <mui-icon-subtract slot="end"></mui-icon-subtract>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="attention">
              <mui-icon-toggle rotate>
                <mui-icon-add slot="start"></mui-icon-add>
                <mui-icon-subtract slot="end"></mui-icon-subtract>
              </mui-icon-toggle>
            </mui-button>
          </mui-h-stack>
          <mui-h-stack space="var(--space-100)" wrap>
            <mui-button variant="primary">
              <mui-icon-toggle rotate>
                <mui-icon-sun slot="start"></mui-icon-sun>
                <mui-icon-moon slot="end"></mui-icon-moon>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="primary">
              <mui-icon-toggle rotate>
                <mui-icon-play-fill slot="start"></mui-icon-play-fill>
                <mui-icon-pause slot="end"></mui-icon-pause>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="primary">
              <mui-icon-toggle rotate>
                <mui-icon-menu slot="start"></mui-icon-menu>
                <mui-icon-close slot="end"></mui-icon-close>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="primary">
              <mui-icon-toggle rotate>
                <mui-icon-search slot="start"></mui-icon-search>
                <mui-icon-close slot="end"></mui-icon-close>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="primary">
              <mui-icon-toggle rotate>
                <mui-icon-speaker-two-wave slot="start"></mui-icon-speaker-two-wave>
                <mui-icon-speaker-mute slot="end"></mui-icon-speaker-mute>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="primary">
              <mui-icon-toggle rotate>
                <mui-icon-pin slot="start"></mui-icon-pin>
                <mui-icon-pin-slash slot="end"></mui-icon-pin-slash>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="primary">
              <mui-icon-toggle rotate>
                <mui-icon-grid slot="start"></mui-icon-grid>
                <mui-icon-list-and-film slot="end"></mui-icon-list-and-film>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="primary">
              <mui-icon-toggle rotate>
                <mui-icon-down-chevron slot="start"></mui-icon-down-chevron>
                <mui-icon-up-chevron slot="end"></mui-icon-up-chevron>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="primary">
              <mui-icon-toggle rotate>
                <mui-icon-fullscreen slot="start"></mui-icon-fullscreen>
                <mui-icon-close slot="end"></mui-icon-close>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="primary">
              <mui-icon-toggle rotate>
                <mui-icon-left-sidebar slot="start"></mui-icon-left-sidebar>
                <mui-icon-close slot="end"></mui-icon-close>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="primary">
              <mui-icon-toggle rotate>
                <mui-icon-ellipsis slot="start"></mui-icon-ellipsis>
                <mui-icon-close slot="end"></mui-icon-close>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="primary">
              <mui-icon-toggle rotate>
                <mui-icon-notification slot="start"></mui-icon-notification>
                <mui-icon-close slot="end"></mui-icon-close>
              </mui-icon-toggle>
            </mui-button>
            <mui-button variant="primary">
              <mui-icon-toggle rotate>
                <mui-icon-up-arrow slot="start"></mui-icon-up-arrow>
                <mui-icon-down-arrow-circle slot="end"></mui-icon-down-arrow-circle>
              </mui-icon-toggle>
            </mui-button>
          </mui-h-stack>
        </mui-v-stack>
        <story-code-block slot="footer" scrollable>
          const btn = document.getElementById('btn');<br />
          const toggle = btn.querySelector('mui-icon-toggle');<br />
          <br />
          btn.addEventListener('click', () =&gt; {<br />
          &nbsp;&nbsp;toggle.toggle = !toggle.toggle;<br />
          &nbsp;&nbsp;toggle.setAttribute('aria-pressed', toggle.toggle);<br />
          });
          <br />
          <br />
          &lt;mui-button id="btn" variant="primary"&gt;<br />
          &nbsp;&nbsp;&lt;mui-icon-toggle rotate&gt;<br />
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-icon-add slot="start"&gt;&lt;/mui-icon-add&gt;<br />
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-icon-subtract slot="end"&gt;&lt;/mui-icon-subtract&gt;<br />
          &nbsp;&nbsp;&lt;/mui-icon-toggle&gt;<br />
          &lt;/mui-button&gt;
        </story-code-block>
      </story-card>

      <story-card id="color-options" title="${storyMeta["color-options"].title}" description="${storyMeta["color-options"].description}" usage="${storyMeta["color-options"].usage}">

        <mui-grid space="var(--space-400)" slot="body" col="repeat(auto-fit, minmax(28rem, 1fr))">

          <story-icon-grid center>
            <mui-icon-menu slot="body"></mui-icon-menu>
            <mui-body size="x-small" weight="bold" class="color-options" slot="body">Default Color</mui-body>
            <mui-code slot="footer" scrollable>mui-icon-menu</mui-code>
          </story-icon-grid>

          <story-icon-grid center theme="inverted">
            <mui-icon-menu slot="body" color="inverted"></mui-icon-menu>
            <mui-body size="x-small" weight="bold" class="color-options inverted" slot="body">Inverted Color</mui-body>
            <mui-code slot="footer" scrollable>color="inverted"</mui-code>
          </story-icon-grid>

          <story-icon-grid center>
            <mui-icon-check slot="body" color="success"></mui-icon-check>
            <mui-body size="x-small" weight="bold" class="color-options" slot="body">Success</mui-body>
            <mui-code slot="footer" scrollable>color="success"</mui-code>
          </story-icon-grid>

          <story-icon-grid center>
            <mui-icon-warning slot="body" color="warning"></mui-icon-warning>
            <mui-body size="x-small" weight="bold" class="color-options" slot="body">Warning</mui-body>
            <mui-code slot="footer" scrollable>color="warning"</mui-code>
          </story-icon-grid>

          <story-icon-grid center>
            <mui-icon-attention slot="body" color="error"></mui-icon-attention>
            <mui-body size="x-small" weight="bold" class="color-options" slot="body">Error</mui-body>
            <mui-code slot="footer" scrollable>color="error"</mui-code>
          </story-icon-grid>

          <story-icon-grid center>
            <mui-icon-info slot="body" color="info"></mui-icon-info>
            <mui-body size="x-small" weight="bold" class="color-options" slot="body">Info</mui-body>
            <mui-code slot="footer" scrollable>color="info"</mui-code>
          </story-icon-grid>

          <story-icon-grid center>
            <mui-icon-search slot="body" color="secondary"></mui-icon-search>
            <mui-body size="x-small" weight="bold" class="color-options" slot="body">Secondary</mui-body>
            <mui-code slot="footer" scrollable>color="secondary"</mui-code>
          </story-icon-grid>

          <story-icon-grid center>
            <mui-icon-menu slot="body" color="var(--blue)"></mui-icon-menu>
            <mui-body size="x-small" weight="bold" class="color-options" slot="body">Custom Token</mui-body>
            <mui-code slot="footer" scrollable>color="var(--blue)"</mui-code>
          </story-icon-grid>

        </mui-grid>

      </story-card>

    `;

    this.shadowRoot.innerHTML = /*html*/ `
      <style>${styles}</style>

      <story-template
        title="${data.title}"
        description="${data.description}"
        github="${data.github}"
        figma="${data.figma}"
        guides="${data.guides}"
        storybook="${data.storybook}"
        accessibility="${data.accessibility.engineerList.join("|||")}"

        imports='["@muibook/components/mui-icons"]'>
        <story-quicklinks slot="message" heading="Quicklinks" links="${storyItems.map((story) => `${story.key}::${story.title}`).join("|||")}"></story-quicklinks>
        ${stories}
      </story-template>

    `;

    const buttons = this.shadowRoot.querySelectorAll("mui-button");

    buttons.forEach((btn) => {
      const toggle = btn.querySelector("mui-icon-toggle");
      if (!toggle) return;

      btn.addEventListener("click", () => {
        toggle.toggle = !toggle.toggle;
        toggle.setAttribute("aria-pressed", toggle.toggle);
      });
    });

    const familyButtonsInPage = this.shadowRoot.querySelectorAll("[data-icon-family]");
    const paletteButtonsInPage = this.shadowRoot.querySelectorAll("[data-icon-palette]");
    const previewIcons = this.shadowRoot.querySelectorAll("story-card .mui-icon:not(mui-icon-toggle)");
    const paletteOptions = this.shadowRoot.querySelector(".icon-palette-options");
    const familyExampleBlock = this.shadowRoot.querySelector(".icon-family-example");

    const search = this.shadowRoot.getElementById("icon-search");
    const size = this.shadowRoot.getElementById("icon-size");
    const count = this.shadowRoot.getElementById("icon-count");
    const error = this.shadowRoot.getElementById("icon-error");
    const catalogue = this.shadowRoot.querySelector(".icon-catalogue");
    const catalogueIcons = catalogue.querySelectorAll('[slot="body"]');

    search.addEventListener("input", () => {
      const term = search.value.trim().toLowerCase().replace(/\s+/g, "-");
      let matches = 0;
      catalogueIcons.forEach((icon) => {
        const match = icon.localName.includes(term);
        icon.parentElement.hidden = !match;
        if (match) matches++;
      });
      count.textContent = matches + (matches === 1 ? " icon" : " icons");
      catalogue.scrollTop = 0;
    });

    const updateExample = () => {
      familyExampleBlock.innerHTML = familyExample(selectedFamily, selectedPalette, size.value);
    };

    // Keep the preview local to the story, including both slots of every toggle.
    const updateFamilyPreview = () => {
      previewIcons.forEach((icon) => {
        if (selectedFamily === themeFamily.id) icon.removeAttribute("family");
        else icon.setAttribute("family", selectedFamily);
        if (selectedPalette === "multicolour") icon.setAttribute("palette", selectedPalette);
        else icon.removeAttribute("palette");
      });

      const hasPalette = ["fold", "grove"].includes(selectedFamily);
      paletteOptions.hidden = !hasPalette;
      familyButtonsInPage.forEach((button) => {
        const active = button.dataset.iconFamily === selectedFamily;
        button.setAttribute("aria-pressed", String(active));
        button.setAttribute("variant", active ? "primary" : "tertiary");
      });
      paletteButtonsInPage.forEach((button) => {
        const active = button.dataset.iconPalette === selectedPalette;
        button.setAttribute("aria-pressed", String(active));
        button.setAttribute("variant", active ? "primary" : "tertiary");
      });
      updateExample();
    };

    size.addEventListener("change", () => {
      catalogueIcons.forEach((icon) => icon.setAttribute("size", size.value));
      updateExample();
    });
    let request = 0;
    this.resetFamilyPreview = () => {
      request++;
      error.hidden = true;
      themeFamily = brandIconFamily(this.dataset.brand);
      selectedFamily = themeFamily.id;
      selectedPalette = "tonal";
      this.shadowRoot.getElementById("theme-family").textContent = `Theme default · ${themeFamily.label}`;
      updateFamilyPreview();
    };
    paletteOptions.hidden = !["fold", "grove"].includes(selectedFamily);

    familyButtonsInPage.forEach((button) => {
      button.addEventListener("click", async () => {
        const family = iconFamilies.find(({ id }) => id === button.dataset.iconFamily);
        const current = ++request;
        error.hidden = true;
        try {
          await family.load?.();
        } catch {
          if (current === request) {
            error.textContent = `Couldn’t load ${family.label}. Select it again to retry.`;
            error.hidden = false;
          }
          return;
        }
        if (current !== request || !this.isConnected) return;
        selectedFamily = family.id;
        if (!["fold", "grove"].includes(selectedFamily)) selectedPalette = "tonal";
        updateFamilyPreview();
      });
    });

    paletteButtonsInPage.forEach((button) => {
      button.addEventListener("click", () => {
        selectedPalette = button.dataset.iconPalette;
        updateFamilyPreview();
      });
    });
  }
}

customElements.define("story-icon", storyIcon);
