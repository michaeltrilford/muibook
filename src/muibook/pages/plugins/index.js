import resourceStyles from "../../css/resource-page.css?raw";
import RedactdCanvasImage from "../../images/pages/redactd.png";
import DesignLoopImage from "../../images/redactd/design-loop.png";

const REDACTD_MCP_REPO = "https://github.com/michaeltrilford/RedactdMCP";
const MUIBOOK_KNOWLEDGE_REPO = "https://github.com/michaeltrilford/muibook-knowledge";
const MUIBOOK_CANVAS_SKILL =
  "https://github.com/michaeltrilford/muibook/blob/main/skills/redactd-canvas-muibook/SKILL.md";
const MUIBOOK_CANVAS_SKILL_RAW =
  "https://raw.githubusercontent.com/michaeltrilford/muibook/main/skills/redactd-canvas-muibook/SKILL.md";
const MUIBOOK_COMPONENT_SKILL =
  "https://github.com/michaeltrilford/muibook/blob/main/skills/muibook-components/SKILL.md";
const MUIBOOK_COMPONENT_SKILL_RAW =
  "https://raw.githubusercontent.com/michaeltrilford/muibook/main/skills/muibook-components/SKILL.md";
const MUIBOOK_CANVAS_SKILL_INSTALL =
  "https://github.com/michaeltrilford/muibook/tree/main/skills/redactd-canvas-muibook";
const MUIBOOK_COMPONENT_SKILL_INSTALL =
  "https://github.com/michaeltrilford/muibook/tree/main/skills/muibook-components";
const CREATE_WEB_COMPONENTS_SKILL =
  "https://github.com/michaeltrilford/muibook/blob/main/skills/create-web-components/SKILL.md";
const CREATE_WEB_COMPONENTS_SKILL_RAW =
  "https://raw.githubusercontent.com/michaeltrilford/muibook/main/skills/create-web-components/SKILL.md";
const CREATE_WEB_COMPONENTS_SKILL_INSTALL =
  "https://github.com/michaeltrilford/muibook/tree/main/skills/create-web-components";
const CREATE_UX_GUIDELINES_SKILL =
  "https://github.com/michaeltrilford/muibook/blob/main/skills/create-ux-guidelines/SKILL.md";
const CREATE_UX_GUIDELINES_SKILL_RAW =
  "https://raw.githubusercontent.com/michaeltrilford/muibook/main/skills/create-ux-guidelines/SKILL.md";
const CREATE_UX_GUIDELINES_SKILL_INSTALL =
  "https://github.com/michaeltrilford/muibook/tree/main/skills/create-ux-guidelines";
const STYLE_WEB_COMPONENTS_SKILL =
  "https://github.com/michaeltrilford/muibook/blob/main/skills/style-web-components/SKILL.md";
const STYLE_WEB_COMPONENTS_SKILL_RAW =
  "https://raw.githubusercontent.com/michaeltrilford/muibook/main/skills/style-web-components/SKILL.md";
const STYLE_WEB_COMPONENTS_SKILL_INSTALL =
  "https://github.com/michaeltrilford/muibook/tree/main/skills/style-web-components";
const MUIBOOK_JSON_RULES_SKILL =
  "https://github.com/michaeltrilford/muibook/blob/main/skills/muibook-json-rules/SKILL.md";
const MUIBOOK_JSON_RULES_SKILL_RAW =
  "https://raw.githubusercontent.com/michaeltrilford/muibook/main/skills/muibook-json-rules/SKILL.md";
const MUIBOOK_JSON_RULES_SKILL_INSTALL =
  "https://github.com/michaeltrilford/muibook/tree/main/skills/muibook-json-rules";
const WIREFRAME_TO_MUIBOOK_COMPONENTS_SKILL =
  "https://github.com/michaeltrilford/muibook/blob/main/skills/wireframe-to-muibook-components/SKILL.md";
const WIREFRAME_TO_MUIBOOK_COMPONENTS_SKILL_RAW =
  "https://raw.githubusercontent.com/michaeltrilford/muibook/main/skills/wireframe-to-muibook-components/SKILL.md";
const WIREFRAME_TO_MUIBOOK_COMPONENTS_SKILL_INSTALL =
  "https://github.com/michaeltrilford/muibook/tree/main/skills/wireframe-to-muibook-components";

