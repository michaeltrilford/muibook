export const muiApi = {
  "mui-heading": {
    description: "Renders heading typography with an independently configurable visual size and semantic level.",
    members: [
      { kind: "field", name: "trim", type: { text: "string | null" }, description: "Reflects trim. Assign null to restore normal spacing." },
      { kind: "field", name: "wrap", type: { text: "string | null" }, description: "Reflects wrap. Assign null to restore normal wrapping." },
      { kind: "field", name: "tabular", type: { text: "boolean" }, description: "Reflects tabular. Assign false to restore the font default." },
    ],
    attributes: [
      { name: "size", type: { text: "1 | 2 | 3 | 4 | 5 | 6" }, default: "1", description: "Sets the visual heading size." },
      { name: "level", type: { text: '1 | 2 | 3 | 4 | 5 | 6 | "none"' }, description: "Sets the semantic heading level; defaults to the selected visual size. Use none for display typography that must not enter the document heading outline." },
      { name: "trim", type: { text: '"start" | "end" | "both"' }, description: "Trim the first line to cap height, the last to the alphabetic baseline, or both. Inactive with truncate or clamp." },
      { name: "wrap", type: { text: '"balance" | "pretty"' }, description: "Balance short lines or improve paragraph breaks. Truncate takes priority." },
      { name: "tabular", type: { text: "boolean" }, default: "false", description: "Use equal-width digits for aligned or changing values when the font supports them." },
      { name: "truncate", type: { text: "boolean" }, default: "false", description: "Clamps heading text to a single line with ellipsis when the available width is constrained." },
      { name: "clamp", type: { text: "number" }, description: "Limits heading text to the provided number of lines. Ignored when truncate is present." },
    ],
    slots: [{ name: "", description: "Heading text content." }],
    cssProperties: [
      { name: "--heading-font-family", description: "Font family applied to heading text." },
      { name: "--heading-font-weight", description: "Font weight applied to heading text." },
      { name: "--heading-text-color", description: "Color applied to heading text." },
      { name: "--heading-line-clamp", description: "Resolved number of visible lines used by the clamp attribute." },
    ],
  },
};
