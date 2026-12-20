// Keep the story controls outside the markup people copy into their projects.
export function registerTemplate({ slug, title, description, figma, views }, setup) {
  const tag = `comp-${slug}`;
  if (customElements.get(tag)) return;

  customElements.define(
    tag,
    class extends HTMLElement {
      connectedCallback() {
        if (this.shadowRoot) return;
        const root = this.attachShadow({ mode: "open" });
        root.innerHTML = /*html*/ `
        <story-template title="${title}" description="${description}" figma="${figma}"
          github="https://github.com/michaeltrilford/muibook/blob/main/src/muibook/story/compositions/${slug}.js" x-large>
          ${
            views.length > 1
              ? `
            <mui-h-stack wrap="wrap" space="var(--space-200)" role="group" aria-label="Example view">
              ${views.map((view) => `<mui-button size="small" data-view="${view}">${view}</mui-button>`).join("")}
            </mui-h-stack>`
              : ""
          }
          <story-card noheader composition canvas-background="var(--surface)">
            <mui-container slot="body" center></mui-container>
            <story-code-block slot="footer" scrollable></story-code-block>
          </story-card>
        </story-template>`;

        const canvas = root.querySelector("mui-container");
        const code = root.querySelector("story-code-block");
        const buttons = root.querySelectorAll("[data-view]");
        const show = (view, focus = true) => {
          for (const button of buttons) {
            const active = button.dataset.view === view;
            button.setAttribute("variant", active ? "primary" : "secondary");
            button.setAttribute("aria-pressed", String(active));
          }
          render(view);
          if (focus) {
            const heading = canvas.querySelector("mui-heading");
            heading.tabIndex = -1;
            heading.focus();
          }
        };
        const render = setup({
          show,
          canvas,
          draw(width, heading, subtitle, contents, script = "") {
            const compact = width <= 390;
            canvas.setAttribute("width", String(width));
            const markup = heading === null ? contents : /*html*/ `<mui-v-stack space="var(--space-${compact ? 400 : 500})">
            <mui-v-stack space="var(--space-200)">
              <mui-heading level="2" size="${compact && width !== 350 ? 3 : 2}" wrap="balance">${heading}</mui-heading>
              <mui-body variant="secondary">${subtitle}</mui-body>
            </mui-v-stack>
            ${contents}
          </mui-v-stack>`;
            const source = document.createElement("template");
            source.innerHTML = markup;
            const snippet = formatMarkup(source.content.firstElementChild) + script;
            canvas.replaceChildren(source.content);
            code.replaceChildren();
            for (const line of snippet.split("\n")) {
              if (code.hasChildNodes()) code.append(document.createElement("br"));
              code.append(line.replace(/^ +/, (spaces) => "\u00a0".repeat(spaces.length)));
            }
          },
        });
        for (const button of buttons) button.addEventListener("click", () => show(button.dataset.view, false));
        const requested = new URLSearchParams(location.search).get("view");
        show(views.includes(requested) ? requested : views[0], false);
      }
    },
  );
}

// Read the source before the components add their internal attributes.
function formatMarkup(element, indent = "") {
  const attrs = [...element.attributes]
    .filter((attr) => !attr.name.startsWith("data-"))
    .map(({ name, value }) => (value || name === "alt" ? ` ${name}="${escapeText(value)}"` : ` ${name}`))
    .join("");
  const start = `${indent}<${element.localName}${attrs}>`;
  if (element.localName === "img") return start;
  const content = element.childElementCount
    ? "\n" + [...element.children].map((child) => formatMarkup(child, indent + "  ")).join("\n") + "\n" + indent
    : element.innerHTML.trim();
  return `${start}${content}</${element.localName}>`;
}

// Small, shared markup patterns. All sizing and colour come from Mui components.
export function card(contents, size = "medium") {
  return `<mui-card size="${size}">
    <mui-card-body><mui-v-stack space="var(--space-${size === "small" ? 300 : 400})">
      ${contents}
    </mui-v-stack></mui-card-body>
  </mui-card>`;
}

export function ticketCard(contents) {
  return `<mui-card surface="elevated" size="small" concentric>
    <mui-card-body>
      <mui-card surface="recessed" surface-level="50" size="small">
        <mui-card-body><mui-v-stack space="var(--space-300)">
          ${contents}
        </mui-v-stack></mui-card-body>
      </mui-card>
    </mui-card-body>
  </mui-card>`;
}

export function detail(title, description) {
  return `<mui-v-stack space="var(--space-025)">
    <mui-body weight="medium">${title}</mui-body>
    <mui-body variant="secondary" size="small">${description}</mui-body>
  </mui-v-stack>`;
}

export function pair(label, value) {
  return `<mui-h-stack alignx="space-between" aligny="center" wrap="wrap" space="var(--space-200)">
    <mui-body variant="secondary">${label}</mui-body>
    <mui-body weight="medium" tabular>${value}</mui-body>
  </mui-h-stack>`;
}

export function person(name, description, background) {
  return `<mui-h-stack aligny="center" space="var(--space-400)">
    <mui-avatar size="small" background="${background}" label="${name}"></mui-avatar>
    ${detail(name, description)}
  </mui-h-stack>`;
}

export function choices(name, label, options, selected) {
  return `<mui-radio-group name="${name}" label="${label}" hide-label value="${selected}">
    ${options.map(([value, text]) => `<mui-radio value="${value}">${text}</mui-radio>`).join("\n")}
  </mui-radio-group>`;
}

export function feedback(canvas, text) {
  let message = canvas.querySelector("[data-feedback]");
  if (!message) {
    message = document.createElement("mui-message");
    message.setAttribute("data-feedback", "");
    message.setAttribute("variant", "positive");
    message.setAttribute("role", "status");
    canvas.querySelector("mui-v-stack").append(message);
  }
  message.textContent = text;
}

export function escapeText(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
