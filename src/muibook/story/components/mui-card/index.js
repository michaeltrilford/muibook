import { connectSurfaceExample, surfaceExample } from "../surface-examples.js";
import { getComponentDocs } from "../../../utils/story-data";
import Image from "../../../images/story/image-1080.png";

class storyCards extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  async connectedCallback() {
    const data = await getComponentDocs("Card");
    const storyItems = data?.stories?.items;
    if (!storyItems?.length) {
      this.shadowRoot.innerHTML = `<story-metadata-empty component="Card"></story-metadata-empty>`;
      return;
    }
    const storyMeta = Object.fromEntries(
      storyItems.map((story) => [story.key, { ...story, usage: story.list.join("|||") }]),
    );
    const attrsReference = JSON.stringify([
      {
        component: "mui-card",
        parentAttrs: [],
        childAttrs: [],
      },
      {
        component: "mui-card-body",
        parentAttrs: ["has-card-slat-group", "has-accordion-slat-group", "inner-space-top"],
        childAttrs: [],
      },
      {
        component: "mui-card-footer",
        parentAttrs: ["has-button-group"],
        childAttrs: [],
      },
    ]);

    const styles = /*css*/ `
      :host { display: block; }

      .token-item-menu::part(flex-wrap) {
        flex-wrap: wrap;
        column-gap: var(--space-300);
        row-gap: var(--space-100);
      }

    `;
    const Columns_Action = `1fr 1fr auto`;

    const nestedCard = (enabled, size) => `<mui-card${enabled ? " concentric" : ""} surface="elevated" size="${size}">
  <mui-card-body>
    <mui-card surface="recessed" surface-level="50" size="small">
      <mui-card-body>
        <mui-h-stack alignx="space-between" aligny="center" space="var(--space-200)" wrap>
          <mui-v-stack space="var(--space-000)">
            <mui-body size="large" weight="bold">HND</mui-body>
            <mui-body size="small">Tokyo</mui-body>
          </mui-v-stack>
          <mui-body>→</mui-body>
          <mui-v-stack alignx="end" space="var(--space-000)">
            <mui-body size="large" weight="bold">CTS</mui-body>
            <mui-body size="small">Sapporo</mui-body>
          </mui-v-stack>
        </mui-h-stack>
      </mui-card-body>
    </mui-card>
  </mui-card-body>
</mui-card>`;

