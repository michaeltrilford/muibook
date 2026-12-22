export const muiApi = {
  "mui-reveal": {
    description:
      "Reveals slotted content beside a trigger, with a choice of fade, slide or curved fan.",
    attributes: [
      {
        name: "variant",
        type: { text: '"fade" | "slide" | "fan"' },
        default: "fade",
        description:
          "Choose a quiet fade, a short slide, or a curved stack of items.",
      },
      {
        name: "stacked",
        type: { text: "boolean" },
        default: "false",
        description: "Fold up to eight equally sized choices over the trigger. The first stays in front across all three variants. Slotted buttons use a solid, borderless pocketed surface while folded.",
      },
      {
        name: "trigger-gap",
        type: { text: "number" },
        description: "Distance in pixels from the trigger to the first open item. Defaults to the gap between items. Set triggerGap to null to restore the default.",
      },
      {
        name: "placement",
        type: { text: '"up" | "down" | "left" | "right"' },
        default: "up",
        description: "Direction from the trigger. The first item is closest.",
      },
      {
        name: "activation",
        type: { text: '"click" | "hover" | "manual"' },
        default: "click",
        description:
          "Toggle on click, open on hover or focus, or let the host application open the disclosure.",
      },
      {
        name: "open",
        type: { text: "boolean" },
        default: "false",
        description: "Expose the contents. Reflects the open property.",
      },
      {
        name: "close-on-select",
        type: { text: "boolean" },
        default: "false",
        description:
          "Close and return focus to the trigger after an item click unless reveal-select is cancelled.",
      },
    ],
    slots: [
      {
        name: "trigger",
        description: "One focusable button with a visible or accessible name.",
      },
      {
        name: "content",
        description:
          "One panel or multiple direct children, ordered from the trigger outwards.",
      },
    ],
    events: [
      {
        name: "reveal-toggle",
        description:
          "Bubbles when visibility changes. detail.open is the new state.",
      },
      {
        name: "reveal-select",
        description:
          "A content child was clicked. detail.item is the slotted element and detail.index its zero-based position. Cancel to keep the reveal open.",
      },
    ],
  },
};
