import { card, detail, escapeText } from "./template.js";

const contacts = Array.from({ length: 240 }, (_, i) => ({
  name: `Contact ${i + 1}`,
  email: i < 237 ? `contact${i + 1}@example.com` : "",
}));
const existing = new Set(contacts.slice(0, 9).map((row) => row.email));
const example = { name: "contacts.json", size: "84 KB", rows: contacts };

function download(rows, filename) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(rows, null, 2)], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function contactImport({ canvas, draw, show }) {
  let file = example;
  let replace = false;
  let timer;
  return (view) => {
    clearTimeout(timer);
    const render = (subtitle, content, actions) =>
      draw(
        664,
        "Import contacts",
        subtitle,
        `
      ${card(content)}
      <mui-h-stack alignx="flex-end" wrap="wrap" space="var(--space-400)">${actions}</mui-h-stack>`,
      );
    if (view === "Choose file") {
      render(
        "Add contacts to your address book from a JSON file.",
        `
        <mui-heading level="3" size="4">Choose a file</mui-heading>
        <mui-file-upload accepted-file-types=".json,application/json" max-file-size="2MB"></mui-file-upload>
        <mui-body size="small" variant="secondary" role="status">Include a name and email for each contact. Existing contacts are matched by email.</mui-body>
        <mui-rule></mui-rule>
        <mui-grid col="minmax(0, 1fr) auto" space="var(--space-300)" aligny="center">
          ${detail("Update existing contacts", "Replace matching details with values from the file.")}
          <mui-switch label="Update existing contacts" ${replace ? "checked" : ""}></mui-switch>
        </mui-grid>`,
        `
        <mui-button variant="tertiary">Try sample</mui-button>
        <mui-button disabled>Import contacts</mui-button>`,
      );
      const picker = canvas.querySelector("mui-file-upload");
      const hint = canvas.querySelector('[role="status"]');
      const [sample, start] = canvas.querySelectorAll("mui-button");
      const instructions = hint.textContent;
      const reset = () => {
        hint.textContent = instructions;
        file = example;
        start.setAttribute("disabled", "");
      };
      picker.addEventListener("file-remove", reset);
      picker.addEventListener("file-reject", reset);
      picker.addEventListener("file-upload", async (event) => {
        reset();
        const selected = event.detail.file;
        try {
          const rows = JSON.parse(await selected.text());
          if (
            !Array.isArray(rows) ||
            !rows.length ||
            rows.some((row) => !row || typeof row !== "object" || Array.isArray(row))
          ) {
            throw new Error("Expected contacts");
          }
          if (!picker.isConnected || picker.files[0] !== selected) return;
          file = { rows, name: selected.name, size: `${Math.ceil(selected.size / 1024)} KB` };
          start.removeAttribute("disabled");
          hint.textContent = `${rows.length} records ready to check locally.`;
        } catch {
          if (!picker.isConnected || picker.files[0] !== selected) return;
          hint.textContent = "Choose a JSON array of contacts with name and email fields.";
        }
      });
      const toggle = canvas.querySelector("mui-switch");
      toggle.addEventListener("change", () => {
        replace = toggle.checked;
      });
      const startImport = () => {
        show("Importing");
        const progress = canvas.querySelector("mui-progress");
        timer = setTimeout(() => {
          if (progress.isConnected) show("Review");
        }, 1800);
      };
      sample.onclick = () => {
        file = example;
        startImport();
      };
      start.onclick = startImport;
      return;
    }

    const count = file.rows.length;
    const checking = view === "Importing";
    const summary = `<mui-h-stack alignx="space-between" aligny="center" wrap="wrap">
      <mui-h-stack aligny="center" space="var(--space-400)">
        <mui-file-icon type="json" size="medium"></mui-file-icon>
        ${detail(escapeText(file.name), `${count} records · ${file.size}`)}
      </mui-h-stack>
      <mui-status variant="${checking ? "info" : "positive"}">${checking ? "Importing" : "Complete"}</mui-status>
    </mui-h-stack>`;
    if (checking) {
      render(
        "Checking the contacts in your file.",
        `${summary}
        <mui-progress progress="60"></mui-progress>
        <mui-body size="small" variant="secondary">${Math.floor(count * 0.6)} of ${count} records checked · 60%</mui-body>`,
        `<mui-button>Back to contacts</mui-button>`,
      );
      canvas.querySelector("mui-button").onclick = () => show("Choose file");
      return;
    }
    const known = new Set(existing);
    const missing = [],
      matches = [],
      added = [];
    for (const row of file.rows) {
      const email = typeof row.email === "string" ? row.email.trim().toLowerCase() : "";
      if (!email.includes("@") || typeof row.name !== "string" || !row.name.trim()) missing.push(row);
      else if (known.has(email)) matches.push(row);
      else {
        known.add(email);
        added.push(row);
      }
    }
    const skipped = replace ? missing : matches.concat(missing);
    const result = (label, note, number, variant) => `
      <mui-h-stack alignx="space-between" aligny="center">
        ${detail(label, note)}<mui-status ${variant ? `variant="${variant}"` : ""}>${number}</mui-status>
      </mui-h-stack>`;
    render(
      "The import is complete. Review the records that need attention.",
      `${summary}
      <mui-rule></mui-rule>
      ${result("Added", "New contacts in your address book", added.length, "positive")}
      ${result(replace ? "Updated" : "Already in contacts", replace ? "Matching records updated" : "Existing details kept", matches.length)}
      ${result("Missing name or email", "Correct these records before importing again", missing.length, "warning")}`,
      `<mui-button variant="secondary" ${skipped.length ? "" : "disabled"}>Download skipped records</mui-button>
       <mui-button>View contacts</mui-button>`,
    );
    const [exportSkipped, viewContacts] = canvas.querySelectorAll("mui-button");
    exportSkipped.onclick = () => download(skipped, "skipped.json");
    viewContacts.onclick = () => {
      const imported = new Map();
      for (const row of replace ? added.concat(matches) : added) imported.set(row.email.trim().toLowerCase(), row);
      const rows = Array.from(imported.values());
      let offset = 0;
      const list = () => {
        draw(
          664,
          "Contacts",
          `${rows.length} contacts in this demo`,
          `
          ${card(
            rows
              .slice(offset, offset + 10)
              .map((row) => detail(escapeText(row.name), escapeText(row.email)))
              .join("") || "<mui-body>No new contacts.</mui-body>",
          )}
          <mui-button-group align="right">
            <mui-button variant="secondary">Back</mui-button>
            <mui-button ${offset + 10 >= rows.length ? "disabled" : ""}>Next</mui-button>
          </mui-button-group>`,
        );
        const [back, next] = canvas.querySelectorAll("mui-button");
        back.onclick = () => {
          if (!offset) return show("Review");
          offset -= 10;
          list();
        };
        next.onclick = () => {
          offset += 10;
          list();
        };
      };
      list();
    };
  };
}
