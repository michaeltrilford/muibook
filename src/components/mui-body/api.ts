export const muiApi = {
  "mui-body": {
    description: "Renders body text with semantic size, weight and feedback color treatments.",
    members: [
      { kind: "field", name: "trim", type: { text: "string | null" }, description: "Reflects trim. Assign null to restore normal spacing." },
      { kind: "field", name: "wrap", type: { text: "string | null" }, description: "Reflects wrap. Assign null to restore normal wrapping." },
      { kind: "field", name: "tabular", type: { text: "boolean" }, description: "Reflects tabular. Assign false to restore the font default." },
    ],
    attributes: [
      { name: "size", type: { text: '"xx-small" | "x-small" | "small" | "medium" | "large"' }, default: "medium", description: "Sets the body text size." },
      { name: "weight", type: { text: '"regular" | "medium" | "bold"' }, default: "regular", description: "Sets the body text weight." },
      { name: "variant", type: { text: '"default" | "secondary" | "info" | "positive" | "warning" | "attention"' }, default: "default", description: "Sets the semantic text color treatment." },
      { name: "trim", type: { text: '"start" | "end" | "both"' }, description: "Trim the first line to cap height, the last to the alphabetic baseline, or both. Inactive with truncate or clamp." },
      { name: "wrap", type: { text: '"balance" | "pretty"' }, description: "Balance short lines or improve paragraph breaks. Truncate takes priority." },
      { name: "tabular", type: { text: "boolean" }, default: "false", description: "Use equal-width digits for aligned or changing values when the font supports them." },
      { name: "truncate", type: { text: "boolean" }, default: "false", description: "Clamps body text to a single line with ellipsis when the available width is constrained." },
      { name: "clamp", type: { text: "number" }, description: "Limits body text to the provided number of lines. Ignored when truncate is present." },
    ],
    slots: [
      { name: "", description: "Body text content. Direct inline `mui-link` children automatically match the Body size." },
      { name: "before", description: "Leading icon or badge, automatically aligned to the text size." },
      { name: "after", description: "Trailing icon or badge, automatically aligned to the text size." },
    ],
    cssParts: [{ name: "content", description: "The internal span wrapping the default body text slot." }],
    cssProperties: [
      { name: "--body-inline-icon-offset", description: "Shared vertical alignment offset for slotted inline icons." },
      { name: "--body-inline-icon-offset-xx-small", description: "Vertical alignment offset for icons in xx-small text." },
      { name: "--body-inline-icon-offset-x-small", description: "Vertical alignment offset for icons in x-small text." },
      { name: "--body-inline-icon-offset-small", description: "Vertical alignment offset for icons in small text." },
      { name: "--body-inline-icon-offset-medium", description: "Vertical alignment offset for icons in medium text." },
      { name: "--body-inline-icon-offset-large", description: "Vertical alignment offset for icons in large text." },
    ],
  },
};
