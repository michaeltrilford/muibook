import { forest } from "./forest.js";

export function componentBuilder(root) {
  const examples = {
    button: {
      name: "Button", text: "Get started", size: "large",
      variants: ["primary", "secondary", "tertiary", "attention"],
      toggle: "Disabled", attribute: "disabled",
    },
    alert: {
      name: "Alert", text: "Your changes have been saved.", size: "medium",
      variants: ["positive", "info", "warning", "attention"],
      toggle: "Hide label", attribute: "hide-label",
    },
    badge: {
      name: "Badge", text: "New", size: "medium",
      variants: ["neutral", "positive", "warning", "attention", "overlay"],
    },
  };
  const options = values => JSON.stringify(values.map(value => ({
    value, label: value.charAt(0).toUpperCase() + value.slice(1),
  })));
  root.innerHTML = `
    <mui-grid class="columns" col="var(--columns)" space="5cqw">
      <mui-card class="workbench-shell" concentric size="small" surface="recessed" surface-level="50">
        <mui-card-body>
          <mui-card class="workbench" surface="elevated" size="none">
            <mui-h-stack class="bench-header" alignx="space-between" aligny="center" space="var(--space-400)" wrap>
              <mui-logo color="currentColor"></mui-logo>
              <mui-tab-bar inset stroke="none" active-inset radius="500" aria-label="Component">
                <mui-tab-item id="button" active>Button</mui-tab-item>
                <mui-tab-item id="alert">Alert</mui-tab-item>
                <mui-tab-item id="badge">Badge</mui-tab-item>
              </mui-tab-bar>
            </mui-h-stack>
            <div class="stage"></div>
            <mui-h-stack class="bench-footer" alignx="space-between" aligny="center" space="var(--space-400)" wrap>
              <mui-code size="x-small" wrap></mui-code>
              <mui-button variant="secondary" size="small">Copy HTML</mui-button>
            </mui-h-stack>
          </mui-card>
        </mui-card-body>
      </mui-card>
      <mui-v-stack class="settings" space="var(--space-400)"></mui-v-stack>
    </mui-grid>`;
  const settings = root.querySelector(".settings");
  const stage = root.querySelector(".stage");
  const code = root.querySelector("mui-code");
  const copy = root.querySelector(".bench-footer mui-button");

  function show(id) {
    const example = examples[id];
    const tag = "mui-" + id;
    const preview = document.createElement(tag);
    const sizes = id === "badge" ? ["xx-small", "x-small", "small", "medium", "large"] : ["small", "medium", "large"];
    settings.innerHTML = `
      <mui-heading level="3" size="3">${example.name} settings</mui-heading>
      <mui-input label="${id === "alert" ? "Message" : "Label"}"></mui-input>
      <mui-select label="Variant" value="${example.variant || example.variants[0]}" options='${options(example.variants)}'></mui-select>
      <mui-select label="Size" value="${example.size}" options='${options(sizes)}'></mui-select>
      ${example.toggle ? `<mui-h-stack class="setting-toggle" alignX="space-between" alignY="center" space="var(--space-200)">
        <mui-body>${example.toggle}</mui-body>
        <mui-switch size="small" label="${example.toggle}" ${example.checked ? "checked" : ""}></mui-switch>
      </mui-h-stack>` : ""}
      <output aria-live="polite"></output>`;
    const label = settings.querySelector("mui-input");
    const [variant, size] = settings.querySelectorAll("mui-select");
    const toggle = settings.querySelector("mui-switch");
    const status = settings.querySelector("output");
    label.value = example.text;
    const update = () => {
      example.text = label.value;
      example.variant = variant.value;
      example.size = size.value;
      example.checked = toggle?.checked;
      preview.textContent = example.text.trim() || example.name;
      preview.setAttribute("variant", example.variant);
      preview.setAttribute("size", example.size);
      if (toggle) preview.toggleAttribute(example.attribute, example.checked);
      const attributes = [`variant="${example.variant}"`, `size="${example.size}"`];
      if (example.checked) attributes.push(example.attribute);
      code.textContent = `<${tag}\n  ${attributes.join("\n  ")}\n>\n  ${preview.innerHTML}\n</${tag}>`;
      status.textContent = "";
    };
    label.addEventListener("input", update);
    for (const control of [variant, size, toggle]) control?.addEventListener("change", update);
    if (id === "button") preview.onclick = () => {
      if (!example.checked) status.textContent = "You pressed “" + preview.textContent + "”.";
    };
    copy.onclick = async () => {
      try {
        await navigator.clipboard.writeText(code.textContent);
        status.textContent = example.name + " HTML copied.";
      } catch {
        status.textContent = "Select the HTML to copy it manually.";
      }
    };
    update();
    stage.replaceChildren(preview);
  }

  root.querySelector("mui-tab-bar").addEventListener("tab-change", event => show(event.detail.activeId));
  show("button");
}

