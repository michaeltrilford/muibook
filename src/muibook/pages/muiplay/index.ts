import RedactdLogin from "../../images/redactd/redactd-login.jpg";
import DesignLoop from "../../images/redactd/design-loop.png";

class MuiplayApp extends HTMLElement {
  constructor() {
    super();
    const shadowRoot = this.attachShadow({ mode: "open" });
    const styles = /*css*/ `
      :host { display: block; }
    
      .content-container {
        container-type: inline-size;
        display: grid;
        gap: var(--space-600);
      }

      .config::part(display) {
        grid-template-columns: 1fr;
      }

      mui-image {
        border: var(--border-thin);
        border-color: var(--app-story-banner-border-color);
        border-radius: var(--radius-400);
        overflow: hidden;
      }

      .media-stack {
        align-self: start;
      }

      @container (min-width: 960px) {
        .config::part(display) {
          grid-template-columns: minmax(0, 65ch) 400px;
          gap: 7.2rem;
          justify-content: space-between;
          align-items: start;
        }
      }

      @container (min-width: 1120px) {
        .config::part(display) {
          grid-template-columns: minmax(0, 85ch) 570px;
          gap: 9.6rem;
        }
      }

      @container (min-width: 1730px) {
        .config::part(display) {
          grid-template-columns: minmax(0, 85ch) 690px;
        }
      }

    `;

    shadowRoot.innerHTML = /*html*/ `
      <style>${styles}</style>

      <story-template 
        title="Redactd"
        website="https://redactd.xyz"
        x-large
      >

          <div class="content-container">
          <mui-grid class="config" space="var(--space-600)">

            <mui-v-stack space="var(--space-600)">

              <mui-v-stack space="var(--space-400)">
                <mui-body size="medium">In Redactd, you can describe a layout or build it by hand. Each heading, input and button stays editable on the canvas. When you’re ready, export the layout as HTML or JSON.</mui-body>
              </mui-v-stack>

              <mui-v-stack space="var(--space-300)">
                <mui-heading level="3" size="5">Connect your AI app</mui-heading>
                <mui-body size="medium"><mui-link href="https://github.com/michaeltrilford/RedactdMCP#install">Install Redactd MCP</mui-link> once to use both Canvas and Design Loop in Codex, Antigravity, Claude Desktop or another client that supports local MCP servers.</mui-body>
                <mui-body size="medium">Try asking “Build a sign-in form with Muibook and add it to my Redactd canvas.” If your agent can control the browser, open Redactd for it. Otherwise, ask for the JSON and choose <strong>More actions → Paste JSON</strong> in Redactd Pro.</mui-body>
              </mui-v-stack>

              <mui-v-stack space="var(--space-300)">
                <mui-heading level="3" size="5">Compare designs with Design Loop</mui-heading>
                <mui-body size="medium">Select a frame in Redactd Pro and use <strong>… → Copy JSON</strong> in the right panel. Paste the JSON into your AI app or attach a saved file. A private Cloud link alone won’t give the app the design.</mui-body>
                <mui-body size="medium">Ask for Crazy Eights to explore eight directions. Drop the whole run folder onto the canvas to compare the original, each variation and the simulated feedback. <mui-link href="https://redactd.xyz/docs#design-loop">Try the Design Loop prompt</mui-link>.</mui-body>
              </mui-v-stack>

              <mui-v-stack space="var(--space-300)">
                <mui-heading level="3" size="5">From Muiplay to Redactd</mui-heading>
                <mui-body size="medium"><mui-link href="https://play.muibook.com">Muiplay</mui-link> began as an experiment in generating Web Component layouts from prompts. Redactd brings that workflow into a visual editor where you can adjust the components, their styles and how they respond to different screen sizes.</mui-body>
              </mui-v-stack>

            </mui-v-stack>

            <mui-v-stack class="media-stack" space="var(--space-800)">
              <mui-image>
                <img slot="image" src="${RedactdLogin}" alt="Redactd interface for composing Web Component layouts" />
              </mui-image>

              <mui-image>
                <img slot="image" src="${DesignLoop}" alt="Redactd Design Loop interface showing iteration previews, summary metrics, and persona feedback" />
              </mui-image>
            </mui-v-stack>
          </mui-grid>
        </div>

      </story-template>
    `;
  }
}

customElements.define("muiplay-app", MuiplayApp);
