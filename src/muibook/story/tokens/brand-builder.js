import { contrastGuidance, reviewPrompt } from "./theme-review.js";
import { applyBrand, savedBrand } from "../../local-components/theme/brand.js";
import { defaultRadius, expressions, generateTheme, radiusPresets, themeCSS } from "../../../theme/generate.js";
import base from "../../../../public/css/mui-brand.css?raw";
import tokens from "../../../../public/css/mui-tokens.css?raw";

const defaults = { brand: "My brand", colour: "#635BFF", palette: "roles", expression: "subtle", radius: defaultRadius, contrast: "AA", font: "" };
const select = (id, label, choices) => `<mui-select id="${id}" size="small" label="${label}"
  options='${JSON.stringify(choices.map(([value, label]) => ({ value, label })))}'></mui-select>`;

const themePrompt = (draft, theme) => [
  "Apply this Muibook theme to my app. Use the supplied CSS for both light and dark modes.",
  "Load it after the Muibook styles. " + `Set data-brand="${theme.id}" on <html> and keep data-theme="light" or "dark" in sync with the app’s theme preference.`,
  "Use Muibook components and semantic tokens. Preserve the existing layout and interactions.",
  ...(draft.font ? ["Check that the requested font is available in the app."] : []),
  `Verify text contrast against ${contrastGuidance(draft.contrast)} in both modes and check hover and focus states. Report any issues.`,
  "Theme builder settings",
  JSON.stringify(draft, null, 2),
  "Theme CSS",
  "```css\n" + theme.css + "\n```",
].join("\n\n");

const expressionOptions = expressions.map(key => [key, key === "surprise" ? "Surprise me" : key[0].toUpperCase() + key.slice(1)]);
const expressionHints = {
  subtle: "A hint of brand colour on neutral surfaces.",
  tinted: "A soft wash of colour across the page and cards.",
  bold: "A colourful page with quieter cards.",
  immersive: "Carry the brand colour through every surface.",
  surprise: "Roll again for a new surface colour.",
};
const corners = Object.keys(radiusPresets).map(key => [key, key[0].toUpperCase() + key.slice(1).replace("-", " ")]);
const layers = ["elevated", "recessed"];
const surfaceStack = layer => {
  const stack = [50, 100, 200, 300].reduceRight((inner, level, i) => `
    <div class="surface-step" style="background:var(--surface-${layer}-${level}); border-radius:var(--radius-${[300, 200, 150, 100][i]})">
      <span>${level}</span>
      ${inner}
    </div>`, "");
  return `<div class="surface-stack stack-${layer}" role="group" aria-label="${layer} surface level">
    <strong>${layer === "elevated" ? "Elevated" : "Recessed"}</strong>
    ${stack}
  </div>`;
};

