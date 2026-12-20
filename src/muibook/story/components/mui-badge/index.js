import { getComponentDocs } from "../../../utils/story-data";

class storyBadge extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  async connectedCallback() {
    const data = await getComponentDocs("Badge");
    const storyItems = data?.stories?.items;
    if (!storyItems?.length) {
      this.shadowRoot.innerHTML = `<story-metadata-empty component="Badge"></story-metadata-empty>`;
      return;
    }
    const storyMeta = Object.fromEntries(
      storyItems.map((story) => [story.key, { ...story, usage: story.list.join("|||") }]),
    );

    // Keep the custom gradients and the copyable CSS in sync.
    const lightOrange = "linear-gradient(180deg, color-mix(in oklch, var(--orange) 13%, oklch(96.3908046% 0.05655172 71)), color-mix(in oklch, var(--orange) 22%, oklch(93.38461538% 0.09589744 71)))";
    const lightBlue = "linear-gradient(180deg, color-mix(in oklch, var(--blue) 16%, oklch(94.42857143% 0.02880952 250.95238095)), color-mix(in oklch, var(--blue) 33%, oklch(86.43283582% 0.07179104 252.46268657)))";
    const darkOrange = "linear-gradient(180deg, color-mix(in oklch, var(--orange) 22%, oklch(93.38461538% 0.09589744 71)), color-mix(in oklch, var(--orange) 34%, oklch(88.60606061% 0.12969697 71)))";
    const darkBlue = "linear-gradient(180deg, color-mix(in oklch, var(--blue) 33%, oklch(86.43283582% 0.07179104 252.46268657)), color-mix(in oklch, var(--blue) 39%, oklch(82.50819672% 0.08901639 253.19672131)))";

    const styles = /*css*/ `
      :host {
        display: block;
      }

      :host([data-theme="light"]) .custom-color-story {
        --custom-badge-orange: ${lightOrange};
        --custom-badge-blue: ${lightBlue};
      }

      :host([data-theme="dark"]) .custom-color-story {
        --custom-badge-orange: ${darkOrange};
        --custom-badge-blue: ${darkBlue};
      }
    `;

