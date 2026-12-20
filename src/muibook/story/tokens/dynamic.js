import { figmaPages } from "../../utils/figma.js";
import { colourFallback } from "../../css/storefront-colours.js";
import { sRGB } from "colorjs.io/fn";
import { measure } from "../../../theme/colour.js";
import { previewCSS, previewTheme, themeOptions } from "./preview-themes.js";
import colourFunction from "./colour-preview.css?raw";
import preferences from "../../../../extensions/muibook-intellisense/preferences.json";

const boards = { light: ["#f8f8f8", "#e1e1e1"], dark: ["#202020", "#353535"] };

const opacityId = id => id === "background" ? "opacity" : id + "-opacity";
const examples = {
  alert: {
    markup: '<mui-alert variant="positive">Your report is ready.</mui-alert>',
    controls: [
      ["background", "Background", 150, "--feedback-positive-background"],
      ["opacity", "Background opacity", 100],
      ["border-color", "Border", 765, "--feedback-positive-border-color"],
      ["text", "Label", 810, "--feedback-positive-text"],
      ["message", "Message", 1000, "--text-color"],
      ["icon", "Icon", 750, "--feedback-positive-icon"],
    ],
    checks: [["text", "Label", 4.5], ["message", "Message", 4.5], ["icon", "Icon", 3]],
  },
  badge: {
    markup: '<mui-badge variant="positive">Report ready</mui-badge>',
    controls: [
      ["background", "Background", 765, "--badge-background-positive"],
      ["opacity", "Background opacity", 100],
      ["text", "Text", 0, "--badge-text-color"],
    ],
    checks: [["text", "Badge text", 4.5]],
  },
  actions: {
    markup: `<div class="actions">
      <mui-button variant="primary">Save report</mui-button>
      <mui-button variant="secondary">Preview</mui-button>
      <mui-button variant="tertiary">Cancel</mui-button>
    </div>`,
    controls: [
      ["background", "Primary background", 850, "--action-primary-background"],
      ["primary", "Primary text", 0, "--action-primary-text-color"],
      ["secondary-fill", "Secondary background", 500, "--action-secondary-background"],
      ["border", "Secondary border", 775, "--action-secondary-border-color"],
      ["secondary", "Secondary text", 975, "--action-secondary-text-color"],
      ["tertiary-fill", "Tertiary background", 500, "--action-tertiary-background"],
      ["tertiary", "Tertiary text", 850, "--action-tertiary-text-color"],
    ].flatMap(control => {
      const [id, label] = control;
      return [control, [opacityId(id), label + " opacity", id.endsWith("-fill") ? 0 : 100]];
    }),
    checks: [
      ["primary", "Primary", 4.5],
      ["secondary", "Secondary", 4.5, "secondary-fill"],
      ["tertiary", "Tertiary", 4.5, "tertiary-fill"],
    ],
  },
};

