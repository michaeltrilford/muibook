// Keep the same instance mounted while the controls change or remove attributes.
const accent = ["start-accent", "Start accent", "pattern", ["theme", "none", "solid", "pattern"]];
const variants = ["positive", "info", "warning", "attention"];
const sizes = ["small", "medium", "large"];

const elevation = ["surface", "Surface", "elevated", ["default", "elevated"]];
const depth = ["surface", "Surface", "elevated", ["default", "elevated", "recessed"]];
const level = ["surface-level", "Surface level", "100", ["50", "100", "200", "300"]];

const examples = {
  "form-section": {
    controls: [depth, level],
    heading: "Notifications",
    content: '<mui-checkbox>Send a weekly summary</mui-checkbox>',
  },
  dialog: {
    controls: [elevation, level],
    trigger: "Open dialog",
    content: '<span slot="title">Project access</span><mui-body>Only members of your team can open this project.</mui-body>',
  },
  drawer: {
    controls: [elevation, level],
    trigger: "Open drawer",
    content: '<span slot="title">Project details</span><mui-body>Design studio · 4 members</mui-body>',
  },
  "header-bar": {
    controls: [
      ["surface", "Surface", "on scroll", ["default", "transparent", "elevated", "on scroll"]],
      level,
    ],
    content: '<mui-heading level="4">Projects</mui-heading>',
    wrap: header => `<div style="height: 16rem; overflow-y: auto" tabindex="0" aria-label="Project list">
  ${header}
  <mui-v-stack space="var(--space-400)" padding="var(--space-400)">
    ${["Design studio", "Brand guidelines", "Mobile app", "Component library", "Website", "Release notes"]
      .map(title => `<mui-body>${title}</mui-body>`).join("\n    ")}
  </mui-v-stack>
</div>`,
    style: "position: sticky; top: 0; z-index: 1",
  },
  card: {
    controls: [
      depth,
      level,
      ["size", "Padding", "medium", ["none", ...sizes]],
    ],
    content: "<mui-card-body><mui-body>Design studio</mui-body></mui-card-body>",
  },
  alert: {
    controls: [
      ["variant", "Variant", "positive", variants],
      elevation,
      accent,
      ["layout", "Layout", "stacked", ["inline", "stacked"]],
      ["size", "Size", "medium", sizes],
    ],
    content: "Your changes have been saved.",
  },
  message: {
    controls: [
      ["variant", "Variant", "info", ["neutral", ...variants]],
      elevation,
      accent,
      ["size", "Size", "large", sizes],
    ],
    heading: "Workspace access",
    content: "<mui-body>Only members of your team can open this workspace.</mui-body>",
  },
};

function markup(name, attrs = []) {
  const { heading, content, style, wrap } = examples[name];
  const attributes = [...attrs];
  if (heading) attributes.push(`heading="${heading}"`);
  if (style) attributes.push(`style="${style}"`);
  const tag = `<mui-${name}${attributes.map(attr => " " + attr).join("")}>${content}</mui-${name}>`;
  return wrap ? wrap(tag) : tag;
}

export function surfaceExample(name, story) {
  const { controls, trigger } = examples[name];
  const fields = controls.map(([attr, label, initial, choices]) => {
    const options = choices.map(value => ({ value, label: value[0].toUpperCase() + value.slice(1) }));
    return `<mui-select size="small" data-attr="${attr}" label="${label}" value="${initial}" options='${JSON.stringify(options)}'></mui-select>`;
  });
  return `
    <story-card id="appearance" title="${story.title}" description="${story.description}" usage="${story.usage}">
      <mui-v-stack slot="body" space="var(--space-500)">
        <mui-grid col="repeat(auto-fit, minmax(min(100%, 14rem), 1fr))" space="var(--space-300)">
          ${fields.join("")}
        </mui-grid>
        ${trigger ? `<mui-button data-open>${trigger}</mui-button>` : ""}
        ${markup(name)}
      </mui-v-stack>
      <story-code-block slot="footer" scrollable></story-code-block>
    </story-card>`;
}

export function connectSurfaceExample(root, name) {
  const story = root.getElementById("appearance");
  const preview = story.querySelector("mui-" + name);
  const controls = story.querySelectorAll("mui-select[data-attr]");
  const code = story.querySelector("story-code-block");
  story.querySelector("[data-open]")?.addEventListener("click", () => preview.open());
  function update() {
    const attrs = [];
    for (const control of controls) {
      const attr = control.dataset.attr;
      const value = control.value;
      if (name === "header-bar" && attr === "surface") {
        preview.elevateOnScroll = value === "on scroll";
        if (preview.elevateOnScroll) {
          preview.removeAttribute("surface");
          attrs.push("elevate-on-scroll");
          continue;
        }
      }
      if (attr === "surface-level") {
        const active = ["elevated", "recessed"].includes(preview.surface) || preview.elevateOnScroll;
        control.toggleAttribute("disabled", !active);
      }
      if (value === "theme" || value === "default" || control.hasAttribute("disabled")) {
        preview.removeAttribute(attr);
      } else {
        preview.setAttribute(attr, value);
        attrs.push(`${attr}="${value}"`);
      }
    }
    code.textContent = markup(name, attrs);
  }
  controls.forEach(control => control.addEventListener("change", update));
  update();
}