    const stories = /*html*/ `
      <mui-v-stack space="var(--space-100)">
        <story-api-types tag="mui-card" title="Card"></story-api-types>
        <story-api-types tag="mui-card-header" title="Card Header"></story-api-types>
        <story-api-types tag="mui-card-body" title="Card Body"></story-api-types>
        <story-api-types tag="mui-card-footer" title="Card Footer"></story-api-types>
      </mui-v-stack>

      ${surfaceExample("card", storyMeta.appearance)}

      <story-card id="concentric" title="${storyMeta.concentric.title}" description="${storyMeta.concentric.description}" usage="${storyMeta.concentric.usage}">
        <mui-v-stack slot="body" space="var(--space-400)" alignx="stretch">
          <mui-h-stack aligny="center" space="var(--space-200)">
            <mui-switch label="Concentric corners" checked size="small"></mui-switch>
            <mui-body size="small">Concentric corners</mui-body>
          </mui-h-stack>
          <mui-select label="Outer padding" size="small" value="small"
            options='[{"label":"None","value":"none"},{"label":"Small","value":"small"},{"label":"Medium","value":"medium"},{"label":"Large","value":"large"}]'></mui-select>
          ${nestedCard(true, "small")}
        </mui-v-stack>
        <story-code-block slot="footer" scrollable></story-code-block>
      </story-card>

      <story-card id="card" title="${storyMeta["card"].title}" description="${storyMeta["card"].description}" usage="${storyMeta["card"].usage}">
        <div slot="body">
          <mui-card>
            <mui-card-header>
              <mui-heading size="3">Card</mui-heading>
            </mui-card-header>
            <mui-card-body>
              <mui-body>Etiam porta sem malesuada magna mollis euismod. Fusce dapibus,
                tellus ac cursus commodo, tortor mauris condimentum nibh, ut
                fermentum massa justo sit amet risus.
              </mui-body>
            </mui-card-body>
          </mui-card>
        </div>
        <story-code-block slot="footer" scrollable>
          &lt;mui-card&gt;
          <br />
          &nbsp;&nbsp;&lt;mui-card-header&gt;
          <br />
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-heading size="3"&gt;...&lt;/mui-heading&gt;
          <br />
          &nbsp;&nbsp;&lt;/mui-card-header&gt;
          <br />
          &nbsp;&nbsp;&lt;mui-card-body&gt;Basic
          card&lt;/mui-card-body&gt;
          <br />
          &lt;/mui-card&gt;
        </story-code-block>
      </story-card>

      <story-card id="layout-grid" title="${storyMeta["layout-grid"].title}" description="${storyMeta["layout-grid"].description}" usage="${storyMeta["layout-grid"].usage}">
        <mui-grid slot="body" col="repeat(2, minmax(0, 1fr))" space="var(--space-400)">
          <mui-card usage="grid">
            <mui-card-header>
              <mui-heading size="3">Starter</mui-heading>
            </mui-card-header>
            <mui-card-body>
              <mui-body>A compact plan for a small team.</mui-body>
            </mui-card-body>
            <mui-card-footer>
              <mui-button-group align="right">
                <mui-button variant="primary">Choose Starter</mui-button>
              </mui-button-group>
            </mui-card-footer>
          </mui-card>
          <mui-card usage="grid">
            <mui-card-header>
              <mui-heading size="3">Professional</mui-heading>
            </mui-card-header>
            <mui-card-body>
              <mui-v-stack space="var(--space-300)">
                <mui-body>Advanced tools for teams coordinating larger projects.</mui-body>
                <mui-body>Includes shared workflows, reporting, permissions, and priority support.</mui-body>
              </mui-v-stack>
            </mui-card-body>
            <mui-card-footer>
              <mui-button-group align="right">
                <mui-button variant="primary">Choose Professional</mui-button>
              </mui-button-group>
            </mui-card-footer>
          </mui-card>
        </mui-grid>
        <story-code-block slot="footer" scrollable>
          &lt;mui-grid col=&quot;repeat(2, minmax(0, 1fr))&quot; space=&quot;var(--space-400)&quot;&gt;<br />
          &nbsp;&nbsp;&lt;mui-card usage=&quot;grid&quot;&gt;...&lt;/mui-card&gt;<br />
          &nbsp;&nbsp;&lt;mui-card usage=&quot;grid&quot;&gt;...&lt;/mui-card&gt;<br />
          &lt;/mui-grid&gt;
        </story-code-block>
      </story-card>

      <story-card id="layout-h-stack" title="${storyMeta["layout-h-stack"].title}" description="${storyMeta["layout-h-stack"].description}" usage="${storyMeta["layout-h-stack"].usage}">
        <mui-h-stack slot="body" aligny="stretch" width="100%" space="var(--space-400)">
          <mui-card usage="h-stack" style="flex: 1 1 0; min-width: 0;">
            <mui-card-header>
              <mui-heading size="3">Starter</mui-heading>
            </mui-card-header>
            <mui-card-body>
              <mui-body>A compact plan for a small team.</mui-body>
            </mui-card-body>
            <mui-card-footer>
              <mui-button-group align="right">
                <mui-button variant="primary">Choose Starter</mui-button>
              </mui-button-group>
            </mui-card-footer>
          </mui-card>
          <mui-card usage="h-stack" style="flex: 1 1 0; min-width: 0;">
            <mui-card-header>
              <mui-heading size="3">Professional</mui-heading>
            </mui-card-header>
            <mui-card-body>
              <mui-v-stack space="var(--space-300)">
                <mui-body>Advanced tools for teams coordinating larger projects.</mui-body>
                <mui-body>Includes shared workflows, reporting, permissions, and priority support.</mui-body>
              </mui-v-stack>
            </mui-card-body>
            <mui-card-footer>
              <mui-button-group align="right">
                <mui-button variant="primary">Choose Professional</mui-button>
              </mui-button-group>
            </mui-card-footer>
          </mui-card>
        </mui-h-stack>
        <story-code-block slot="footer" scrollable>
          &lt;mui-h-stack aligny=&quot;stretch&quot; width=&quot;100%&quot; space=&quot;var(--space-400)&quot;&gt;<br />
          &nbsp;&nbsp;&lt;mui-card usage=&quot;h-stack&quot; style=&quot;flex: 1 1 0; min-width: 0;&quot;&gt;...&lt;/mui-card&gt;<br />
          &nbsp;&nbsp;&lt;mui-card usage=&quot;h-stack&quot; style=&quot;flex: 1 1 0; min-width: 0;&quot;&gt;...&lt;/mui-card&gt;<br />
          &lt;/mui-h-stack&gt;
        </story-code-block>
      </story-card>

      <story-card id="body-sizes" title="${storyMeta["body-sizes"].title}" description="${storyMeta["body-sizes"].description}" usage="${storyMeta["body-sizes"].usage}">
        <mui-grid slot="body" col="repeat(auto-fit, minmax(14rem, 1fr))" space="var(--space-400)">
          <mui-card usage="grid">
            <mui-card-body size="none">
              <mui-body>None</mui-body>
            </mui-card-body>
          </mui-card>
          <mui-card usage="grid">
            <mui-card-body size="small">
              <mui-body>Small</mui-body>
            </mui-card-body>
          </mui-card>
          <mui-card usage="grid">
            <mui-card-body size="medium">
              <mui-body>Medium</mui-body>
            </mui-card-body>
          </mui-card>
          <mui-card usage="grid">
            <mui-card-body size="large">
              <mui-body>Large</mui-body>
            </mui-card-body>
          </mui-card>
        </mui-grid>
        <story-code-block slot="footer" scrollable>
          &lt;mui-card usage=&quot;grid&quot;&gt;&lt;mui-card-body size=&quot;none&quot;&gt;...&lt;/mui-card-body&gt;&lt;/mui-card&gt;<br />
          &lt;mui-card usage=&quot;grid&quot;&gt;&lt;mui-card-body size=&quot;small&quot;&gt;...&lt;/mui-card-body&gt;&lt;/mui-card&gt;<br />
          &lt;mui-card usage=&quot;grid&quot;&gt;&lt;mui-card-body size=&quot;medium&quot;&gt;...&lt;/mui-card-body&gt;&lt;/mui-card&gt;<br />
          &lt;mui-card usage=&quot;grid&quot;&gt;&lt;mui-card-body size=&quot;large&quot;&gt;...&lt;/mui-card-body&gt;&lt;/mui-card&gt;
        </story-code-block>
      </story-card>

      <story-card id="card-footer" title="${storyMeta["card-footer"].title}" description="${storyMeta["card-footer"].description}" usage="${storyMeta["card-footer"].usage}">
        <div slot="body">
          <mui-card>
            <mui-card-header>
              <mui-heading size="3">Title</mui-heading>
            </mui-card-header>
            <mui-card-body>
              <mui-body>Etiam porta sem malesuada magna mollis euismod. Fusce dapibus,
                tellus ac cursus commodo, tortor mauris condimentum nibh, ut
                fermentum massa justo sit amet risus.
              </mui-body>
            </mui-card-body>
            <mui-card-footer>
              <mui-button-group align="right">
                <mui-button variant="secondary">Cancel</mui-button>
                <mui-button variant="primary">Submit</mui-button>
              </mui-button-group>
            </mui-card-footer>
          </mui-card>
        </div>
        <story-code-block slot="footer" scrollable>
          &lt;mui-card&gt;
          <br />
          &nbsp;&nbsp;&lt;mui-card-header&gt;
          <br />
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-heading size="3"&gt;...&lt;/mui-heading&gt;
          <br />
          &nbsp;&nbsp;&lt;/mui-card-header&gt;
          <br />
          &nbsp;&nbsp;&lt;mui-card-body&gt;...&lt;/mui-card-body&gt;
          <br />
          &nbsp;&nbsp;&lt;mui-card-footer&gt;
          <br />
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-button-group align="right"&gt;
          <br />
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-button
          variant="secondary">Cancel&lt;/mui-button&gt;
          <br />
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-button
          variant="primary">Submit&lt;/mui-button&gt;
          <br />
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-button-group&gt;
          <br />
          &nbsp;&nbsp;&lt;/mui-card-footer&gt;
          <br />
          &lt;/mui-card&gt;
        </story-code-block>
      </story-card>

      <story-card id="card-image" title="${storyMeta["card-image"].title}" description="${storyMeta["card-image"].description}" usage="${storyMeta["card-image"].usage}">
        <div slot="body">
          <mui-card>
            <mui-card-header>
              <mui-heading size="3">Title</mui-heading>
            </mui-card-header>
            <mui-card-body>
              <mui-image>
                <img slot="image" src="${Image}" alt="image-1080" />
              </mui-image>
            </mui-card-body>
          </mui-card>
        </div>
        <story-code-block slot="footer" scrollable>
          &lt;mui-card&gt;
          <br />
          &nbsp;&nbsp;&lt;mui-card-header&gt;
          <br />
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-heading size="3"&gt;...&lt;/mui-heading&gt;
          <br />
          &nbsp;&nbsp;&lt;/mui-card-header&gt;
          <br />
          &nbsp;&nbsp;&lt;mui-card-body&gt;
          <br />
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-image&gt;
          <br />
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;img slot="image" src="images/story/image-1080.png" alt="image-1080" /&gt;
          <br />
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-image&gt;
          <br />
          &nbsp;&nbsp;&lt;/mui-card-body&gt;
          <br />
          &lt;/mui-card&gt;
        </story-code-block>
      </story-card>

      <story-card id="card-table" title="${storyMeta["card-table"].title}" description="${storyMeta["card-table"].description}" usage="${storyMeta["card-table"].usage}">
        <div slot="body">
          <mui-card>
            <mui-card-body>
              <mui-table>
                <mui-row-group heading>
                  <mui-row columns="${Columns_Action}">
                    <mui-cell>Office</mui-cell>
                    <mui-cell>Cost</mui-cell>
                    <mui-cell action></mui-cell>
                  </mui-row>
                </mui-row-group>
                <mui-row-group>
                  <mui-row columns="${Columns_Action}">
                    <mui-cell>Whalen</mui-cell>
                    <mui-cell>$1,100.00</mui-cell>
                    <mui-cell action>
                      <mui-dropdown position="right" size="medium">
                        <mui-button variant="tertiary" slot="action"><mui-icon-ellipsis size="medium"></mui-icon-ellipsis></mui-button>
                        <mui-menu>
                          <mui-button>Option one</mui-button>
                          <mui-button>Option two</mui-button>
                        </mui-menu>
                      </mui-dropdown>
                    </mui-cell>
                  </mui-row>
                  <mui-row columns="${Columns_Action}">
                    <mui-cell>Whalen</mui-cell>
                    <mui-cell>$1,100.00</mui-cell>
                    <mui-cell action>
                      <mui-dropdown position="right" size="medium">
                        <mui-button variant="tertiary" slot="action"><mui-icon-ellipsis size="medium"></mui-icon-ellipsis></mui-button>
                        <mui-menu>
                          <mui-button>Option one</mui-button>
                          <mui-button>Option two</mui-button>
                        </mui-menu>
                      </mui-dropdown>
                    </mui-cell>
                  </mui-row>
                </mui-row-group>
              </mui-table>
            </mui-card-body>
          </mui-card>
        </div>
        <story-code-block slot="footer" scrollable>
          const Columns_Action = &#96;1fr 1fr auto&#96;;<br>
          <br>
          &lt;mui-card&gt;<br>
          &nbsp;&nbsp;&lt;mui-card-body&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-table&gt;
          <br />
          <br />
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;// Table Header
          <br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;/////////////////////////////////////
          <br />
          <br />
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-row-group heading&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-row columns="\${Columns_Action}"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-cell&gt;...&lt;/mui-cell&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-cell&gt;...&lt;/mui-cell&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-cell action&gt;&lt;/mui-cell&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-row&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-row-group&gt;
          <br />
          <br />
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;// Table Body
          <br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;/////////////////////////////////////
          <br />
          <br />
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-row-group&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-row columns="\${Columns_Action}"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-cell&gt;...&lt;/mui-cell&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-cell&gt;...&lt;/mui-cell&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-cell action&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-button variant="tertiary"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-icon-ellipsis&gt;&lt;/mui-icon-ellipsis&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-button&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-cell&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-row&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-row columns="\${Columns_Action}"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-cell&gt;...&lt;/mui-cell&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-cell&gt;...&lt;/mui-cell&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-cell action&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-dropdown size=&quot;medium&quot; position="right"&gt;&lt;mui-menu&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;...<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-menu&gt;&lt;/mui-dropdown&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-cell&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-row&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-row-group&gt;<br>
          <br>
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-table&gt;<br>
          &nbsp;&nbsp;&lt;/mui-card-body&gt;<br>
          &lt;/mui-card&gt;
        </story-code-block>
      </story-card>

      <story-card id="card-header-and-table" title="${storyMeta["card-header-and-table"].title}" description="${storyMeta["card-header-and-table"].description}" usage="${storyMeta["card-header-and-table"].usage}">
        <div slot="body">
          <mui-card>
            <mui-card-header>
              <mui-heading size="3">Design Tools</mui-heading>
            </mui-card-header>
            <mui-rule></mui-rule>
            <mui-card-body>
              <mui-table>
                <mui-row-group heading>
                  <mui-row columns="${Columns_Action}">
                    <mui-cell>Company</mui-cell>
                    <mui-cell>Cost</mui-cell>
                    <mui-cell action>
                    </mui-cell>
                  </mui-row>
                </mui-row-group>
                <mui-row-group>
                  <mui-row columns="${Columns_Action}">
                    <mui-cell>Figma</mui-cell>
                    <mui-cell>$20.00</mui-cell>
                    <mui-cell action>
                      <mui-dropdown position="right" size="medium">
                        <mui-button variant="tertiary" slot="action"><mui-icon-ellipsis size="medium"></mui-icon-ellipsis></mui-button>
                        <mui-menu>
                          <mui-button>Option one</mui-button>
                          <mui-button>Option two</mui-button>
                        </mui-menu>
                      </mui-dropdown>
                    </mui-cell>
                  </mui-row>
                  <mui-row columns="${Columns_Action}">
                    <mui-cell>Sketch</mui-cell>
                    <mui-cell>$12.00</mui-cell>
                    <mui-cell action>
                      <mui-dropdown position="right" size="medium">
                        <mui-button variant="tertiary" slot="action"><mui-icon-ellipsis size="medium"></mui-icon-ellipsis></mui-button>
                        <mui-menu>
                          <mui-button>Option one</mui-button>
                          <mui-button>Option two</mui-button>
                        </mui-menu>
                      </mui-dropdown>
                    </mui-cell>
                  </mui-row>
                </mui-row-group>
              </mui-table>
            </mui-card-body>
          </mui-card>
        </div>
        <story-code-block slot="footer" scrollable>
          const Columns_Action = &#96;1fr 1fr auto&#96;;<br>
          <br>
          &lt;mui-card&gt;<br>
          &nbsp;&nbsp;&lt;mui-card-header&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-heading size="3"&gt;Title&lt;/mui-heading&gt;<br>
          &nbsp;&nbsp;&lt;/mui-card-header&gt;<br>
          &nbsp;&nbsp;&lt;mui-rule&gt;&lt;/mui-rule&gt;<br>
          &nbsp;&nbsp;&lt;mui-card-body&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-table&gt;
          <br />
          <br />
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;// Table Header
          <br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;/////////////////////////////////////
          <br />
          <br />
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-row-group heading&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-row columns="\${Columns_Action}"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-cell&gt;...&lt;/mui-cell&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-cell&gt;...&lt;/mui-cell&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-cell action&gt;&lt;/mui-cell&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-row&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-row-group&gt;<br>
          <br />
          <br />
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;// Table Body
          <br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;/////////////////////////////////////
          <br />
          <br />
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-row-group&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-row columns="\${Columns_Action}"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-cell&gt;...&lt;/mui-cell&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-cell&gt;...&lt;/mui-cell&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-cell action&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-dropdown size=&quot;medium&quot; position="right"&gt;&lt;mui-menu&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;...<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-menu&gt;&lt;/mui-dropdown&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-cell&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-row&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-row columns="\${Columns_Action}"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-cell&gt;...&lt;/mui-cell&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-cell&gt;...&lt;/mui-cell&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-cell action&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-dropdown size=&quot;medium&quot; position="right"&gt;&lt;mui-menu&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;...<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-menu&gt;&lt;/mui-dropdown&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-cell&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-row&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-row-group&gt;<br>
          <br>
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-table&gt;<br>
          &nbsp;&nbsp;&lt;/mui-card-body&gt;<br>
          &lt;/mui-card&gt;
        </story-code-block>
      </story-card>

      <story-card id="slat-group" title="${storyMeta["slat-group"].title}" description="${storyMeta["slat-group"].description}" usage="${storyMeta["slat-group"].usage}">
        <mui-card slot="body">

          <mui-card-header>
            <mui-heading size="3">Account Activity</mui-heading>
            <mui-body>Here’s a summary of recent actions on your account.</mui-body>
          </mui-card-header>

          <mui-card-body>
            <!-- Today -->
            <mui-slat-group>
              <mui-slat variant="header">
                <mui-heading slot="start" size="6">Today</mui-heading>
                <mui-h-stack slot="end" alignX="end">
                  <mui-body size="small">22 July 2025</mui-body>
                </mui-h-stack>
              </mui-slat>
              <mui-slat variant="action">
                <mui-v-stack slot="start" space="0">
                  <mui-body size="small" weight="bold">Signed in from new device</mui-body>
                  <mui-body size="x-small">Location: Sydney, Australia</mui-body>
                </mui-v-stack>
                <mui-v-stack space="0" slot="end" alignX="end">
                  <mui-body size="x-small">10:32 AM</mui-body>
                </mui-v-stack>
              </mui-slat>
              <mui-slat variant="action">
                <mui-v-stack slot="start" space="0">
                  <mui-body size="small" weight="bold">Password changed</mui-body>
                  <mui-body size="x-small">Security settings updated</mui-body>
                </mui-v-stack>
                <mui-v-stack space="0" slot="end" alignX="end">
                  <mui-body size="x-small">08:47 AM</mui-body>
                </mui-v-stack>
              </mui-slat>
              <!-- Yesterday -->
              <mui-slat variant="header">
                <mui-heading slot="start" size="6">Yesterday</mui-heading>
                <mui-h-stack slot="end" alignX="end">
                  <mui-body size="small">21 July 2025</mui-body>
                </mui-h-stack>
              </mui-slat>
              <mui-slat variant="action">
                <mui-v-stack slot="start" space="0">
                  <mui-body size="small" weight="bold">2FA code sent</mui-body>
                  <mui-body size="x-small">Method: SMS</mui-body>
                </mui-v-stack>
                <mui-v-stack space="0" slot="end" alignX="end">
                  <mui-body size="x-small">04:19 PM</mui-body>
                </mui-v-stack>
              </mui-slat>
            </mui-slat-group>
          </mui-card-body>

        </mui-card>

        <story-code-block slot="footer" scrollable>
          &lt;mui-card&gt;<br>
          &nbsp;&nbsp;&lt;mui-card-header&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-heading size="3"&gt;Account Activity&lt;/mui-heading&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-body&gt;Here’s a summary of recent actions on your account.&lt;/mui-body&gt;<br>
          &nbsp;&nbsp;&lt;/mui-card-header&gt;<br><br>

          &nbsp;&nbsp;&lt;mui-card-body&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;!-- Today --&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-slat-group&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-slat variant="header"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-heading slot="start" size="6"&gt;Today&lt;/mui-heading&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-h-stack slot="end" alignX="end"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-body size="small"&gt;22 July 2025&lt;/mui-body&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-h-stack&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-slat&gt;<br>

          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-slat variant="action"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-v-stack slot="start" space="0"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-body size="small" weight="bold"&gt;Signed in from new device&lt;/mui-body&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-body size="x-small"&gt;Location: Sydney, Australia&lt;/mui-body&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-v-stack&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-v-stack space="0" slot="end" alignX="end"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-body size="x-small"&gt;10:32 AM&lt;/mui-body&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-v-stack&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-slat&gt;<br>

          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-slat variant="action"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-v-stack slot="start" space="0"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-body size="small" weight="bold"&gt;Password changed&lt;/mui-body&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-body size="x-small"&gt;Security settings updated&lt;/mui-body&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-v-stack&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-v-stack space="0" slot="end" alignX="end"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-body size="x-small"&gt;08:47 AM&lt;/mui-body&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-v-stack&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-slat&gt;<br><br>

          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;!-- Yesterday --&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-slat variant="header"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-heading slot="start" size="6"&gt;Yesterday&lt;/mui-heading&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-h-stack slot="end" alignX="end"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-body size="small"&gt;21 July 2025&lt;/mui-body&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-h-stack&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-slat&gt;<br>

          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-slat variant="action"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-v-stack slot="start" space="0"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-body size="small" weight="bold"&gt;2FA code sent&lt;/mui-body&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-body size="x-small"&gt;Method: SMS&lt;/mui-body&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-v-stack&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-v-stack space="0" slot="end" alignX="end"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-body size="x-small"&gt;04:19 PM&lt;/mui-body&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-v-stack&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-slat&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-slat-group&gt;<br>
          &nbsp;&nbsp;&lt;/mui-card-body&gt;<br>
          &lt;/mui-card&gt;
        </story-code-block>
      </story-card>

      <story-card id="slat-group-dividers" title="${storyMeta["slat-group-dividers"].title}" description="${storyMeta["slat-group-dividers"].description}" usage="${storyMeta["slat-group-dividers"].usage}">
        <mui-card slot="body">

          <mui-card-header>
            <mui-heading size="3">Account Activity</mui-heading>
            <mui-body>Here’s a summary of recent actions on your account.</mui-body>
          </mui-card-header>

          <mui-card-body>
            <!-- Today -->
            <mui-slat-group>
              <mui-rule></mui-rule>
              <mui-slat variant="header">
                <mui-heading slot="start" size="6">Today</mui-heading>
                <mui-h-stack slot="end" alignX="end">
                  <mui-body size="small">22 July 2025</mui-body>
                </mui-h-stack>
              </mui-slat>
              <mui-slat variant="action">
                <mui-v-stack slot="start" space="0">
                  <mui-body size="small" weight="bold">Signed in from new device</mui-body>
                  <mui-body size="x-small">Location: Sydney, Australia</mui-body>
                </mui-v-stack>
                <mui-v-stack space="0" slot="end" alignX="end">
                  <mui-body size="x-small">10:32 AM</mui-body>
                </mui-v-stack>
              </mui-slat>
              <mui-slat variant="action">
                <mui-v-stack slot="start" space="0">
                  <mui-body size="small" weight="bold">Password changed</mui-body>
                  <mui-body size="x-small">Security settings updated</mui-body>
                </mui-v-stack>
                <mui-v-stack space="0" slot="end" alignX="end">
                  <mui-body size="x-small">08:47 AM</mui-body>
                </mui-v-stack>
              </mui-slat>
              <mui-rule></mui-rule>
              <!-- Yesterday -->
              <mui-slat variant="header">
                <mui-heading slot="start" size="6">Yesterday</mui-heading>
                <mui-h-stack slot="end" alignX="end">
                  <mui-body size="small">21 July 2025</mui-body>
                </mui-h-stack>
              </mui-slat>
              <mui-slat variant="action">
                <mui-v-stack slot="start" space="0">
                  <mui-body size="small" weight="bold">2FA code sent</mui-body>
                  <mui-body size="x-small">Method: SMS</mui-body>
                </mui-v-stack>
                <mui-v-stack space="0" slot="end" alignX="end">
                  <mui-body size="x-small">04:19 PM</mui-body>
                </mui-v-stack>
              </mui-slat>
            </mui-slat-group>
          </mui-card-body>

        </mui-card>

        <story-code-block slot="footer" scrollable>
          &lt;mui-card&gt;<br>
          &nbsp;&nbsp;&lt;mui-card-header&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-heading size="3"&gt;Account Activity&lt;/mui-heading&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-body&gt;Here’s a summary of recent actions on your account.&lt;/mui-body&gt;<br>
          &nbsp;&nbsp;&lt;/mui-card-header&gt;<br><br>

          &nbsp;&nbsp;&lt;mui-card-body&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;!-- Today --&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-slat-group&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-rule&gt;&lt;/mui-rule&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-slat variant="header"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-heading slot="start" size="6"&gt;Today&lt;/mui-heading&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-h-stack slot="end" alignX="end"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-body size="small"&gt;22 July 2025&lt;/mui-body&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-h-stack&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-slat&gt;<br><br>

          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-slat variant="action"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-v-stack slot="start" space="0"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-body size="small" weight="bold"&gt;Signed in from new device&lt;/mui-body&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-body size="x-small"&gt;Location: Sydney, Australia&lt;/mui-body&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-v-stack&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-v-stack space="0" slot="end" alignX="end"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-body size="x-small"&gt;10:32 AM&lt;/mui-body&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-v-stack&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-slat&gt;<br><br>

          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-slat variant="action"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-v-stack slot="start" space="0"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-body size="small" weight="bold"&gt;Password changed&lt;/mui-body&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-body size="x-small"&gt;Security settings updated&lt;/mui-body&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-v-stack&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-v-stack space="0" slot="end" alignX="end"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-body size="x-small"&gt;08:47 AM&lt;/mui-body&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-v-stack&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-slat&gt;<br><br>

          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-rule&gt;&lt;/mui-rule&gt;<br><br>

          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;!-- Yesterday --&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-slat variant="header"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-heading slot="start" size="6"&gt;Yesterday&lt;/mui-heading&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-h-stack slot="end" alignX="end"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-body size="small"&gt;21 July 2025&lt;/mui-body&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-h-stack&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-slat&gt;<br><br>

          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-slat variant="action"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-v-stack slot="start" space="0"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-body size="small" weight="bold"&gt;2FA code sent&lt;/mui-body&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-body size="x-small"&gt;Method: SMS&lt;/mui-body&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-v-stack&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-v-stack space="0" slot="end" alignX="end"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-body size="x-small"&gt;04:19 PM&lt;/mui-body&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-v-stack&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-slat&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-slat-group&gt;<br>
          &nbsp;&nbsp;&lt;/mui-card-body&gt;<br>
          &lt;/mui-card&gt;
        </story-code-block>

      </story-card>

      <story-card id="card-slat-detection" title="${storyMeta["card-slat-detection"].title}" description="${storyMeta["card-slat-detection"].description}" usage="${storyMeta["card-slat-detection"].usage}">
        <div slot="body">
          <mui-card>
            <mui-card-body>
              <mui-accordion-group exclusive>
                <mui-accordion-block heading="Default">
                  <mui-v-stack slot="detail">
                    <mui-body>Use the mui-slat-group and when placed inside of a mui-card, the usage=“card” attribute is automatically applied for consistent styling.</mui-body>
                    <mui-slat-group>
                      <mui-slat variant="header">
                        <mui-heading slot="start" size="6">Today</mui-heading>
                        <mui-h-stack slot="end" alignX="end">
                          <mui-body size="small">22 July 2025</mui-body>
                        </mui-h-stack>
                      </mui-slat>
                      <mui-slat variant="action">
                        <mui-v-stack slot="start" space="0">
                          <mui-body size="small" weight="bold">Signed in from new device</mui-body>
                          <mui-body size="x-small">Location: Sydney, Australia</mui-body>
                        </mui-v-stack>
                        <mui-v-stack space="0" slot="end" alignX="end">
                          <mui-body size="x-small">10:32 AM</mui-body>
                        </mui-v-stack>
                      </mui-slat>
                      <mui-slat variant="action">
                        <mui-v-stack slot="start" space="0">
                          <mui-body size="small" weight="bold">Password changed</mui-body>
                          <mui-body size="x-small">Security settings updated</mui-body>
                        </mui-v-stack>
                        <mui-v-stack space="0" slot="end" alignX="end">
                          <mui-body size="x-small">08:47 AM</mui-body>
                        </mui-v-stack>
                      </mui-slat>
                      <mui-rule></mui-rule>
                      <!-- Yesterday -->
                      <mui-slat variant="header">
                        <mui-heading slot="start" size="6">Yesterday</mui-heading>
                        <mui-h-stack slot="end" alignX="end">
                          <mui-body size="small">21 July 2025</mui-body>
                        </mui-h-stack>
                      </mui-slat>
                      <mui-slat variant="action">
                        <mui-v-stack slot="start" space="0">
                          <mui-body size="small" weight="bold">2FA code sent</mui-body>
                          <mui-body size="x-small">Method: SMS</mui-body>
                        </mui-v-stack>
                        <mui-v-stack space="0" slot="end" alignX="end">
                          <mui-body size="x-small">04:19 PM</mui-body>
                        </mui-v-stack>
                      </mui-slat>
                    </mui-slat-group>
                  </mui-v-stack>

                </mui-accordion-block>
                <mui-accordion-block heading="Opt-out">
                  <mui-v-stack slot="detail" space="var(--space-200)" style="max-width: 400px; margin: var(--space-200) auto 0;">
                    <mui-body style="padding-left: var(--space-400); padding-right: var(--space-400)">Opt-out by simply not using the mui-slat-group helper, however extra effort is required to craft the layout.</mui-body>
                    <mui-v-stack space="var(--space-000)">
                      <mui-slat variant="header">
                        <mui-heading slot="start" size="6">Today</mui-heading>
                        <mui-h-stack slot="end" alignX="end">
                          <mui-body size="small">22 July 2025</mui-body>
                        </mui-h-stack>
                      </mui-slat>
                      <mui-slat variant="action">
                        <mui-v-stack slot="start" space="0">
                          <mui-body size="small" weight="bold">Signed in from new device</mui-body>
                          <mui-body size="x-small">Location: Sydney, Australia</mui-body>
                        </mui-v-stack>
                        <mui-v-stack space="0" slot="end" alignX="end">
                          <mui-body size="x-small">10:32 AM</mui-body>
                        </mui-v-stack>
                      </mui-slat>
                      <mui-slat variant="action">
                        <mui-v-stack slot="start" space="0">
                          <mui-body size="small" weight="bold">Password changed</mui-body>
                          <mui-body size="x-small">Security settings updated</mui-body>
                        </mui-v-stack>
                        <mui-v-stack space="0" slot="end" alignX="end">
                          <mui-body size="x-small">08:47 AM</mui-body>
                        </mui-v-stack>
                      </mui-slat>
                      <mui-rule style="margin-top: var(--space-300)"></mui-rule>
                      <!-- Yesterday -->
                      <mui-slat variant="header">
                        <mui-heading slot="start" size="6">Yesterday</mui-heading>
                        <mui-h-stack slot="end" alignX="end">
                          <mui-body size="small">21 July 2025</mui-body>
                        </mui-h-stack>
                      </mui-slat>
                      <mui-slat variant="action">
                        <mui-v-stack slot="start" space="0">
                          <mui-body size="small" weight="bold">2FA code sent</mui-body>
                          <mui-body size="x-small">Method: SMS</mui-body>
                        </mui-v-stack>
                        <mui-v-stack space="0" slot="end" alignX="end">
                          <mui-body size="x-small">04:19 PM</mui-body>
                        </mui-v-stack>
                      </mui-slat>
                    </mui-v-stack>
                  </mui-v-stack>
                </mui-accordion-block>
              </mui-accordion-group>
            </mui-card-body>
          </mui-card>
        </div>
        <story-code-block slot="footer" scrollable>
          &lt;mui-card&gt;<br>
          &nbsp;&nbsp;&lt;mui-card-body&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-accordion-group exclusive&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-accordion-block heading="Default"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-v-stack slot="detail"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-body&gt;Use the mui-slat-group and when placed inside of a mui-card, the usage=“card” attribute is automatically applied for consistent styling.&lt;/mui-body&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-slat-group&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-slat variant="header"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-heading slot="start" size="6"&gt;Today&lt;/mui-heading&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-h-stack slot="end" alignX="end"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-body size="small"&gt;22 July 2025&lt;/mui-body&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-h-stack&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-slat&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-slat variant="action"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-v-stack slot="start" space="0"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-body size="small" weight="bold"&gt;Signed in from new device&lt;/mui-body&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-body size="x-small"&gt;Location: Sydney, Australia&lt;/mui-body&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-v-stack&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-v-stack space="0" slot="end" alignX="end"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-body size="x-small"&gt;10:32 AM&lt;/mui-body&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-v-stack&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-slat&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-slat variant="action"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-v-stack slot="start" space="0"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-body size="small" weight="bold"&gt;Password changed&lt;/mui-body&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-body size="x-small"&gt;Security settings updated&lt;/mui-body&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-v-stack&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-v-stack space="0" slot="end" alignX="end"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-body size="x-small"&gt;08:47 AM&lt;/mui-body&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-v-stack&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-slat&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-rule&gt;&lt;/mui-rule&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-slat-group&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-v-stack&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-accordion-block&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-accordion-block heading="Opt-out"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-v-stack slot="detail" space="var(--space-200)" style="max-width: 400px; margin: var(--space-200) auto 0;"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;...<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-v-stack&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-accordion-block&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-accordion-group&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-card-body&gt;<br>
          &lt;/mui-card&gt;
        </story-code-block>
      </story-card>

      <story-card id="card-accordion" title="${storyMeta["card-accordion"].title}" description="${storyMeta["card-accordion"].description}" usage="${storyMeta["card-accordion"].usage}">
        <div slot="body">
          <mui-card>
            <mui-card-body>
              <mui-accordion-group exclusive>
                <mui-accordion-block heading="Heading">
                  <div slot="detail">
                      Content
                  </div>
                </mui-accordion-block>
                <mui-accordion-block heading="Heading">
                  <div slot="detail">
                      Content
                  </div>
                </mui-accordion-block>
              </mui-accordion-group>
            </mui-card-body>
          </mui-card>
        </div>
        <story-code-block slot="footer" scrollable>
          &lt;mui-card&gt;<br>
          &nbsp;&nbsp;&lt;mui-card-body&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-accordion-group exclusive&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-accordion-block heading="Heading"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;div slot="detail"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Content<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/div&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-accordion-block&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-accordion-block heading="Heading"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;div slot="detail"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Content<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/div&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-accordion-block&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-accordion-group&gt;<br>
          &nbsp;&nbsp;&lt;/mui-card-body&gt;<br>
          &lt;/mui-card&gt;
        </story-code-block>
      </story-card>

      <story-card id="card-header-and-accordion" title="${storyMeta["card-header-and-accordion"].title}" description="${storyMeta["card-header-and-accordion"].description}" usage="${storyMeta["card-header-and-accordion"].usage}">
        <div slot="body">
          <mui-card>
            <mui-card-header>
              <mui-heading size="3">Title</mui-heading>
            </mui-card-header>
            <mui-rule></mui-rule>
            <mui-card-body>
              <mui-accordion-group exclusive>
                <mui-accordion-block heading="Heading">
                  <div slot="detail">
                      Content
                  </div>
                </mui-accordion-block>
                <mui-accordion-block heading="Heading">
                  <div slot="detail">
                      Content
                  </div>
                </mui-accordion-block>
              </mui-accordion-group>
            </mui-card-body>
          </mui-card>
        </div>
        <story-code-block slot="footer" scrollable>
          &lt;mui-card&gt;<br>
          &nbsp;&nbsp;&lt;mui-card-header&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-heading size="3"&gt;Title&lt;/mui-heading&gt;<br>
          &nbsp;&nbsp;&lt;/mui-card-header&gt;<br>
          &nbsp;&nbsp;&lt;mui-rule&gt;&lt;/mui-rule&gt;<br>
          &nbsp;&nbsp;&lt;mui-card-body&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-accordion-group exclusive&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-accordion-block heading="Heading"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;div slot="detail"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Content<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/div&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-accordion-block&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-accordion-block heading="Heading"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;div slot="detail"&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Content<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/div&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-accordion-block&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;/mui-accordion-group&gt;<br>
          &nbsp;&nbsp;&lt;/mui-card-body&gt;<br>
          &lt;/mui-card&gt;
        </story-code-block>
      </story-card>

      <story-card id="body-size-slat-offsets" title="${storyMeta["body-size-slat-offsets"].title}" description="${storyMeta["body-size-slat-offsets"].description}" usage="${storyMeta["body-size-slat-offsets"].usage}">
        <mui-grid slot="body" col="minmax(0, 1fr)" space="var(--space-400)">
          <mui-card usage="grid" size="none">
            <mui-card-header>
              <mui-heading size="5">Title (Visual Test Only - Avoid)</mui-heading>
              <mui-body size="small">Description</mui-body>
            </mui-card-header>
            <mui-card-body>

              <mui-v-stack space="var(--space-025)" style="margin-top: var(--space-200)">
                <mui-v-stack space="var(--space-000)">
                  <mui-heading size="6">Title</mui-heading>
                  <mui-body size="x-small">Description</mui-body>
                </mui-v-stack>
                <mui-slat-group>
                  <mui-slat variant="header" size="x-small">
                    <mui-heading slot="start" size="6">Heading</mui-heading>
                    <mui-h-stack slot="end" alignX="end">
                      <mui-body size="x-small">End slot</mui-body>
                    </mui-h-stack>
                  </mui-slat>
                  <mui-slat variant="action" size="x-small" col="1fr auto">
                    <mui-v-stack slot="start" space="var(--space-000)">
                      <mui-body weight="bold" size="small">Account details</mui-body>
                      <mui-body variant="secondary" size="x-small">Review your personal information</mui-body>
                    </mui-v-stack>
                  </mui-slat>
                  <mui-slat variant="row" size="x-small">
                    <mui-v-stack slot="start" space="var(--space-000)">
                      <mui-body weight="bold" size="small">Account details</mui-body>
                      <mui-body variant="secondary" size="x-small">Review your personal information</mui-body>
                    </mui-v-stack>
                    <mui-v-stack space="var(--space-000)" slot="end" alignx="end">
                      <mui-body size="x-small" weight="regular" variant="default">Pending</mui-body>
                      <mui-body size="x-small" weight="regular" variant="default">-$8.12</mui-body>
                    </mui-v-stack>
                  </mui-slat>
                </mui-slat-group>
              </mui-v-stack>

            </mui-card-body>
            <mui-card-footer>
              <mui-button-group align="right">
                <mui-button variant="secondary">Cancel</mui-button>
                <mui-button variant="primary">Submit</mui-button>
              </mui-button-group>
            </mui-card-footer>

          </mui-card>
          <mui-card usage="grid" size="small">
            <mui-card-header>
              <mui-heading size="4">Title</mui-heading>
              <mui-body>Description</mui-body>
            </mui-card-header>
            <mui-card-body>

              <mui-v-stack space="var(--space-050)">
                <mui-v-stack space="var(--space-000)">
                  <mui-heading size="5">Title</mui-heading>
                  <mui-body size="small">Description</mui-body>
                </mui-v-stack>
                <mui-slat-group>
                  <mui-slat variant="header" size="small">
                    <mui-heading slot="start" size="6">Heading</mui-heading>
                    <mui-h-stack slot="end" alignX="end">
                      <mui-body size="small">End slot</mui-body>
                    </mui-h-stack>
                  </mui-slat>
                  <mui-slat variant="action" size="small" col="1fr auto">
                    <mui-v-stack slot="start" space="var(--space-000)">
                      <mui-body weight="bold">Account details</mui-body>
                      <mui-body variant="secondary" size="small">Review your personal information</mui-body>
                    </mui-v-stack>
                  </mui-slat>
                  <mui-slat variant="row" size="small">
                    <mui-v-stack slot="start" space="var(--space-000)">
                      <mui-body weight="bold">Account details</mui-body>
                      <mui-body variant="secondary" size="small">Review your personal information</mui-body>
                    </mui-v-stack>
                    <mui-v-stack space="var(--space-000)" slot="end" alignx="end">
                      <mui-body size="small" weight="regular" variant="default">Pending</mui-body>
                      <mui-body size="small" weight="regular" variant="default">-$8.12</mui-body>
                    </mui-v-stack>
                  </mui-slat>
                </mui-slat-group>
              </mui-v-stack>

            </mui-card-body>

            <mui-card-footer>
              <mui-button-group align="right">
                <mui-button variant="secondary">Cancel</mui-button>
                <mui-button variant="primary">Submit</mui-button>
              </mui-button-group>
            </mui-card-footer>
          </mui-card>

          <mui-card usage="grid" size="medium">
            <mui-card-header>
              <mui-heading size="3">Title</mui-heading>
              <mui-body>Description</mui-body>
            </mui-card-header>
            <mui-card-body>

              <mui-v-stack space="var(--space-500)">
                <mui-v-stack space="var(--space-000)">
                  <mui-heading size="4">Title</mui-heading>
                  <mui-body size="small">Description</mui-body>
                </mui-v-stack>
                <mui-slat-group>
                  <mui-slat variant="header" size="medium">
                    <mui-heading slot="start" size="6">Heading</mui-heading>
                    <mui-h-stack slot="end" alignX="end">
                      <mui-body size="small">End slot</mui-body>
                    </mui-h-stack>
                  </mui-slat>
                  <mui-slat variant="action" size="medium">
                    <mui-v-stack slot="start" space="var(--space-000)">
                      <mui-body weight="bold">Account details</mui-body>
                      <mui-body variant="secondary" size="small">Review your personal information</mui-body>
                    </mui-v-stack>
                  </mui-slat>
                  <mui-slat variant="row" size="medium">
                    <mui-v-stack slot="start" space="var(--space-000)">
                      <mui-body weight="bold">Account details</mui-body>
                      <mui-body variant="secondary" size="small">Review your personal information</mui-body>
                    </mui-v-stack>
                    <mui-v-stack space="var(--space-000)" slot="end" alignx="end">
                      <mui-body size="small" weight="regular" variant="default">Pending</mui-body>
                      <mui-body size="small" weight="regular" variant="default">-$8.12</mui-body>
                    </mui-v-stack>
                  </mui-slat>
                </mui-slat-group>
              </mui-v-stack>
            </mui-card-body>
            <mui-card-footer>
              <mui-button-group align="right">
                <mui-button variant="secondary">Cancel</mui-button>
                <mui-button variant="primary">Submit</mui-button>
              </mui-button-group>
            </mui-card-footer>
          </mui-card>

          <mui-card usage="grid" size="large">
            <mui-card-header>
              <mui-heading size="2">Title</mui-heading>
              <mui-body size="large">Description</mui-body>
            </mui-card-header>
            <mui-card-body>

              <mui-v-stack>

                <mui-v-stack space="var(--space-000)">
                  <mui-heading size="3">Title</mui-heading>
                  <mui-body>Description</mui-body>
                </mui-v-stack>

                <mui-slat-group>
                  <mui-slat variant="header" size="large">
                    <mui-heading slot="start" size="6">Heading</mui-heading>
                    <mui-h-stack slot="end" alignX="end">
                      <mui-body size="small">End slot</mui-body>
                    </mui-h-stack>
                  </mui-slat>
                  <mui-slat variant="action" size="large" col="1fr auto">
                    <mui-v-stack slot="start" space="var(--space-000)">
                      <mui-body weight="bold" size="large">Account details</mui-body>
                      <mui-body variant="secondary" size="small">Review your personal information</mui-body>
                    </mui-v-stack>
                  </mui-slat>
                  <mui-slat variant="row" size="large">
                    <mui-v-stack slot="start" space="var(--space-000)">
                      <mui-body weight="bold" size="large">Account details</mui-body>
                      <mui-body variant="secondary" size="small">Review your personal information</mui-body>
                    </mui-v-stack>
                    <mui-v-stack space="var(--space-000)" slot="end" alignx="end">
                      <mui-body size="small" weight="regular" variant="default">Pending</mui-body>
                      <mui-body size="small" weight="regular" variant="default">-$8.12</mui-body>
                    </mui-v-stack>
                  </mui-slat>
                </mui-slat-group>

              </mui-v-stack>
            </mui-card-body>

            <mui-card-footer>
              <mui-button-group align="right">
                <mui-button variant="secondary">Cancel</mui-button>
                <mui-button variant="primary">Submit</mui-button>
              </mui-button-group>
            </mui-card-footer>

          </mui-card>
        </mui-grid>
        <story-code-block slot="footer" scrollable>
          &lt;mui-card usage=&quot;grid&quot; size=&quot;none&quot;&gt;&lt;mui-card-header&gt;...&lt;/mui-card-header&gt;&lt;mui-card-body&gt;&lt;mui-slat-group&gt;&lt;mui-slat variant=&quot;action&quot; size=&quot;x-small&quot; col=&quot;1fr auto&quot;&gt;...&lt;/mui-slat&gt;&lt;/mui-slat-group&gt;&lt;/mui-card-body&gt;&lt;mui-card-footer&gt;...&lt;/mui-card-footer&gt;&lt;/mui-card&gt;<br />
          &lt;mui-card usage=&quot;grid&quot; size=&quot;small&quot;&gt;&lt;mui-card-header&gt;...&lt;/mui-card-header&gt;&lt;mui-card-body&gt;&lt;mui-slat-group&gt;&lt;mui-slat variant=&quot;action&quot; size=&quot;small&quot; col=&quot;1fr auto&quot;&gt;...&lt;/mui-slat&gt;&lt;/mui-slat-group&gt;&lt;/mui-card-body&gt;&lt;mui-card-footer&gt;...&lt;/mui-card-footer&gt;&lt;/mui-card&gt;<br />
          &lt;mui-card usage=&quot;grid&quot; size=&quot;medium&quot;&gt;&lt;mui-card-header&gt;...&lt;/mui-card-header&gt;&lt;mui-card-body&gt;&lt;mui-slat-group&gt;&lt;mui-slat variant=&quot;action&quot; size=&quot;medium&quot; col=&quot;1fr auto&quot;&gt;...&lt;/mui-slat&gt;&lt;/mui-slat-group&gt;&lt;/mui-card-body&gt;&lt;mui-card-footer&gt;...&lt;/mui-card-footer&gt;&lt;/mui-card&gt;<br />
          &lt;mui-card usage=&quot;grid&quot; size=&quot;large&quot;&gt;&lt;mui-card-header&gt;...&lt;/mui-card-header&gt;&lt;mui-card-body&gt;&lt;mui-slat-group&gt;&lt;mui-slat variant=&quot;action&quot; size=&quot;large&quot; col=&quot;1fr auto&quot;&gt;...&lt;/mui-slat&gt;&lt;/mui-slat-group&gt;&lt;/mui-card-body&gt;&lt;mui-card-footer&gt;...&lt;/mui-card-footer&gt;&lt;/mui-card&gt;
        </story-code-block>
      </story-card>

      <story-card id="body-size-accordion-offsets" title="${storyMeta["body-size-accordion-offsets"].title}" description="${storyMeta["body-size-accordion-offsets"].description}" usage="${storyMeta["body-size-accordion-offsets"].usage}">
        <mui-grid slot="body" col="minmax(0, 1fr)" space="var(--space-400)">
          <mui-card usage="grid" size="none">
            <mui-card-header>
              <mui-heading size="6">None (Visual Test Only - Avoid)</mui-heading>
              <mui-body size="x-small">Accordion</mui-body>
            </mui-card-header>
            <mui-rule direction="horizontal"></mui-rule>
            <mui-card-body>
              <mui-accordion-group exclusive>
                <mui-accordion-block heading="Account details" size="x-small">
                  <mui-body slot="detail" size="x-small">Review account information.</mui-body>
                </mui-accordion-block>
                <mui-accordion-block heading="Preferences" size="x-small">
                  <mui-body slot="detail" size="x-small">Review account preferences.</mui-body>
                </mui-accordion-block>
              </mui-accordion-group>
            </mui-card-body>
          </mui-card>

          <mui-card usage="grid" size="small">
            <mui-card-header>
              <mui-heading size="4">Small</mui-heading>
              <mui-body size="small">Accordion</mui-body>
            </mui-card-header>
            <mui-rule direction="horizontal"></mui-rule>
            <mui-card-body>
              <mui-accordion-group exclusive>
                <mui-accordion-block heading="Account details" size="small">
                  <mui-body slot="detail" size="small">Review account information.</mui-body>
                </mui-accordion-block>
                <mui-accordion-block heading="Preferences" size="small">
                  <mui-body slot="detail" size="small">Review account preferences.</mui-body>
                </mui-accordion-block>
              </mui-accordion-group>
            </mui-card-body>
          </mui-card>

          <mui-card usage="grid" size="medium">
            <mui-card-header>
              <mui-heading size="3">Medium</mui-heading>
              <mui-body>Accordion</mui-body>
            </mui-card-header>
            <mui-rule direction="horizontal"></mui-rule>
            <mui-card-body>
              <mui-accordion-group exclusive>
                <mui-accordion-block heading="Account details" size="medium">
                  <mui-body slot="detail" size="medium">Review account information.</mui-body>
                </mui-accordion-block>
                <mui-accordion-block heading="Preferences" size="medium">
                  <mui-body slot="detail" size="medium">Review account preferences.</mui-body>
                </mui-accordion-block>
              </mui-accordion-group>
            </mui-card-body>
          </mui-card>

          <mui-card usage="grid" size="large">
            <mui-card-header>
              <mui-heading size="2">Large</mui-heading>
              <mui-body size="large">Accordion</mui-body>
            </mui-card-header>
            <mui-rule direction="horizontal"></mui-rule>
            <mui-card-body>
              <mui-accordion-group exclusive>
                <mui-accordion-block heading="Account details" size="large">
                  <mui-body slot="detail" size="large">Review account information.</mui-body>
                </mui-accordion-block>
                <mui-accordion-block heading="Preferences" size="large">
                  <mui-body slot="detail" size="large">Review account preferences.</mui-body>
                </mui-accordion-block>
              </mui-accordion-group>
            </mui-card-body>
          </mui-card>
        </mui-grid>
        <story-code-block slot="footer" scrollable>
          &lt;mui-card usage=&quot;grid&quot; size=&quot;none&quot;&gt;&lt;mui-card-header&gt;...&lt;/mui-card-header&gt;&lt;mui-rule direction=&quot;horizontal&quot;&gt;&lt;/mui-rule&gt;&lt;mui-card-body&gt;&lt;mui-accordion-group exclusive&gt;...&lt;/mui-accordion-group&gt;&lt;/mui-card-body&gt;&lt;/mui-card&gt;<br />
          &lt;mui-card usage=&quot;grid&quot; size=&quot;small&quot;&gt;&lt;mui-card-header&gt;...&lt;/mui-card-header&gt;&lt;mui-rule direction=&quot;horizontal&quot;&gt;&lt;/mui-rule&gt;&lt;mui-card-body&gt;&lt;mui-accordion-group exclusive&gt;...&lt;/mui-accordion-group&gt;&lt;/mui-card-body&gt;&lt;/mui-card&gt;<br />
          &lt;mui-card usage=&quot;grid&quot; size=&quot;medium&quot;&gt;&lt;mui-card-header&gt;...&lt;/mui-card-header&gt;&lt;mui-rule direction=&quot;horizontal&quot;&gt;&lt;/mui-rule&gt;&lt;mui-card-body&gt;&lt;mui-accordion-group exclusive&gt;...&lt;/mui-accordion-group&gt;&lt;/mui-card-body&gt;&lt;/mui-card&gt;<br />
          &lt;mui-card usage=&quot;grid&quot; size=&quot;large&quot;&gt;&lt;mui-card-header&gt;...&lt;/mui-card-header&gt;&lt;mui-rule direction=&quot;horizontal&quot;&gt;&lt;/mui-rule&gt;&lt;mui-card-body&gt;&lt;mui-accordion-group exclusive&gt;...&lt;/mui-accordion-group&gt;&lt;/mui-card-body&gt;&lt;/mui-card&gt;
        </story-code-block>
      </story-card>

      <story-card id="body-size-table-offsets" title="${storyMeta["body-size-table-offsets"].title}" description="${storyMeta["body-size-table-offsets"].description}" usage="${storyMeta["body-size-table-offsets"].usage}">
        <mui-grid slot="body" col="minmax(0, 1fr)" space="var(--space-400)">
          <mui-card usage="grid" size="none">
            <mui-card-header>
              <mui-heading size="6">None (Visual Test Only - Avoid)</mui-heading>
              <mui-body size="x-small">Table</mui-body>
            </mui-card-header>
            <mui-rule direction="horizontal"></mui-rule>
            <mui-card-body>
              <mui-table size="x-small">
                <mui-row-group heading>
                  <mui-row columns="1fr 1fr auto">
                    <mui-cell>Plan</mui-cell>
                    <mui-cell>Price</mui-cell>
                    <mui-cell action></mui-cell>
                  </mui-row>
                </mui-row-group>
                <mui-row-group>
                  <mui-row columns="1fr 1fr auto">
                    <mui-cell>Standard</mui-cell>
                    <mui-cell>$12.00</mui-cell>
                    <mui-cell action>
                      <mui-dropdown position="right" size="x-small">
                        <mui-button variant="tertiary" slot="action" aria-label="Actions for Standard"><mui-icon-ellipsis size="x-small"></mui-icon-ellipsis></mui-button>
                        <mui-menu>
                          <mui-button>Option one</mui-button>
                          <mui-button>Option two</mui-button>
                        </mui-menu>
                      </mui-dropdown>
                    </mui-cell>
                  </mui-row>
                  <mui-row columns="1fr 1fr auto">
                    <mui-cell>Premium</mui-cell>
                    <mui-cell>$20.00</mui-cell>
                    <mui-cell action>
                      <mui-dropdown position="right" size="x-small">
                        <mui-button variant="tertiary" slot="action" aria-label="Actions for Premium"><mui-icon-ellipsis size="x-small"></mui-icon-ellipsis></mui-button>
                        <mui-menu>
                          <mui-button>Option one</mui-button>
                          <mui-button>Option two</mui-button>
                        </mui-menu>
                      </mui-dropdown>
                    </mui-cell>
                  </mui-row>
                </mui-row-group>
              </mui-table>
            </mui-card-body>
          </mui-card>

          <mui-card usage="grid" size="small">
            <mui-card-header>
              <mui-heading size="4">Small</mui-heading>
              <mui-body size="small">Table</mui-body>
            </mui-card-header>
            <mui-rule direction="horizontal"></mui-rule>
            <mui-card-body>
              <mui-table size="small">
                <mui-row-group heading>
                  <mui-row columns="1fr 1fr auto">
                    <mui-cell>Plan</mui-cell>
                    <mui-cell>Price</mui-cell>
                    <mui-cell action></mui-cell>
                  </mui-row>
                </mui-row-group>
                <mui-row-group>
                  <mui-row columns="1fr 1fr auto">
                    <mui-cell>Standard</mui-cell>
                    <mui-cell>$12.00</mui-cell>
                    <mui-cell action>
                      <mui-dropdown position="right" size="small">
                        <mui-button variant="tertiary" slot="action" aria-label="Actions for Standard"><mui-icon-ellipsis size="small"></mui-icon-ellipsis></mui-button>
                        <mui-menu>
                          <mui-button>Option one</mui-button>
                          <mui-button>Option two</mui-button>
                        </mui-menu>
                      </mui-dropdown>
                    </mui-cell>
                  </mui-row>
                  <mui-row columns="1fr 1fr auto">
                    <mui-cell>Premium</mui-cell>
                    <mui-cell>$20.00</mui-cell>
                    <mui-cell action>
                      <mui-dropdown position="right" size="small">
                        <mui-button variant="tertiary" slot="action" aria-label="Actions for Premium"><mui-icon-ellipsis size="small"></mui-icon-ellipsis></mui-button>
                        <mui-menu>
                          <mui-button>Option one</mui-button>
                          <mui-button>Option two</mui-button>
                        </mui-menu>
                      </mui-dropdown>
                    </mui-cell>
                  </mui-row>
                </mui-row-group>
              </mui-table>
            </mui-card-body>
          </mui-card>

          <mui-card usage="grid" size="medium">
            <mui-card-header>
              <mui-heading size="3">Medium</mui-heading>
              <mui-body>Table</mui-body>
            </mui-card-header>
            <mui-rule direction="horizontal"></mui-rule>
            <mui-card-body>
              <mui-table size="medium">
                <mui-row-group heading>
                  <mui-row columns="1fr 1fr auto">
                    <mui-cell>Plan</mui-cell>
                    <mui-cell>Price</mui-cell>
                    <mui-cell action></mui-cell>
                  </mui-row>
                </mui-row-group>
                <mui-row-group>
                  <mui-row columns="1fr 1fr auto">
                    <mui-cell>Standard</mui-cell>
                    <mui-cell>$12.00</mui-cell>
                    <mui-cell action>
                      <mui-dropdown position="right" size="medium">
                        <mui-button variant="tertiary" slot="action" aria-label="Actions for Standard"><mui-icon-ellipsis size="medium"></mui-icon-ellipsis></mui-button>
                        <mui-menu>
                          <mui-button>Option one</mui-button>
                          <mui-button>Option two</mui-button>
                        </mui-menu>
                      </mui-dropdown>
                    </mui-cell>
                  </mui-row>
                  <mui-row columns="1fr 1fr auto">
                    <mui-cell>Premium</mui-cell>
                    <mui-cell>$20.00</mui-cell>
                    <mui-cell action>
                      <mui-dropdown position="right" size="medium">
                        <mui-button variant="tertiary" slot="action" aria-label="Actions for Premium"><mui-icon-ellipsis size="medium"></mui-icon-ellipsis></mui-button>
                        <mui-menu>
                          <mui-button>Option one</mui-button>
                          <mui-button>Option two</mui-button>
                        </mui-menu>
                      </mui-dropdown>
                    </mui-cell>
                  </mui-row>
                </mui-row-group>
              </mui-table>
            </mui-card-body>
          </mui-card>

          <mui-card usage="grid" size="large">
            <mui-card-header>
              <mui-heading size="2">Large</mui-heading>
              <mui-body size="large">Table</mui-body>
            </mui-card-header>
            <mui-rule direction="horizontal"></mui-rule>
            <mui-card-body>
              <mui-table size="large">
                <mui-row-group heading>
                  <mui-row columns="1fr 1fr auto">
                    <mui-cell>Plan</mui-cell>
                    <mui-cell>Price</mui-cell>
                    <mui-cell action></mui-cell>
                  </mui-row>
                </mui-row-group>
                <mui-row-group>
                  <mui-row columns="1fr 1fr auto">
                    <mui-cell>Standard</mui-cell>
                    <mui-cell>$12.00</mui-cell>
                    <mui-cell action>
                      <mui-dropdown position="right" size="large">
                        <mui-button variant="tertiary" slot="action" aria-label="Actions for Standard"><mui-icon-ellipsis size="large"></mui-icon-ellipsis></mui-button>
                        <mui-menu>
                          <mui-button>Option one</mui-button>
                          <mui-button>Option two</mui-button>
                        </mui-menu>
                      </mui-dropdown>
                    </mui-cell>
                  </mui-row>
                  <mui-row columns="1fr 1fr auto">
                    <mui-cell>Premium</mui-cell>
                    <mui-cell>$20.00</mui-cell>
                    <mui-cell action>
                      <mui-dropdown position="right" size="large">
                        <mui-button variant="tertiary" slot="action" aria-label="Actions for Premium"><mui-icon-ellipsis size="large"></mui-icon-ellipsis></mui-button>
                        <mui-menu>
                          <mui-button>Option one</mui-button>
                          <mui-button>Option two</mui-button>
                        </mui-menu>
                      </mui-dropdown>
                    </mui-cell>
                  </mui-row>
                </mui-row-group>
              </mui-table>
            </mui-card-body>
          </mui-card>
        </mui-grid>
        <story-code-block slot="footer" scrollable>
          &lt;mui-card usage=&quot;grid&quot; size=&quot;none&quot;&gt;...&lt;mui-table size=&quot;x-small&quot;&gt;&lt;mui-row columns=&quot;1fr 1fr auto&quot;&gt;...&lt;mui-cell action&gt;&lt;mui-dropdown position=&quot;right&quot; size=&quot;x-small&quot;&gt;...&lt;/mui-dropdown&gt;&lt;/mui-cell&gt;&lt;/mui-row&gt;&lt;/mui-table&gt;...&lt;/mui-card&gt;<br />
          &lt;mui-card usage=&quot;grid&quot; size=&quot;small&quot;&gt;...&lt;mui-table size=&quot;small&quot;&gt;&lt;mui-row columns=&quot;1fr 1fr auto&quot;&gt;...&lt;mui-cell action&gt;&lt;mui-dropdown position=&quot;right&quot; size=&quot;small&quot;&gt;...&lt;/mui-dropdown&gt;&lt;/mui-cell&gt;&lt;/mui-row&gt;&lt;/mui-table&gt;...&lt;/mui-card&gt;<br />
          &lt;mui-card usage=&quot;grid&quot; size=&quot;medium&quot;&gt;...&lt;mui-table size=&quot;medium&quot;&gt;&lt;mui-row columns=&quot;1fr 1fr auto&quot;&gt;...&lt;mui-cell action&gt;&lt;mui-dropdown position=&quot;right&quot; size=&quot;medium&quot;&gt;...&lt;/mui-dropdown&gt;&lt;/mui-cell&gt;&lt;/mui-row&gt;&lt;/mui-table&gt;...&lt;/mui-card&gt;<br />
          &lt;mui-card usage=&quot;grid&quot; size=&quot;large&quot;&gt;...&lt;mui-table size=&quot;large&quot;&gt;&lt;mui-row columns=&quot;1fr 1fr auto&quot;&gt;...&lt;mui-cell action&gt;&lt;mui-dropdown position=&quot;right&quot; size=&quot;large&quot;&gt;...&lt;/mui-dropdown&gt;&lt;/mui-cell&gt;&lt;/mui-row&gt;&lt;/mui-table&gt;...&lt;/mui-card&gt;
        </story-code-block>
      </story-card>

    `;

