import type { MuiDocs } from "../../types/guidelines";

export const muiDocs: MuiDocs = {
  "Search Input": {
    namedSlots: {
      description: "Use these names on items slotted inside this component.",
      list: ["description","action","after"],
    },
    title: "Search Input",
    description:
      "A composed search control for filtering local views, revealing into toolbar space when paired with adjacent controls.",

    hero: [""],
    figma: ["https://www.figma.com/design/l0mt1lXu97XoHJCEdnrWLp/Mui-Design-System?node-id=2914-915"],
    storybook: [""],
    github: ["https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-search-input/index.ts"],
    website: ["https://muibook.com/search-input"],
    guides: ["https://guides.muibook.com/search-input"],

    usage: {
      list: [
        "Use description for persistent guidance or slot='description' with mui-body for rich content; both forward to the internal Input.",
        "Use for filtering a nearby view, list, table, or navigation surface.",
        "Use the action slot only when the default compact search button needs to be replaced.",
        "Use the after slot for adjacent controls that should yield to search when the user activates it.",
        "Use open only when the after slot is populated and application state should control whether search replaces that content.",
        "Use autofocus when the search input should receive focus as soon as it is shown.",
      ],
    },

    accessibility: {
      designerList: ["Keep the search action visually distinct when search is collapsed."],
      engineerList: [
        "Provide a label when the visible context does not make the search scope clear.",
        "The search trigger and cancel action are keyboard focusable controls.",
        "Escape closes the revealed search state and returns focus to the search trigger.",
      ],
    },

    anatomy: {
      image: "",
      list: [
        "Search action: Compact icon button shown when after-slot content is present; replaceable with slot='action'.",
        "Input: Search field with leading search icon.",
        "Cancel: Matches the input size and returns to populated after-slot content.",
        "After: Optional slotted content hidden during search reveal.",
      ],
    },

    variants: {
      items: [
        {
          key: "default",
          title: "Default",
          description: "Search input without slotted trailing content. It stays visible and does not render a meaningful cancel state.",
          image: "",
        },
        {
          key: "after",
          title: "After Slot",
          description: "Compact search action beside slotted content, revealing the search row on activation.",
          image: "",
        },
      ],
    },

    stories: {
      items: [
        {
          "key": "default",
          "title": "Default",
          "description": "Shows the standard Search Input treatment.",
          "list": [
            "Use Search Input for query-driven filtering and keep result state owned by the parent composition."
          ]
        },
        {
          "key": "sizes",
          "title": "Sizes",
          "description": "Compares the supported Search Input size scale.",
          "list": [
            "Search Input supports x-small, small, medium, and large.",
            "Use the same size as adjacent actions and controls so the composed row remains aligned."
          ]
        },
        {
          "key": "after-slot-tabs",
          "title": "After Slot: Tabs",
          "description": "Demonstrates after slot: tabs with Search Input.",
          "list": [
            "Use Search Input for query-driven filtering and keep result state owned by the parent composition."
          ]
        },
        {
          "key": "after-slot-custom-width",
          "title": "After Slot: Custom Width",
          "description": "Demonstrates after slot: custom width with Search Input.",
          "list": [
            "Use Search Input for query-driven filtering and keep result state owned by the parent composition."
          ]
        },
        {
          "key": "controlled-open",
          "title": "Controlled Open",
          "description": "Demonstrates controlled open with Search Input.",
          "list": [
            "Use Search Input for query-driven filtering and keep result state owned by the parent composition."
          ]
        }
      ],
    },

    related: {
      items: [
        { name: "Input", link: "https://guides.muibook.com/input" },
        { name: "Button", link: "https://guides.muibook.com/button" },
        { name: "Tab Bar", link: "https://guides.muibook.com/tabs" },
      ],
    },
  },
};
