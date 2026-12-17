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
    <section class="workbench">
      <header>
        <mui-logo color="currentColor"></mui-logo>
        <mui-tab-bar inset stroke="none" active-inset radius="500" aria-label="Component">
          <mui-tab-item id="button" active>Button</mui-tab-item>
          <mui-tab-item id="alert">Alert</mui-tab-item>
          <mui-tab-item id="badge">Badge</mui-tab-item>
        </mui-tab-bar>
      </header>
      <div class="stage"></div>
      <footer><code></code><mui-button variant="secondary" size="small">Copy HTML</mui-button></footer>
    </section>
    <mui-v-stack class="settings" space="var(--space-400)"></mui-v-stack>`;
  const settings = root.querySelector(".settings");
  const stage = root.querySelector(".stage");
  const code = root.querySelector("code");
  const copy = root.querySelector("footer mui-button");

  function show(id) {
    const example = examples[id];
    const tag = "mui-" + id;
    const preview = document.createElement(tag);
    const sizes = id === "badge" ? ["xx-small", "x-small", "small", "medium", "large"] : ["small", "medium", "large"];
    settings.innerHTML = `
      <h2>${example.name} settings</h2>
      <mui-input label="${id === "alert" ? "Message" : "Label"}"></mui-input>
      <mui-select label="Variant" value="${example.variant || example.variants[0]}" options='${options(example.variants)}'></mui-select>
      <mui-select label="Size" value="${example.size}" options='${options(sizes)}'></mui-select>
      ${example.toggle ? `<mui-h-stack class="setting-toggle" alignX="space-between" alignY="center" space="var(--space-200)">
        <span>${example.toggle}</span>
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
    <section class="ticket">
      <header><jal-logo color="var(--crane)"></jal-logo> Japan Airlines</header>
      <h2>Boarding pass</h2>
      <div class="route">
        <span><strong>HND</strong>Tokyo</span>
        <span aria-hidden="true">✈</span>
        <span><strong>CTS</strong>Sapporo</span>
      </div>
      <dl><div><dt>Flight</dt><dd>JL 501</dd></div><div><dt>Gate</dt><dd>12</dd></div>
        <div><dt>Seat</dt><dd aria-live="polite">7A</dd></div></dl>
    </section>
    <section class="stub">
      <div class="plane"></div>
      <h3>Choose your seat</h3>
      <mui-select label="Row 7" value="7A" options='[{"label":"7A · Window","value":"7A"},{"label":"7B · Middle","value":"7B"},{"label":"7C · Aisle","value":"7C"}]'></mui-select>
      <small>Sample flight · For preview only</small>
    </section>`;
  const select = root.querySelector("mui-select");
  select.addEventListener("change", () => root.querySelector("dd[aria-live]").textContent = select.value);
}

export function destinations(root) {
  const stops = [
    ["Okinawa", "OKA", "Start in Naha. Follow the stone lanes of Shuri, then head west for a sunset by the sea."],
    ["Ishigaki", "ISG", "Take a glass-bottom boat across Kabira Bay and look for coral beneath the turquoise water."],
    ["Miyako", "MMY", "Cross the Irabu Bridge and spend the afternoon on the white sands of Yonaha Maehama."],
  ];
  root.innerHTML = `
    <section class="sky"><ana-logo color="currentColor"></ana-logo></section>
    <section class="guide">
      <div aria-live="polite">
        <small></small><h2></h2><p></p>
      </div>
      <mui-h-stack space="var(--space-200)">
        <mui-button variant="secondary">Previous</mui-button>
        <mui-button>Next island</mui-button>
      </mui-h-stack>
    </section>`;
  let index = 0;
  const draw = () => {
    const [name, code, copy] = stops[index];
    root.querySelector("small").textContent = `Island ${index + 1} of ${stops.length}  /  ${code}`;
    root.querySelector("h2").textContent = name;
    root.querySelector("p").textContent = copy;
  };
  const [prev, next] = root.querySelectorAll("mui-button");
  prev.onclick = () => { index = (index + stops.length - 1) % stops.length; draw(); };
  next.onclick = () => { index = (index + 1) % stops.length; draw(); };
  draw();
}

export function vocabulary(root) {
  const words = [["木", "き", "Tree"], ["森", "もり", "Forest"], ["山", "やま", "Mountain"], ["川", "かわ", "River"]];
  root.innerHTML = `
    <section class="lesson">
      <sensei-logo></sensei-logo>
      <h2>A walk in the woods</h2>
      <p>Read the kanji aloud, then reveal its meaning.</p>
      ${forest}
    </section>
    <mui-card>
      <section class="flash">
        <div aria-live="polite"><small></small><h3 lang="ja"></h3><p></p></div>
        <mui-button></mui-button>
      </section>
    </mui-card>`;
  const button = root.querySelector("mui-button");
  let index = 0;
  let revealed = false;
  const draw = () => {
    const [kanji, kana, meaning] = words[index];
    root.querySelector("small").textContent = `Card ${index + 1} of ${words.length}`;
    root.querySelector("h3").textContent = kanji;
    root.querySelector(".flash p").textContent = revealed ? kana + " · " + meaning : "";
    button.textContent = !revealed ? "Reveal meaning" : index === words.length - 1 ? "Start again" : "Next card";
  };
  button.onclick = () => {
    if (revealed) index = (index + 1) % words.length;
    revealed = !revealed;
    draw();
  };
  draw();
}
