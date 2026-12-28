export const muiApi = {
  "mui-icon-add": {
    description: "Representative API for Muibook icon glyph elements.",
    attributes: [
      {
        name: "family",
        type: { text: '"sf-symbols" | "soft" | "cut" | "echo" | "fold" | "grove" | "zine" | "jal" | "ana"' },
        default: "sf-symbols",
        description: "Overrides the app family for this icon. Import the matching mui-icons/families module first. Unknown or unloaded families display SF Symbols.",
      },
      {
        name: "palette",
        type: { text: '"tonal" | "multicolour"' },
        default: "tonal",
        description: "Selects the decorative colours in Fold and Grove. The outline still inherits the icon colour.",
      },
      {
        name: "size",
        type: { text: '"xx-small" | "x-small" | "small" | "medium" | "large"' },
        default: "small",
        description: "Sets the icon footprint.",
      },
      {
        name: "color",
        type: { text: '"default" | "inverted" | string' },
        default: "default",
        description: "Sets an icon color preset or accepts any valid CSS color. Respective validation icons accept their state preset; such as 'mui-icon-check' | 'mui-icon-warning' | 'mui-icon-attention'",
      },
    ],
  },
  "mui-icon-toggle": {
    description: "Transitions between two slotted icons to communicate an active or expanded state.",
    attributes: [
      {
        name: "toggle",
        type: { text: "boolean" },
        default: "false",
        description: "Displays the end icon instead of the start icon.",
      },
      {
        name: "rotate",
        type: { text: "boolean" },
        default: "false",
        description: "Rotates the icon when switching state.",
      },
      {
        name: "morph",
        type: { text: "boolean" },
        default: "false",
        description: "Applies a transition when switching between states.",
      },
      {
        name: "size",
        type: { text: '"xx-small" | "x-small" | "small" | "medium" | "large" | "x-large" | "xx-large"' },
        default: "medium",
        description: "Sets the icon toggle footprint.",
      },
    ],
    slots: [
      { name: "start", description: "Icon displayed when the toggle is inactive." },
      { name: "end", description: "Icon displayed when the toggle is active." },
    ],
  },
};
