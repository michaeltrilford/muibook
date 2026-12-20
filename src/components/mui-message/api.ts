export const muiApi = {
  "mui-message": {
    description:
      "Presents a persistent page-level notification with an intent icon, heading, and slotted supporting body content. Use Form Message for form guidance and Body with an info icon for lightweight inline notes.",
    members: [
      { kind: "field", name: "surface", type: { text: "string" }, description: "Reflects surface. Assign null to restore the default." },
      { kind: "field", name: "startAccent", type: { text: "string" }, description: "Reflects start-accent. Assign null to restore the theme default." },
    ],
    attributes: [
      { name: "surface", type: { text: '"default" | "elevated"' }, default: "default", description: "Elevation adds a shadow and preserves the variant colour, border, icon and accent." },
      {
        name: "start-accent",
        type: { text: '"none" | "solid" | "pattern"' },
        default: "none",
        description: "Optional leading strip before the icon. Omit to follow the theme, or set none to suppress a theme pattern. The variant determines the pattern and ink.",
      },
      {
        name: "heading",
        type: { text: "string" },
        default: "Heading...",
        description: "Sets the concise message title. Do not put full body copy here; supporting content belongs in the default slot.",
      },
      { name: "icon", type: { text: "string" }, description: "Overrides the default variant icon with a `mui-icon-*` tag name." },
      {
        name: "variant",
        type: { text: '"neutral" | "positive" | "info" | "warning" | "attention"' },
        default: "neutral",
        description:
          "Sets the page-level intent style and default icon. Reserve positive, warning, and attention for meaningful status or severity, not routine inline emphasis.",
      },
      {
        name: "size",
        type: { text: '"small" | "medium" | "large"' },
        default: "large",
        description: "Controls the message density and typography scale.",
      },
    ],
    slots: [
      {
        name: "",
        description:
          "Required supporting content below the heading. Use `mui-body`, `mui-list`, `mui-link`, or related content; avoid leaving the slot empty.",
      },
    ],
    cssProperties: [
      { name: "--message-accent-width", description: "Width of the explicit solid or patterned strip. Defaults to 14px." },
      { name: "--feedback-start-accent-width", description: "Width of the theme pattern when start-accent is omitted. Defaults to 0px." },
      { name: "--message-padding", description: "Controls the message inset spacing." },
      { name: "--message-gap-horizontal", description: "Controls horizontal spacing between icon and content." },
      { name: "--message-gap-vertical", description: "Controls vertical spacing between stacked content rows." },
      { name: "--message-radius", description: "Controls the message corner radius." },
    ],
  },
};
