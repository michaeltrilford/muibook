import type { MuiDocs } from "../../types/guidelines";

export const muiDocs: MuiDocs = {
  ChipInput: {
    title: "Chip Input",
    description:
      "Chip Input lets people add and remove several values in one field. Start with compact tags for categories. Choose chips for filters or recipients when each value needs a clear remove button.",

    hero: [""],
    figma: ["https://www.figma.com/design/l0mt1lXu97XoHJCEdnrWLp/Mui-Design-System?node-id=2914-926"],
    storybook: ["https://stories.muibook.com/?path=/docs/forms-chip-input--docs"],
    github: ["https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-chip-input/index.ts"],
    website: ["https://muibook.com/chip-input"],
    guides: ["https://guides.muibook.com/chip-input"],

    usage: {
      list: [
        "Start with item-style='status' for short tags such as project topics or product categories. Set color on an option when colour helps identify the category.",
        "Use item-style='chip' for filters or recipients. The separate remove button makes it clear how to change a selection.",
        "Place tags before the input so the next entry follows the last tag. Use placement='after' for repeated searches so the typing position stays at the start.",
        "Set options to suggested values and value to the current selection. Both accept strings or objects.",
        "Use allow-custom to accept new entries alongside suggestions.",
        "Use mobile-stack to keep the field on its own line, or set breakpoint to stack at and below a viewport width in pixels.",
        "Use description for persistent guidance or slot='description' with mui-body for rich content.",
        "Listen to chip-input-change for structured payloads (action, values, items, added, removed).",
        "Listen to chip-input-query-change for async suggestion fetching.",
      ],
    },

    accessibility: {
      designerList: [""],
      engineerList: [
        "Component uses combobox/listbox semantics for discoverable keyboard and screen reader behavior.",
        "Provide a visible label, or use hide-label only when an equivalent accessible label is still present.",
      ],
    },

    anatomy: {
      image: "",
      list: [
        "Selected value: A removable tag or a chip with a separate remove button.",
        "Text Input: The typing area for entering and searching values.",
        "Suggestion List: Selectable options shown while typing.",
      ],
    },

    variants: {
      items: [
        {
          key: "default",
          title: "Default",
          description: "Neutral entry state for chip creation and selection.",
          image: "",
        },
        {
          key: "focus",
          title: "Focus",
          description: "Active typing/selection state with visible focus feedback.",
          image: "",
        },
        {
          key: "error",
          title: "Error",
          description: "Validation error state when composed with Field or variant-based input feedback.",
          image: "",
        },
        {
          key: "disabled",
          title: "Disabled",
          description: "Non-interactive state; chips remain visible and dismiss actions are disabled.",
          image: "",
        },
      ],
    },

    stories: {
      items: [
        {
          "key": "status-tags",
          "title": "Tags",
          "description": "Use tags for short labels that describe an item, such as the topics on a project.",
          "list": [
            "Start with tags before the input. Each new tag follows the last one.",
            "Try adding Web, then select a tag to remove it. Backspace in an empty field removes the last tag."
          ]
        },
        {
          "key": "default",
          "title": "Chips",
          "description": "Use chips for values people often change, such as active filters or email recipients. Each chip has its own remove button.",
          "list": [
            "Place chips after the input for repeated searches. The typing position stays put as filters change.",
            "Try adding PNG, then use the remove button on PDF."
          ]
        },
        {
          "key": "allow-custom",
          "title": "Custom tags",
          "description": "Let people create their own tags when a fixed list would leave out useful labels.",
          "list": [
            "Type a new topic and press Enter, or choose a suggestion."
          ]
        },
        {
          "key": "breakpoint-layout",
          "title": "Stacked layout",
          "description": "Give the text field its own row when the selection leaves too little room to type.",
          "list": [
            "At 900 px or narrower, Before puts the chips above the field and After puts them below it.",
            "The chips get smaller and wrap while the text field keeps its usual size."
          ]
        },
        {
          "key": "object-data",
          "title": "Labels and IDs",
          "description": "Show a readable label while keeping a stable ID for each selection.",
          "list": [
            "The Image tag uses the value img_1. The change event also includes its media type."
          ]
        },
        {
          "key": "sizes",
          "title": "Sizes",
          "description": "Compare tags and chips at each field size.",
          "list": [
            "Single rows are 28 px, 36 px, 44 px and 56 px high. Tags can wrap to another line when space is tight."
          ]
        },
        {
          "key": "disabled",
          "title": "Disabled",
          "description": "Keep existing selections visible when people cannot edit them.",
          "list": [
            "Disabled tags keep their colours and hide the remove action. The whole field dims together."
          ]
        }
      ],
    },

    compositions: {
      description: "",
      items: [],
    },

    related: {
      items: [
        { name: "Input", link: "https://guides.muibook.com/input" },
        { name: "Status", link: "https://guides.muibook.com/status" },
        { name: "Chip", link: "https://guides.muibook.com/chip" },
        { name: "Field", link: "https://guides.muibook.com/field" },
        { name: "Select", link: "https://guides.muibook.com/select" },
      ],
    },

    rules: [
      {
        heading: "",
        description: "",
        doContent: [{ description: "", image: "" }],
        dontContent: [{ description: "", image: "" }],
      },
    ],

    behaviour: { list: [""] },
    writing: { list: [""] },
  },
};
