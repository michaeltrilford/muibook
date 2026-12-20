import { getComponentDocs } from "../../../utils/story-data";

class StoryActionToggle extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  async connectedCallback() {
    const data = await getComponentDocs("ActionToggle");
    const storyItems = data?.stories?.items;
    if (!storyItems?.length) {
      this.shadowRoot.innerHTML = `<story-metadata-empty component="Action Toggle"></story-metadata-empty>`;
      return;
    }
    const storyMeta = Object.fromEntries(storyItems.map((story) => [story.key, { ...story, usage: story.list.join("|||") }]));

    const stories = /*html*/ `
      <story-api-types tag="mui-action-toggle" title="Action Toggle"></story-api-types>

      <story-card
        id="recommended-prompt"
        title="${storyMeta["recommended-prompt"].title}"
        description="${storyMeta["recommended-prompt"].description || ""}"
        usage="${storyMeta["recommended-prompt"].usage}"
      >
        <mui-v-stack slot="body" space="var(--space-200)">
          <mui-prompt id="actionToggleInteractive" placeholder="Try toggle + submit..." fan-open context-mode="icon" enter-submit debug>
            <mui-action-toggle slot="actions">
              <mui-button context-toggle variant="tertiary" icon-only size="small" aria-label="Toggle context">
                <mui-icon-accessibility size="small"></mui-icon-accessibility>
              </mui-button>
              <mui-h-stack context-active space="var(--space-100)" aligny="center" hidden>
                <mui-button variant="secondary" size="x-small">Reduce Motion</mui-button>
                <mui-button context-close variant="tertiary" size="x-small">
                  Close
                  <mui-icon-close slot="after" size="xx-small"></mui-icon-close>
                </mui-button>
              </mui-h-stack>
            </mui-action-toggle>
          </mui-prompt>
        </mui-v-stack>
        <story-code-block slot="footer" scrollable>
          &lt;mui-prompt enter-submit context-mode="icon"&gt;<br />
          &nbsp;&nbsp;&lt;mui-action-toggle slot="actions"&gt;...context-toggle / context-active...&lt;/mui-action-toggle&gt;<br />
          &nbsp;&nbsp;// built-in actions-right submit is used by default<br />
          &lt;/mui-prompt&gt;<br /><br />
          prompt.addEventListener("submit", (event) =&gt; { ... });<br />
          prompt.addEventListener("prompt-context-change", (event) =&gt; { ... });
        </story-code-block>
      </story-card>


      <story-card
        id="toggle-private"
        title="${storyMeta["toggle-private"].title}"
        description="${storyMeta["toggle-private"].description || ""}"
        usage="${storyMeta["toggle-private"].usage}"
      >
        <mui-prompt debug slot="body" placeholder="Private Mode" fan-open context-mode="icon">
        <mui-action-toggle slot="actions">
          <mui-hint placement="top">
            <mui-button slot="trigger" context-toggle variant="tertiary" icon-only size="small" aria-label="Toggle private mode">
              <mui-icon-lock size="small"></mui-icon-lock>
            </mui-button>
            Private mode
          </mui-hint>
          <mui-chip context-chip dismiss size="small" hidden>Private Mode</mui-chip>
        </mui-action-toggle>
        </mui-prompt>
        <story-code-block slot="footer" scrollable>
          &nbsp;&nbsp;&lt;mui-action-toggle slot="actions"&gt;<br />
          &nbsp;&nbsp;&lt;mui-hint placement="top"&gt;<br />
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-button slot="trigger" context-toggle variant="tertiary" icon-only size="small" aria-label="Toggle private mode"&gt;&lt;mui-icon-lock size="small"&gt;&lt;/mui-icon-lock&gt;&lt;/mui-button&gt;<br />
          &nbsp;&nbsp;&lt;/mui-hint&gt;<br />
          &nbsp;&nbsp;&lt;mui-chip context-chip dismiss size="small" hidden&gt;Private Mode&lt;/mui-chip&gt;<br />
          &lt;/mui-action-toggle&gt;
        </story-code-block>
      </story-card>

      <story-card
        id="toggle-chip"
        title="${storyMeta["toggle-chip"].title}"
        description="${storyMeta["toggle-chip"].description || ""}"
        usage="${storyMeta["toggle-chip"].usage}"
      >
        <mui-prompt debug slot="body" placeholder="Button > Chip" fan-open context-mode="icon">
          <mui-action-toggle slot="actions">
            <mui-button context-toggle variant="tertiary" icon-only size="small" aria-label="Toggle context">
              <mui-icon-play-rectangle size="small"></mui-icon-play-rectangle>
            </mui-button>
            <mui-chip context-chip dismiss size="small" hidden>Video</mui-chip>
          </mui-action-toggle>
        </mui-prompt>
        <story-code-block slot="footer" scrollable>
          &nbsp;&nbsp;&lt;mui-action-toggle slot="actions"&gt;<br />
          &nbsp;&nbsp;&lt;mui-button context-toggle ...&gt;&lt;/mui-button&gt;<br />
          &nbsp;&nbsp;&lt;mui-chip context-chip dismiss size="small" hidden&gt;Video&lt;/mui-chip&gt;<br />
          &lt;/mui-action-toggle&gt;
        </story-code-block>
      </story-card>

      <story-card
        id="toggle-input"
        title="${storyMeta["toggle-input"].title}"
        description="${storyMeta["toggle-input"].description || ""}"
        usage="${storyMeta["toggle-input"].usage}"
      >
        <mui-prompt debug slot="body" placeholder="Button > Spinner" fan-open context-mode="icon">
          <mui-action-toggle slot="actions">
            <mui-button context-toggle variant="tertiary" icon-only size="small" aria-label="Toggle context">
              <mui-icon-search size="small"></mui-icon-search>
            </mui-button>
            <mui-h-stack context-active space="var(--space-100)" aligny="center" hidden>
              <mui-input context-active con size="x-small" label="X-Small" placeholder="Search..." hide-label style="min-width: 10rem"></mui-input>
              <mui-button context-close variant="tertiary" size="x-small">
                <mui-icon-close size="xx-small"></mui-icon-close>
              </mui-button>
            </mui-h-stack>
          </mui-action-toggle>
        </mui-prompt>
        <story-code-block slot="footer" scrollable>
          &nbsp;&nbsp;&lt;mui-action-toggle slot="actions"&gt;<br />
          &nbsp;&nbsp;&lt;mui-button context-toggle ...&gt;&lt;/mui-button&gt;<br />
          &nbsp;&nbsp;&lt;mui-button context-active context-close size="x-small" hidden&gt;<br />
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-spinner context-spinner slot="before" size="small"&gt;&lt;/mui-spinner&gt; Stop<br />
          &nbsp;&nbsp;&lt;/mui-button&gt;<br />
          &lt;/mui-action-toggle&gt;
        </story-code-block>
      </story-card>

      <story-card
        id="toggle-spinner"
        title="${storyMeta["toggle-spinner"].title}"
        description="${storyMeta["toggle-spinner"].description || ""}"
        usage="${storyMeta["toggle-spinner"].usage}"
      >
        <mui-prompt debug slot="body" placeholder="Button > Spinner" fan-open context-mode="icon">
          <mui-action-toggle slot="actions">
            <mui-button context-toggle variant="tertiary" icon-only size="x-small" aria-label="Toggle context">
              Refresh
            </mui-button>
            <mui-button context-active context-close variant="tertiary" size="x-small" hidden>
              <mui-spinner context-spinner slot="before" size="small" label="Loading"></mui-spinner>
              Stop
            </mui-button>
          </mui-action-toggle>
        </mui-prompt>
        <story-code-block slot="footer" scrollable>
          &nbsp;&nbsp;&lt;mui-action-toggle slot="actions"&gt;<br />
          &nbsp;&nbsp;&lt;mui-button context-toggle ...&gt;&lt;/mui-button&gt;<br />
          &nbsp;&nbsp;&lt;mui-button context-active context-close size="x-small" hidden&gt;<br />
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-spinner context-spinner slot="before" size="small"&gt;&lt;/mui-spinner&gt; Stop<br />
          &nbsp;&nbsp;&lt;/mui-button&gt;<br />
          &lt;/mui-action-toggle&gt;
        </story-code-block>
      </story-card>

      <story-card
        id="toggle-button"
        title="${storyMeta["toggle-button"].title}"
        description="${storyMeta["toggle-button"].description || ""}"
        usage="${storyMeta["toggle-button"].usage}"
      >
        <mui-prompt debug slot="body" placeholder="Button > Button" fan-open context-mode="icon">
          <mui-action-toggle slot="actions">
            <mui-button context-toggle variant="tertiary" icon-only size="small" aria-label="Toggle context">
              <mui-icon-globe size="small"></mui-icon-globe>
            </mui-button>
            <mui-h-stack context-active space="var(--space-100)" aligny="center" hidden>
              <mui-button size="x-small" variant="secondary">Apply</mui-button>
              <mui-button context-close variant="tertiary" size="x-small">
                Close
                <mui-icon-close slot="after" size="xx-small"></mui-icon-close>
              </mui-button>
            </mui-h-stack>
          </mui-action-toggle>
        </mui-prompt>
        <story-code-block slot="footer" scrollable>
          &nbsp;&nbsp;&lt;mui-action-toggle slot="actions"&gt;<br />
          &nbsp;&nbsp;&lt;mui-button context-toggle ...&gt;&lt;/mui-button&gt;<br />
          &nbsp;&nbsp;&lt;mui-h-stack context-active hidden&gt;...&lt;/mui-h-stack&gt;<br />
          &lt;/mui-action-toggle&gt;
        </story-code-block>
      </story-card>

      <story-card
        id="toggle-calendar"
        title="${storyMeta["toggle-calendar"].title}"
        description="${storyMeta["toggle-calendar"].description || ""}"
        usage="${storyMeta["toggle-calendar"].usage}"
      >
        <mui-prompt id="toggleCalendarPrompt" debug slot="body" placeholder="Calendar tools" fan-open context-mode="icon">
          <mui-action-toggle slot="actions">
            <mui-button context-toggle variant="tertiary" icon-only size="small" aria-label="Toggle context">
              <mui-icon-calendar size="small"></mui-icon-calendar>
            </mui-button>
            <mui-h-stack context-active space="var(--space-100)" aligny="center" hidden>
              <mui-dropdown position="right" vertical-position="up" size="x-small">
                <mui-button id="toggleCalendarActionLabel" slot="action" variant="secondary" size="x-small">
                  This Week
                  <mui-icon-down-chevron slot="after" size="x-small"></mui-icon-down-chevron>
                </mui-button>
                <mui-menu>
                  <mui-button data-calendar-range="Today" variant="tertiary" size="small">Today</mui-button>
                  <mui-button data-calendar-range="This Week" variant="tertiary" size="small">This Week</mui-button>
                  <mui-button data-calendar-range="Last 7 Days" variant="tertiary" size="small">Last 7 Days</mui-button>
                  <mui-button data-calendar-range="Pick Range" variant="tertiary" size="small">Pick Range</mui-button>
                </mui-menu>
              </mui-dropdown>
              <mui-button context-close variant="tertiary" size="x-small">
                Close
                <mui-icon-close slot="after" size="xx-small"></mui-icon-close>
              </mui-button>
            </mui-h-stack>
          </mui-action-toggle>
        </mui-prompt>
        <story-code-block slot="footer" scrollable>
          &nbsp;&nbsp;&lt;mui-action-toggle slot="actions"&gt;<br />
          &nbsp;&nbsp;&lt;mui-button context-toggle variant="tertiary" icon-only size="small"&gt;<br />
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-icon-calendar size="small"&gt;&lt;/mui-icon-calendar&gt;<br />
          &nbsp;&nbsp;&lt;/mui-button&gt;<br />
          &nbsp;&nbsp;&lt;mui-h-stack context-active hidden&gt;<br />
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-dropdown size=&quot;medium&quot; position="right" vertical-position="up"&gt;&lt;mui-menu&gt;...&lt;/mui-menu&gt;&lt;/mui-dropdown&gt;<br />
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;mui-button context-close size="x-small" variant="tertiary"&gt;Close&lt;/mui-button&gt;<br />
          &nbsp;&nbsp;&lt;/mui-h-stack&gt;<br />
          &lt;/mui-action-toggle&gt;
        </story-code-block>
      </story-card>

      <story-card
        id="toggle-dropdown"
        title="${storyMeta["toggle-dropdown"].title}"
        description="${storyMeta["toggle-dropdown"].description || ""}"
        usage="${storyMeta["toggle-dropdown"].usage}"
      >
        <mui-prompt id="toggleAccessibilityPrompt" debug slot="body" placeholder="Accessibility tools" fan-open context-mode="icon">
          <mui-action-toggle slot="actions">
            <mui-button context-toggle variant="tertiary" icon-only size="small" aria-label="Toggle context">
              <mui-icon-accessibility size="small"></mui-icon-accessibility>
            </mui-button>
            <mui-h-stack context-active space="var(--space-100)" aligny="center" hidden>
              <mui-dropdown position="right" vertical-position="up" size="x-small">
                <mui-button id="toggleAccessibilityActionLabel" slot="action" variant="secondary" size="x-small">
                  Accessibility
                  <mui-icon-down-chevron slot="after" size="x-small"></mui-icon-down-chevron>
                </mui-button>
                <mui-menu>
                  <mui-button data-accessibility-action="effects" variant="tertiary" size="small">Turn Off Effects</mui-button>
                  <mui-button data-accessibility-action="motion" variant="tertiary" size="small">Reduce Motion</mui-button>
                  <mui-button data-accessibility-action="contrast" variant="tertiary" size="small">Increase Contrast</mui-button>
                </mui-menu>
              </mui-dropdown>
              <mui-button context-close variant="tertiary" size="x-small">
                Close
                <mui-icon-close slot="after" size="xx-small"></mui-icon-close>
              </mui-button>
            </mui-h-stack>
          </mui-action-toggle>
        </mui-prompt>
        <story-code-block slot="footer" scrollable>
          &nbsp;&nbsp;&lt;mui-action-toggle slot="actions"&gt;<br />
          &nbsp;&nbsp;&lt;mui-button context-toggle ...&gt;&lt;/mui-button&gt;<br />
          &nbsp;&nbsp;&lt;mui-h-stack context-active hidden&gt;...dropdown...&lt;/mui-h-stack&gt;<br />
          &lt;/mui-action-toggle&gt;
        </story-code-block>
      </story-card>

    `;

