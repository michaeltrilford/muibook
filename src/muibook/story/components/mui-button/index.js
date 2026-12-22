import "./playground";
import { createStoryMeta, getComponentDocs } from "../../../utils/story-data";
import MikeAvatar from "../../../images/mui/avatar-mike.jpg";

class storyButton extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  async connectedCallback() {
    const data = await getComponentDocs("Button");
    const storyItems = data?.stories?.items;
    if (!storyItems?.length) {
      this.shadowRoot.innerHTML = `<story-metadata-empty component="Button"></story-metadata-empty>`;
      return;
    }
    const storyMeta = createStoryMeta(storyItems);
    const attrsReference = JSON.stringify([
      {
        component: "mui-button",
        parentAttrs: ["has-before", "has-after", "has-badge", "icon-only", "avatar-only"],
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

      .overlay-canvas {
        position: relative;
        min-height: calc(var(--space-800) + var(--space-700));
        border-radius: var(--radius-200);
        border: var(--border-thin);
        border-color: var(--form-default-border-color);
        overflow: hidden;
        box-shadow: var(--shadow-medium);
        display: flex;
        align-items: end;
        justify-content: start;
        padding: var(--space-200);
        box-sizing: border-box;
      }

      .overlay-canvas::before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          linear-gradient(
            180deg,
            color-mix(in srgb, var(--canvas-tint, var(--mui-media-shade)) 20%, transparent) 0%,
            color-mix(in srgb, var(--canvas-tint, var(--mui-media-shade)) 58%, transparent) 100%
          ),
          var(--canvas-image) center / cover no-repeat;
        filter: saturate(0.9);
      }

      .overlay-canvas > * {
        position: relative;
        z-index: 1;
      }

    `;

    const stories = /*html*/ `
      <mui-v-stack space="var(--space-100)">
        <story-api-types tag="mui-button" title="Button"></story-api-types>

        <story-api-types tag="mui-button-group" title="Button Group"></story-api-types>
      </mui-v-stack>

      <story-card id="finishes" title="${storyMeta.finishes.title}" description="${storyMeta.finishes.description}" usage="${storyMeta.finishes.usage}">
        <finish-playground slot="body"></finish-playground>
        <story-code-block slot="footer" scrollable>
          &lt;mui-button finish="raised"&gt;Raised&lt;/mui-button&gt;<br />
          &lt;mui-button finish="gloss"&gt;Gloss&lt;/mui-button&gt;<br />
          &lt;mui-button finish="glass"&gt;Glass&lt;/mui-button&gt;<br />
          &lt;mui-button finish="glass" contrast="aa"&gt;Glass AA&lt;/mui-button&gt;
        </story-code-block>
      </story-card>

      <story-card id="form-submissions" title="${storyMeta["form-submissions"].title}" description="${storyMeta["form-submissions"].description}" usage="${storyMeta["form-submissions"].usage}">
        <mui-button variant="primary" slot="body">Sign up</mui-button>
        <story-code-block slot="footer" scrollable>
        <mui-link size="x-small" href="/onboarding">👨‍💻 View working file</mui-link>
        <br>
        <br>
        const&nbsp;signUpButton&nbsp;=&nbsp;this.shadowRoot.querySelector("mui-button");<br /><br />
        if&nbsp;(signUpButton)&nbsp;{<br />
        &nbsp;&nbsp;&nbsp;&nbsp;signUpButton.addEventListener("click",&nbsp;()&nbsp;=&gt;&nbsp;this.handleSubmit());<br />
        }<br /><br />
        &lt;mui-button&nbsp;variant="primary"&gt;<br />
        &nbsp;&nbsp;&nbsp;&nbsp;...<br />
        &lt;/mui-button&gt;
        </story-code-block>
      </story-card>

      <story-card id="inline-async-feedback" title="${storyMeta["inline-async-feedback"].title}" description="${storyMeta["inline-async-feedback"].description}" usage="${storyMeta["inline-async-feedback"].usage}">
        <mui-v-stack slot="body" alignx="start" space="var(--space-100)">
          <mui-button
            size="small"
            variant="secondary"
            data-async-feedback
            data-default-label="Copy"
            data-pending-label="Copying"
            data-success-label="Copied"
          >
            Copy
          </mui-button>
          <mui-button
            size="small"
            variant="secondary"
            data-async-feedback
            data-default-label="Save"
            data-pending-label="Saving"
            data-success-label="Saved"
          >
            Save
          </mui-button>
        </mui-v-stack>
        <story-code-block slot="footer" scrollable>
          // Construct inline async feedback by changing the button state around the real async task.<br />
          // The pending prop prevents duplicate activation without applying disabled styling.<br />
          // The delay below only fakes async work for this demo; replace it with your real copy, save, or sync request.<br />
          <br />
          const button = this.shadowRoot.querySelector("[data-async-feedback]");<br />
          const delay = (duration) =&gt; new Promise((resolve) =&gt; setTimeout(resolve, duration));<br />
          <br />
          button.addEventListener("click", async () =&gt; {<br />
          &nbsp;&nbsp;if (button.hasAttribute("pending")) return;<br />
          <br />
          &nbsp;&nbsp;// Set pending while work is in flight.<br />
          &nbsp;&nbsp;button.setAttribute("pending", "");<br />
          <br />
          &nbsp;&nbsp;// Pending: show a spinner beside the in-progress label.<br />
          &nbsp;&nbsp;button.innerHTML = '&lt;mui-spinner slot="before" size="x-small"&gt;&lt;/mui-spinner&gt;' + button.dataset.pendingLabel;<br />
          <br />
          &nbsp;&nbsp;await delay(900); // Replace with await saveChanges(), navigator.clipboard.writeText(), etc.<br />
          &nbsp;&nbsp;// Success: briefly confirm completion with a check icon.<br />
          &nbsp;&nbsp;button.innerHTML = '&lt;mui-icon-check slot="before" size="x-small"&gt;&lt;/mui-icon-check&gt;' + button.dataset.successLabel;<br />
          <br />
          &nbsp;&nbsp;await delay(1400); // Optional: keep success visible long enough to read.<br />
          &nbsp;&nbsp;// Reset: return the control to its original label.<br />
          &nbsp;&nbsp;button.textContent = button.dataset.defaultLabel;<br />
          &nbsp;&nbsp;button.removeAttribute("pending");<br />
          });<br />
          <br />
          &lt;mui-button data-async-feedback&gt;Copy&lt;/mui-button&gt;
        </story-code-block>
      </story-card>

      <story-card id="size-xx-small" title="${storyMeta["size-xx-small"].title}" description="${storyMeta["size-xx-small"].description}" usage="${storyMeta["size-xx-small"].usage}">
        <mui-h-stack slot="body" alignx="start" space="var(--space-100)">
          <mui-button size="xx-small" variant="tertiary">Edit</mui-button>
          <mui-button size="xx-small" variant="primary">Save</mui-button>
          <mui-button size="xx-small" variant="primary" icon-only>
            <mui-icon-add></mui-icon-add>
          </mui-button>
        </mui-h-stack>
        <story-code-block slot="footer" scrollable>
          &lt;mui-button size="xx-small" variant="primary"&gt;Save&lt;/mui-button&gt;
        </story-code-block>
      </story-card>

      <story-card id="size-x-small" title="${storyMeta["size-x-small"].title}" description="${storyMeta["size-x-small"].description}" usage="${storyMeta["size-x-small"].usage}">

        <mui-v-stack slot="body" alignx="stretch">
          <mui-h-stack alignx="end" alignY="center" space="var(--space-300)">
            <mui-h-stack alignx="start" space="var(--space-050)">
              <mui-button size="x-small" variant="tertiary">Make offer</mui-button>
              <mui-button size="x-small" variant="primary">Buy now</mui-button>
            </mui-h-stack>
            <mui-rule
              direction="vertical"
              length="var(--space-500)">
            </mui-rule>
            <mui-body size='x-small' weight="bold">0.06 GWEI</mui-body>
          </mui-h-stack>

          <mui-rule
            direction="horizontal"
            length="100%">
          </mui-rule>

          <mui-v-stack space="var(--space-050)">
            <mui-body size="medium" weight="bold">Default Icon Size</mui-body>
            <mui-body size="small" style="max-width: 64ch;">When an icon is slotted into a button, it automatically inherits the button’s default icon size (size="x-small"). If you need a different look or emphasis, you can override the size as required.</mui-body>
          </mui-v-stack>

          <mui-h-stack alignx="start" alignY="center" space="var(--space-300)">
            <mui-button size='x-small' variant="primary">
              Add New
              <mui-icon-add slot="before"></mui-icon-add>
            </mui-button>

            <mui-button size='x-small' variant="primary">
              More
              <mui-icon-down-chevron slot="after"></mui-icon-down-chevron>
            </mui-button>

            <mui-button size='x-small' variant="primary">
              <mui-icon-add></mui-icon-add>
            </mui-button>
          </mui-h-stack>

          <mui-rule
            direction="horizontal"
            length="100%">
          </mui-rule>

          <mui-v-stack space="var(--space-050)">
            <mui-body size="medium" weight="bold">Toggle Button / Icon-Only</mui-body>
            <mui-body size="small" style="max-width: 60ch;">Authors can provide a custom icon size when needed. In the example below, the x-small toggle button uses (size="x-small") to maintain visual balance.</mui-body>
          </mui-v-stack>
          <mui-v-stack alignx="start" alignY="center" space="var(--space-300)">
            <mui-button size="x-small" id="btn" variant="primary">
              <mui-icon-toggle size='small'>
                <mui-icon-add slot="start"></mui-icon-add>
                <mui-icon-subtract slot="end"></mui-icon-subtract>
              </mui-icon-toggle>
            </mui-button>
          </mui-v-stack>

        </mui-v-stack>
        <story-code-block slot="footer" scrollable>
          &lt;mui-button size="x-small"&gt;...&lt;/mui-button&gt;<br /><br />
        </story-code-block>
      </story-card>

      <story-card id="size-small" title="${storyMeta["size-small"].title}" description="${storyMeta["size-small"].description}" usage="${storyMeta["size-small"].usage}">
        <mui-v-stack slot="body">
          <mui-responsive variant="container" observe="parent" breakpoint="700">
            <mui-h-stack alignx="space-between" aligny="center" slot="show-above" style="border-radius: var(--radius-200); background: var(--surface-elevated-100); padding: var(--space-400); padding-right: var(--space-500);">
              <mui-h-stack space="var(--space-300)">
              <mui-input size="small" label="Search" hide-label placeholder="Search by name, email, or ID..." style="min-width: 25rem; max-width: 25rem;"></mui-input>
              <mui-select size="small" label="Status" hide-label
                style="min-width: 12rem;"
                  options='[
                  {"value": "default", "label": "Pending"},
                  {"value": "active", "label": "Active"}
                ]'>
              </mui-select>
              </mui-h-stack>
              <mui-h-stack space="var(--space-400)" aligny="center">
                <mui-h-stack space="var(--space-200)" aligny="center">
                  <mui-chip dismiss size="small">
                    Admin
                  </mui-chip>
                </mui-h-stack>
                <mui-button size="small" variant="tertiary">Reset Filter</mui-button>
              </mui-h-stack>
            </mui-h-stack>
            <mui-v-stack alignx="stretch" aligny="center" space="var(--space-300)" slot="show-below" style="border-radius: var(--radius-100); background: var(--surface-elevated-100); padding: var(--space-400); padding-right: var(--space-500);">
              <mui-input label="Search" hide-label placeholder="Search by name, email, or ID..."></mui-input>
              <mui-select label="Status" hide-label
                  options='[
                  {"value": "default", "label": "Pending"},
                  {"value": "active", "label": "Active"}
                ]'>
              </mui-select>
              <mui-h-stack space="var(--space-400)" aligny="center" alignx="space-between">
                <mui-h-stack space="var(--space-200)" aligny="center">
                  <mui-chip dismiss size="small">
                    Admin
                  </mui-chip>
                </mui-h-stack>
                <mui-button size="small" variant="tertiary">Reset Filter</mui-button>
              </mui-h-stack>
            </mui-v-stack>
          </mui-responsive>
          <mui-rule
            direction="horizontal"
            length="100%">
          </mui-rule>

