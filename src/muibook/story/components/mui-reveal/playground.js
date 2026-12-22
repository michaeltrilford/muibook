import styles from "./playground.css?inline";
import { stickerSet } from "./stickers";

const illustrations = ["gift", "games", "headphones", "flight", "idea", "trophy", "leaf", "camera"];
const icons = ["heart", "star", "bookmark", "bolt", "gift", "camera", "moon", "sun"];
const sources = [
  { value: "stickers", label: "Stickers" },
  { value: "illustrations", label: "Illustrations" },
  { value: "buttons", label: "Icon buttons" },
];

function choices(source, brand) {
  if (source === "stickers") return stickerSet(brand);
  const prefix = source === "buttons" ? "mui-icon" : "mui-illustration";
  return (source === "buttons" ? icons : illustrations).map(key => ({
    name: key[0].toUpperCase() + key.slice(1),
    render: id => `<${prefix}-${key} size="${id === "preview" ? "large" : "medium"}" aria-hidden="true"></${prefix}-${key}>`,
  }));
}

function slider(id, label, min, max, value, step, unit) {
  return `<mui-h-stack width="auto" height="auto" aligny="center" space="var(--space-100)">
    <mui-body size="x-small">${label}</mui-body>
    <mui-range-input id="${id}" size="x-small" label="${label}" min="${min}" max="${max}" value="${value}" step="${step}"></mui-range-input>
    <output for="${id}">${value}${unit}</output>
  </mui-h-stack>`;
}

const switches = ["Animation", "Ripple"].map(label =>
  `<mui-h-stack width="auto" height="auto" aligny="center" space="var(--space-100)">
    <mui-switch label="${label}" size="x-small" checked></mui-switch>
    <mui-body size="x-small">${label}</mui-body>
  </mui-h-stack>`).join("");

class RevealPlayground extends HTMLElement {
  static observedAttributes = ["data-brand"];
  motion = matchMedia("(prefers-reduced-motion: reduce)");

  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = `
      <style>${styles}</style>
      <section aria-label="Reveal playground">
        <mui-h-stack class="bar" width="auto" height="auto" aligny="center" alignx="space-between" wrap space="var(--space-200)">
          <mui-select size="small" label="Slot content" hide-label value="stickers" options='${JSON.stringify(sources)}'></mui-select>
          <mui-select id="finish" size="small" label="Finish" hide-label value="gloss"
            options='[{"label":"Flat","value":"flat"},{"label":"Raised","value":"raised"},{"label":"Gloss","value":"gloss"},{"label":"Glass","value":"glass"}]'></mui-select>
          <mui-tab-bar aria-label="Opening style" size="small">
            <mui-tab-item id="fade">Fade</mui-tab-item>
            <mui-tab-item id="slide">Slide</mui-tab-item>
            <mui-tab-item id="fan" active>Fan</mui-tab-item>
          </mui-tab-bar>
        </mui-h-stack>
        <div class="stage">
          <figure>
            <div class="preview"></div>
            <figcaption aria-live="polite"></figcaption>
          </figure>
          <mui-reveal variant="fan" activation="hover" stacked close-on-select trigger-gap="16">
            <button slot="trigger" type="button"></button>
          </mui-reveal>
        </div>
        <mui-v-stack width="auto" height="auto" class="tools" space="var(--space-200)">
          <mui-body size="x-small">Hover or tap the stack to choose. Hover to tilt. Tap to replay.</mui-body>
          <mui-h-stack width="auto" height="auto" class="controls" aligny="center" space="var(--space-300)">
            ${slider("gap", "Bottom gap", 0, 24, 16, 1, " px")}
            ${slider("peek", "Peek", 15, 85, 60, 5, "%")}
            ${switches}
          </mui-h-stack>
        </mui-v-stack>
      </section>`;
    this.tray = root.querySelector("mui-reveal");
    this.source = root.querySelector("mui-select");
    this.preview = root.querySelector(".preview");
    this.finish = root.getElementById("finish");
    this.finish.addEventListener("change", () => {
      for (const action of root.querySelectorAll("mui-button")) action.finish = this.finish.value;
    });
    this.source.addEventListener("change", () => this.populate());
    root.querySelector("mui-tab-bar").addEventListener("tab-change", event => {
      this.tray.open = false;
      this.tray.setAttribute("variant", event.detail.activeId);
    });
    this.tray.addEventListener("reveal-select", event => this.show(event.detail.index));
    for (const slider of root.querySelectorAll("mui-range-input")) {
      const gap = slider.id === "gap";
      const update = () => {
        this.tray.open = gap;
        if (gap) this.tray.triggerGap = slider.value;
        else this.tray.style.setProperty("--peek", slider.value / 100);
        root.querySelector(`output[for="${slider.id}"]`).value = slider.value + (gap ? " px" : "%");
      };
      for (const event of ["input", "focusin", "pointerdown"]) slider.addEventListener(event, update);
      slider.addEventListener("focusout", () => { this.tray.open = false; });
    }
    for (const control of root.querySelectorAll("mui-switch")) {
      control.addEventListener("change", () => {
        this.syncEffects();
        if (control.checked) this.play();
      });
    }