export function boardingPass(root) {
  root.innerHTML = `
    <mui-grid class="columns" col="var(--columns)">
      <mui-v-stack class="ticket" space="var(--space-600)">
        <mui-h-stack aligny="center" space="var(--space-300)">
          <jal-logo color="var(--crane)"></jal-logo>
          <mui-body weight="bold">JAPAN AIRLINES</mui-body>
        </mui-h-stack>
        <mui-heading level="3" size="3">Boarding pass</mui-heading>
        <mui-h-stack class="route" aligny="center" alignx="space-between">
          <mui-v-stack space="var(--space-000)">
            <mui-body size="large" weight="bold">HND</mui-body>
            <mui-body>Tokyo</mui-body>
          </mui-v-stack>
          <mui-icon-right-chevron size="small" color="var(--text-color)" aria-hidden="true"></mui-icon-right-chevron>
          <mui-v-stack space="var(--space-000)">
            <mui-body size="large" weight="bold">CTS</mui-body>
            <mui-body>Sapporo</mui-body>
          </mui-v-stack>
        </mui-h-stack>
        <mui-h-stack class="flight" alignx="space-between">
          <mui-v-stack space="var(--space-050)">
            <mui-body>Flight</mui-body><mui-body size="large" weight="bold">JL 501</mui-body>
          </mui-v-stack>
          <mui-v-stack space="var(--space-050)">
            <mui-body>Gate</mui-body><mui-body size="large" weight="bold">12</mui-body>
          </mui-v-stack>
          <mui-v-stack space="var(--space-050)">
            <mui-body>Seat</mui-body><mui-body size="large" weight="bold" aria-live="polite">7A</mui-body>
          </mui-v-stack>
        </mui-h-stack>
      </mui-v-stack>
      <mui-v-stack class="stub" space="var(--space-500)">
        <div class="plane" aria-hidden="true"></div>
        <mui-heading level="4" size="5">Choose your seat</mui-heading>
        <mui-select label="Row 7" value="7A" options='[{"label":"7A · Window","value":"7A"},{"label":"7B · Middle","value":"7B"},{"label":"7C · Aisle","value":"7C"}]'></mui-select>
        <mui-body size="small">Sample flight · For preview only</mui-body>
      </mui-v-stack>
    </mui-grid>`;
  const select = root.querySelector("mui-select");
  select.addEventListener("change", () => root.querySelector(".flight [aria-live]").textContent = select.value);
}

export function destinations(root) {
  const stops = [
    ["Okinawa", "OKA", "Start in Naha. Follow the stone lanes of Shuri, then head west for a sunset by the sea."],
    ["Ishigaki", "ISG", "Take a glass-bottom boat across Kabira Bay and look for coral beneath the turquoise water."],
    ["Miyako", "MMY", "Cross the Irabu Bridge and spend the afternoon on the white sands of Yonaha Maehama."],
  ];
  root.innerHTML = `
    <div class="sky"><ana-logo color="currentColor"></ana-logo></div>
    <mui-h-stack class="guide" alignx="space-between" aligny="center" space="var(--space-500)" wrap>
      <mui-v-stack aria-live="polite" space="var(--space-300)">
        <mui-body size="small" weight="bold"></mui-body>
        <mui-heading level="3" size="1"></mui-heading>
        <mui-body class="description"></mui-body>
      </mui-v-stack>
      <mui-h-stack space="var(--space-200)" wrap>
        <mui-button variant="secondary">Previous</mui-button>
        <mui-button>Next island</mui-button>
      </mui-h-stack>
    </mui-h-stack>`;
  let index = 0;
  const draw = () => {
    const [name, code, copy] = stops[index];
    root.querySelector("mui-body[size=small]").textContent = `Island ${index + 1} of ${stops.length}  /  ${code}`;
    root.querySelector("mui-heading").textContent = name;
    root.querySelector(".description").textContent = copy;
  };
  const [prev, next] = root.querySelectorAll("mui-button");
  prev.onclick = () => { index = (index + stops.length - 1) % stops.length; draw(); };
  next.onclick = () => { index = (index + 1) % stops.length; draw(); };
  draw();
}

export function vocabulary(root) {
  const words = [["木", "き", "Tree"], ["森", "もり", "Forest"], ["山", "やま", "Mountain"], ["川", "かわ", "River"]];
  root.innerHTML = `
    <mui-grid class="columns" col="var(--columns)" space="5cqw" aligny="center">
      <mui-v-stack class="lesson" space="var(--space-500)">
        <sensei-logo></sensei-logo>
        <mui-heading level="3" size="1">A walk in the woods</mui-heading>
        <mui-body>Read the kanji aloud, then reveal its meaning.</mui-body>
        ${forest}
      </mui-v-stack>
      <mui-card>
        <mui-card-body>
          <mui-v-stack class="flash" alignx="center">
            <mui-v-stack aria-live="polite" space="var(--space-400)">
              <mui-body size="small"></mui-body>
              <mui-heading level="4" size="1" lang="ja"></mui-heading>
              <mui-body size="large"></mui-body>
            </mui-v-stack>
            <mui-button></mui-button>
          </mui-v-stack>
        </mui-card-body>
      </mui-card>
    </mui-grid>`;
  const button = root.querySelector("mui-button");
  let index = 0;
  let revealed = false;
  const draw = () => {
    const [kanji, kana, meaning] = words[index];
    root.querySelector("mui-body[size=small]").textContent = `Card ${index + 1} of ${words.length}`;
    root.querySelector(".flash mui-heading").textContent = kanji;
    root.querySelector(".flash mui-body[size=large]").textContent = revealed ? kana + " · " + meaning : "";
    button.textContent = !revealed ? "Reveal meaning" : index === words.length - 1 ? "Start again" : "Next card";
  };
  button.onclick = () => {
    if (revealed) index = (index + 1) % words.length;
    revealed = !revealed;
    draw();
  };
  draw();
}