          <mui-v-stack space="var(--space-050)">
            <mui-body size="medium" weight="bold">Default Icon Size</mui-body>
            <mui-body size="small" style="max-width: 64ch;">When an icon is slotted into a button, it automatically inherits the button’s default icon size (size="x-small"). If you need a different look or emphasis, you can override the size as required.</mui-body>
          </mui-v-stack>

          <mui-h-stack alignx="start" alignY="center" space="var(--space-300)">
            <mui-button size='small' variant="primary">
              Add New
              <mui-icon-add slot="before"></mui-icon-add>
            </mui-button>
            <mui-button size='small' variant="primary">
              More
              <mui-icon-down-chevron slot="after"></mui-icon-down-chevron>
            </mui-button>
            <mui-button size='small' variant="primary">
              <mui-icon-add></mui-icon-add>
            </mui-button>
          </mui-h-stack>
          <mui-rule
            direction="horizontal"
            length="100%">
          </mui-rule>

          <mui-v-stack space="var(--space-050)">
            <mui-body size="medium" weight="bold">Toggle Button / Icon-Only</mui-body>
            <mui-body size="small" style="max-width: 60ch;">Authors can provide a custom icon size when needed. In the example below, the small toggle button uses (size="small") to maintain visual balance.</mui-body>
          </mui-v-stack>
          <mui-v-stack alignx="start" alignY="center" space="var(--space-300)">
            <mui-button size="small" id="btn" variant="primary">
              <mui-icon-toggle size='small'>
                <mui-icon-add slot="start"></mui-icon-add>
                <mui-icon-subtract slot="end"></mui-icon-subtract>
              </mui-icon-toggle>
            </mui-button>
          </mui-v-stack>

        </mui-v-stack>
        <story-code-block slot="footer" scrollable>
          &lt;mui-button size="small"&gt;...&lt;/mui-button&gt;<br /><br />
        </story-code-block>
      </story-card>

      <story-card id="size-medium-default" title="${storyMeta["size-medium-default"].title}" description="${storyMeta["size-medium-default"].description}" usage="${storyMeta["size-medium-default"].usage}">
        <mui-v-stack slot="body">
          <mui-card>
            <mui-card-header>
              <mui-heading size="3">Header</mui-heading>
            </mui-card-header>
            <mui-card-body>Body content...</mui-card-body>
            <mui-card-footer>
              <mui-button-group right>
                <mui-button variant="secondary">Cancel</mui-button>
                <mui-button variant="primary">Submit</mui-button>
              </mui-button-group>
            </mui-card-footer>
          </mui-card>

          <mui-rule
            direction="horizontal"
            length="100%">
          </mui-rule>

          <mui-v-stack space="var(--space-050)">
            <mui-body size="medium" weight="bold">Default Icon Size</mui-body>
            <mui-body size="small" style="max-width: 64ch;">When an icon is slotted into a button, it automatically inherits the button’s default icon size (size="small"). If you need a different look or emphasis, you can override the size as required.</mui-body>
          </mui-v-stack>

          <mui-v-stack alignx="start" alignY="center" space="var(--space-300)">
            <mui-button variant="primary">
              Add New
              <mui-icon-add slot="before"></mui-icon-add>
            </mui-button>
            <mui-button variant="primary">
              More
              <mui-icon-down-chevron slot="after"></mui-icon-down-chevron>
            </mui-button>
            <mui-button variant="primary">
              <mui-icon-add size="small"></mui-icon-add>
            </mui-button>
          </mui-v-stack>

          <mui-rule
            direction="horizontal"
            length="100%">
          </mui-rule>

          <mui-v-stack space="var(--space-050)">
            <mui-body size="medium" weight="bold">Input Usage</mui-body>
            <mui-body size="small" style="max-width: 64ch;">Only the medium-sized input supports the before and after slots. These slots are not available for small or large input variants.</mui-body>
          </mui-v-stack>

          <mui-input label="Enter amount">
            <mui-button slot="before">
              Action
              <mui-icon-globe slot="before"></mui-icon-globe>
            </mui-button>
            <mui-button slot="after">
              Action
              <mui-icon-globe slot="after"></mui-icon-globe>
            </mui-button>
          </mui-input>

          <mui-rule
            direction="horizontal"
            length="100%">
          </mui-rule>

          <mui-v-stack space="var(--space-050)">
            <mui-body size="medium" weight="bold">Toggle Button / Icon-Only</mui-body>
            <mui-body size="small" style="max-width: 60ch;">Authors can provide a custom icon size when needed. In the example below, the medium toggle button uses (size="medium") to maintain visual balance.</mui-body>
          </mui-v-stack>
          <mui-v-stack alignx="start" alignY="center" space="var(--space-300)">
            <mui-button size="medium" id="btn" variant="primary">
              <mui-icon-toggle size='medium'>
                <mui-icon-add slot="start"></mui-icon-add>
                <mui-icon-subtract slot="end"></mui-icon-subtract>
              </mui-icon-toggle>
            </mui-button>
          </mui-v-stack>

        </mui-v-stack>

        <story-code-block slot="footer" scrollable>
          &lt;mui-button size="medium"&gt;...&lt;/mui-button&gt;<br /><br />
        </story-code-block>
      </story-card>