    // Measure the stationary button so the tilt never changes its own hit area.
    this.preview.addEventListener("pointermove", event => {
      if (event.pointerType === "touch" || !this.hasAttribute("animate")) return;
      const rect = this.preview.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      this.object.style.setProperty("--turn", (x - .5) * 32 + "deg");
      this.object.style.setProperty("--tip", (.5 - y) * 32 + "deg");
      const light = root.getElementById("glint");
      light?.setAttribute("cx", x);
      light?.setAttribute("cy", y);
    });
    this.preview.addEventListener("pointerleave", () => this.object.removeAttribute("style"));
    this.preview.addEventListener("focusin", () => {
      if (this.object.matches(":focus-visible")) this.play();
    });
    this.preview.addEventListener("click", () => this.play());
  }

  connectedCallback() {
    this.motion.addEventListener("change", this.syncEffects);
    this.syncEffects();
    this.populate();
  }

  disconnectedCallback() {
    this.motion.removeEventListener("change", this.syncEffects);
  }

  attributeChangedCallback() {
    if (this.isConnected && this.source.value === "stickers") this.populate();
  }

  syncEffects = () => {
    const [animation, ripple] = this.shadowRoot.querySelectorAll("mui-switch");
    for (const control of [animation, ripple]) control.toggleAttribute("disabled", this.motion.matches);
    this.toggleAttribute("animate", animation.checked && !this.motion.matches);
    this.toggleAttribute("ripple", ripple.checked && !this.motion.matches);
  };

  populate() {
    this.tray.open = false;
    const source = this.source.value || "stickers";
    this.setAttribute("data-source", source);
    this.items = choices(source, this.dataset.brand);
    this.object = document.createElement(source === "buttons" ? "mui-button" : "button");
    this.object.className = "object";
    this.object.setAttribute("aria-label", "Play preview effects");
    if (source === "buttons") {
      this.object.setAttribute("shape", "circle");
      this.object.setAttribute("size", "large");
      this.object.finish = this.finish.value;
    }
    this.preview.replaceChildren(this.object);
    const trigger = this.tray.querySelector('[slot="trigger"]');
    trigger.setAttribute("aria-label", "Choose from " + sources.find(option => option.value === source).label);
    const buttons = this.items.map(({ name, render }, index) => {
      const button = document.createElement(source === "buttons" ? "mui-button" : "button");
      button.slot = "content";
      button.setAttribute("type", "button");
      button.setAttribute("aria-label", name);
      if (source === "buttons") {
        button.setAttribute("icon-only", "");
        button.setAttribute("shape", "circle");
        button.finish = this.finish.value;
        button.setAttribute("size", "large");
      }
      button.innerHTML = render("foil-" + index);
      return button;
    });
    this.tray.replaceChildren(trigger, ...buttons);
    this.show(0);
  }

  show(index) {
    const item = this.items[index];
    this.tray.querySelectorAll('mui-button[slot="content"]').forEach((button, position) => {
      button.setAttribute("aria-current", String(position === index));
      button.setAttribute("variant", position === index ? "primary" : "secondary");
    });
    this.object.innerHTML = item.render("preview");
    this.shadowRoot.querySelector("figcaption").textContent = item.name;
    this.play();
  }

  play() {
    if (this.motion.matches) return;
    this.preview.classList.remove("playing");
    void this.preview.offsetWidth;
    this.preview.classList.add("playing");
  }
}

customElements.define("story-reveal-playground", RevealPlayground);
