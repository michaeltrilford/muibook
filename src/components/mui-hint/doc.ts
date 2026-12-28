import type { MuiDocs } from "../../types/guidelines";

export const muiDocs: MuiDocs = {
  Hint: {
    namedSlots: {
      description: "Use these names on items slotted inside this component.",
      list: ["trigger"],
    },
    title: "Hint",
    description: "Hint provides a trigger + floating tooltip pattern for contextual help.",
    hero: [""],
    figma: ["https://www.figma.com/design/l0mt1lXu97XoHJCEdnrWLp/Mui-Design-System?node-id=2914-791"],
    storybook: ["https://stories.muibook.com/?path=/docs/forms-hint--docs"],
    github: ["https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-hint/index.ts"],
    website: ["https://muibook.com/hint"],
    guides: ["https://guides.muibook.com/hint"],
    usage: {
      list: [
        "Use for short contextual help that appears on hover or focus.",
        "Slot the trigger UI into slot='trigger' (icon, badge, text, or custom content).",
        "When the trigger is already focusable, such as a button or link, focus remains on that control.",
        "When the trigger is plain content, Hint adds fallback keyboard focus so the tooltip can still be discovered.",
        "Use finish='glass' for short labels over a canvas or floating toolbar.",
        "Set placement to top, bottom, left, or right to control tooltip position.",
        "Delay is intentional by default: hint open is clamped to 250-2000ms (default 500ms) to prevent instant pop.",
        "Use delay and initial-delay to tune open timing when needed.",
        "Use disable-on-touch when the hint is a desktop-only enhancement and touch users already have enough visible or accessible context.",
      ],
    },
    accessibility: {
      designerList: [
        "Keep hint copy short and supportive. It should clarify an action, not carry the only critical instruction.",
        "For familiar icon controls on touch surfaces, prefer visible labels, accessible names, or surrounding context over persistent tooltip behavior.",
      ],
      engineerList: [
        "Ensure the trigger has a clear accessible name, especially for icon-only controls.",
        "When Hint wraps a focusable control, focus stays on that control and the hint supplements the label rather than replacing it.",
        "Use disable-on-touch for desktop-only affordances so coarse-pointer and no-hover devices do not retain awkward tooltip states.",
      ],
    },
    anatomy: { image: "", list: ["Trigger slot", "Tooltip content", "Placement behavior"] },
    variants: { items: [{ key: "", title: "", description: "", image: "" }] },
    stories: {
      items: [
        {
          "key": "default",
          "title": "Default",
          "description": "Shows the standard Hint treatment.",
          "list": [
            "Use Hint for brief contextual assistance that does not need to remain visible."
          ]
        },
        {
          key: "glass",
          title: "Glass",
          description: "Hover over the puzzle icon or focus it with the keyboard to see the glass label.",
          list: [
            "The label uses the light or dark glass colours of its trigger. The trigger keeps its own appearance.",
            "Omit finish for the standard Hint surface.",
          ],
        },
        {
          "key": "placements",
          "title": "Placements",
          "description": "Demonstrates placements with Hint.",
          "list": [
            "Use Hint for brief contextual assistance that does not need to remain visible."
          ]
        },
        {
          "key": "delay",
          "title": "Delay",
          "description": "Demonstrates delay with Hint.",
          "list": [
            "Use Hint for brief contextual assistance that does not need to remain visible."
          ]
        },
        {
          key: "disable-on-touch",
          title: "Disable On Touch",
          description: "Disables hint behaviour on coarse pointer devices.",
          list: [
            "Use this when the hint is a desktop enhancement and the trigger already communicates its action.",
            "This avoids persistent tooltip states on touch devices, while preserving hover and keyboard hint behaviour on desktop.",
          ],
        },
        {
          key: "sizes",
          title: "Trigger Sizing",
          description: "Shows how Hint's size attribute automatically scales unsized slotted trigger icons and badges.",
          list: [
            "Use size='x-small' | 'small' | 'medium' | 'large' to match surrounding typography and form scale.",
            "Unsized slotted trigger icons and badges automatically receive corresponding sizes from the Hint container.",
          ],
        },
      ],
    },

    compositions: { description: "", items: [] },
    related: {
      items: [
        { name: "Body", link: "https://guides.muibook.com/body" },
        { name: "Form Message", link: "https://guides.muibook.com/field" },
      ],
    },
    rules: [{ heading: "", description: "", doContent: [{ description: "", image: "" }], dontContent: [{ description: "", image: "" }] }],
    behaviour: { list: [""] },
    writing: { list: [""] },
  },
};
