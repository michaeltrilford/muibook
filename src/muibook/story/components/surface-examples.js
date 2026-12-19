// Keep the same instance mounted while the controls change or remove attributes.
const accent = ["start-accent", "Start accent", "pattern", ["theme", "none", "solid", "pattern"]];
const variants = ["positive", "info", "warning", "attention"];
const sizes = ["small", "medium", "large"];

const examples = {
  card: {
    controls: [
      ["surface", "Surface", "elevated", ["default", "elevated", "recessed"]],
      ["surface-level", "Surface level", "100", ["50", "100", "200", "300"]],
      ["size", "Padding", "medium", ["none", ...sizes]],
    ],
    content: "<mui-card-body><mui-body>Design studio</mui-body></mui-card-body>",
  },
  alert: {
    controls: [
      ["variant", "Variant", "positive", variants],
      accent,
      ["layout", "Layout", "stacked", ["inline", "stacked"]],
      ["size", "Size", "medium", sizes],
    ],
    content: "Your changes have been saved.",
  },
  message: {
    controls: [
      ["variant", "Variant", "info", ["neutral", ...variants]],
      accent,
      ["size", "Size", "large", sizes],
    ],
    heading: "Workspace access",
    content: "<mui-body>Only members of your team can open this workspace.</mui-body>",
  },
};

export function surfaceExample(name, story) {
  const { controls, content, heading } = examples[name];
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
        <mui-${name}${heading ? ` heading="${heading}"` : ""}>${content}</mui-${name}>
      </mui-v-stack>
      <story-code-block slot="footer" scrollable></story-code-block>
    </story-card>`;
}

export function connectSurfaceExample(root, name) {
  const story = root.getElementById("appearance");
  const preview = story.querySelector("mui-" + name);
  const controls = story.querySelectorAll("mui-select");
  const code = story.querySelector("story-code-block");
  const { heading, content } = examples[name];
  function update() {
    const attrs = heading ? [`heading="${heading}"`] : [];
    for (const control of controls) {
      const attr = control.dataset.attr;
      const value = control.value;
      if (attr === "surface-level") control.toggleAttribute("disabled", !preview.hasAttribute("surface"));
      if (value === "theme" || value === "default" || control.hasAttribute("disabled")) {
        preview.removeAttribute(attr);
      } else {
        preview.setAttribute(attr, value);
        attrs.push(`${attr}="${value}"`);
      }
    }
    code.textContent = `<mui-${name} ${attrs.join(" ")}>${content}</mui-${name}>`;
  }
  controls.forEach(control => control.addEventListener("change", update));
  update();
}