      <story-card id="size-large" title="${storyMeta["size-large"].title}" description="${storyMeta["size-large"].description}" usage="${storyMeta["size-large"].usage}">
        <mui-v-stack slot="body">
          <mui-v-stack space="var(--space-050)">
            <mui-body size="medium" weight="bold">Default Icon Size</mui-body>
            <mui-body size="small" style="max-width: 64ch;">When an icon is slotted into a button, it automatically inherits the button’s default icon size (size="medium"). If you need a different look or emphasis, you can override the size as required.</mui-body>
          </mui-v-stack>
          <mui-v-stack alignx="start" alignY="center" space="var(--space-300)">
            <mui-button size='large' variant="primary">
              Add New
              <mui-icon-add slot="before"></mui-icon-add>
            </mui-button>
            <mui-button size='large' variant="primary">
              More
              <mui-icon-down-chevron slot="after"></mui-icon-down-chevron>
            </mui-button>
            <mui-button size='large' variant="primary">
              <mui-icon-add></mui-icon-add>
            </mui-button>
          </mui-v-stack>
          <mui-rule
            direction="horizontal"
            length="100%">
          </mui-rule>
          <mui-v-stack space="var(--space-050)">
            <mui-body size="medium" weight="bold">Toggle Button / Icon-Only</mui-body>
            <mui-body size="small" style="max-width: 60ch;">Authors can provide a custom icon size when needed. In the example below, the large toggle button uses (size="large") to maintain visual balance.</mui-body>
          </mui-v-stack>
          <mui-button size="large" id="btn" variant="primary">
            <mui-icon-toggle size="large">
              <mui-icon-add slot="start"></mui-icon-add>
              <mui-icon-subtract slot="end"></mui-icon-subtract>
            </mui-icon-toggle>
          </mui-button>

        </mui-v-stack>

        <story-code-block slot="footer" scrollable>
          &lt;mui-button size="large"&gt;...&lt;/mui-button&gt;<br /><br />
        </story-code-block>
      </story-card>

      <story-card id="primary" title="${storyMeta["primary"].title}" description="${storyMeta["primary"].description}" usage="${storyMeta["primary"].usage}">
        <mui-button variant="primary" slot="body">Submit</mui-button>
        <story-code-block slot="footer" scrollable>
          &lt;mui-button variant="primary"&gt;
          <br />
          &nbsp;&nbsp;...
          <br />
          &lt;/mui-button&gt;
        </story-code-block>
      </story-card>

      <story-card id="secondary" title="${storyMeta["secondary"].title}" description="${storyMeta["secondary"].description}" usage="${storyMeta["secondary"].usage}">
        <mui-button variant="secondary" slot="body">Cancel</mui-button>
        <story-code-block slot="footer" scrollable>
          &lt;mui-button variant="secondary"&gt;
          <br />
          &nbsp;&nbsp;...
          <br />
          &lt;/mui-button&gt;
        </story-code-block>
      </story-card>

      <story-card id="tertiary" title="${storyMeta["tertiary"].title}" description="${storyMeta["tertiary"].description}" usage="${storyMeta["tertiary"].usage}">
        <mui-button variant="tertiary" slot="body">Cancel</mui-button>
        <story-code-block slot="footer" scrollable>
          &lt;mui-button variant="tertiary"&gt;
          <br />
          &nbsp;&nbsp;...
          <br />
          &lt;/mui-button&gt;
        </story-code-block>
      </story-card>

      <story-card id="attention" title="${storyMeta["attention"].title}" description="${storyMeta["attention"].description}" usage="${storyMeta["attention"].usage}">
        <mui-button variant="attention" slot="body">Delete</mui-button>
        <story-code-block slot="footer" scrollable>
          &lt;mui-button variant="attention"&gt;
          <br />
          &nbsp;&nbsp;...
          <br />
          &lt;/mui-button&gt;
        </story-code-block>
      </story-card>