    this.shadowRoot.innerHTML = /*html*/ `
      <story-template
        title="${data.title}"
        description="${data.description}"
        github="${data.github}"
        figma="${data.figma}"
        guides="${data.guides}"
        storybook="${data.storybook}"
        accessibility="${data.accessibility.engineerList.join("|||")}"

        imports='["@muibook/components/mui-action-toggle"]'>
        <story-quicklinks
          slot="message"
          heading="Quicklinks"
          links="${storyItems.map((story) => `${story.key}::${story.title}`).join("|||")}"
        ></story-quicklinks>
        ${stories}
      </story-template>
    `;

    const setDefaultSubmitState = (promptEl, isSending) => {
      const toggle = promptEl?.shadowRoot?.querySelector("#promptDefaultSubmitAction mui-icon-toggle");
      if (!toggle) return;
      toggle.toggle = isSending;
      toggle.setAttribute("aria-pressed", String(isSending));
    };

    this.shadowRoot.querySelectorAll("mui-prompt").forEach((promptEl) => {
      promptEl.addEventListener("submit", () => {
        setDefaultSubmitState(promptEl, true);
        window.setTimeout(() => setDefaultSubmitState(promptEl, false), 350);
      });
    });

    const calendarPrompt = this.shadowRoot.querySelector("#toggleCalendarPrompt");
    const calendarActionLabel = this.shadowRoot.querySelector("#toggleCalendarActionLabel");
    const accessibilityPrompt = this.shadowRoot.querySelector("#toggleAccessibilityPrompt");
    const accessibilityActionLabel = this.shadowRoot.querySelector("#toggleAccessibilityActionLabel");

