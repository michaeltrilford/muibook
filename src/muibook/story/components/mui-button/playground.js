import { measureLabel } from "./contrast";
import { paintBackdrop } from "./backdrop";
import { artwork } from "./theme-backdrops";
import styles from "./playground.css?inline";

const finishes = ["Flat", "Raised", "Gloss", "Glass"];
const actions = ["Heart", "Star", "Bookmark", "Bolt", "Camera"];
const icon = (key) => `<mui-icon-${key.toLowerCase()} aria-hidden="true"></mui-icon-${key.toLowerCase()}>`;
function scenes(art) {
  return [{ value: "theme", label: art?.label ?? "Silk" }, "Grid", "Studio"];
}

function optionsFor(options) {
  return options.map((option) =>
    typeof option === "string" ? { label: option, value: option.toLowerCase() } : option,
  );
}

function picker(id, label, options) {
  const values = optionsFor(options);
  return `<mui-select id="${id}" size="small" label="${label}" value="${values[0].value}" options='${JSON.stringify(values)}'></mui-select>`;
}

class FinishPlayground extends HTMLElement {

  finish = "Glass";
  action = actions[0];

  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = `
      <style>${styles}</style>
        <section aria-label="Compare button finishes">
          <div class="scene">
            <canvas id="backdrop" aria-hidden="true"></canvas>
            <div class="samples" role="group" aria-label="Choose a finish for the pocket">
              ${finishes
                .map(
                  (name) => `<mui-button size="large" variant="primary" finish="${name.toLowerCase()}">
                <span class="label">${icon(this.action)}${name}</span>
              </mui-button>`,
                )
                .join("")}
            </div>
            <mui-reveal activation="hover" variant="fan" trigger-gap="16" stacked close-on-select>
              <button type="button" slot="trigger" aria-label="Choose a preview icon"></button>
              ${actions.map((name) => `<mui-button size="large" icon-only variant="primary" shape="circle" aria-label="${name}" slot="content">${icon(name)}</mui-button>`).join("")}
            </mui-reveal>
          </div>
          <footer>
            <div class="settings">
              ${picker("variant", "Variant", ["Primary", "Secondary", "Overlay"])}
              ${picker("scene", "Backdrop", scenes(this.artwork))}
              ${picker("contrast", "Contrast", ["AAA", "AA"])}
              ${picker("depth", "Glass depth", ["Raised", "Inset"])}
            </div>
            <div class="hint">
              <strong aria-live="polite"></strong>
              <mui-body size="small" variant="secondary">Choose a finish, then open the pocket to swap icons.</mui-body>
            </div>
          </footer>
        </section>
        <aside><span id="renderer">CSS glass</span><a href="https://github.com/bilalgursen/liquid-glass">Liquid Glass by Bilal Abdullah Gürşen ↗</a></aside>
`;
    this.backdrop = root.getElementById("backdrop");
    this.tray = root.querySelector("mui-reveal");
    this.samples = [...root.querySelectorAll(".samples mui-button")];
    this.actions = [...this.tray.querySelectorAll("mui-button")];
    this.samples.forEach((button, i) =>
      button.addEventListener("click", () => {
        this.finish = finishes[i];
        this.updateSelection();
      }),
    );
    this.tray.addEventListener("reveal-select", (e) => {
      this.action = actions[e.detail.index];
      this.samples.forEach((button) => {
        button.querySelector(".label").firstElementChild.outerHTML = icon(this.action);
      });
      this.updateSelection();
    });
    this.glass = root.querySelector('.samples [finish="glass"]');
    for (const button of [this.glass, ...this.actions]) button.glassBackdrop = this.backdrop;
    root.getElementById("depth").addEventListener("change", e => {
      for (const button of [this.glass, ...this.actions]) button.setAttribute("glass-depth", e.currentTarget.value);
      this.queueReading();
    });
    root.getElementById("contrast").addEventListener("change", e => {
      for (const button of [this.glass, ...this.actions]) button.contrast = e.currentTarget.value;
      this.queueReading();
    });
    for (const event of ["pointermove", "pointerleave", "focusin", "focusout", "click"]) {
      this.glass.addEventListener(event, () => this.queueReading());
    }
    this.scene = root.getElementById("scene");
    this.scene.addEventListener("change", () => this.draw());
    root.getElementById("variant").addEventListener("change", (e) => {
      [...this.samples, ...this.actions].forEach((button) =>
        button.setAttribute("variant", e.currentTarget.value),
      );
      this.draw();
    });
  }

  connectedCallback() {
    this.resize = new ResizeObserver(() => this.draw());
    this.resize.observe(this.backdrop);
    this.theme = new MutationObserver(() => this.draw());
    this.theme.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "data-brand"],
    });
    this.updateSelection();
    this.draw();
    this.lensObserver = new MutationObserver(() => this.queueReading());
    this.lensObserver.observe(this.glass.shadowRoot, { subtree: true, attributes: true, attributeFilter: ["class"] });
  }

  disconnectedCallback() {
    this.theme.disconnect();
    this.resize.disconnect();
    this.lensObserver.disconnect();
    clearTimeout(this.reading);
  }

  updateSelection() {
    this.samples.forEach((button, i) =>
      button.setAttribute("aria-current", String(this.finish === finishes[i])),
    );
    this.actions.forEach((button) => button.setAttribute("finish", this.finish.toLowerCase()));
    this.shadowRoot.querySelector(".hint strong").textContent = this.finish + " pocket · " + this.action;
    this.queueReading();
  }

  draw() {
    const brand = this.ownerDocument.documentElement.dataset.brand;
    const art = Object.hasOwn(artwork, brand) ? artwork[brand] : undefined;
    if (art !== this.artwork) {
      this.artwork = art;
      this.scene.setAttribute("options", JSON.stringify(optionsFor(scenes(art))));
    }
    paintBackdrop(this.backdrop, this.scene.value, art);
    for (const button of [this.glass, ...this.actions]) button.refreshGlass();
    this.queueReading();
  }

  queueReading() {
    clearTimeout(this.reading);
    this.reading = setTimeout(() => this.reportRenderer(), 420);
  }

  reportRenderer() {
    const canvas = this.glass.shadowRoot.querySelector(".glass-ready canvas.lens");
    const output = this.shadowRoot.getElementById("renderer");
    if (!canvas) {
      output.textContent = "CSS glass · Contrast unmeasured";
      output.removeAttribute("data-low");
      output.removeAttribute("title");
      return;
    }
    const ratio = measureLabel(canvas.getContext("2d"), this.glass.querySelector(".label"));
    const target = this.glass.contrast === "aaa" ? 7 : 4.5;
    const minimum = ratio == null ? "Unavailable" : (Math.floor(ratio * 100) / 100).toFixed(2) + ":1";
    const level = this.glass.contrast.toUpperCase();
    const status = ratio == null ? "" : " · " + level + (ratio >= target ? " pass" : " fail");
    output.textContent = "Glass label · " + minimum + status;
    output.title = "Lowest contrast behind the Glass label and icon. Target " + target + ":1.";
    output.toggleAttribute("data-low", ratio != null && ratio < target);
  }
}

if (!customElements.get("finish-playground")) customElements.define("finish-playground", FinishPlayground);
