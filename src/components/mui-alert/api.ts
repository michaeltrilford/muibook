export const muiApi = {
  "mui-alert": {
    description: "Surfaces task-related feedback with an intent icon, message content and optional action.",
    members: [
      { kind: "field", name: "surface", type: { text: "string" }, description: "Reflects surface. Assign null to restore the default." },
      { kind: "field", name: "startAccent", type: { text: "string" }, description: "Reflects start-accent. Assign null to restore the theme default." },
      { kind: "field", name: "layout", type: { text: "string" }, description: "Reflects layout. Assign null to restore the inline label." },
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
        name: "layout",
        type: { text: '"inline" | "stacked"' },
        default: "inline",
        description: "Places the label before the message or on its own line above it.",
      },
      {
        name: "variant",
        type: { text: '"positive" | "info" | "warning" | "attention" | "success" | "error"' },
        default: "positive",
        description: "Feedback intent. `success` normalises to `positive`; `error` normalises to `attention`.",
      },
      { name: "label", type: { text: "string" }, description: "Overrides the intent prefix label." },
      { name: "hide-label", type: { text: "boolean" }, default: "false", description: "Hides the visible intent prefix label." },
      { name: "size", type: { text: '"small" | "medium" | "large"' }, default: "medium", description: "Alert density and coordinated icon/action size." },
    ],
    slots: [
      { name: "", description: "Alert message content, including optional inline links." },
      { name: "action", description: "Optional `mui-button` or `mui-link` action aligned and sized for the alert." },
    ],
    cssProperties: [
      { name: "--alert-accent-width", description: "Width of the explicit solid or patterned strip. Defaults to 14px." },
      { name: "--feedback-start-accent-width", description: "Width of the theme pattern when start-accent is omitted. Defaults to 0px." },
      { name: "--alert-radius", description: "Alert surface corner radius." },
      { name: "--alert-padding-small", description: "Surface padding for small alerts." },
      { name: "--alert-padding-medium", description: "Surface padding for medium alerts." },
      { name: "--alert-padding-large", description: "Surface padding for large alerts." },
    ],
  },
};