    this.shadowRoot.addEventListener("click", (event) => {
      const path = event.composedPath();
      const calendarAction = path.find(
        (node) => node instanceof HTMLElement && node.hasAttribute?.("data-calendar-range"),
      );
      if (calendarAction instanceof HTMLElement) {
        const range = calendarAction.getAttribute("data-calendar-range") || "This Week";
        if (calendarActionLabel) {
          calendarActionLabel.innerHTML = `${range}<mui-icon-down-chevron slot="after" size="x-small"></mui-icon-down-chevron>`;
        }
        if (calendarPrompt) calendarPrompt.setAttribute("value", `Calendar range: ${range}`);
        return;
      }

      const accessibilityAction = path.find(
        (node) => node instanceof HTMLElement && node.hasAttribute?.("data-accessibility-action"),
      );
      if (!(accessibilityAction instanceof HTMLElement) || !accessibilityPrompt) return;
      const action = accessibilityAction.getAttribute("data-accessibility-action") || "";

      if (action === "effects") {
        accessibilityPrompt.toggleAttribute("effects-off");
        const enabled = accessibilityPrompt.hasAttribute("effects-off");
        if (accessibilityActionLabel) {
          accessibilityActionLabel.innerHTML = `Effects ${enabled ? "Off" : "On"}<mui-icon-down-chevron slot="after" size="x-small"></mui-icon-down-chevron>`;
        }
        accessibilityPrompt.setAttribute("value", `Accessibility: effects ${enabled ? "off" : "on"}`);
        return;
      }
      if (action === "motion") {
        const reduced = accessibilityPrompt.style.getPropertyValue("--prompt-hover-sweep-speed") === "var(--speed-900)";
        if (reduced) {
          accessibilityPrompt.style.removeProperty("--prompt-hover-sweep-speed");
          accessibilityPrompt.style.removeProperty("--prompt-focus-pulse-speed");
        } else {
          accessibilityPrompt.style.setProperty("--prompt-hover-sweep-speed", "var(--speed-900)");
          accessibilityPrompt.style.setProperty("--prompt-focus-pulse-speed", "var(--speed-900)");
        }
        if (accessibilityActionLabel) {
          accessibilityActionLabel.innerHTML = `Motion ${reduced ? "Normal" : "Reduced"}<mui-icon-down-chevron slot="after" size="x-small"></mui-icon-down-chevron>`;
        }
        accessibilityPrompt.setAttribute("value", `Accessibility: motion ${reduced ? "normal" : "reduced"}`);
        return;
      }
      if (action === "contrast") {
        const high = accessibilityPrompt.getAttribute("color-layout") === "swap";
        if (high) {
          accessibilityPrompt.removeAttribute("color-layout");
          accessibilityPrompt.style.removeProperty("--prompt-accent-primary");
          accessibilityPrompt.style.removeProperty("--prompt-accent-secondary");
        } else {
          accessibilityPrompt.setAttribute("color-layout", "swap");
          accessibilityPrompt.style.setProperty("--prompt-accent-primary", "var(--yellow, var(--orange))");
          accessibilityPrompt.style.setProperty("--prompt-accent-secondary", "var(--blue)");
        }
        if (accessibilityActionLabel) {
          accessibilityActionLabel.innerHTML = `Contrast ${high ? "Default" : "High"}<mui-icon-down-chevron slot="after" size="x-small"></mui-icon-down-chevron>`;
        }
        accessibilityPrompt.setAttribute("value", `Accessibility: contrast ${high ? "default" : "high"}`);
      }
    });
  }
}

customElements.define("story-action-toggle", StoryActionToggle);