class TokensDynamic extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = /*html*/ `
      <style>
        ${colourFunction}
        #playground { container-type: inline-size; }
        #contrast { container-type: inline-size; padding-block: var(--space-600); }
        #ratings { --rating-columns: repeat(var(--count), minmax(0, 1fr)); }
        .rating { display: grid; justify-items: center; gap: var(--space-200); text-align: center; }
        .rating mui-heading { --heading-text-color: var(--text-color); }
        .rating mui-progress-ring { --progress-bar-background-positive: var(--app-contrast-positive); }
        @container (max-width: 30rem) {
          #ratings { --rating-columns: 1fr; }
          .rating:has(mui-progress-ring) {
            grid-template-columns: auto 1fr;
            align-items: center;
            justify-items: start;
            text-align: start;
          }
        }
        #comparison {
          --columns: minmax(0, 2fr) minmax(0, 1fr);
        }
        #toolbar {
          margin-block-start: var(--space-400);
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: var(--space-300);
          margin-block-end: var(--space-500);
        }
        .preview-tools {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: var(--space-300);
        }
        #preview-theme {
          width: 15rem;
          --icon-color-default: var(--form-default-text-color);
        }
        #preview-mode {
          --action-tertiary-text-color: var(--text-color);
          --icon-color-default: var(--text-color);
        }
        #preview-mode::part(border-radius) { border-radius: 100%; }
        @container (max-width: 680px) {
          #comparison { --columns: minmax(0, 1fr); }
        }
        ${previewCSS}
        .actions {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: var(--space-300);
          --action-secondary-border: var(--stroke-size-100) var(--stroke-solid) var(--action-secondary-border-color);
        }
        #comparison .preview-board:has(mui-badge) { display: grid; place-items: center; }
        #comparison .preview-board {
          margin: 0;
          padding: clamp(var(--space-800), 12cqi, 16rem) var(--space-500);
          background: conic-gradient(var(--board-a) 25%, var(--board-b) 0 50%, var(--board-a) 0 75%, var(--board-b) 0)
            0 0 / 20px 20px;
        }
        #comparison mui-alert {
          border-radius: var(--alert-radius);
          --feedback-positive-border: var(--stroke-size-100) var(--stroke-solid) var(--feedback-positive-border-color);
        }
        #comparison mui-tab-panel {
          --tab-panel-padding: var(--space-300) var(--space-400);
          background: var(--surface-recessed-50);
          border-radius: var(--radius-200);
          box-shadow: inset 0 1px 3px color-mix(in oklab, var(--black) 20%, transparent);
        }
        .action-pair {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
          gap: var(--space-400);
        }
        #sliders mui-range-input {
          position: relative;
          margin-bottom: var(--space-200);
        }
        #sliders mui-range-input::after {
          content: "";
          position: absolute;
          inset-inline: calc(var(--range-input-thumb-size) / 2 - 1px);
          top: calc(100% + 2px);
          height: 5px;
          background: linear-gradient(to right, var(--text-color) 2px, transparent 2px)
            0 0 / calc((100% - 2px) / 10) 100% repeat-x;
          opacity: 0.5;
          pointer-events: none;
        }
        #sliders[data-mode="freeform"] mui-range-input::after { display: none; }
        #sample { background-color: var(--probe); }
        #grey-example {
          margin: 0;
          background: var(--surface-elevated-300);
          padding: var(--space-400);
          border-radius: var(--card-radius);
        }
        #grey-example output { font-variant-numeric: tabular-nums; }
      </style>
      <figure hidden id="sample"></figure>
      <story-template
        title="Dynamic tokens"
        figma="${figmaPages.tokens}"
        description="Fine-tune contrast between swatches. Start with a base colour and adjust its strength for the text, icon or surface you are designing."
        github="https://github.com/michaeltrilford/muibook/blob/main/token-build/mui-tokens.css"
      >
        <mui-card>
          <mui-card-body id="playground">
            <mui-heading level="2" size="3">Component playground</mui-heading>
            <mui-body size="small">Compare built-in themes independently. These sliders only affect the live example.</mui-body>
            <div id="toolbar">
              <mui-tab-bar id="examples" inset stroke="none" active-inset radius="500" aria-label="Component preview">
                <mui-tab-item id="alert" active>Alert</mui-tab-item>
                <mui-tab-item id="badge">Badge</mui-tab-item>
                <mui-tab-item id="actions">Actions</mui-tab-item>
              </mui-tab-bar>
              <div class="preview-tools">
                <mui-link id="showcase" size="small" target="_blank">Brand showcase</mui-link>
                <mui-h-stack alignY="center" space="var(--space-200)">
                  <mui-select id="preview-theme" label="Preview brand" hide-label size="small"
                    options='${JSON.stringify(themeOptions)}' value="mui"></mui-select>
                  <mui-button id="preview-mode" variant="tertiary" size="small" icon-only
                    aria-label="Dark preview mode" aria-pressed="false">
                    <mui-icon-toggle size="small" rotate>
                      <mui-icon-sun slot="start"></mui-icon-sun>
                      <mui-icon-moon slot="end"></mui-icon-moon>
                    </mui-icon-toggle>
                  </mui-button>
                </mui-h-stack>
              </div>
            </div>
            <mui-grid id="comparison" col="var(--columns)" space="var(--space-600)" alignY="start">
              <mui-v-stack space="var(--space-500)">
                <mui-card id="fixed" size="none">
                  <mui-card-header>
                    <mui-v-stack space="var(--space-100)" padding="var(--space-500)">
                      <mui-heading size="4" level="3">Original · Fixed tokens</mui-heading>
                      <mui-body size="small">The original theme colours stay fixed. The sliders and contrast scores apply only to the dynamic preview.</mui-body>
                    </mui-v-stack>
                  </mui-card-header>
                  <mui-card-body>
                    <mui-v-stack space="var(--space-000)">
                      <figure class="preview-board"></figure>
                      <mui-code wrap id="reference"></mui-code>
                    </mui-v-stack>
                  </mui-card-body>
                </mui-card>
                <mui-card id="live" size="none">
                  <mui-card-header>
                    <mui-v-stack space="var(--space-100)" padding="var(--space-500)">
                      <mui-heading size="4" level="3">Dynamic · Live preview</mui-heading>
                      <mui-body id="preview-note" size="small"></mui-body>
                    </mui-v-stack>
                  </mui-card-header>
                  <mui-card-body>
                    <mui-v-stack space="var(--space-000)">
                      <figure class="preview-board"></figure>
                      <mui-code wrap id="recipe"></mui-code>
                    </mui-v-stack>
                  </mui-card-body>
                </mui-card>
              </mui-v-stack>
              <mui-v-stack space="var(--space-700)">
                <mui-v-stack space="var(--space-500)">
                  <mui-card size="small">
                    <mui-card-body id="contrast">
                      <mui-v-stack space="var(--space-600)">
                        <mui-h-stack alignY="center" alignX="center" space="var(--space-200)">
                          <mui-heading size="5" level="2">Contrast</mui-heading>
                          <mui-status size="small" id="score"></mui-status>
                        </mui-h-stack>
                        <mui-tab-bar id="checker" inset stroke="none" active-inset radius="500" aria-label="Contrast checker">
                          <mui-tab-item id="aa">AA</mui-tab-item>
                          <mui-tab-item id="aaa">AAA</mui-tab-item>
                          <mui-tab-item id="apca" active>APCA</mui-tab-item>
                        </mui-tab-bar>
                        <mui-grid id="ratings" col="var(--rating-columns)" space="var(--space-200)">
                        </mui-grid>
                        <div id="apca-note" hidden>
                          <mui-body size="small">Experimental APCA uses Lc. Aim for a magnitude of 75 for regular text. Positive values mean dark text, negative values mean light text. Check the final font size and weight.</mui-body>
                        </div>
                      </mui-v-stack>
                    </mui-card-body>
                  </mui-card>
                  <mui-v-stack space="var(--space-400)">
                    <mui-h-stack alignY="center" space="var(--space-200)">
                      <div aria-hidden="true" style="width: var(--space-500); height: var(--space-500); border-radius: var(--radius-100); background: var(--preview-seed)"></div>
                      <mui-heading size="4" level="3" id="seed-name"></mui-heading>
                    </mui-h-stack>
                    <mui-tab-controller>
                      <mui-v-stack space="var(--space-400)">
                        <mui-tab-bar inset stroke="none" active-inset radius="500" aria-label="Slider mode">
                          <mui-tab-item id="stepped" active>Stepped</mui-tab-item>
                          <mui-tab-item id="freeform">Freeform</mui-tab-item>
                        </mui-tab-bar>
                        <mui-tab-panel item="stepped">
                          <mui-body size="small">
                            <mui-icon-info slot="before" size="x-small" aria-hidden="true"></mui-icon-info>
                            Steps of 100 or 10%. Shift-drag or type for finer control.
                          </mui-body>
                        </mui-tab-panel>
                        <mui-tab-panel item="freeform" hidden>
                          <mui-body size="small">
                            <mui-icon-info slot="before" size="x-small" aria-hidden="true"></mui-icon-info>
                            Use the arrow keys for steps of 1 or 1%, or type a value.
                          </mui-body>
                        </mui-tab-panel>
                      </mui-v-stack>
                    </mui-tab-controller>
                  </mui-v-stack>
                  <mui-v-stack id="sliders" space="var(--space-500)">
                  </mui-v-stack>
                  <mui-button id="reset" variant="secondary" size="small">Reset preview</mui-button>
                </mui-v-stack>
                <mui-v-stack space="var(--space-400)">
                  <mui-heading size="4" level="3">Native CSS support</mui-heading>
                  <mui-body id="support" size="small"></mui-body>
                  <mui-code wrap id="active"></mui-code>
                  <mui-accordion-inline heading="Function and browser support" level="4">
                    <mui-v-stack slot="detail" space="var(--space-300)" padding="var(--space-300) 0 0">
                      <mui-body size="small">Strength runs from white at 0 through the base colour at 500 to black at 1000. Opacity defaults to 100%.</mui-body>
                      <mui-body size="small">The default import uses the function below where supported and equivalent <mui-code inline>color-mix()</mui-code> rules elsewhere. Include your own fallback when overriding a token with <mui-code inline>--colour()</mui-code>.</mui-body>
                      <mui-code wrap>import "@muibook/components/css/mui-tokens.css";</mui-code>
                      <mui-link href="/css-setup">See how to write a custom override</mui-link>
                      <mui-code wrap id="definition"></mui-code>
                      <mui-link href="https://web-platform-dx.github.io/web-features-explorer/features/function/">Check current browser versions</mui-link>
                      <mui-link href="https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@function">CSS @function on MDN</mui-link>
                    </mui-v-stack>
                  </mui-accordion-inline>
                </mui-v-stack>
                <mui-v-stack space="var(--space-400)">
                  <mui-heading size="4" level="3">Muibook IntelliSense</mui-heading>
                  <mui-body size="small">Preview colours, check feedback contrast and copy CSS fallbacks in VS Code.</mui-body>
                  <mui-link variant="primary" size="small" download="muibook-intellisense.vsix" href="/downloads/muibook-intellisense.vsix">Download VS Code extension</mui-link>
                  <mui-accordion-inline heading="Install and try it" level="4">
                    <mui-v-stack slot="detail" space="var(--space-300)" padding="var(--space-300) 0 0">
                      <mui-body size="small">Run <mui-code inline>Extensions: Install from VSIX</mui-code> in the VS Code Command Palette and select the downloaded file.</mui-body>
                      <mui-body size="small">Muibook already includes the function. For a standalone CSS file, run <mui-code inline>Muibook: Insert --colour() definition</mui-code> at the top level after imports, then try this example.</mui-body>
                      <mui-code wrap id="seed-example"></mui-code>
                      <mui-body size="small">Press Ctrl+Space after the comma to see preferred strengths (${preferences.strengths.join(", ")}). Type any intermediate value, or add a percentage for opacity.</mui-body>
                      <mui-body size="small">For browsers without custom functions, place the cursor in the call and run <mui-code inline>Muibook: Copy CSS colour fallback</mui-code>. Paste the expression over the call.</mui-body>
                    </mui-v-stack>
                  </mui-accordion-inline>
                </mui-v-stack>
                <mui-v-stack space="var(--space-400)">
                  <mui-heading size="4" level="3">Between two greys</mui-heading>
                  <mui-body size="small">Mui’s secondary text needs to reach Lc 75 on Elevated 300 in dark mode. Grey 300 falls short. Strength 142 clears the target with less emphasis than Grey 200.</mui-body>
                  <figure id="grey-example" data-brand="mui" data-theme="dark" aria-label="Secondary text on Elevated 300 in Mui dark mode">
                    <mui-v-stack space="var(--space-300)">
                      ${[["Grey 300", "oklch(84.522% 0.0001 271.152)"], ["Strength 142", "var(--text-color-secondary)"], ["Grey 200", "oklch(92.191% 0.0001 271.152)"]].map(([label, token]) => `
                        <mui-h-stack alignx="space-between" aligny="center" space="var(--space-200)" style="color:${token}">
                          <mui-body size="small" style="--text-color:${token}">${label}</mui-body>
                          <output></output>
                        </mui-h-stack>`).join("")}
                    </mui-v-stack>
                  </figure>
                  <mui-code wrap>--text-color-secondary: --colour(var(--grey), 142);</mui-code>
                  <mui-heading size="4" level="3">One grey, two JAL surfaces</mui-heading>
                  <mui-body size="small">JAL uses the same grey for both page backgrounds. A lower strength moves it towards white, a higher one towards black.</mui-body>
                  <mui-code wrap>/* Light */
--surface: --colour(var(--grey), 45);

/* Dark */
--surface: --colour(var(--grey), 828);</mui-code>
                  <mui-body size="small">All five themes use strengths from 0 to 1000. From v28, old swatch names require the optional <mui-code inline>mui-legacy.css</mui-code> import. A name like <mui-code inline>--grey-1200</mui-code> has no direct equivalent on the strength scale.</mui-body>
                  <mui-body size="small">ANA uses <mui-code inline>--colour(var(--cyan), 495)</mui-code> for dark-mode buttons. Starting with cyan keeps the fill vivid while the navy label meets the experimental APCA target of Lc 75.</mui-body>
                  <mui-link href="https://github.com/michaeltrilford/muibook/blob/main/BACKLOG.md#dynamic-colour-tokens">Track the rollout</mui-link>
                  <mui-link href="/semantic-design-tokens">Explore semantic tokens</mui-link>
                </mui-v-stack>
              </mui-v-stack>
            </mui-grid>
          </mui-card-body>
        </mui-card>
      </story-template>
    `;

    root.getElementById("definition").textContent = colourFunction.trim();
  }

  connectedCallback() {
    const root = this.shadowRoot;
    const sample = root.getElementById("sample");
    const tabs = root.getElementById("examples");
    const sliders = root.getElementById("sliders");
    const ratings = root.getElementById("ratings");
    const values = new Map();
    const selector = root.getElementById("preview-theme");
    const modeButton = root.getElementById("preview-mode");
    const modeIcon = modeButton.querySelector("mui-icon-toggle");
    let current, currentKey;
    root.querySelector("mui-tab-controller mui-tab-bar").addEventListener("tab-change", event => {
      sliders.dataset.mode = event.detail.activeId;
    });
    // Keep the probe outside the async grid so it resolves before slot assignment.
    const resolve = value => {
      sample.style.setProperty("--probe", value);
      return getComputedStyle(sample).backgroundColor;
    };
    const native = resolve("--colour(green, 137, 7%)") !== resolve("transparent");
    root.getElementById("support").textContent = native
      ? "This browser is using @function."
      : "This browser is using the color-mix() fallback.";

    const pixel = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
    const sampleRGB = (...layers) => {
      for (const colour of layers) {
        pixel.fillStyle = colour;
        pixel.fillRect(0, 0, 1, 1);
      }
      const bytes = pixel.getImageData(0, 0, 1, 1).data;
      return { space: sRGB, coords: Array.from(bytes.slice(0, 3), byte => byte / 255), alpha: 1 };
    };
    // Wait for the story slots to connect before sampling the rendered colours.
    requestAnimationFrame(() => {
      if (!this.isConnected) return;
      const example = root.getElementById("grey-example");
      const surface = sampleRGB(getComputedStyle(example).backgroundColor);
      for (const output of example.querySelectorAll("output")) {
        const ink = sampleRGB(getComputedStyle(output.parentElement).color);
        output.textContent = `Lc ${measure(ink, surface).lc.toFixed(1)}`;
      }
    });
    const checker = root.getElementById("checker");
    let mode = checker.querySelector("[active]")?.id || "apca";
    let refreshContrast;
    checker.addEventListener("tab-change", event => {
      mode = event.detail.activeId;
      refreshContrast();
    });
    const show = name => {
      const theme = (selector.value || "mui") + (modeIcon.hasAttribute("toggle") ? "-dark" : "-light");
      const key = theme + "/" + name;
      if (key === currentKey || !Object.hasOwn(examples, name)) return;
      root.getElementById("showcase").setAttribute("href", "/brand-showcase#" + theme);
      if (current) {
        values.set(currentKey, examples[current].controls.map(([id]) => root.getElementById(id).value));
      }
      current = name;
      currentKey = key;
      const { markup, checks } = examples[name];
      // The original buttons inherit their transparent fills from the theme.
      const fixedControls = examples[name].controls.filter(([id]) => !id.endsWith("-fill"));
      const { brand, mode: appearance, label, colour, reference } = previewTheme(theme, name, fixedControls);
      const dark = appearance === "dark";
      const squares = boards[appearance];
      const comparison = root.getElementById("comparison");
      comparison.style.setProperty("--board-a", squares[0]);
      comparison.style.setProperty("--board-b", squares[1]);
      for (const figure of comparison.querySelectorAll(".preview-board")) {
        figure.dataset.brand = brand;
        figure.dataset.theme = appearance;
        figure.innerHTML = markup;
      }
      const fixed = root.querySelector("#fixed figure").firstElementChild;
      const live = root.querySelector("#live figure").firstElementChild;
      fixed.style.cssText = reference;
      root.getElementById("reference").textContent = reference;
      sample.dataset.brand = brand;
      sample.dataset.theme = appearance;
      const css = getComputedStyle(sample);
      const seed = "--" + colour;
      const base = css.getPropertyValue(seed).trim();
      live.style.setProperty(seed, base);
      comparison.style.setProperty("--preview-seed", base);
      root.getElementById("seed-name").textContent = label + " · " + colour[0].toUpperCase() + colour.slice(1);
      root.getElementById("seed-example").textContent = `:root {
  ${seed}: ${base};
  --surface: --colour(var(${seed}), 137);
}`;
      root.getElementById("preview-note").textContent = name === "actions"
        ? "Secondary and tertiary backgrounds start at 0% opacity. Raise opacity to see their colours. Scores check each label against its background. Hover and focus use the selected theme."
        : `Adjust the sliders to generate each colour from ${label} ${colour}. The preview and code update together.`;
      const controls = examples[name].controls.map(([id, title, value, token]) => {
        if (!token) return [id, title, value, token];
        const strength = name === "alert" && css.getPropertyValue("--feedback-" + id + "-strength");
        return [id, title, strength ? Number(strength) : dark ? 1000 - value : value, token];
      });
      let activeChecks;
      let selectedControl = "background";
      refreshContrast = () => {
        const apca = mode === "apca";
        root.getElementById("apca-note").hidden = !apca;
        // All text in these examples is normal size. The icon threshold stays at 3:1.
        activeChecks = checks.filter(([id]) => !apca || id !== "icon")
          .map(([id, label, target, surface]) => [id, label, mode === "aaa" && target === 4.5 ? 7 : target, surface]);
        ratings.style.setProperty("--count", activeChecks.length);
        ratings.innerHTML = activeChecks.map(([id, label]) => `
          <div class="rating">
            <mui-progress-ring id="${id}-ring" size="medium" label="${label} contrast" ${apca ? 'max="110"' : ""}></mui-progress-ring>
            <mui-v-stack space="var(--space-050)">
              <mui-body size="small">${label}</mui-body>
              <mui-heading size="5" level="3" id="${id}-ratio"></mui-heading>
              <mui-body size="x-small" id="${id}-result"></mui-body>
            </mui-v-stack>
          </div>
        `).join("");
        update(selectedControl);
      };
      const slider = ([id, label, value, token], title = label) => `
        <mui-v-stack space="var(--space-200)">
          <mui-grid col="minmax(0, 1fr) ${name === "actions" ? "6rem" : "8rem"}" alignY="center" space="var(--space-100)">
            <mui-body>${title}${!token ? " (%)" : ""}</mui-body>
            <mui-input id="${id}-value" size="x-small" label="${label} ${!token ? "percent" : "strength"}"
              hide-label input-mode="numeric" value="${value}"></mui-input>
          </mui-grid>
          <mui-range-input id="${id}" label="${label}" min="0" max="${!token ? 100 : 1000}" step="1" value="${value}"></mui-range-input>
        </mui-v-stack>
      `;
      sliders.innerHTML = name === "actions"
        ? controls.map((control, i) => control[3] ? `
          <mui-v-stack space="var(--space-200)">
            <mui-body weight="bold">${control[1]}</mui-body>
            <div class="action-pair">
              ${slider(control, "Strength")}
              ${slider(controls[i + 1], "Opacity")}
            </div>
          </mui-v-stack>
        ` : "").join("")
        : controls.map(control => slider(control)).join("");
      values.get(key)?.forEach((value, i) => { root.getElementById(controls[i][0]).value = value; });

      const update = (selected = "background") => {
        selectedControl = selected;
        const recipes = [];
        const colours = {};
        for (const [id, label, , token] of controls) {
          const strength = root.getElementById(id).value;
          const field = root.getElementById(id + "-value");
          if (field.value !== String(strength)) field.value = String(strength);
          if (!token) continue;
          const percent = Number(root.getElementById(opacityId(id))?.value ?? 100);
          const call = `--colour(var(${seed}), ${strength}${percent === 100 ? "" : `, ${percent}%`})`;
          const value = native ? call : colourFallback(seed, strength, percent);
          live.style.setProperty(token, value);
          recipes.push(`${token}: ${call};`);
          if (id === selected) root.getElementById("active").textContent = `/* ${label} */
${value}`;
          if (pixel) colours[id] = resolve(value);
        }
        root.getElementById("recipe").textContent = recipes.join("\n");
        if (!pixel) {
          root.getElementById("ratings").style.display = "none";
          root.getElementById("score").textContent = "Readings unavailable";
          return;
        }
        let passed = 0;
        for (const [id, label, target, surface] of activeChecks) {
          // Composite translucent text over the actual fill on each board square.
          const fill = colours[surface ?? "background"];
          const readings = squares.map(square => {
            const bg = sampleRGB(square, fill);
            const ink = sampleRGB(square, fill, colours[id]);
            const reading = measure(ink, bg);
            return mode === "apca" ? reading.lc : reading.ratio;
          });
          const value = root.getElementById(id + "-ratio");
          if (mode === "apca") {
            // Keep the polarity of the weaker reading across the checkerboard.
            const lc = readings
              .reduce((a, b) => Math.abs(a) <= Math.abs(b) ? a : b);
            // Preview bands only. APCA readability also depends on typography.
            const magnitude = Math.abs(lc);
            const [band, colour] = magnitude >= 75 ? ["Strong", "positive"]
              : magnitude >= 60 ? ["Borderline", "warning"] : ["Low", "attention"];
            const sign = lc > 0 ? "+" : lc < 0 ? "−" : "";
            const strength = (Math.floor(magnitude * 10) / 10).toFixed(1);
            const reading = `${sign}${strength} Lc`;
            if (value.textContent !== reading) {
              value.textContent = reading;
              root.getElementById(id + "-result").textContent = band;
              const ring = root.getElementById(id + "-ring");
              ring.setAttribute("color", colour);
              ring.setAttribute("display-value", sign || "0");
              ring.setAttribute("value", strength);
              ring.setAttribute("aria-valuetext", `${reading} · ${band}`);
              ring.setAttribute("tooltip", `${label} ${reading} · ${band}`);
            }
            continue;
          }
          const ratio = Math.min(...readings);
          const meets = ratio >= target;
          if (meets) passed++;
          // Never round a near miss up to the passing threshold.
          const reading = (Math.floor(ratio * 100) / 100).toFixed(2) + ":1";
          const result = meets ? "Meets" : "Below";
          const ring = root.getElementById(id + "-ring");
          const progress = meets ? 100 : Math.floor(100 * ratio / target);
          if (ring.getAttribute("progress") !== String(progress)) {
            ring.setAttribute("progress", progress);
            ring.setAttribute("color", meets ? "positive" : "attention");
          }
          if (value.textContent !== reading) {
            value.textContent = reading;
            root.getElementById(id + "-result").textContent = `${result} ${target}:1`;
            ring.setAttribute("tooltip", `${label} ${reading} · ${result} ${target}:1`);
          }
        }
        const score = root.getElementById("score");
        if (mode === "apca") {
          score.removeAttribute("variant");
          score.textContent = "Experimental";
          return;
        }
        const summary = `${passed} of ${activeChecks.length} pass`;
        if (score.textContent !== summary) {
          score.setAttribute("variant", passed === activeChecks.length ? "positive" : "attention");
          score.textContent = summary;
        }
      };
      const stepped = () => root.getElementById("stepped").hasAttribute("active");
      for (const [id] of controls) {
        const range = root.getElementById(id);
        const field = root.getElementById(id + "-value");
        const max = Number(range.getAttribute("max"));
        const step = max / 10;
        const apply = value => {
          range.value = Math.max(0, Math.min(max, value));
          update(id === "opacity" ? "background" : id.replace(/-opacity$/, ""));
        };
        // Snap gestures only, preserving exact values on mode changes and reset.
        let fine = false;
        range.onpointerdown = range.onpointermove = event => { fine = event.shiftKey; };
        range.onpointerup = range.onpointercancel = () => { fine = false; };
        range.oninput = () => {
          apply(stepped() && !fine ? Math.round(range.value / step) * step : range.value);
        };
        range.onkeydown = event => {
          const up = ["ArrowUp", "ArrowRight"].includes(event.key);
          if (!up && !["ArrowDown", "ArrowLeft"].includes(event.key)) return;
          event.preventDefault();
          const increment = stepped() && !event.shiftKey ? step : 1;
          const index = range.value / increment;
          apply((up ? Math.floor(index) + 1 : Math.ceil(index) - 1) * increment);
        };
        field.oninput = () => {
          if (field.value !== "") apply(Number(field.value));
        };
        field.onblur = () => { field.value = String(range.value); };
        field.onkeydown = event => {
          if (event.key === "Enter") range.focus();
        };
      }
      root.getElementById("reset").onclick = () => {
        for (const [id, , value] of controls) root.getElementById(id).value = value;
        update();
      };
      refreshContrast();
    };
    selector.addEventListener("change", () => show(current));
    modeButton.onclick = () => {
      const dark = modeIcon.toggleAttribute("toggle");
      modeButton.setAttribute("aria-pressed", String(dark));
      show(current);
    };
    tabs.addEventListener("tab-change", event => show(event.detail.activeId));
    show(tabs.querySelector("[active]")?.id || "alert");
  }
}

customElements.define("tokens-dynamic", TokensDynamic);
