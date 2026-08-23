class AgentPromptsPage extends HTMLElement {
  constructor() {
    super();
    const shadowRoot = this.attachShadow({ mode: "open" });
    const styles = /*css*/ `
      :host { display: block; }

      .resource-page mui-code {
        border-radius: var(--radius-200);
        --code-background: var(--surface);
      }

      .content-container {
        container-type: inline-size;
        display: grid;
        gap: var(--space-600);
      }

      .config::part(display) {
        grid-template-columns: 1fr;
      }

      @container (min-width: 960px) {
        .config::part(display) {
          grid-template-columns: minmax(0, 70ch) 480px;
          gap: 7.2rem;
          justify-content: space-between;
          align-items: start;
        }
      }
    `;

    shadowRoot.innerHTML = /*html*/ `
      <style>${styles}</style>

      <story-template
        title="Agent Prompts"
        github="https://github.com/michaeltrilford/muibook/blob/main/src/agent/prompts/index.ts"
        x-large
      >
        <div class="content-container resource-page">
          <mui-grid class="config" space="var(--space-600)">
          <mui-v-stack space="var(--space-600)">
            <mui-v-stack space="var(--space-400)">
              <mui-body size="medium">
                Agent Prompts are the budgeted local-LLM contract for generating Redactd JSON trees. Knowledge rules are sliced so a product like Redactd can send only the groups the request needs.
              </mui-body>
              <mui-body size="medium">
                Output is a JSON tree. MCP still uses the full <mui-code size="small" inline>json-rules.ts</mui-code> string; local Generate assembles slices.
              </mui-body>
            </mui-v-stack>

            <mui-v-stack space="var(--space-300)">
              <mui-heading level="3" size="5">How Assembly Works</mui-heading>
              <mui-list as="ul">
                <mui-list-item size="medium"><mui-code size="small" inline>promptCore</mui-code> is always on: tree shape, short rules, layout, cards, content, actions, and tokens.</mui-list-item>
                <mui-list-item size="medium"><mui-code size="small" inline>promptPacks</mui-code> append only on a match: Forms, Accordion, Navigation, Feedback, Tables, Assets, Prompt UI, Charts, Slides, or Media.</mui-list-item>
                <mui-list-item size="medium"><mui-code size="small" inline>muiscanAddendum</mui-code> appends only when a preview chip is a MuiScan payload.</mui-list-item>
              </mui-list>
            </mui-v-stack>

            <mui-v-stack space="var(--space-300)">
              <mui-heading level="3" size="5">Assemble</mui-heading>
              <mui-code scrollable>
                import {<br />
                &nbsp;&nbsp;assemblePrompt,<br />
                &nbsp;&nbsp;muiscanAddendum,<br />
                &nbsp;&nbsp;promptCore,<br />
                &nbsp;&nbsp;promptPacks,<br />
                &nbsp;&nbsp;resolvePromptPacks,<br />
                } from &quot;@muibook/components/agent/prompts&quot;;<br />
                <br />
                const system = assemblePrompt(userText);<br />
                // promptCore<br />
                // + promptPacks.charts if the request mentions a chart<br />
                <br />
                if (hasMuiScanPreview) {<br />
                &nbsp;&nbsp;system += muiscanAddendum;<br />
                }
              </mui-code>
            </mui-v-stack>
          </mui-v-stack>

          <mui-v-stack space="var(--space-400)">
            <mui-v-stack space="var(--space-300)">
              <mui-heading level="3" size="5">Package Imports</mui-heading>
              <mui-code scrollable>
                import { assemblePrompt } from &quot;@muibook/components/agent/prompts&quot;;
              </mui-code>
            </mui-v-stack>

            <mui-v-stack space="var(--space-300)">
              <mui-heading level="3" size="5">Dist Paths</mui-heading>
              <mui-code scrollable>
                /dist/esm/agent/prompts/index.js<br />
                /dist/types/agent/prompts/index.d.ts
              </mui-code>
            </mui-v-stack>

            <mui-v-stack space="var(--space-300)">
              <mui-heading level="3" size="5">Source Slices</mui-heading>
              <mui-code scrollable>
                src/knowledge/json-rule-slices.ts<br /><br />
                promptCore<br />
                promptPacks.forms<br />
                promptPacks.accordion<br />
                promptPacks.navigation<br />
                promptPacks.feedback<br />
                promptPacks.tables<br />
                promptPacks.assets<br />
                promptPacks.prompt<br />
                promptPacks.charts<br />
                promptPacks.slides<br />
                promptPacks.media<br />
                muiscanAddendum
              </mui-code>
            </mui-v-stack>
          </mui-v-stack>
        </mui-grid>
        </div>
      </story-template>
    `;
  }
}

customElements.define("agent-prompts-page", AgentPromptsPage);