      <story-card id="stroke-ring" title="${storyMeta["stroke-ring"].title}" description="${storyMeta["stroke-ring"].description}" usage="${storyMeta["stroke-ring"].usage}">
        <mui-v-stack slot="body" space="var(--space-300)" alignx="start">
          <mui-button size="xx-small" variant="secondary" stroke="ring">XX-Small</mui-button>
          <mui-button size="x-small" variant="secondary" stroke="ring">X-Small</mui-button>
          <mui-button size="small" variant="secondary" stroke="ring">Small</mui-button>
          <mui-button size="medium" variant="secondary" stroke="ring">Medium</mui-button>
          <mui-button size="large" variant="secondary" stroke="ring">Large</mui-button>
          <mui-rule direction="horizontal" length="100%"></mui-rule>
          <mui-h-stack space="var(--space-200)" aligny="center" alignx="start" wrap="wrap">
            <mui-button variant="primary" stroke="ring">Primary</mui-button>
            <mui-button variant="secondary" stroke="ring">Secondary</mui-button>
            <mui-button variant="tertiary" stroke="ring">Tertiary</mui-button>
            <mui-button variant="attention" stroke="ring">Attention</mui-button>
          </mui-h-stack>
          <mui-rule direction="horizontal" length="100%"></mui-rule>
          <mui-v-stack space="var(--space-100)" alignx="start">
            <mui-body size="small" weight="bold">Select + Action</mui-body>
            <mui-h-stack space="var(--space-200)" aligny="center" alignx="start">
              <mui-select
                size="small"
                label="Status"
                hide-label
                style="min-width: 14rem;"
                options='[
                  {"value": "default", "label": "Pending"},
                  {"value": "active", "label": "Active"}
                ]'>
              </mui-select>
              <mui-button size="small" variant="secondary" stroke="ring">Apply</mui-button>
            </mui-h-stack>
          </mui-v-stack>
          <mui-rule direction="horizontal" length="100%"></mui-rule>
          <mui-h-stack space="var(--space-200)" aligny="center" alignx="start" wrap="wrap">
            <mui-button variant="secondary" stroke="ring" stroke-ring-size="100">100</mui-button>
            <mui-button variant="secondary" stroke="ring" stroke-ring-size="200">200</mui-button>
            <mui-button variant="secondary" stroke="ring" stroke-ring-size="300">300</mui-button>
            <mui-button variant="secondary" stroke="ring" stroke-ring-size="400">400</mui-button>
            <mui-button variant="secondary" stroke="ring" stroke-ring-size="500">500</mui-button>
          </mui-h-stack>
          <mui-rule direction="horizontal" length="100%"></mui-rule>
          <div
            class="overlay-canvas"
            style="
              --canvas-image: url('https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80');
              --canvas-tint: var(--mui-media-shade);
              padding: var(--space-300);
            "
          >
            <mui-h-stack space="var(--space-200)" aligny="center" alignx="start">
              <mui-button variant="overlay" stroke="ring">Overlay</mui-button>
            </mui-h-stack>
          </div>
        </mui-v-stack>
        <story-code-block slot="footer" scrollable>
          &lt;mui-button size="xx-small" variant="secondary" stroke="ring"&gt;XX-Small&lt;/mui-button&gt;<br />
          &lt;mui-button size="x-small" variant="secondary" stroke="ring"&gt;X-Small&lt;/mui-button&gt;<br />
          &lt;mui-button size="small" variant="secondary" stroke="ring"&gt;Small&lt;/mui-button&gt;<br />
          &lt;mui-button size="medium" variant="secondary" stroke="ring"&gt;Medium&lt;/mui-button&gt;<br />
          &lt;mui-button size="large" variant="secondary" stroke="ring"&gt;Large&lt;/mui-button&gt;<br /><br />
          &lt;mui-button variant="primary" stroke="ring"&gt;Primary&lt;/mui-button&gt;<br />
          &lt;mui-button variant="secondary" stroke="ring"&gt;Secondary&lt;/mui-button&gt;<br />
          &lt;mui-button variant="tertiary" stroke="ring"&gt;Tertiary&lt;/mui-button&gt;<br />
          &lt;mui-button variant="attention" stroke="ring"&gt;Attention&lt;/mui-button&gt;<br />
          &lt;mui-select size="small" label="Status" hide-label&gt;...&lt;/mui-select&gt;<br />
          &lt;mui-button size="small" variant="secondary" stroke="ring"&gt;Apply&lt;/mui-button&gt;<br />
          &lt;mui-button variant="secondary" stroke="ring" stroke-ring-size="100"&gt;100&lt;/mui-button&gt;<br />
          &lt;mui-button variant="secondary" stroke="ring" stroke-ring-size="500"&gt;500&lt;/mui-button&gt;<br />
          &lt;mui-button variant="overlay" stroke="ring"&gt;Overlay&lt;/mui-button&gt;
        </story-code-block>
      </story-card>

      <story-card id="overlay" title="${storyMeta["overlay"].title}" description="${storyMeta["overlay"].description}" usage="${storyMeta["overlay"].usage}">
        <mui-grid slot="body" col="1fr 1fr" space="var(--space-200)">
          <div
            class="overlay-canvas"
            style="
              --canvas-image: url('https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80');
              --canvas-tint: var(--mui-media-shade);
            "
          >
            <mui-button variant="overlay">Dismiss</mui-button>
          </div>

          <div
            class="overlay-canvas"
            style="
              --canvas-image: url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80');
              --canvas-tint: color-mix(in oklab, var(--grey) 40.2%, var(--black));
            "
          >
            <mui-button variant="overlay" icon-only aria-label="Close">
              <mui-icon-close></mui-icon-close>
            </mui-button>
          </div>
        </mui-grid>
        <story-code-block slot="footer" scrollable>
          &lt;mui-button variant="overlay"&gt;Dismiss&lt;/mui-button&gt;<br />
          &lt;mui-button variant="overlay" icon-only aria-label="Close"&gt;...&lt;/mui-button&gt;
        </story-code-block>
      </story-card>


      <story-card id="disabled" title="${storyMeta["disabled"].title}" description="${storyMeta["disabled"].description}" usage="${storyMeta["disabled"].usage}">
        <mui-v-stack slot="body" space="var(--space-200)" alignX="start">
          <mui-button disabled>Submit</mui-button>
          <mui-button disabled variant="primary">Submit</mui-button>
          <mui-button disabled variant="secondary">Submit</mui-button>
          <mui-button disabled variant="tertiary">Submit</mui-button>
          <mui-button disabled variant="attention">Submit</mui-button>
        </mui-v-stack>
        <story-code-block slot="footer" scrollable>
          &lt;mui-button disabled&gt;
          <br />
          &nbsp;&nbsp;...
          <br />
          &lt;/mui-button&gt;
        </story-code-block>
      </story-card>

      <story-card id="header-button-group" title="${storyMeta["header-button-group"].title}" description="${storyMeta["header-button-group"].description}" usage="${storyMeta["header-button-group"].usage}">
        <mui-button-group align="right" slot="body">
          <mui-button variant="secondary">
            Export
            <mui-icon-down-chevron slot="after"></mui-icon-down-chevron>
            </mui-button>
            <mui-button variant="primary">
              New Report
            </mui-button>
        </mui-button-group>
        <story-code-block slot="footer" scrollable>
          &lt;mui-button-group align="right"&gt;
          <br />
          &nbsp;&nbsp;&lt;mui-button variant="secondary"&gt;...&lt;/mui-button&gt;
          <br />
          &nbsp;&nbsp;&lt;mui-button variant="primary"&gt;...&lt;/mui-button&gt;
          <br />
          &lt;/mui-button-group&gt;
        </story-code-block>
      </story-card>

      <story-card id="footer-button-group" title="${storyMeta["footer-button-group"].title}" description="${storyMeta["footer-button-group"].description}" usage="${storyMeta["footer-button-group"].usage}">
        <mui-button-group align="right" slot="body">
          <mui-button variant="secondary">Cancel</mui-button>
          <mui-button variant="primary">Submit</mui-button>
        </mui-button-group>
        <story-code-block slot="footer" scrollable>
          &lt;mui-button-group align="right"&gt;
          <br />
          &nbsp;&nbsp;&lt;mui-button variant="secondary"&gt;...&lt;/mui-button&gt;
          <br />
          &nbsp;&nbsp;&lt;mui-button variant="primary"&gt;...&lt;/mui-button&gt;
          <br />
          &lt;/mui-button-group&gt;
        </story-code-block>
      </story-card>

      <story-card id="button-group-layout" title="${storyMeta["button-group-layout"].title}" description="${storyMeta["button-group-layout"].description}" usage="${storyMeta["button-group-layout"].usage}">
        <mui-v-stack slot="body" space="var(--space-300)" alignX="stretch">
          <mui-button-group layout="row">
            <mui-button variant="secondary">Cancel</mui-button>
            <mui-button variant="primary">Submit</mui-button>
          </mui-button-group>
          <mui-button-group layout="column">
            <mui-button variant="secondary">Secondary</mui-button>
            <mui-button variant="primary">Primary</mui-button>
          </mui-button-group>
        </mui-v-stack>
        <story-code-block slot="footer" scrollable>
          &lt;mui-button-group layout="row"&gt;<br />
          &nbsp;&nbsp;&lt;mui-button variant="secondary"&gt;Cancel&lt;/mui-button&gt;<br />
          &nbsp;&nbsp;&lt;mui-button variant="primary"&gt;Submit&lt;/mui-button&gt;<br />
          &lt;/mui-button-group&gt;<br /><br />
          &lt;mui-button-group layout="column"&gt;<br />
          &nbsp;&nbsp;&lt;mui-button variant="secondary"&gt;Secondary&lt;/mui-button&gt;<br />
          &nbsp;&nbsp;&lt;mui-button variant="primary"&gt;Primary&lt;/mui-button&gt;<br />
          &lt;/mui-button-group&gt;
        </story-code-block>
      </story-card>

      <story-card id="button-group-alignment" title="${storyMeta["button-group-alignment"].title}" description="${storyMeta["button-group-alignment"].description}" usage="${storyMeta["button-group-alignment"].usage}">
        <mui-v-stack slot="body" space="var(--space-300)" alignX="stretch">
          <mui-button-group layout="row" align="left">
            <mui-button variant="secondary">Back</mui-button>
            <mui-button variant="primary">Continue</mui-button>
          </mui-button-group>
          <mui-button-group layout="row" align="right">
            <mui-button variant="secondary">Back</mui-button>
            <mui-button variant="primary">Continue</mui-button>
          </mui-button-group>
        </mui-v-stack>
        <story-code-block slot="footer" scrollable>
          &lt;mui-button-group layout="row" align="right"&gt;<br />
          &nbsp;&nbsp;&lt;mui-button variant="secondary"&gt;Back&lt;/mui-button&gt;<br />
          &nbsp;&nbsp;&lt;mui-button variant="primary"&gt;Continue&lt;/mui-button&gt;<br />
          &lt;/mui-button-group&gt;
        </story-code-block>
      </story-card>

      <story-card id="button-group-spacing" title="${storyMeta["button-group-spacing"].title}" description="${storyMeta["button-group-spacing"].description}" usage="${storyMeta["button-group-spacing"].usage}">
        <mui-v-stack slot="body" space="var(--space-300)" alignX="stretch">
          <mui-button-group>
            <mui-button variant="secondary">Cancel</mui-button>
            <mui-button variant="primary">Save changes</mui-button>
          </mui-button-group>
          <mui-button-group space="var(--space-100)">
            <mui-button variant="secondary">Cancel</mui-button>
            <mui-button variant="primary">Save changes</mui-button>
          </mui-button-group>
        </mui-v-stack>
        <story-code-block slot="footer" scrollable>
          &lt;!-- Defaults to var(--space-300) --&gt;<br />
          &lt;mui-button-group&gt;...&lt;/mui-button-group&gt;<br /><br />
          &lt;mui-button-group space=\"var(--space-100)\"&gt;...&lt;/mui-button-group&gt;
        </story-code-block>
      </story-card>

      <story-card id="icon-before-and-after" title="${storyMeta["icon-before-and-after"].title}" description="${storyMeta["icon-before-and-after"].description}" usage="${storyMeta["icon-before-and-after"].usage}">

        <mui-v-stack slot="body" space="var(--space-200)" alignX="start">
          <mui-button
            variant="primary">
              Add New
              <mui-icon-add slot="before"></mui-icon-add>
          </mui-button>
          <mui-button
            variant="primary">
              More
              <mui-icon-down-chevron slot="after"></mui-icon-down-chevron>
          </mui-button>
        </mui-v-stack>

        <story-code-block slot="footer" scrollable>
          &lt;mui-button variant="primary"&gt;
          <br />
          &nbsp;&nbsp;Add New
          <br>
          &nbsp;&nbsp;&lt;mui-icon-add slot="before"&gt;&lt;/mui-icon-add&gt;
          <br />
          &lt;/mui-button&gt;
          <br>
          <br>
          &lt;mui-button variant="primary"&gt;
          <br />
          &nbsp;&nbsp;More
          <br>
          &nbsp;&nbsp;&lt;mui-icon-down-chevron slot="after"&gt;&lt;/mui-icon-down-chevron&gt;
          <br />
          &lt;/mui-button&gt;
        </story-code-block>
      </story-card>

      <story-card id="primary-icon-only" title="${storyMeta["primary-icon-only"].title}" description="${storyMeta["primary-icon-only"].description}" usage="${storyMeta["primary-icon-only"].usage}">
        <mui-h-stack slot="body" space="var(--space-100)">
          <mui-button-group>
            <mui-button variant="primary">Share</mui-button>
            <mui-button variant="primary" aria-label="Share"><mui-icon-share></mui-icon-share></mui-button>
          </mui-button-group>
          <mui-badge style="align-self: center; margin: 0 var(--space-400);">VS</mui-badge>
          <mui-button variant="primary" aria-label="Share"><mui-icon-share size="medium"></mui-icon-share></mui-button>
        </mui-h-stack>
        <story-code-block slot="footer" scrollable>
          &lt;mui-button variant="primary" aria-label="Share"&gt;&lt;mui-icon-share size="medium"&gt;&lt;/mui-icon-share&gt;&lt;/mui-button&gt;
        </story-code-block>
      </story-card>

      <story-card id="secondary-icon-only" title="${storyMeta["secondary-icon-only"].title}" description="${storyMeta["secondary-icon-only"].description}" usage="${storyMeta["secondary-icon-only"].usage}">
        <mui-h-stack slot="body" space="var(--space-100)">
          <mui-button-group>
            <mui-button variant="secondary">Copy</mui-button>
            <mui-button variant="secondary" aria-label="Copy"><mui-icon-copy></mui-icon-copy></mui-button>
          </mui-button-group>
          <mui-badge style="align-self: center; margin: 0 var(--space-400);">VS</mui-badge>
          <mui-button variant="secondary" aria-label="Copy"><mui-icon-copy size="medium"></mui-icon-copy></mui-button>
        </mui-h-stack>
        <story-code-block slot="footer" scrollable>
          &lt;mui-button variant="secondary" aria-label="Copy"&gt;&lt;mui-icon-copy size="medium"&gt;&lt;/mui-icon-copy&gt;&lt;/mui-button&gt;
        </story-code-block>
      </story-card>

      <story-card id="tertiary-icon-only" title="${storyMeta["tertiary-icon-only"].title}" description="${storyMeta["tertiary-icon-only"].description}" usage="${storyMeta["tertiary-icon-only"].usage}">
        <mui-h-stack slot="body" space="var(--space-100)">
          <mui-button-group>
            <mui-button variant="tertiary">Bookmark</mui-button>
            <mui-button variant="tertiary" aria-label="Bookmark"><mui-icon-bookmark></mui-icon-bookmark></mui-button>
          </mui-button-group>
          <mui-badge style="align-self: center; margin: 0 var(--space-400);">VS</mui-badge>
          <mui-button variant="tertiary" aria-label="Bookmark"><mui-icon-bookmark size="medium"></mui-icon-bookmark></mui-button>
        </mui-h-stack>
        <story-code-block slot="footer" scrollable>
          &lt;mui-button variant="tertiary" aria-label="Bookmark"&gt;&lt;mui-icon-bookmark size="medium"&gt;&lt;/mui-icon-bookmark&gt;&lt;/mui-button&gt;
        </story-code-block>
      </story-card>

      <story-card id="attention-icon-only" title="${storyMeta["attention-icon-only"].title}" description="${storyMeta["attention-icon-only"].description}" usage="${storyMeta["attention-icon-only"].usage}">
        <mui-h-stack slot="body" space="var(--space-100)">
          <mui-button-group>
            <mui-button variant="attention">Delete</mui-button>
            <mui-button variant="attention" aria-label="Delete"><mui-icon-trash></mui-icon-trash></mui-button>
          </mui-button-group>
          <mui-badge style="align-self: center; margin: 0 var(--space-400);">VS</mui-badge>
          <mui-button variant="attention" aria-label="Delete"><mui-icon-trash size="medium"></mui-icon-trash></mui-button>
        </mui-h-stack>
        <story-code-block slot="footer" scrollable>
          &lt;mui-button variant="attention" aria-label="Delete"&gt;&lt;mui-icon-trash size="medium"&gt;&lt;/mui-icon-trash&gt;&lt;/mui-button&gt;
        </story-code-block>
      </story-card>

      <story-card id="avatar-only-button" title="${storyMeta["avatar-only-button"].title}" description="${storyMeta["avatar-only-button"].description}" usage="${storyMeta["avatar-only-button"].usage}">
        <mui-h-stack slot="body" space="var(--space-200)" alignY="center">
          <mui-button size="x-small" data-dialog="button-avatar-dialog" aria-label="Open Mike profile dialog">
            <mui-avatar image="${MikeAvatar}" label="Mike Trilford"></mui-avatar>
          </mui-button>

          <mui-button size="small" data-dialog="button-avatar-dialog-2" aria-label="Open Mike profile dialog">
            <mui-avatar image="${MikeAvatar}" label="Mike Trilford"></mui-avatar>
          </mui-button>

          <mui-button size="medium" data-dialog="button-avatar-dialog-2" aria-label="Open Mike profile dialog">
            <mui-avatar image="${MikeAvatar}" label="Mike Trilford"></mui-avatar>
          </mui-button>

          <mui-button size="large" data-dialog="button-avatar-dialog-2" aria-label="Open Mike profile dialog">
            <mui-avatar image="${MikeAvatar}" label="Mike Trilford"></mui-avatar>
          </mui-button>
        </mui-h-stack>

        <mui-dialog
          data-dialog="button-avatar-dialog"
          width="400px"
          slot="body"
          aria-labelledby="button-avatar-dialog-title"
          aria-describedby="button-avatar-dialog-desc"
        >
          <mui-heading size="4" level="4" slot="title" id="button-avatar-dialog-title">Mike Trilford</mui-heading>
          <mui-body id="button-avatar-dialog-desc">
            This example shows an avatar-only button opening a dialog from the Button component page.
          </mui-body>
          <mui-button slot="footer" variant="tertiary" data-close>Close</mui-button>
        </mui-dialog>

        <mui-dialog
          data-dialog="button-avatar-dialog-2"
          width="400px"
          slot="body"
          aria-labelledby="button-avatar-dialog-title-2"
          aria-describedby="button-avatar-dialog-desc-2"
        >
          <mui-heading size="4" level="4" slot="title" id="button-avatar-dialog-title-2">Mike Trilford</mui-heading>
          <mui-body id="button-avatar-dialog-desc-2">
            Avatar-only buttons can be used as compact profile and account action triggers.
          </mui-body>
          <mui-button slot="footer" variant="tertiary" data-close>Close</mui-button>
        </mui-dialog>

        <story-code-block slot="footer" scrollable>
          &lt;mui-button size=&quot;medium&quot; data-dialog=&quot;button-avatar-dialog&quot; aria-label=&quot;Open Mike profile dialog&quot;&gt;<br />
          &nbsp;&nbsp;&lt;mui-avatar image=&quot;${MikeAvatar}&quot; label=&quot;Mike Trilford&quot;&gt;&lt;/mui-avatar&gt;<br />
          &lt;/mui-button&gt;<br />
          <br />
          &lt;mui-dialog data-dialog=&quot;button-avatar-dialog&quot; width=&quot;400px&quot; aria-labelledby=&quot;button-avatar-dialog-title&quot; aria-describedby=&quot;button-avatar-dialog-desc&quot;&gt;<br />
          &nbsp;&nbsp;&lt;mui-heading slot=&quot;title&quot; id=&quot;button-avatar-dialog-title&quot;&gt;Mike Trilford&lt;/mui-heading&gt;<br />
          &nbsp;&nbsp;&lt;mui-body id=&quot;button-avatar-dialog-desc&quot;&gt;...&lt;/mui-body&gt;<br />
          &nbsp;&nbsp;&lt;mui-button slot=&quot;footer&quot; variant=&quot;tertiary&quot; data-close&gt;Close&lt;/mui-button&gt;<br />
          &lt;/mui-dialog&gt;
        </story-code-block>
      </story-card>

      <story-card id="icon-toggle-default" title="${storyMeta["icon-toggle-default"].title}" description="${storyMeta["icon-toggle-default"].description}" usage="${storyMeta["icon-toggle-default"].usage}">
        <mui-v-stack slot="body" space="var(--space-400)">
        <mui-h-stack space="var(--space-100)">
          <mui-button variant="primary">
            <mui-icon-toggle size="medium">
              <mui-icon-add slot="start"></mui-icon-add>
              <mui-icon-subtract slot="end"></mui-icon-subtract>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="secondary">
            <mui-icon-toggle size="medium">
              <mui-icon-add slot="start"></mui-icon-add>
              <mui-icon-subtract slot="end"></mui-icon-subtract>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="tertiary">
            <mui-icon-toggle size="medium">
              <mui-icon-add slot="start"></mui-icon-add>
              <mui-icon-subtract slot="end"></mui-icon-subtract>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="attention">
            <mui-icon-toggle size="medium">
              <mui-icon-add slot="start"></mui-icon-add>
              <mui-icon-subtract slot="end"></mui-icon-subtract>
            </mui-icon-toggle>
          </mui-button>
        </mui-h-stack>
        <mui-h-stack space="var(--space-100)" wrap>
          <mui-button variant="primary">
            <mui-icon-toggle size="medium">
              <mui-icon-sun slot="start"></mui-icon-sun>
              <mui-icon-moon slot="end"></mui-icon-moon>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="primary">
            <mui-icon-toggle size="medium">
              <mui-icon-play-fill slot="start"></mui-icon-play-fill>
              <mui-icon-pause slot="end"></mui-icon-pause>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="primary">
            <mui-icon-toggle size="medium">
              <mui-icon-menu slot="start"></mui-icon-menu>
              <mui-icon-close slot="end"></mui-icon-close>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="primary">
            <mui-icon-toggle size="medium">
              <mui-icon-search slot="start"></mui-icon-search>
              <mui-icon-close slot="end"></mui-icon-close>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="primary">
            <mui-icon-toggle size="medium">
              <mui-icon-speaker-two-wave slot="start"></mui-icon-speaker-two-wave>
              <mui-icon-speaker-mute slot="end"></mui-icon-speaker-mute>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="primary">
            <mui-icon-toggle size="medium">
              <mui-icon-pin slot="start"></mui-icon-pin>
              <mui-icon-pin-slash slot="end"></mui-icon-pin-slash>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="primary" aria-label="Grid or list view">
            <mui-icon-toggle size="medium">
              <mui-icon-grid slot="start"></mui-icon-grid>
              <mui-icon-list slot="end"></mui-icon-list>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="primary">
            <mui-icon-toggle size="medium">
              <mui-icon-down-chevron slot="start"></mui-icon-down-chevron>
              <mui-icon-up-chevron slot="end"></mui-icon-up-chevron>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="primary">
            <mui-icon-toggle size="medium">
              <mui-icon-fullscreen slot="start"></mui-icon-fullscreen>
              <mui-icon-close slot="end"></mui-icon-close>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="primary">
            <mui-icon-toggle size="medium">
              <mui-icon-left-sidebar slot="start"></mui-icon-left-sidebar>
              <mui-icon-close slot="end"></mui-icon-close>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="primary">
            <mui-icon-toggle size="medium">
              <mui-icon-ellipsis slot="start"></mui-icon-ellipsis>
              <mui-icon-close slot="end"></mui-icon-close>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="primary" aria-label="Notifications">
            <mui-icon-toggle size="medium">
              <mui-icon-notification slot="start"></mui-icon-notification>
              <mui-icon-notification-off slot="end"></mui-icon-notification-off>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="primary" aria-label="Sort direction">
            <mui-icon-toggle size="medium">
              <mui-icon-up-arrow slot="start"></mui-icon-up-arrow>
              <mui-icon-down-arrow slot="end"></mui-icon-down-arrow>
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
        <mui-h-stack space="var(--space-100)">
          <mui-button variant="primary">
            <mui-icon-toggle morph size="medium">
              <mui-icon-add slot="start"></mui-icon-add>
              <mui-icon-subtract slot="end"></mui-icon-subtract>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="secondary">
            <mui-icon-toggle morph size="medium">
              <mui-icon-add slot="start"></mui-icon-add>
              <mui-icon-subtract slot="end"></mui-icon-subtract>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="tertiary">
            <mui-icon-toggle morph size="medium">
              <mui-icon-add slot="start"></mui-icon-add>
              <mui-icon-subtract slot="end"></mui-icon-subtract>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="attention">
            <mui-icon-toggle morph size="medium">
              <mui-icon-add slot="start"></mui-icon-add>
              <mui-icon-subtract slot="end"></mui-icon-subtract>
            </mui-icon-toggle>
          </mui-button>
        </mui-h-stack>
        <mui-h-stack space="var(--space-100)" wrap>
          <mui-button variant="primary">
            <mui-icon-toggle morph size="medium">
              <mui-icon-sun slot="start"></mui-icon-sun>
              <mui-icon-moon slot="end"></mui-icon-moon>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="primary">
            <mui-icon-toggle morph size="medium">
              <mui-icon-play-fill slot="start"></mui-icon-play-fill>
              <mui-icon-pause slot="end"></mui-icon-pause>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="primary">
            <mui-icon-toggle morph size="medium">
              <mui-icon-menu slot="start"></mui-icon-menu>
              <mui-icon-close slot="end"></mui-icon-close>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="primary">
            <mui-icon-toggle morph size="medium">
              <mui-icon-search slot="start"></mui-icon-search>
              <mui-icon-close slot="end"></mui-icon-close>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="primary">
            <mui-icon-toggle morph size="medium">
              <mui-icon-speaker-two-wave slot="start"></mui-icon-speaker-two-wave>
              <mui-icon-speaker-mute slot="end"></mui-icon-speaker-mute>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="primary">
            <mui-icon-toggle morph size="medium">
              <mui-icon-pin slot="start"></mui-icon-pin>
              <mui-icon-pin-slash slot="end"></mui-icon-pin-slash>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="primary" aria-label="Grid or list view">
            <mui-icon-toggle morph size="medium">
              <mui-icon-grid slot="start"></mui-icon-grid>
              <mui-icon-list slot="end"></mui-icon-list>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="primary">
            <mui-icon-toggle morph size="medium">
              <mui-icon-down-chevron slot="start"></mui-icon-down-chevron>
              <mui-icon-up-chevron slot="end"></mui-icon-up-chevron>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="primary">
            <mui-icon-toggle morph size="medium">
              <mui-icon-fullscreen slot="start"></mui-icon-fullscreen>
              <mui-icon-close slot="end"></mui-icon-close>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="primary">
            <mui-icon-toggle morph size="medium">
              <mui-icon-left-sidebar slot="start"></mui-icon-left-sidebar>
              <mui-icon-close slot="end"></mui-icon-close>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="primary">
            <mui-icon-toggle morph size="medium">
              <mui-icon-ellipsis slot="start"></mui-icon-ellipsis>
              <mui-icon-close slot="end"></mui-icon-close>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="primary" aria-label="Notifications">
            <mui-icon-toggle morph size="medium">
              <mui-icon-notification slot="start"></mui-icon-notification>
              <mui-icon-notification-off slot="end"></mui-icon-notification-off>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="primary" aria-label="Sort direction">
            <mui-icon-toggle morph size="medium">
              <mui-icon-up-arrow slot="start"></mui-icon-up-arrow>
              <mui-icon-down-arrow slot="end"></mui-icon-down-arrow>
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
            <mui-icon-toggle rotate size="medium">
              <mui-icon-add slot="start"></mui-icon-add>
              <mui-icon-subtract slot="end"></mui-icon-subtract>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="secondary">
            <mui-icon-toggle rotate size="medium">
              <mui-icon-add slot="start"></mui-icon-add>
              <mui-icon-subtract slot="end"></mui-icon-subtract>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="tertiary">
            <mui-icon-toggle rotate size="medium">
              <mui-icon-add slot="start"></mui-icon-add>
              <mui-icon-subtract slot="end"></mui-icon-subtract>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="attention">
            <mui-icon-toggle rotate size="medium">
              <mui-icon-add slot="start"></mui-icon-add>
              <mui-icon-subtract slot="end"></mui-icon-subtract>
            </mui-icon-toggle>
          </mui-button>
        </mui-h-stack>
        <mui-h-stack space="var(--space-100)" wrap>
          <mui-button variant="primary">
            <mui-icon-toggle rotate size="medium">
              <mui-icon-sun slot="start"></mui-icon-sun>
              <mui-icon-moon slot="end"></mui-icon-moon>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="primary">
            <mui-icon-toggle rotate size="medium">
              <mui-icon-play-fill slot="start"></mui-icon-play-fill>
              <mui-icon-pause slot="end"></mui-icon-pause>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="primary">
            <mui-icon-toggle rotate size="medium">
              <mui-icon-menu slot="start"></mui-icon-menu>
              <mui-icon-close slot="end"></mui-icon-close>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="primary">
            <mui-icon-toggle rotate size="medium">
              <mui-icon-search slot="start"></mui-icon-search>
              <mui-icon-close slot="end"></mui-icon-close>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="primary">
            <mui-icon-toggle rotate size="medium">
              <mui-icon-speaker-two-wave slot="start"></mui-icon-speaker-two-wave>
              <mui-icon-speaker-mute slot="end"></mui-icon-speaker-mute>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="primary">
            <mui-icon-toggle rotate size="medium">
              <mui-icon-pin slot="start"></mui-icon-pin>
              <mui-icon-pin-slash slot="end"></mui-icon-pin-slash>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="primary" aria-label="Grid or list view">
            <mui-icon-toggle rotate size="medium">
              <mui-icon-grid slot="start"></mui-icon-grid>
              <mui-icon-list slot="end"></mui-icon-list>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="primary">
            <mui-icon-toggle rotate size="medium">
              <mui-icon-down-chevron slot="start"></mui-icon-down-chevron>
              <mui-icon-up-chevron slot="end"></mui-icon-up-chevron>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="primary">
            <mui-icon-toggle rotate size="medium">
              <mui-icon-fullscreen slot="start"></mui-icon-fullscreen>
              <mui-icon-close slot="end"></mui-icon-close>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="primary">
            <mui-icon-toggle rotate size="medium">
              <mui-icon-left-sidebar slot="start"></mui-icon-left-sidebar>
              <mui-icon-close slot="end"></mui-icon-close>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="primary">
            <mui-icon-toggle rotate size="medium">
              <mui-icon-ellipsis slot="start"></mui-icon-ellipsis>
              <mui-icon-close slot="end"></mui-icon-close>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="primary" aria-label="Notifications">
            <mui-icon-toggle rotate size="medium">
              <mui-icon-notification slot="start"></mui-icon-notification>
              <mui-icon-notification-off slot="end"></mui-icon-notification-off>
            </mui-icon-toggle>
          </mui-button>
          <mui-button variant="primary" aria-label="Sort direction">
            <mui-icon-toggle rotate size="medium">
              <mui-icon-up-arrow slot="start"></mui-icon-up-arrow>
              <mui-icon-down-arrow slot="end"></mui-icon-down-arrow>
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

      <story-card id="notification-badges" title="${storyMeta["notification-badges"].title}" description="${storyMeta["notification-badges"].description}" usage="${storyMeta["notification-badges"].usage}">
        <mui-v-stack slot="body" alignx="start" space="var(--space-600)">
          <mui-h-stack aligny="center" space="var(--space-200)">
            <mui-button variant="primary" aria-label="Notifications" icon-only>
              <mui-icon-notification size="small"></mui-icon-notification>
              <mui-badge slot="badge" variant="attention">3</mui-badge>
            </mui-button>

            <mui-button variant="secondary" aria-label="Messages" icon-only>
              <mui-icon-message size="small"></mui-icon-message>
              <mui-badge slot="badge" variant="positive">12</mui-badge>
            </mui-button>

            <mui-button variant="tertiary" aria-label="Updates" icon-only>
              <mui-icon-info size="small"></mui-icon-info>
              <mui-badge slot="badge" variant="warning">8</mui-badge>
            </mui-button>

            <mui-button variant="tertiary" aria-label="Items" icon-only>
              <mui-icon-gear size="small"></mui-icon-gear>
              <mui-badge slot="badge" variant="neutral">5</mui-badge>
            </mui-button>

            <mui-button variant="overlay" aria-label="Alerts" icon-only>
              <mui-icon-attention size="small"></mui-icon-attention>
              <mui-badge slot="badge" variant="attention">99+</mui-badge>
            </mui-button>
          </mui-h-stack>

          <mui-h-stack aligny="center" space="var(--space-200)">
            <mui-button variant="primary" size="medium">
              Notifications
              <mui-badge slot="badge" variant="attention">5</mui-badge>
            </mui-button>

            <mui-button variant="secondary" size="medium">
              Inbox
              <mui-badge slot="badge" variant="positive">24</mui-badge>
            </mui-button>

            <mui-button variant="tertiary" size="small">
              Tasks
              <mui-badge slot="badge" variant="neutral">7</mui-badge>
            </mui-button>
          </mui-h-stack>

          <mui-h-stack aligny="center" space="var(--space-200)">
            <mui-button size="x-small" variant="secondary" icon-only aria-label="Notifications x-small">
              <mui-icon-notification size="xx-small"></mui-icon-notification>
              <mui-badge slot="badge" variant="attention">1</mui-badge>
            </mui-button>
            <mui-button size="small" variant="secondary" icon-only aria-label="Notifications small">
              <mui-icon-notification size="x-small"></mui-icon-notification>
              <mui-badge slot="badge" variant="attention">2</mui-badge>
            </mui-button>
            <mui-button size="medium" variant="secondary" icon-only aria-label="Notifications medium">
              <mui-icon-notification size="small"></mui-icon-notification>
              <mui-badge slot="badge" variant="attention">3</mui-badge>
            </mui-button>
            <mui-button size="large" variant="secondary" icon-only aria-label="Notifications large">
              <mui-icon-notification size="medium"></mui-icon-notification>
              <mui-badge slot="badge" variant="attention">4</mui-badge>
            </mui-button>
          </mui-h-stack>

          <mui-h-stack aligny="center" space="var(--space-200)">
            <mui-button size="x-small" variant="secondary" shape="circle" aria-label="Circular notifications x-small">
              <mui-icon-notification size="xx-small"></mui-icon-notification>
              <mui-badge slot="badge" variant="attention">1</mui-badge>
            </mui-button>
            <mui-button size="small" variant="secondary" shape="circle" aria-label="Circular notifications small">
              <mui-icon-notification size="x-small"></mui-icon-notification>
              <mui-badge slot="badge" variant="attention">2</mui-badge>
            </mui-button>
            <mui-button size="medium" variant="secondary" shape="circle" aria-label="Circular notifications medium">
              <mui-icon-notification size="small"></mui-icon-notification>
              <mui-badge slot="badge" variant="attention">3</mui-badge>
            </mui-button>
            <mui-button size="large" variant="secondary" shape="circle" aria-label="Circular notifications large">
              <mui-icon-notification size="medium"></mui-icon-notification>
              <mui-badge slot="badge" variant="attention">4</mui-badge>
            </mui-button>
          </mui-h-stack>
        </mui-v-stack>
        <story-code-block slot="footer" scrollable>
          &lt;!-- Icon-only button with urgent unread notification badge (Attention Red) --&gt;<br />
          &lt;mui-button variant="primary" icon-only aria-label="Notifications"&gt;<br />
          &nbsp;&nbsp;&lt;mui-icon-notification size="small"&gt;&lt;/mui-icon-notification&gt;<br />
          &nbsp;&nbsp;&lt;mui-badge slot="badge" variant="attention"&gt;3&lt;/mui-badge&gt;<br />
          &lt;/mui-button&gt;<br /><br />
          &lt;!-- Icon-only button with active status badge (Positive Green) --&gt;<br />
          &lt;mui-button variant="secondary" icon-only aria-label="Messages"&gt;<br />
          &nbsp;&nbsp;&lt;mui-icon-message size="small"&gt;&lt;/mui-icon-message&gt;<br />
          &nbsp;&nbsp;&lt;mui-badge slot="badge" variant="positive"&gt;12&lt;/mui-badge&gt;<br />
          &lt;/mui-button&gt;<br /><br />
          &lt;!-- Icon-only button with routine item count badge (Neutral Grey) --&gt;<br />
          &lt;mui-button variant="tertiary" icon-only aria-label="Items"&gt;<br />
          &nbsp;&nbsp;&lt;mui-icon-gear size="small"&gt;&lt;/mui-icon-gear&gt;<br />
          &nbsp;&nbsp;&lt;mui-badge slot="badge" variant="neutral"&gt;5&lt;/mui-badge&gt;<br />
          &lt;/mui-button&gt;<br /><br />
          &lt;!-- Labeled text button with notification badge --&gt;<br />
          &lt;mui-button variant="secondary" size="medium"&gt;<br />
          &nbsp;&nbsp;Inbox<br />
          &nbsp;&nbsp;&lt;mui-badge slot="badge" variant="positive"&gt;24&lt;/mui-badge&gt;<br />
          &lt;/mui-button&gt;<br /><br />
          &lt;!-- Compact action button with explicit xx-small badge sizing --&gt;<br />
          &lt;mui-button size="x-small" variant="secondary" icon-only aria-label="Compact notifications"&gt;<br />
          &nbsp;&nbsp;&lt;mui-icon-notification size="xx-small"&gt;&lt;/mui-icon-notification&gt;<br />
          &nbsp;&nbsp;&lt;mui-badge slot="badge" size="xx-small" variant="attention"&gt;1&lt;/mui-badge&gt;<br />
          &lt;/mui-button&gt;<br /><br />
          &lt;!-- Circular action uses the tighter badge offset --&gt;<br />
          &lt;mui-button size="medium" variant="secondary" shape="circle" aria-label="Circular notifications"&gt;<br />
          &nbsp;&nbsp;&lt;mui-icon-notification size="small"&gt;&lt;/mui-icon-notification&gt;<br />
          &nbsp;&nbsp;&lt;mui-badge slot="badge" variant="attention"&gt;3&lt;/mui-badge&gt;<br />
          &lt;/mui-button&gt;
        </story-code-block>
      </story-card>

      <story-card id="width" title="${storyMeta["width"].title}" description="${storyMeta["width"].description}" usage="${storyMeta["width"].usage}">
        <mui-v-stack slot="body" space="var(--space-200)" alignx="stretch">
          <mui-button variant="primary" width="100%">Continue to Checkout</mui-button>
          <mui-button variant="secondary" width="100%">
            <mui-icon-add slot="before"></mui-icon-add>
            Upload images
          </mui-button>
          <mui-h-stack space="var(--space-200)">
            <mui-button variant="secondary" width="200px">Save Draft</mui-button>
            <mui-button variant="tertiary" width="16rem">Cancel Request</mui-button>
          </mui-h-stack>
        </mui-v-stack>
        <story-code-block slot="footer" scrollable>
          &lt;!-- Full-width action button --&gt;<br />
          &lt;mui-button variant="primary" width="100%"&gt;Continue to Checkout&lt;/mui-button&gt;<br /><br />
          &lt;mui-button variant="secondary" width="100%"&gt;<br />
          &nbsp;&nbsp;&lt;mui-icon-add slot="before"&gt;&lt;/mui-icon-add&gt;<br />
          &nbsp;&nbsp;Upload images<br />
          &lt;/mui-button&gt;<br /><br />
          &lt;!-- Fixed pixel/rem metric buttons --&gt;<br />
          &lt;mui-button variant="secondary" width="200px"&gt;Save Draft&lt;/mui-button&gt;<br />
          &lt;mui-button variant="tertiary" width="16rem"&gt;Cancel Request&lt;/mui-button&gt;
        </story-code-block>
      </story-card>

      <story-card id="custom-gap" title="${storyMeta["custom-gap"].title}" description="${storyMeta["custom-gap"].description}" usage="${storyMeta["custom-gap"].usage}">
        <mui-v-stack slot="body" space="var(--space-300)" alignx="stretch" style="width: 100%;">
          <mui-h-stack space="var(--space-200)" aligny="center" alignx="start" wrap="wrap">
            <mui-button size="xx-small" variant="secondary" gap="var(--space-050)">
              <mui-icon-home slot="before"></mui-icon-home>
              XX-Small
            </mui-button>
            <mui-button size="x-small" variant="secondary" gap="var(--space-050)">
              <mui-icon-home slot="before"></mui-icon-home>
              X-Small
            </mui-button>
            <mui-button size="small" variant="secondary" gap="var(--space-100)">
              <mui-icon-home slot="before"></mui-icon-home>
              Small
            </mui-button>
            <mui-button size="medium" variant="secondary" gap="var(--space-150)">
              <mui-icon-home slot="before"></mui-icon-home>
              Medium
            </mui-button>
            <mui-button size="large" variant="secondary" gap="var(--space-200)">
              <mui-icon-home slot="before"></mui-icon-home>
              Large
            </mui-button>
          </mui-h-stack>
          <mui-rule direction="horizontal" length="100%"></mui-rule>
          <mui-v-stack space="var(--space-150)" alignx="stretch" style="max-width: 24rem; width: 100%;">
            <mui-button size="medium" variant="tertiary" align="start" gap="var(--space-200)" width="100%">
              <mui-icon-home slot="before"></mui-icon-home>
              Dashboard
            </mui-button>
          </mui-v-stack>
        </mui-v-stack>
        <story-code-block slot="footer" scrollable>
          &lt;!-- Button size range with custom slot gaps --&gt;<br />
          &lt;mui-button size="xx-small" variant="secondary" gap="var(--space-050)"&gt;<br />
          &nbsp;&nbsp;&lt;mui-icon-home slot="before"&gt;&lt;/mui-icon-home&gt;<br />
          &nbsp;&nbsp;XX-Small<br />
          &lt;/mui-button&gt;<br /><br />
          &lt;mui-button size="small" variant="secondary" gap="var(--space-100)"&gt;<br />
          &nbsp;&nbsp;&lt;mui-icon-home slot="before"&gt;&lt;/mui-icon-home&gt;<br />
          &nbsp;&nbsp;Small<br />
          &lt;/mui-button&gt;<br /><br />
          &lt;!-- Medium size drawer action with align="start", width="100%", and custom gap="var(--space-200)" --&gt;<br />
          &lt;mui-button size="medium" variant="tertiary" align="start" gap="var(--space-200)" width="100%"&gt;<br />
          &nbsp;&nbsp;&lt;mui-icon-home slot="before"&gt;&lt;/mui-icon-home&gt;<br />
          &nbsp;&nbsp;Dashboard<br />
          &lt;/mui-button&gt;
        </story-code-block>
      </story-card>

      <story-card id="shape-circle" title="${storyMeta["shape-circle"].title}" description="${storyMeta["shape-circle"].description}" usage="${storyMeta["shape-circle"].usage}">
        <mui-h-stack slot="body" space="var(--space-200)" aligny="center">
          <mui-button variant="primary" shape="circle" aria-label="Add item">
            <mui-icon-add></mui-icon-add>
          </mui-button>
          <mui-button variant="secondary" shape="circle" aria-label="Settings">
            <mui-icon-gear></mui-icon-gear>
          </mui-button>
          <mui-button variant="tertiary" shape="circle" aria-label="Notifications">
            <mui-icon-notification></mui-icon-notification>
          </mui-button>
          <mui-button variant="primary" shape="circle" size="small" aria-label="Small add item">
            <mui-icon-add></mui-icon-add>
          </mui-button>
        </mui-h-stack>
        <story-code-block slot="footer" scrollable>
          &lt;!-- Circular action buttons --&gt;<br />
          &lt;mui-button variant="primary" shape="circle" aria-label="Add item"&gt;<br />
          &nbsp;&nbsp;&lt;mui-icon-add&gt;&lt;/mui-icon-add&gt;<br />
          &lt;/mui-button&gt;<br /><br />
          &lt;mui-button variant="secondary" shape="circle" aria-label="Settings"&gt;<br />
          &nbsp;&nbsp;&lt;mui-icon-gear&gt;&lt;/mui-icon-gear&gt;<br />
          &lt;/mui-button&gt;<br /><br />
          &lt;mui-button variant="tertiary" shape="circle" aria-label="Notifications"&gt;<br />
          &nbsp;&nbsp;&lt;mui-icon-notification&gt;&lt;/mui-icon-notification&gt;<br />
          &lt;/mui-button&gt;
        </story-code-block>
      </story-card>
    `;

    this.shadowRoot.innerHTML = /*html*/ `
      <style>${styles}</style>

      <story-template title="Button"
        title="${data.title}"
        description="${data.description}"
        github="${data.github}"
        figma="${data.figma}"
        guides="${data.guides}"
        storybook="${data.storybook}"
        accessibility="${data.accessibility.engineerList.join("|||")}"
        attrs-reference='${attrsReference}'

        imports='["@muibook/components/mui-button"]'>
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

    const delay = (duration) => new Promise((resolve) => setTimeout(resolve, duration));

    this.shadowRoot.querySelectorAll("mui-button[data-async-feedback]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (btn.hasAttribute("pending")) return;

        const defaultLabel = btn.dataset.defaultLabel || btn.textContent.trim();
        const pendingLabel = btn.dataset.pendingLabel || defaultLabel;
        const successLabel = btn.dataset.successLabel || defaultLabel;

        btn.setAttribute("pending", "");
        btn.innerHTML = `<mui-spinner slot="before" size="x-small"></mui-spinner>${pendingLabel}`;

        await delay(900);
        btn.innerHTML = `<mui-icon-check slot="before" size="x-small"></mui-icon-check>${successLabel}`;

        await delay(1400);
        btn.textContent = defaultLabel;
        btn.removeAttribute("pending");
      });
    });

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

    this.shadowRoot.querySelectorAll("mui-button[data-dialog]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-dialog");
        if (!target) return;
        const dialog = this.shadowRoot.querySelector(`mui-dialog[data-dialog="${target}"]`);
        dialog?.setAttribute("open", "");
      });
    });

    this.shadowRoot.querySelectorAll("mui-dialog[data-dialog]").forEach((dialog) => {
      dialog.querySelectorAll("mui-button[data-close]").forEach((btn) => {
        btn.addEventListener("click", () => dialog.removeAttribute("open"));
      });
    });
  }
}

customElements.define("story-button", storyButton);