    this.shadowRoot.innerHTML = /*html*/ `
      <style>${styles}</style>

      <story-template
        title="${data.title}"
        description="${data.description}"
        attrs-reference='${attrsReference}'
        github="${data.github}"
        figma="${data.figma}"
        guides="${data.guides}"
        storybook="${data.storybook}"
        accessibility="${data.accessibility.engineerList.join("|||")}"

        imports='["@muibook/components/mui-card"]'>
        <story-quicklinks slot="message" heading="Quicklinks" links="${storyItems.map((story) => `${story.key}::${story.title}`).join("|||")}"></story-quicklinks>
        ${stories}
      </story-template>
    `;
    connectSurfaceExample(this.shadowRoot, "card");
    const demo = this.shadowRoot.querySelector("#concentric");
    const outer = demo.querySelector("mui-card");
    const toggle = demo.querySelector("mui-switch");
    const padding = demo.querySelector("mui-select");
    const updateCorners = () => {
      outer.toggleAttribute("concentric", toggle.checked);
      outer.setAttribute("size", padding.value);
      demo.querySelector("story-code-block").textContent = nestedCard(toggle.checked, padding.value);
    };
    toggle.addEventListener("change", updateCorners);
    padding.addEventListener("change", updateCorners);
    updateCorners();

    // Spec Card - Minimal scroll-to handler
    // The common href with hash could not be used because of the hash navigation
    // Usage: <mui-link data-scroll-link="surface">Text</mui-link>
    this.shadowRoot.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-scroll-link]");
      if (!trigger) return;

      event.preventDefault();

      const targetId = trigger.getAttribute("data-scroll-link");
      if (!targetId) return;

      const targetEl = this.shadowRoot.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth" });
      }
    });
  }
}

customElements.define("story-cards", storyCards);