class PluginsPage extends HTMLElement {
  constructor() {
    super();
    const shadowRoot = this.attachShadow({ mode: "open" });
    const styles = /*css*/ `
      :host {
        display: block;
      }

      ${resourceStyles}

      .content-container {
        container-name: plugins-page;
        container-type: inline-size;
        display: grid;
        gap: var(--space-800);
      }

      .tool-grid::part(display) {
        grid-template-columns: 1fr;
      }

      .tool-card,
      .tool-card mui-card {
        height: 100%;
      }

      .tool-card .skill-card mui-card-body {
        display: block;
        height: 100%;
        box-sizing: border-box;
      }

      .skill-card {
        --card-background: var(--surface-elevated-100);
      }

      @container plugins-page (min-width: 760px) {
        .tool-grid::part(display) {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }
    `;

    shadowRoot.innerHTML = /*html*/ `
      <style>${styles}</style>

      <story-template
        title="Agent Tools & Plugins"
        description="Use Redactd MCP to build and review layouts, Muibook Knowledge to look up component APIs, or individual skills for a specific task."
        x-large
      >
        <div class="content-container resource-page">
          <mui-v-stack space="var(--space-400)">
            <mui-heading level="2" size="3">Design with Redactd</mui-heading>
            <mui-grid class="tool-grid" space="var(--space-600)">
              <div class="tool-card">
                <mui-card style="overflow: clip;">
                  <mui-image crop aspect-ratio="16 / 9" radius="0">
                    <img slot="image" src="${RedactdCanvasImage}" alt="Redactd Canvas interface for composing Muibook layouts" />
                  </mui-image>
                  <mui-card-body>
                    <mui-v-stack space="var(--space-600)">
                      <mui-v-stack space="var(--space-200)">
                        <mui-badge variant="positive">MCP plugin</mui-badge>
                        <mui-heading level="3" size="4">Redactd MCP</mui-heading>
                        <mui-body size="medium">
                          Build editable Muibook layouts in Codex, Antigravity or Claude Desktop. One installation gives you Canvas and Design Loop.
                        </mui-body>
                      </mui-v-stack>
                      <mui-h-stack wrap="wrap" space="var(--space-200)">
                        <mui-link href="${REDACTD_MCP_REPO}#install" target="_blank" rel="noopener noreferrer" variant="primary" size="small">Install Redactd MCP</mui-link>
                        <mui-link href="https://redactd.xyz" target="_blank" rel="noopener noreferrer" variant="secondary" size="small">Open Redactd</mui-link>
                      </mui-h-stack>
                    </mui-v-stack>
                  </mui-card-body>
                </mui-card>
              </div>

              <div class="tool-card">
                <mui-card style="overflow: clip;">
                  <mui-image crop aspect-ratio="16 / 9" radius="0">
                    <img slot="image" src="${DesignLoopImage}" alt="Redactd Design Loop showing interface critique and iteration results" />
                  </mui-image>
                  <mui-card-body>
                    <mui-v-stack space="var(--space-600)">
                      <mui-v-stack space="var(--space-200)">
                        <mui-badge variant="neutral">Included in Redactd MCP</mui-badge>
                        <mui-heading level="3" size="4">Design Loop</mui-heading>
                        <mui-body size="medium">
                          Give your AI app a frame’s JSON and ask for four alternatives or Crazy Eights. Drop the run folder onto the Redactd Pro canvas to compare each design with the original.
                        </mui-body>
                      </mui-v-stack>
                      <mui-h-stack wrap="wrap" space="var(--space-200)">
                        <mui-link href="https://redactd.xyz/docs#design-loop" target="_blank" rel="noopener noreferrer" variant="primary" size="small">Try Design Loop</mui-link>
                        <mui-link href="${REDACTD_MCP_REPO}#try-design-loop" target="_blank" rel="noopener noreferrer" variant="secondary" size="small">Example prompt</mui-link>
                      </mui-h-stack>
                    </mui-v-stack>
                  </mui-card-body>
                </mui-card>
              </div>
            </mui-grid>
          </mui-v-stack>

          <mui-v-stack id="knowledge-mcp" space="var(--space-400)">
            <mui-heading level="2" size="3">Component reference</mui-heading>
            <mui-grid class="tool-grid" space="var(--space-600)">
              <div class="tool-card">
                <mui-card class="skill-card">
                  <mui-card-body>
                    <mui-v-stack space="var(--space-600)">
                      <mui-v-stack space="var(--space-200)">
                        <mui-badge variant="positive">MCP</mui-badge>
                        <mui-heading level="3" size="4">Muibook Knowledge</mui-heading>
                        <mui-body size="medium">
                          Give Codex and other compatible agents on-demand access to Muibook component APIs, design rules, dynamic attributes, keywords, and composition examples.
                        </mui-body>
                      </mui-v-stack>
                      <mui-h-stack wrap="wrap" space="var(--space-200)">
                        <mui-link href="${MUIBOOK_KNOWLEDGE_REPO}" target="_blank" rel="noopener noreferrer" variant="primary" size="small">GitHub</mui-link>
                        <mui-link href="/knowledge-overview" variant="secondary" size="small">Learn more</mui-link>
                      </mui-h-stack>
                    </mui-v-stack>
                  </mui-card-body>
                </mui-card>
              </div>
            </mui-grid>
          </mui-v-stack>

          <mui-v-stack id="skills-knowledge" space="var(--space-400)">
            <mui-heading level="2" size="3">Recommended Skills</mui-heading>
            <mui-grid class="tool-grid" space="var(--space-600)">
              <div class="tool-card">
                <mui-card class="skill-card">
                  <mui-card-body>
                    <mui-v-stack space="var(--space-600)">
                      <mui-v-stack space="var(--space-200)">
                        <mui-badge variant="attention">Skill</mui-badge>
                        <mui-heading level="3" size="4">Muibook Components</mui-heading>
                        <mui-body size="medium">
                          Look up components, slots and example layouts from one file. Pair this skill with Canvas for Muibook to prepare editable Redactd layouts.
                        </mui-body>
                      </mui-v-stack>
                      <mui-code size="x-small" scrollable>Install this skill:
${MUIBOOK_COMPONENT_SKILL_INSTALL}</mui-code>
                      <mui-h-stack wrap="wrap" space="var(--space-200)">
                        <mui-link href="${MUIBOOK_COMPONENT_SKILL}" target="_blank" rel="noopener noreferrer" variant="primary" size="small">GitHub</mui-link>
                        <mui-link href="${MUIBOOK_COMPONENT_SKILL_RAW}" target="_blank" rel="noopener noreferrer" variant="secondary" size="small">SKILL.md</mui-link>
                      </mui-h-stack>
                    </mui-v-stack>
                  </mui-card-body>
                </mui-card>
              </div>

              <div class="tool-card">
                <mui-card class="skill-card">
                  <mui-card-body>
                    <mui-v-stack space="var(--space-600)">
                      <mui-v-stack space="var(--space-200)">
                        <mui-badge variant="attention">Skill</mui-badge>
                        <mui-heading level="3" size="4">Canvas for Muibook</mui-heading>
                        <mui-body size="medium">
                          Generate Redactd JSON with the Muibook Components skill. Paste it into Redactd, or let an agent with browser access do it for you. Redactd MCP already includes this skill.
                        </mui-body>
                      </mui-v-stack>
                      <mui-code size="x-small" scrollable>Install this skill:
${MUIBOOK_CANVAS_SKILL_INSTALL}</mui-code>
                      <mui-h-stack wrap="wrap" space="var(--space-200)">
                        <mui-link href="${MUIBOOK_CANVAS_SKILL}" target="_blank" rel="noopener noreferrer" variant="primary" size="small">GitHub</mui-link>
                        <mui-link href="${MUIBOOK_CANVAS_SKILL_RAW}" target="_blank" rel="noopener noreferrer" variant="secondary" size="small">SKILL.md</mui-link>
                      </mui-h-stack>
                    </mui-v-stack>
                  </mui-card-body>
                </mui-card>
              </div>

              <div class="tool-card">
                <mui-card class="skill-card">
                  <mui-card-body>
                    <mui-v-stack space="var(--space-600)">
                      <mui-v-stack space="var(--space-200)">
                        <mui-badge variant="attention">Skill</mui-badge>
                        <mui-heading level="3" size="4">Create Web Components</mui-heading>
                        <mui-body size="medium">
                          Build framework-agnostic native Web Components with explicit APIs, shadow DOM, slots, events, tokens, parts, metadata, and portable knowledge exports.
                        </mui-body>
                      </mui-v-stack>
                      <mui-code size="x-small" scrollable>Install this skill:
${CREATE_WEB_COMPONENTS_SKILL_INSTALL}</mui-code>
                      <mui-h-stack wrap="wrap" space="var(--space-200)">
                        <mui-link href="${CREATE_WEB_COMPONENTS_SKILL}" target="_blank" rel="noopener noreferrer" variant="primary" size="small">GitHub</mui-link>
                        <mui-link href="${CREATE_WEB_COMPONENTS_SKILL_RAW}" target="_blank" rel="noopener noreferrer" variant="secondary" size="small">SKILL.md</mui-link>
                      </mui-h-stack>
                    </mui-v-stack>
                  </mui-card-body>
                </mui-card>
              </div>

              <div class="tool-card">
                <mui-card class="skill-card">
                  <mui-card-body>
                    <mui-v-stack space="var(--space-600)">
                      <mui-v-stack space="var(--space-200)">
                        <mui-badge variant="attention">Skill</mui-badge>
                        <mui-heading level="3" size="4">Create UX Guidelines</mui-heading>
                        <mui-body size="medium">
                          Write practical component guidance covering usage, accessibility, anatomy, variants, rules, behaviour, writing, compositions, and published assets.
                        </mui-body>
                      </mui-v-stack>
                      <mui-code size="x-small" scrollable>Install this skill:
${CREATE_UX_GUIDELINES_SKILL_INSTALL}</mui-code>
                      <mui-h-stack wrap="wrap" space="var(--space-200)">
                        <mui-link href="${CREATE_UX_GUIDELINES_SKILL}" target="_blank" rel="noopener noreferrer" variant="primary" size="small">GitHub</mui-link>
                        <mui-link href="${CREATE_UX_GUIDELINES_SKILL_RAW}" target="_blank" rel="noopener noreferrer" variant="secondary" size="small">SKILL.md</mui-link>
                      </mui-h-stack>
                    </mui-v-stack>
                  </mui-card-body>
                </mui-card>
              </div>

              <div class="tool-card">
                <mui-card class="skill-card">
                  <mui-card-body>
                    <mui-v-stack space="var(--space-600)">
                      <mui-v-stack space="var(--space-200)">
                        <mui-badge variant="attention">Skill</mui-badge>
                        <mui-heading level="3" size="4">Style Web Components</mui-heading>
                        <mui-body size="medium">
                          Apply themes and focused visual overrides through token layers, CSS variables, parts, classes, and brand and theme attributes.
                        </mui-body>
                      </mui-v-stack>
                      <mui-code size="x-small" scrollable>Install this skill:
${STYLE_WEB_COMPONENTS_SKILL_INSTALL}</mui-code>
                      <mui-h-stack wrap="wrap" space="var(--space-200)">
                        <mui-link href="${STYLE_WEB_COMPONENTS_SKILL}" target="_blank" rel="noopener noreferrer" variant="primary" size="small">GitHub</mui-link>
                        <mui-link href="${STYLE_WEB_COMPONENTS_SKILL_RAW}" target="_blank" rel="noopener noreferrer" variant="secondary" size="small">SKILL.md</mui-link>
                      </mui-h-stack>
                    </mui-v-stack>
                  </mui-card-body>
                </mui-card>
              </div>

              <div class="tool-card">
                <mui-card class="skill-card">
                  <mui-card-body>
                    <mui-v-stack space="var(--space-600)">
                      <mui-v-stack space="var(--space-200)">
                        <mui-badge variant="attention">Skill</mui-badge>
                        <mui-heading level="3" size="4">Muibook JSON Rules</mui-heading>
                        <mui-body size="medium">
                          Rules, component AST mappings, chart data shapes, and MuiScan normalization guidelines for generating valid Muibook JSON trees.
                        </mui-body>
                      </mui-v-stack>
                      <mui-code size="x-small" scrollable>Install this skill:
${MUIBOOK_JSON_RULES_SKILL_INSTALL}</mui-code>
                      <mui-h-stack wrap="wrap" space="var(--space-200)">
                        <mui-link href="${MUIBOOK_JSON_RULES_SKILL}" target="_blank" rel="noopener noreferrer" variant="primary" size="small">GitHub</mui-link>
                        <mui-link href="${MUIBOOK_JSON_RULES_SKILL_RAW}" target="_blank" rel="noopener noreferrer" variant="secondary" size="small">SKILL.md</mui-link>
                      </mui-h-stack>
                    </mui-v-stack>
                  </mui-card-body>
                </mui-card>
              </div>

              <div class="tool-card">
                <mui-card class="skill-card">
                  <mui-card-body>
                    <mui-v-stack space="var(--space-600)">
                      <mui-v-stack space="var(--space-200)">
                        <mui-badge variant="attention">Skill</mui-badge>
                        <mui-heading level="3" size="4">Wireframe To Muibook Components</mui-heading>
                        <mui-body size="medium">
                          Interpret sketches, wireframe drawings, design screenshots, and visual mockups into semantic Muibook Web Components, responsive layout primitives, and valid token-driven styling.
                        </mui-body>
                      </mui-v-stack>
                      <mui-code size="x-small" scrollable>Install this skill:
${WIREFRAME_TO_MUIBOOK_COMPONENTS_SKILL_INSTALL}</mui-code>
                      <mui-h-stack wrap="wrap" space="var(--space-200)">
                        <mui-link href="${WIREFRAME_TO_MUIBOOK_COMPONENTS_SKILL}" target="_blank" rel="noopener noreferrer" variant="primary" size="small">GitHub</mui-link>
                        <mui-link href="${WIREFRAME_TO_MUIBOOK_COMPONENTS_SKILL_RAW}" target="_blank" rel="noopener noreferrer" variant="secondary" size="small">SKILL.md</mui-link>
                      </mui-h-stack>
                    </mui-v-stack>
                  </mui-card-body>
                </mui-card>
              </div>

            </mui-grid>

          </mui-v-stack>
        </div>
      </story-template>
    `;
  }

  connectedCallback() {
    if (window.location.hash !== "#skills-knowledge") return;
    requestAnimationFrame(() => {
      this.shadowRoot?.querySelector("#skills-knowledge")?.scrollIntoView({ block: "start" });
    });
  }
}

customElements.define("plugins-page", PluginsPage);