class BrandBuilder extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = `
      <style>
        :host {display:block;}
        .builder {container-type:inline-size;}
        ${(base + tokens).replaceAll("html", ".sample")}
        .layout, .fields, .pair, .samples {display:grid; gap:var(--space-400); min-width:0;}
        .layout {grid-template-columns:min(32%, 36rem) minmax(0,1fr); gap:var(--space-600);}
        .pair, .samples {grid-template-columns:repeat(2,minmax(0,1fr));}
        .fields {align-content:start}
        .samples {container-type:inline-size;}
        .sample {display:flex; flex-direction:column; gap:var(--space-500); padding:clamp(var(--space-400), 3cqi, var(--space-600));
          container-type:inline-size;
          background:var(--surface); color:var(--text-color); font-family:var(--font-family);
          border:1px solid var(--border-color); border-radius:var(--radius-200); overflow-wrap:anywhere;}
        .layer {display:grid; gap:var(--space-400); padding:clamp(var(--space-300), 5cqi, var(--space-500)); min-width:0;}
        .sample {
          --lift-shadow:rgb(0 0 0 / 14%);
          --inset-shadow:rgb(0 0 0 / 12%);
          --edge-light:rgb(255 255 255 / 48%);
        }
        .sample[data-theme="dark"] {
          --lift-shadow:rgb(0 0 0 / 32%);
          --inset-shadow:rgb(0 0 0 / 42%);
          --edge-light:rgb(255 255 255 / 9%);
        }
        .elevated {background:var(--surface-elevated-100); border-radius:var(--card-radius);
          box-shadow:inset 0 1px var(--edge-light), 0 5px 10px var(--lift-shadow);}
        .workspace {background:var(--surface); border-radius:var(--radius-100);}
        .surface-stacks {display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,14rem),1fr)); gap:var(--space-300);}
        .surface-stack {display:grid; gap:var(--space-200); font-size:1.3rem; text-align:center;}
        .surface-step {padding:0 var(--space-300) var(--space-300);}
        .surface-step:not(:has(.surface-step)) {padding-bottom:0;}
        .stack-elevated .surface-step {box-shadow:inset 0 1px var(--edge-light), 0 3px 6px var(--lift-shadow);}
        .workspace, .stack-recessed .surface-step {box-shadow:inset 0 2px 5px var(--inset-shadow), 0 1px var(--edge-light);}
        .surface-step > span {display:grid; place-items:center; min-height:4.4rem;}
        .row {display:flex; flex-wrap:wrap; align-items:center; gap:var(--space-200);}
        .spread {justify-content:space-between;}
        .swatches {display:flex; gap:var(--stroke-size-200); height:var(--space-600); overflow:hidden; border-radius:var(--radius-100);}
        .swatches span {flex:1;}
        .colour-row {display:grid; grid-template-columns:minmax(0,1fr) var(--action-size-small); align-items:end; gap:var(--space-200);}
        .palette, #pickers {display:grid; gap:var(--space-300); min-width:0;}
        .palette {padding:var(--space-400); background:var(--surface); border-radius:var(--card-radius);}
        .expression {display:grid; gap:var(--space-200);}
        #expression {min-width:0; flex:1 1 12rem;}
        .palette [hidden], #apca-hint[hidden] {display:none;}
        .handoff {background:var(--surface); border-radius:var(--card-radius); padding:var(--space-500);}
        .handoff > .row, .summary {gap:var(--space-400);}
        .summary [hidden], #status:empty {display:none;}
        .summary mui-progress-ring {--progress-bar-background-positive:var(--app-contrast-positive);}
        .actions {border-top:1px solid var(--border-color); padding-top:var(--space-400);}
        #status {font-size:0.9em;overflow-wrap:anywhere;}
        #report-table {max-height:24rem;overflow:auto;}
        #report-table:not(:empty) {margin-top:var(--space-300);}
        table {font-size:0.9em;text-align:start;width:100%;font-variant-numeric:tabular-nums;}
        th,td {text-align:start;padding:var(--space-100);white-space:nowrap;}
        @container (max-width: 1000px) {.layout {grid-template-columns:1fr}}
        @container (max-width: 620px) {.samples {grid-template-columns:1fr}}
        @container (max-width: 380px) {.pair {grid-template-columns:1fr}}
      </style>
      <style id="generated"></style>
      <story-template
        title="Theme builder"
        description="Build light and dark themes from your brand colours. Check contrast, preview your theme across Muibook or download the CSS."
        github="https://github.com/michaeltrilford/muibook/blob/main/src/theme/generate.js"
      >
        <div class="builder">
          <mui-card><mui-card-body>
            <mui-v-stack space="var(--space-500)">
              <div class="row spread">
                <mui-heading level="2" size="3">Build a brand theme</mui-heading>
                <div class="row">
                  <mui-link size="small" href="/brand-showcase" target="_blank">Brand showcase</mui-link>
                  <mui-button id="reset" size="small" variant="tertiary">Reset draft</mui-button>
                </div>
              </div>
              <div class="layout">
                <div class="fields" id="settings">
                  <mui-input id="brand" label="Brand name" size="small"></mui-input>
                  <div class="palette" role="group" aria-label="Brand colours">
                    ${select("palette","Colour mapping",[["roles","Brand roles"],["ramp","Light to dark ramp"]])}
                    <div id="pickers"></div>
                    <div class="row spread">
                      <mui-button id="add" size="x-small" variant="secondary">Add colour</mui-button>
                      <mui-button id="remove" size="x-small" variant="tertiary" hidden>Remove last</mui-button>
                    </div>
                    <mui-body id="ramp-hint" size="small" hidden>Choose up to 12 stops from light to dark.</mui-body>
                  </div>
                  <div class="expression">
                    <mui-h-stack aligny="flex-end" wrap space="var(--space-200)">
                      ${select("expression","Brand expression",expressionOptions)}
                      <mui-button id="roll" size="small" variant="secondary">
                        <mui-icon-reload slot="before" size="x-small" aria-hidden="true"></mui-icon-reload>Roll dice
                      </mui-button>
                    </mui-h-stack>
                    <mui-body size="small" id="expression-hint" aria-live="polite"></mui-body>
                  </div>
                  <mui-input id="font" label="Font family (optional)" placeholder="System font" size="small"></mui-input>
                  <div class="pair">
                    ${select("radius","Corner radius",corners)}
                    ${select("contrast","Text contrast",[["AA","AA"],["AAA","AAA"],["APCA","APCA"]])}
                  </div>
                  <mui-body id="apca-hint" size="small" hidden>Experimental APCA targets absolute Lc 75 for regular text and 60 for large bold headings. Check font size and weight on your site. WCAG AA still applies.</mui-body>
                  <mui-body id="radii" size="small"></mui-body>
                  <mui-body size="small">Use a font available on your device or load it in your app.</mui-body>
                </div>
                <div class="fields">
                  <div class="samples">
                    ${["light","dark"].map(mode => `<section class="sample" data-brand="preview" data-theme="${mode}">
                      <div class="row spread"><strong>${mode === "light" ? "Light" : "Dark"}</strong><mui-badge variant="neutral">Draft</mui-badge></div>
                      <div class="swatches"></div>
                      <div class="layer elevated">
                        <mui-heading level="3" size="4"></mui-heading>
                        <mui-body>Manage your workspace and invite your team.</mui-body>
                        <div class="layer workspace">
                          <mui-input size="small" label="Workspace" value="Design studio"></mui-input>
                        </div>
                        <mui-alert variant="info">Your invitation is ready.</mui-alert>
                        <div class="row"><mui-button size="small" variant="primary">Invite</mui-button><mui-button size="small" variant="secondary">Preview</mui-button><mui-button size="small" variant="tertiary">Cancel</mui-button></div>
                      </div>
                      <div class="surface-stacks">${layers.map(surfaceStack).join("")}</div>
                    </section>`).join("")}
                  </div>
                  <div class="fields handoff">
                    <div class="row spread">
                      <div class="row summary" id="summary">
                        <mui-progress-ring size="medium" id="coverage-ring" label="Token contrast checks"></mui-progress-ring>
                        <div>
                          <mui-h-stack aligny="center" space="var(--space-200)" wrap>
                            <mui-heading level="3" size="5" id="score"></mui-heading>
                            <mui-badge id="review-state" variant="warning" size="small" aria-live="polite" hidden></mui-badge>
                          </mui-h-stack>
                          <mui-body size="small" id="coverage"></mui-body>
                        </div>
                      </div>
                      <mui-h-stack aligny="center" space="var(--space-100)" wrap>
                        <mui-button id="review" size="small" variant="tertiary"><mui-icon-ai slot="before" size="x-small" aria-hidden="true"></mui-icon-ai>Copy review prompt</mui-button>
                        <mui-button id="check" size="small" variant="tertiary" aria-expanded="false" aria-controls="report">View checks</mui-button>
                      </mui-h-stack>
                    </div>
                    <div id="report" hidden>
                      <mui-checkbox id="reviewed" size="small">I reviewed this theme on my site in light and dark modes</mui-checkbox>
                      <div id="report-table"></div>
                    </div>
                    <div class="row spread actions">
                      <div class="row">
                        <mui-button size="small" variant="primary" id="apply">Preview across Muibook</mui-button>
                        <mui-button size="small" id="download" variant="secondary">Download CSS</mui-button>
                      </div>
                      <mui-button size="small" id="copy" variant="secondary"><mui-icon-ai slot="before" size="x-small" aria-hidden="true"></mui-icon-ai>Copy for AI</mui-button>
                    </div>
                    <mui-body size="small">Your preview stays in this browser. Select the brand name in the navigation to edit it, or × to return to your previous brand.</mui-body>
                    <span id="status" role="status"></span>
                  </div>
                </div>
              </div>
            </mui-v-stack>
          </mui-card-body></mui-card>
        </div>
      </story-template>`;
    const get = id => root.getElementById(id);
    const status = message => get("status").textContent = message;
    // Compare the rendered theme and contrast target, so undoing an edit
    // restores the matching review. Never infer a site review from a copy.
    let draft, result, currentTheme, reviewedTheme, copiedTheme;
    const updateReview = () => {
      const badge = get("review-state");
      const reviewed = Boolean(currentTheme && reviewedTheme === currentTheme);
      const label = reviewedTheme && !reviewed ? "Site review out of date"
        : copiedTheme && copiedTheme !== currentTheme ? "Prompt out of date" : "";
      badge.hidden = !label;
      if (badge.textContent !== label) badge.textContent = label;
      get("reviewed").toggleAttribute("checked", reviewed);
    };
    const updateSummary = (checking = false) => {
      const contrast = get("contrast").value;
      get("apca-hint").hidden = contrast !== "APCA";
      get("score").textContent = contrast === "APCA" ? "APCA token contrast (experimental)" : contrast + " token contrast";
      const ring = get("coverage-ring");
      if (!result) {
        ring.setAttribute("progress", "0");
        ring.removeAttribute("color");
        get("coverage").textContent = checking ? "Checking…" : "Checks unavailable. Fix the theme settings.";
        get("report-table").textContent = "";
      }
      for (const id of ["apply","download","copy","review","check","reviewed"]) get(id).toggleAttribute("disabled", !result);
      if (!checking) {
        currentTheme = result ? draft.contrast + "\n" + result.css : null;
        updateReview();
      }
    };
    get("reviewed").addEventListener("change", event => {
      if (!result) return;
      reviewedTheme = event.detail.checked ? currentTheme : null;
      copiedTheme = null;
      updateReview();
    });
    const showReport = () => {
      if (!result || get("report").hidden) return;
      const apca = result.apcaChecks;
      const apcaTable = apca ? `<table><caption>APCA · Weakest text pairs by absolute Lc</caption>
        <thead><tr><th>Mode</th><th>Token</th><th>Against</th><th>Signed Lc</th><th>Target |Lc|</th><th>Result</th></tr></thead>
        <tbody>${apca.map(c => `<tr><td>${c.mode}</td><td>${c.token}</td><td>${c.background}</td><td>${c.lc.toFixed(1)}</td><td>${c.target}</td><td>${Math.abs(c.lc) >= c.target ? "Met" : "Below target"}</td></tr>`).join("")}</tbody></table>` : "";
      get("report-table").innerHTML = apcaTable + `<table><caption>${apca ? "WCAG AA" : "APCA is experimental"} · Weakest tested pairing per role by ratio</caption>
        <thead><tr><th>Mode</th><th>Token</th><th>Against</th><th>Ratio</th><th>Target</th><th>Lc</th></tr></thead>
        <tbody>${result.checks.map(c => `<tr><td>${c.mode}</td><td>${c.token}</td><td>${c.background}</td><td>${c.ratio.toFixed(2)}</td><td>${c.target}</td><td>${c.lc.toFixed(1)}</td></tr>`).join("")}</tbody></table>`;
    };
    const pickers = get("pickers");
    const roles = ["Primary", "Secondary", "Accent"];
    let values = [];
    let variation;
    const fields = Object.keys(defaults).filter(id => id !== "colour");
    const syncPickers = (colours, palette) => {
      const ramp = palette === "ramp";
      const limit = ramp ? 12 : roles.length;
      get("ramp-hint").hidden = !ramp;
      get("add").hidden = colours.length >= limit;
      get("add").textContent = ramp ? "Add stop" : "Add " + (roles[colours.length] ?? "colour").toLowerCase();
      get("remove").hidden = colours.length <= 1;
      while (pickers.childElementCount > colours.length) pickers.lastElementChild.remove();
      colours.forEach((colour, index) => {
        let row = pickers.children[index];
        if (!row) {
          row = document.createElement("div");
          row.className = "colour-row";
          row.innerHTML = `<mui-input size="small" placeholder="#635BFF"></mui-input>
            <mui-color-input size="small" hide-label hide-value></mui-color-input>`;
          row.firstElementChild.oninput = event => {
            values[index] = event.target.value.trim();
          };
          row.firstElementChild.addEventListener("paste", event => {
            const list = event.clipboardData?.getData("text").trim().split(/[,\s]+/);
            if (list?.length > 1 && list.length <= 12 && list.every(c => /^#[a-f0-9]{6}$/i.test(c))) {
              event.preventDefault();
              values = list;
              draw();
            }
          });
          row.lastElementChild.oninput = event => {
            values[index] = event.detail.value;
            row.firstElementChild.value = values[index];
          };
        }
        const field = row.firstElementChild;
        const picker = row.lastElementChild;
        const label = ramp ? "Stop " + (index + 1) : (roles[index] ?? "Extra") + " colour";
        if (field.getAttribute("label") !== label) {
          field.setAttribute("label", label);
          picker.setAttribute("label", "Pick " + label.toLowerCase());
        }
        if (field.value !== colour) field.value = colour;
        if (/^#[a-f0-9]{6}$/i.test(colour) && picker.getAttribute("value") !== colour.toLowerCase()) picker.value = colour;
        if (!row.parentNode) pickers.append(row);
      });
    };
    const draw = supplied => {
      clearTimeout(this.timer);
      const params = Object.fromEntries(fields.map(id => [id, get(id).value]));
      params.colour = [...values];
      if (params.expression === "surprise") params.variation = variation;
      const hint = get("expression-hint");
      hint.textContent = expressionHints[params.expression];
      syncPickers(params.colour, params.palette);
      try {
        result = supplied ?? generateTheme(params);
        draft = params;
        if (params.expression === "surprise") {
          hint.textContent = `Light ${result.modes.light.surface} · Dark ${result.modes.dark.surface}. ${expressionHints.surprise}`;
        }
        get("generated").textContent = themeCSS("preview", result.primitives, result.modes).replaceAll("html[", ".sample[");
        for (const sample of root.querySelectorAll(".sample")) {
          sample.querySelector("mui-heading").textContent = result.brand;
          const t = result.modes[sample.dataset.theme];
          sample.querySelector(".swatches").innerHTML = ["surface-recessed-300","action-primary-background","action-secondary-text-color","link-text-color-default","text-color"].map(key =>
            `<span title="--${key} · ${t[key]}" style="background:${t[key]}"></span>`).join("");
        }
        const radii = result.primitives;
        get("radii").textContent = `Small controls use ${radii["radius-100"]}, cards use ${radii["radius-150"]} and medium controls use ${radii["radius-200"]}.`;
        status("");
        const total = result.checks.length;
        const passed = result.checks.filter(c => c.ratio >= c.target).length;
        const ring = get("coverage-ring");
        const text = result.apcaChecks;
        const met = text?.filter(c => Math.abs(c.lc) >= c.target).length;
        const progress = text ? Math.min(met / text.length, passed / total) : passed / total;
        ring.setAttribute("progress", total ? 100 * progress : 0);
        ring.setAttribute("color", total && progress === 1 ? "positive" : "attention");
        const expression = expressionOptions.find(([key]) => key === params.expression)[1];
        const surface = result.modes.light.surface;
        const counts = text ? `${met}/${text.length} text targets met · WCAG AA ${passed}/${total}` : `${passed} of ${total} checks passed in light and dark`;
        get("coverage").textContent = `${counts} · ${expression} · Light surface ${surface}`;
        showReport();
      } catch (error) {
        result = null;
        status(error.message + " Preview shows the last valid theme.");
      }
      updateSummary();
      return result;
    };
    this.load = (args, theme) => {
      for (const id of fields) get(id).value = args[id] ?? defaults[id];
      variation = args.variation ?? 30;
      values = [args.colour ?? defaults.colour].flat();
      draw(theme);
    };
    this.onPreview = event => this.load(event.detail.args, event.detail.theme);
    get("roll").onclick = () => {
      // Keep consecutive rolls visually distinct without changing the inputs.
      variation = (variation + 60 + Math.floor(Math.random() * 241)) % 360;
      get("expression").value = "surprise";
      draw();
    };
    get("add").onclick = () => {
      if (values.length >= (get("palette").value === "ramp" ? 12 : roles.length)) return;
      values.push(values.at(-1));
      draw();
      pickers.lastElementChild.firstElementChild.focus();
    };
    get("remove").onclick = () => {
      if (values.length <= 1) return;
      values.pop();
      draw();
      if (values.length === 1) get("add").focus();
    };
    get("settings").addEventListener("input", () => {
      result = null;
      status("");
      updateSummary(true);
      clearTimeout(this.timer);
      this.timer = setTimeout(draw, 150);
    });
    get("reset").onclick = () => {
      this.load(defaults);
    };
    get("check").onclick = () => {
      get("report").hidden = !get("report").hidden;
      get("check").setAttribute("aria-expanded", String(!get("report").hidden));
      get("check").textContent = get("report").hidden ? "View checks" : "Hide checks";
      showReport();
    };
    get("apply").onclick = () => {
      if (!draw()) return;
      try {
        applyBrand(draft, result);
        status("Previewing " + result.brand + " across Muibook");
      } catch { status("Could not start the preview. Check browser storage permissions."); }
    };
    get("review").onclick = async () => {
      if (!draw()) return;
      const prompt = reviewPrompt(draft, result);
      const snapshot = currentTheme;
      try {
        await navigator.clipboard.writeText(prompt);
        copiedTheme = snapshot;
        updateReview();
        if (result && currentTheme === snapshot) status("Prompt copied. After reviewing your site, confirm under View checks.");
      } catch {
        status("Could not copy the review prompt. Check clipboard permissions and try again.");
      }
    };
    get("copy").onclick = async () => {
      if (!draw()) return;
      try { await navigator.clipboard.writeText(themePrompt(draft, result)); status("Theme prompt copied. Paste it into your coding assistant."); }
      catch { status("Clipboard unavailable. Download the CSS instead."); }
    };
    get("download").onclick = () => {
      if (!draw()) return;
      const link = document.createElement("a");
      link.download = result.id + ".css";
      link.href = URL.createObjectURL(new Blob([result.css], { type: "text/css" }));
      link.click();
      status(`Load the CSS after Muibook. Set data-brand="${result.id}" and data-theme="light" or "dark" on <html>.`);
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    };
  }

  onBrandChange = () => {
    if (!savedBrand) this.shadowRoot.getElementById("status").textContent = "Theme preview ended. You can still edit this draft.";
  };

  connectedCallback() {
    window.addEventListener("muibook-theme-preview", this.onPreview);
    window.addEventListener("muibook-brand-applied", this.onBrandChange);
    this.load(savedBrand ?? defaults);
  }

  disconnectedCallback() {
    clearTimeout(this.timer);
    window.removeEventListener("muibook-theme-preview", this.onPreview);
    window.removeEventListener("muibook-brand-applied", this.onBrandChange);
  }
}
customElements.define("mui-brand-builder", BrandBuilder);
