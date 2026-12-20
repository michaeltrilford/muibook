export const muiApi = {
  "mui-form-section": {
    description: "Groups related form controls in a labelled fieldset with optional header and footer content.",
    members: [
      { kind: "field", name: "surface", type: { text: "string" }, description: "Reflects surface. Assign null to restore the default." },
      { kind: "field", name: "surfaceLevel", type: { text: "string | number" }, description: "Reflects surface-level. Assign null to restore level 100." },
    ],
    attributes: [
      { name: "surface", type: { text: '"default" | "elevated" | "recessed"' }, default: "default", description: "Use an elevated section for a standalone group or recessed 50 for related fields inside a card." },
      { name: "surface-level", type: { text: '"50" | "100" | "200" | "300"' }, default: "100", description: "Selects the fill for elevated or recessed sections. Shadow strength stays the same." },
      { name: "heading", type: { text: "string" }, description: "Section legend text rendered in the default heading row." },
      { name: "heading-level", type: { text: "1 | 2 | 3 | 4 | 5 | 6" }, default: "4", description: "Semantic heading level used by the default heading row." },
      { name: "disabled", type: { text: "boolean" }, default: "false", description: "Disables the underlying fieldset and its form controls." },
      { name: "borderless", type: { text: "boolean" }, default: "false", description: "Removes the fieldset border when used inside another surface." },
    ],
    slots: [
      { name: "", description: "Primary form controls or grouped section content." },
      { name: "header", description: "Custom heading content that replaces the default visual heading row." },
      { name: "footer", description: "Actions or supporting footer content, typically a `mui-form-section-footer`." },
    ],
  },
};
