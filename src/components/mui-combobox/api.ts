export const muiApi = {
  "mui-combobox": {
    description: "Search and select one or more existing values from a list with optional descriptions or columns.",
    members: [
      { kind: "field", name: "value", type: { text: "string | string[]" }, description: "Selected ID or array of IDs in multiple mode." },
      { kind: "field", name: "options", type: { text: "(string | ComboboxOption)[]" }, description: "Available choices." },
    ],
    attributes: [
      { name: "label", type: { text: "string" }, description: "Accessible field label." },
      { name: "hide-label", type: { text: "boolean" }, description: "Visually hides the label." },
      { name: "placeholder", type: { text: "string" }, default: "Search or select", description: "Hint when the search field is empty." },
      { name: "options", type: { text: "string" }, description: "JSON array of strings or objects with a unique value and label. Add description, detail, color, disabled or custom column data." },
      { name: "columns", type: { text: "string" }, description: "JSON array of column objects with key, label and optional align (start or end). Include a key of label for the main column." },
      { name: "value", type: { text: "string" }, description: "Initial ID or JSON array of IDs in multiple mode." },
      { name: "multiple", type: { text: "boolean" }, default: "false", description: "Keep the menu open to select multiple options." },
      { name: "item-style", type: { text: '"status" | "chip"' }, default: "status", description: "Render multiple selections as tags or chips." },
      { name: "placement", type: { text: '"before" | "after"' }, default: "before", description: "Position selections before or after the search text." },
      { name: "size", type: { text: '"x-small" | "small" | "medium" | "large"' }, default: "medium", description: "Field size." },
      { name: "name", type: { text: "string" }, description: "Form field name, repeated for each selected ID." },
      { name: "disabled", type: { text: "boolean" }, description: "Prevent editing and submission." },
      { name: "required", type: { text: "boolean" }, description: "Require at least one choice." },
    ],
    events: [
      { name: "input", description: "Reports a selection update with detail.value and detail.items." },
      { name: "change", description: "Reports the committed selection with detail.value and detail.items." },
      { name: "combobox-query-change", description: "Reports the search text in detail.query." },
    ],
    cssParts: [{ name: "field", description: "Selection and search field." }, { name: "panel", description: "Options popover." }],
  },
};
