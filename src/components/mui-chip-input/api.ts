export const muiApi = {
  "mui-chip-input": {
    description: "Collects multiple values as removable tags or chips, with suggestions and optional custom entries.",
    members: [
      { kind: "field", name: "value", type: { text: "ChipInputOption[]" }, description: "Gets or sets selected option objects." },
    ],
    attributes: [
      { name: "id", type: { text: "string" }, description: "Identifier linked with the internal labelled input." },
      { name: "label", type: { text: "string" }, description: "Visible and accessible field label." },
      { name: "description", type: { text: "string" }, description: "Supporting text forwarded to the internal Input." },
      { name: "hide-label", type: { text: "boolean" }, default: "false", description: "Visually hides the label while preserving accessibility." },
      { name: "placeholder", type: { text: "string" }, default: "Type to add", description: "Placeholder displayed in the entry field." },
      {
        name: "options",
        type: { text: "string" },
        default: "[]",
        description: "JSON array or comma-separated options. Objects support `value`, `label` and additional metadata.",
      },
      {
        name: "value",
        type: { text: "string" },
        default: "[]",
        description: "JSON array or comma-separated selected values. Object metadata is preserved in change events.",
      },
      { name: "allow-custom", type: { text: "boolean" }, default: "false", description: "Allows entry of values not supplied in `options`." },
      { name: "disabled", type: { text: "boolean" }, default: "false", description: "Disables entry and chip interaction." },
      {
        name: "size",
        type: { text: '"x-small" | "small" | "medium" | "large"' },
        default: "medium",
        description: "Size scale shared by the internal input and selected chips.",
      },
      { name: "padding-block", type: { text: "string" }, description: "Overrides internal Input block padding." },
      { name: "padding-inline", type: { text: "string" }, description: "Overrides internal Input inline padding." },
      { name: "surface", type: { text: '"default" | "seamless"' }, default: "default", description: "Visual surface style. Seamless removes borders and backgrounds." },
      { name: "name", type: { text: "string" }, description: "Form field name." },
      {
        name: "item-style",
        type: { text: '"chip" | "status"' },
        default: "chip",
        description: "Use status for compact category tags and chip for a separate remove button. Tags accept a color on each option.",
      },
      { name: "placement", type: { text: '"before" | "after"' }, default: "before", description: "Place selections before the field for sequential entry or after it to keep the typing position fixed." },
      { name: "mobile-stack", type: { text: "boolean" }, default: "false", description: "Always stacks chip content and entry field." },
      { name: "breakpoint", type: { text: "number | string" }, description: "Stack the selection and text field at or below this viewport width in pixels." },
    ],
    slots: [{ name: "description", description: "Rich supporting content forwarded to the internal Input." }],
    events: [
      { name: "chip-input-query-change", description: "Composed, bubbling event dispatched while query text changes with `detail.query`." },
      {
        name: "chip-input-change",
        description:
          "Composed, bubbling event dispatched after selected chips change with `detail.action`, `detail.values`, `detail.items`, `detail.added` and `detail.removed`.",
      },
      {
        name: "input",
        description:
          "Composed, bubbling compatibility event carrying the same `detail.action`, `detail.values`, `detail.items`, `detail.added` and `detail.removed` payload as `chip-input-change`.",
      },
      {
        name: "change",
        description:
          "Composed, bubbling compatibility event carrying the same `detail.action`, `detail.values`, `detail.items`, `detail.added` and `detail.removed` payload as `chip-input-change`.",
      },
    ],
    methods: [{ name: "focus", description: "Moves focus to the internal chip entry input." }],
    cssProperties: [
      { name: "--chip-input-background", description: "Background of the composed chip entry surface." },
      { name: "--chip-input-shell-border", description: "Border applied to the composed chip entry surface." },
      { name: "--chip-input-before-max-width", description: "Maximum selected-chip area width before the entry field." },
      { name: "--chip-input-after-max-width", description: "Maximum selected-chip area width after the entry field." },
    ],
  },
};
