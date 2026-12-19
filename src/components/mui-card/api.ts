export const muiApi = {
  "mui-card": {
    description: "Groups related content on a default, elevated or recessed surface and coordinates spacing with its slotted card sections. Card size controls section padding; Card width comes from the parent layout or an explicit constrained style.",
    members: [
      { kind: "field", name: "concentric", type: { text: "boolean" }, description: "Reflects the concentric attribute on the outermost Card." },
      { kind: "field", name: "surface", type: { text: "string" }, description: "Reflects surface. Assign null to restore the standard card." },
      { kind: "field", name: "surfaceLevel", type: { text: "string | number" }, description: "Reflects surface-level. Assign null to restore level 100." },
    ],
    attributes: [
      {
        name: "surface",
        type: { text: '"default" | "elevated" | "recessed"' },
        default: "default",
        description: "Uses the standard bordered card, an elevated fill with a drop shadow, or a recessed fill with an inset shadow.",
      },
      {
        name: "surface-level",
        type: { text: '"50" | "100" | "200" | "300"' },
        default: "100",
        description: "Selects the surface colour step for elevated and recessed cards. Has no effect on the default surface.",
      },
      {
        name: "concentric",
        type: { text: "boolean" },
        default: "false",
        description: "Aligns nested corner centres from the inside out. Set on the outer Card of a single Card Body and Card chain. Each layer adds its padding and border to the inner radius. Large enclosing layers use 60px on every side from 768px. Square themes stay square.",
      },
      { name: "borderless", type: { text: "boolean" }, default: "false", description: "Removes the card border." },
      {
        name: "size",
        type: { text: '"none" | "small" | "medium" | "large"' },
        default: "medium",
        description: "Propagates internal padding size to direct Card Header, Body, and Footer sections. It does not control Card width.",
      },
      {
        name: "usage",
        type: { text: '"grid" | "h-stack"' },
        description: "Uses ordered rows for equal-height Cards in Grid or H Stack layouts. Card Body receives the flexible row while Header, Footer, Rule, and other composed elements remain auto-sized.",
      },
    ],
    slots: [
      { name: "", description: "Related `mui-card-header`, `mui-card-body`, and `mui-card-footer` sections." },
    ],
    cssProperties: [
      { name: "--card-radius", description: "Corner radius applied to the card surface." },
      { name: "--surface-elevated-shadow", description: "Upper edge highlight and drop shadow." },
      { name: "--surface-recessed-shadow", description: "Inset shadow and lower edge highlight." },
    ],
  },
  "mui-card-header": {
    description: "Displays heading or summary content at the top of a card.",
    attributes: [
      {
        name: "size",
        type: { text: '"none" | "small" | "medium" | "large"' },
        default: "medium",
        description: "Controls internal Card Header padding. Medium is the default, small is compact, large is spacious, and none is edge-to-edge.",
      },
    ],
    slots: [{ name: "", description: "Header content such as headings, text, or actions." }],
  },
  "mui-card-body": {
    description: "Displays the main content area of a card and adapts spacing for known layout components.",
    attributes: [
      {
        name: "size",
        type: { text: '"none" | "small" | "medium" | "large"' },
        default: "medium",
        description: "Controls internal Card Body padding, not Card width. Medium is the default, small is compact, large is spacious, and none is edge-to-edge.",
      },
    ],
    slots: [{ name: "", description: "Main card content, including layouts such as tables, slats, and accordions." }],
  },
  "mui-card-footer": {
    description: "Displays supporting actions or code content after the main card body. A contained Button Group removes the Footer's top padding while preserving its size-aware inline and bottom spacing.",
    attributes: [
      {
        name: "size",
        type: { text: '"none" | "small" | "medium" | "large"' },
        default: "medium",
        description: "Controls internal Card Footer padding. Medium is the default, small is compact, large is spacious, and none is edge-to-edge.",
      },
    ],
    slots: [{ name: "", description: "Footer actions, links, button groups, or code blocks." }],
  },
};
