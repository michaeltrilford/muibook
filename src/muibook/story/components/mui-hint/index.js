import { getComponentDocs } from "../../../utils/story-data";

class StoryHint extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  async connectedCallback() {
    const data = await getComponentDocs("Hint");
    const storyItems = data?.stories?.items;
    if (!storyItems?.length) {
      this.shadowRoot.innerHTML = `<story-metadata-empty component="Hint"></story-metadata-empty>`;
      return;
    }
    const storyMeta = Object.fromEntries(storyItems.map((story) => [story.key, { ...story, usage: story.list.join("|||") }]));

    const stories = /*html*/ `
      <story-api-types tag="mui-hint" title="Hint"></story-api-types>

      <story-card id="default" title="${storyMeta["default"].title}" description="${storyMeta["default"].description}" usage="${storyMeta["default"].usage}">
        <mui-v-stack slot="body" space="var(--space-200)" style="padding: var(--space-400);">
          <mui-hint>
            <mui-icon-info slot="trigger" color="default" size="small"></mui-icon-info>
            Default tooltip content
          </mui-hint>
          <mui-hint placement="right">
            <mui-icon-warning slot="trigger" color="default" size="small"></mui-icon-warning>
            Warning tooltip content
          </mui-hint>
        </mui-v-stack>
        <story-code-block slot="footer" scrollable>
          &lt;mui-hint&gt;
          <br />
          &nbsp;&nbsp;&lt;mui-icon-info slot="trigger" size="small"&gt;&lt;/mui-icon-info&gt;
          <br />
          &nbsp;&nbsp;Default tooltip content
          <br />
          &lt;/mui-hint&gt;
        </story-code-block>
      </story-card>

      <story-card id="glass" title="${storyMeta.glass.title}" description="${storyMeta.glass.description}" usage="${storyMeta.glass.usage}">
        <mui-v-stack slot="body" style="padding: var(--space-400);">
          <mui-hint size="small" finish="glass">
            <mui-button slot="trigger" size="small" variant="tertiary" icon-only aria-label="Components">
              <mui-icon-puzzle-piece></mui-icon-puzzle-piece>
            </mui-button>
            Components
          </mui-hint>
        </mui-v-stack>
        <story-code-block slot="footer" scrollable>
          &lt;mui-hint size="small" finish="glass"&gt;
          <br />
          &nbsp;&nbsp;&lt;mui-button slot="trigger" size="small" variant="tertiary" icon-only aria-label="Components"&gt;
          <br />
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-icon-puzzle-piece&gt;&lt;/mui-icon-puzzle-piece&gt;
          <br />
          &nbsp;&nbsp;&lt;/mui-button&gt;
          <br />
          &nbsp;&nbsp;Components
          <br />
          &lt;/mui-hint&gt;
        </story-code-block>
      </story-card>

      <story-card id="placements" title="${storyMeta["placements"].title}" description="${storyMeta["placements"].description}" usage="${storyMeta["placements"].usage}">
        <mui-v-stack slot="body" space="var(--space-200)" style="padding: var(--space-400);">
          <mui-hint placement="top">
            <mui-icon-info slot="trigger" color="default" size="small"></mui-icon-info>
            Top placement
          </mui-hint>
          <mui-hint placement="bottom">
            <mui-icon-info slot="trigger" color="default" size="small"></mui-icon-info>
            Bottom placement
          </mui-hint>
          <mui-hint placement="left">
            <mui-icon-info slot="trigger" color="default" size="small"></mui-icon-info>
            Left placement
          </mui-hint>
          <mui-hint placement="right">
            <mui-icon-info slot="trigger" color="default" size="small"></mui-icon-info>
            Right placement
          </mui-hint>
        </mui-v-stack>
        <story-code-block slot="footer" scrollable>
          &lt;mui-hint placement="top"&gt;
          <br />
          &nbsp;&nbsp;&lt;mui-icon-info slot="trigger" size="small"&gt;&lt;/mui-icon-info&gt;
          <br />
          &nbsp;&nbsp;Top placement
          <br />
          &lt;/mui-hint&gt;
        </story-code-block>
      </story-card>

      <story-card id="delay" title="${storyMeta["delay"].title}" description="${storyMeta["delay"].description}" usage="${storyMeta["delay"].usage}">
        <mui-v-stack slot="body" space="var(--space-200)" style="padding: var(--space-400);">
          <mui-hint placement="top">
            <mui-icon-info slot="trigger" color="default" size="small"></mui-icon-info>
            Default delay (500ms, clamped to 250-2000ms)
          </mui-hint>
          <mui-hint placement="right" delay="2000" initial-delay="2000">
            <mui-icon-warning slot="trigger" color="default" size="small"></mui-icon-warning>
            Long delay (2000ms)
          </mui-hint>
        </mui-v-stack>
        <story-code-block slot="footer" scrollable>
          &lt;mui-hint delay="500" initial-delay="500"&gt;
          <br />
          &nbsp;&nbsp;&lt;mui-icon-info slot="trigger" size="small"&gt;&lt;/mui-icon-info&gt;
          <br />
          &nbsp;&nbsp;Tooltip content
          <br />
          &lt;/mui-hint&gt;
        </story-code-block>
      </story-card>

      <story-card id="disable-on-touch" title="${storyMeta["disable-on-touch"].title}" description="${storyMeta["disable-on-touch"].description}" usage="${storyMeta["disable-on-touch"].usage}">
        <mui-v-stack slot="body" space="var(--space-200)" style="padding: var(--space-400);">
          <mui-hint placement="top" disable-on-touch>
            <mui-button slot="trigger" size="small" icon-only variant="tertiary" aria-label="Download">
              <mui-icon-download size="small"></mui-icon-download>
            </mui-button>
            Download
          </mui-hint>
        </mui-v-stack>
        <story-code-block slot="footer" scrollable>
          &lt;mui-hint placement="top" disable-on-touch&gt;
          <br />
          &nbsp;&nbsp;&lt;mui-button slot="trigger" size="small" icon-only variant="tertiary" aria-label="Download"&gt;
          <br />
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-icon-download size="small"&gt;&lt;/mui-icon-download&gt;
          <br />
          &nbsp;&nbsp;&lt;/mui-button&gt;
          <br />
          &nbsp;&nbsp;Download
          <br />
          &lt;/mui-hint&gt;
        </story-code-block>
      </story-card>

      <story-card id="sizes" title="${storyMeta["sizes"].title}" description="${storyMeta["sizes"].description}" usage="${storyMeta["sizes"].usage}">
        <mui-v-stack slot="body" space="var(--space-500)" style="padding: var(--space-400);">
          <mui-v-stack space="var(--space-300)">
            <mui-heading level="none" size="4">Icon Triggers</mui-heading>
            <mui-h-stack space="var(--space-400)" aligny="center">
              <mui-hint size="large">
                <mui-icon-info slot="trigger" color="default"></mui-icon-info>
                Large trigger (medium icon)
              </mui-hint>
              <mui-hint size="medium">
                <mui-icon-info slot="trigger" color="default"></mui-icon-info>
                Medium trigger (small icon)
              </mui-hint>
              <mui-hint size="small">
                <mui-icon-info slot="trigger" color="default"></mui-icon-info>
                Small trigger (small icon)
              </mui-hint>
              <mui-hint size="x-small">
                <mui-icon-info slot="trigger" color="default"></mui-icon-info>
                X-small trigger (x-small icon)
              </mui-hint>
            </mui-h-stack>
          </mui-v-stack>

          <mui-v-stack space="var(--space-300)">
            <mui-heading level="none" size="4">Badge Triggers</mui-heading>
            <mui-h-stack space="var(--space-400)" aligny="center">
              <mui-hint size="large">
                <mui-badge slot="trigger">Large</mui-badge>
                Large trigger (medium badge)
              </mui-hint>
              <mui-hint size="medium">
                <mui-badge slot="trigger">Medium</mui-badge>
                Medium trigger (small badge)
              </mui-hint>
              <mui-hint size="small">
                <mui-badge slot="trigger">Small</mui-badge>
                Small trigger (x-small badge)
              </mui-hint>
              <mui-hint size="x-small">
                <mui-badge slot="trigger">XS</mui-badge>
                X-small trigger (xx-small badge)
              </mui-hint>
            </mui-h-stack>
          </mui-v-stack>
        </mui-v-stack>
        <story-code-block slot="footer" scrollable>
          &lt;!-- Unsized icons inherit size from Hint --&gt;<br />
          &lt;mui-hint size=&quot;large&quot;&gt;<br />
          &nbsp;&nbsp;&lt;mui-icon-info slot=&quot;trigger&quot;&gt;&lt;/mui-icon-info&gt;<br />
          &nbsp;&nbsp;Large trigger<br />
          &lt;/mui-hint&gt;<br /><br />
          &lt;mui-hint size=&quot;medium&quot;&gt;<br />
          &nbsp;&nbsp;&lt;mui-icon-info slot=&quot;trigger&quot;&gt;&lt;/mui-icon-info&gt;<br />
          &nbsp;&nbsp;Medium trigger<br />
          &lt;/mui-hint&gt;<br /><br />
          &lt;mui-hint size=&quot;small&quot;&gt;<br />
          &nbsp;&nbsp;&lt;mui-icon-info slot=&quot;trigger&quot;&gt;&lt;/mui-icon-info&gt;<br />
          &nbsp;&nbsp;Small trigger<br />
          &lt;/mui-hint&gt;<br /><br />
          &lt;mui-hint size=&quot;x-small&quot;&gt;<br />
          &nbsp;&nbsp;&lt;mui-icon-info slot=&quot;trigger&quot;&gt;&lt;/mui-icon-info&gt;<br />
          &nbsp;&nbsp;X-small trigger<br />
          &lt;/mui-hint&gt;<br /><br />
          &lt;!-- Unsized badges inherit density from Hint --&gt;<br />
          &lt;mui-hint size=&quot;large&quot;&gt;<br />
          &nbsp;&nbsp;&lt;mui-badge slot=&quot;trigger&quot;&gt;Large&lt;/mui-badge&gt;<br />
          &nbsp;&nbsp;Large badge trigger<br />
          &lt;/mui-hint&gt;
        </story-code-block>
      </story-card>
    `;

    this.shadowRoot.innerHTML = /*html*/ `
      <story-template
        title="${data?.title || "Hint"}"
        description="${data?.description || ""}"
        github="${(data?.github || []).join("|||")}"
        figma="${(data?.figma || []).join("|||")}"
        guides="${(data?.guides || []).join("|||")}"
        storybook="${(data?.storybook || []).join("|||")}"
        accessibility="${(data?.accessibility?.engineerList || []).join("|||")}"

        imports='["@muibook/components/mui-hint"]'>
        <story-quicklinks slot="message" heading="Quicklinks" links="${storyItems.map((story) => `${story.key}::${story.title}`).join("|||")}"></story-quicklinks>
        ${stories}
      </story-template>
    `;
  }
}

customElements.define("story-hint", StoryHint);