    const stories = /*html*/ `
        <story-api-types tag="mui-badge" title="Badge"></story-api-types>

        <story-card id="default" title="${storyMeta["default"].title}" description="${storyMeta["default"].description}" usage="${storyMeta["default"].usage}">
          <div slot="body">
            <mui-badge>Offline</mui-badge>
          </div>
          <story-code-block slot="footer" scrollable>
            &lt;mui-badge&gt;
            <br />
            &nbsp;&nbsp;...
            <br />
            &lt;/mui-badge&gt;
          </story-code-block>
        </story-card>

        <story-card id="sizes" title="${storyMeta["sizes"].title}" description="${storyMeta["sizes"].description}" usage="${storyMeta["sizes"].usage}">
          <div slot="body">
            <mui-v-stack space="var(--space-200)" alignx="start">
              <mui-badge size="xx-small">2</mui-badge>
              <mui-badge size="x-small">2</mui-badge>
              <mui-badge size="small">2</mui-badge>
              <mui-badge size="medium">2</mui-badge>
              <mui-badge size="large">2</mui-badge>
            </mui-v-stack>
          </div>
          <story-code-block slot="footer" scrollable>
            &lt;mui-badge size="xx-small"&gt;2&lt;/mui-badge&gt;<br />
            &lt;mui-badge size="x-small"&gt;2&lt;/mui-badge&gt;<br />
            &lt;mui-badge size="small"&gt;2&lt;/mui-badge&gt;<br />
            &lt;mui-badge size="medium"&gt;2&lt;/mui-badge&gt;<br />
            &lt;mui-badge size="large"&gt;2&lt;/mui-badge&gt;
          </story-code-block>
        </story-card>

        <story-card id="variants" title="${storyMeta["variants"].title}" description="${storyMeta["variants"].description}" usage="${storyMeta["variants"].usage}">
          <mui-v-stack slot="body" space="var(--space-300)" alignx="start">
            <mui-badge variant="neutral">Offline</mui-badge>
            <mui-badge variant="positive">Online</mui-badge>
            <mui-badge variant="warning">Busy</mui-badge>
            <mui-badge variant="attention">Do not disturb</mui-badge>
            <mui-badge variant="overlay">IMG</mui-badge>
          </mui-v-stack>
          <story-code-block slot="footer" scrollable>
            &lt;mui-badge variant=&quot;neutral&quot;&gt;Offline&lt;/mui-badge&gt;<br />
            &lt;mui-badge variant=&quot;positive&quot;&gt;Online&lt;/mui-badge&gt;<br />
            &lt;mui-badge variant=&quot;warning&quot;&gt;Busy&lt;/mui-badge&gt;<br />
            &lt;mui-badge variant=&quot;attention&quot;&gt;Do not disturb&lt;/mui-badge&gt;<br />
            &lt;mui-badge variant=&quot;overlay&quot;&gt;IMG&lt;/mui-badge&gt;
          </story-code-block>
        </story-card>

        <story-card id="standalone-colors" title="${storyMeta["standalone-colors"].title}" description="${storyMeta["standalone-colors"].description}" usage="${storyMeta["standalone-colors"].usage}">
          <mui-v-stack slot="body" space="var(--space-300)" alignx="start">
            <mui-h-stack space="var(--space-200)" aligny="center" alignx="start">
              <mui-badge color="grey">Grey</mui-badge>
              <mui-badge color="purple">Purple</mui-badge>
              <mui-badge color="violet">Violet</mui-badge>
              <mui-badge color="pink">Pink</mui-badge>
              <mui-badge color="magenta">Magenta</mui-badge>
            </mui-h-stack>
            <mui-h-stack space="var(--space-200)" aligny="center" alignx="start">
              <mui-badge color="red">Red</mui-badge>
              <mui-badge color="orange">Orange</mui-badge>
              <mui-badge color="amber">Amber</mui-badge>
              <mui-badge color="yellow">Yellow</mui-badge>
              <mui-badge color="lime">Lime</mui-badge>
            </mui-h-stack>
            <mui-h-stack space="var(--space-200)" aligny="center" alignx="start">
              <mui-badge color="green">Green</mui-badge>
              <mui-badge color="teal">Teal</mui-badge>
              <mui-badge color="cyan">Cyan</mui-badge>
              <mui-badge color="blue">Blue</mui-badge>
              <mui-badge color="indigo">Indigo</mui-badge>
            </mui-h-stack>
          </mui-v-stack>
          <story-code-block slot="footer" scrollable>
            &lt;mui-badge color=&quot;grey&quot;&gt;Grey&lt;/mui-badge&gt;<br />
            &lt;mui-badge color=&quot;purple&quot;&gt;Purple&lt;/mui-badge&gt;<br />
            &lt;mui-badge color=&quot;violet&quot;&gt;Violet&lt;/mui-badge&gt;<br />
            &lt;mui-badge color=&quot;pink&quot;&gt;Pink&lt;/mui-badge&gt;<br />
            &lt;mui-badge color=&quot;magenta&quot;&gt;Magenta&lt;/mui-badge&gt;<br />
            &lt;mui-badge color=&quot;red&quot;&gt;Red&lt;/mui-badge&gt;<br />
            &lt;mui-badge color=&quot;orange&quot;&gt;Orange&lt;/mui-badge&gt;<br />
            &lt;mui-badge color=&quot;amber&quot;&gt;Amber&lt;/mui-badge&gt;<br />
            &lt;mui-badge color=&quot;yellow&quot;&gt;Yellow&lt;/mui-badge&gt;<br />
            &lt;mui-badge color=&quot;lime&quot;&gt;Lime&lt;/mui-badge&gt;<br />
            &lt;mui-badge color=&quot;green&quot;&gt;Green&lt;/mui-badge&gt;<br />
            &lt;mui-badge color=&quot;teal&quot;&gt;Teal&lt;/mui-badge&gt;<br />
            &lt;mui-badge color=&quot;cyan&quot;&gt;Cyan&lt;/mui-badge&gt;<br />
            &lt;mui-badge color=&quot;blue&quot;&gt;Blue&lt;/mui-badge&gt;<br />
            &lt;mui-badge color=&quot;indigo&quot;&gt;Indigo&lt;/mui-badge&gt;
          </story-code-block>
        </story-card>

        <story-card class="custom-color-story" id="custom-color" title="${storyMeta["custom-color"].title}" description="${storyMeta["custom-color"].description}" usage="${storyMeta["custom-color"].usage}">
          <mui-v-stack slot="body" space="var(--space-300)" alignx="start">
            <mui-badge color="var(--custom-badge-orange)">Orange Gradient</mui-badge>
            <mui-badge color="var(--custom-badge-blue)">Blue Gradient</mui-badge>
          </mui-v-stack>
          <story-code-block slot="footer" scrollable>
            [data-theme=&quot;light&quot;] .custom-color-story {<br />
            &nbsp;&nbsp;--custom-badge-orange: ${lightOrange};<br />
            &nbsp;&nbsp;--custom-badge-blue: ${lightBlue};<br />
            }<br />
            <br />
            [data-theme=&quot;dark&quot;] .custom-color-story {<br />
            &nbsp;&nbsp;--custom-badge-orange: ${darkOrange};<br />
            &nbsp;&nbsp;--custom-badge-blue: ${darkBlue};<br />
            }<br />
            <br />
            &lt;story-card canvas-background=&quot;var(--surface-elevated-100)&quot;&gt;<br />
            &lt;mui-badge color=&quot;var(--custom-badge-orange)&quot;&gt;Orange Gradient&lt;/mui-badge&gt;<br />
            &lt;mui-badge color=&quot;var(--custom-badge-blue)&quot;&gt;Blue Gradient&lt;/mui-badge&gt;<br />
            &lt;/story-card&gt;
          </story-code-block>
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

        imports='["@muibook/components/mui-badge"]'>
        <story-quicklinks slot="message" heading="Quicklinks" links="${storyItems.map((story) => `${story.key}::${story.title}`).join("|||")}"></story-quicklinks>
        ${stories}
      </story-template>
    `;
  }
}

customElements.define("story-badge", storyBadge);
