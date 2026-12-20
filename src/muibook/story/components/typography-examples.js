const examples = {
  trim: { label: "Trim", choices: ["default", "start", "end", "both"], text: "Summit track" },
  wrap: {
    label: "Wrapping",
    choices: ["default", "balance", "pretty"],
    text: "Follow the ridge to the lookout above Lake Wānaka.",
  },
  tabular: { label: "Digits", choices: ["default", "tabular"], text: "11:11:11" },
};

function select(name, label, value, choices) {
  const options = choices.map(value => ({ value, label: value[0].toUpperCase() + value.slice(1) }));
  return `<mui-select data-control="${name}" label="${label}" size="small" value="${value}" options='${JSON.stringify(options)}'></mui-select>`;
}

export function typographyExamples(tag, meta) {
  const heading = tag === "mui-heading";
  return Object.entries(examples).map(([key, { label, choices, text }]) => {
    const story = meta[key];
    const initial = { trim: "start", wrap: heading ? "balance" : "pretty", tabular: "tabular" }[key];
    const size = heading ? `size="3"${key === "tabular" ? ' level="none"' : ""}` : 'size="large"';
    return `
      <story-card id="${key}" title="${story.title}" description="${story.description}" usage="${story.usage}">
        <mui-v-stack slot="body" space="var(--space-400)">
          <mui-grid col="repeat(auto-fit, minmax(min(100%, 16rem), 1fr))" space="var(--space-300)">
            ${select(key, label, initial, choices)}
            ${key === "wrap" ? select("width", "Reading width", "medium", ["narrow", "medium", "wide"]) : ""}
          </mui-grid>
          <div style="padding: var(--space-400); border: var(--border-thin); border-radius: var(--card-radius);">
            <${tag} ${size} data-sample style="${key === "tabular" ? "width: fit-content; " : ""}background: var(--surface-recessed-50);">${text}</${tag}>
          </div>
          ${key === "tabular" ? '<mui-button data-change size="small" variant="secondary">Change time</mui-button>' : ""}
        </mui-v-stack>
        <story-code-block slot="footer" scrollable></story-code-block>
      </story-card>`;
  }).join("");
}

export function connectTypographyExamples(root) {
  for (const key of Object.keys(examples)) {
    const card = root.getElementById(key);
    const sample = card.querySelector("[data-sample]");
    const control = card.querySelector(`[data-control="${key}"]`);
    const width = card.querySelector('[data-control="width"]');
    const code = card.querySelector("story-code-block");
    function update() {
      if (key === "tabular") sample.tabular = control.value === "tabular";
      else sample[key] = control.value === "default" ? null : control.value;
      if (width) sample.style.maxWidth = { narrow: "12em", medium: "18em", wide: "28em" }[width.value];

      // Exclude the guide fill, controls and automatically supplied Body defaults.
      const attrs = ["size", "level", key].filter(name => sample.hasAttribute(name))
        .map(name => name === "tabular" ? "tabular" : `${name}="${sample.getAttribute(name)}"`);
      code.textContent = `<${sample.localName} ${attrs.join(" ")}>${sample.textContent}</${sample.localName}>`;
    }
    control.addEventListener("change", update);
    width?.addEventListener("change", update);
    card.querySelector("[data-change]")?.addEventListener("click", () => {
      sample.textContent = sample.textContent === "11:11:11" ? "08:08:08" : "11:11:11";
      update();
    });
    update();
  }
}
