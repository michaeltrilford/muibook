import type { MuiDocs } from '../../types/guidelines';

export const muiDocs: MuiDocs = {
  Rule: {
    title: "Rule",
    description: "A styling rule that visually separates or divides page elements.",

    hero: [
      "https://images.ctfassets.net/i5uwscj4pkk2/1MLQoDYuXhKOBDZQRZtBH7/6cd51d6b04fb62f1e04b0383c38d4cce/Rule_-_Home_Image.png",
    ],
    figma: ["https://www.figma.com/design/l0mt1lXu97XoHJCEdnrWLp/Mui-Design-System?node-id=2914-1176"],
    storybook: ["https://stories.muibook.com/?path=/docs/layout-rule--docs"],
    github: ["https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-rule/index.ts"],
    website: ["https://muibook.com/rule"],
    guides: ["https://guides.muibook.com/rule"],

    usage: {
      list: [
        "Use horizontal rules to separate sections or create visual breaks in flows.",
        "Use vertical rules to divide elements within a row or dense layout.",
        "Use pattern='dashed' for perforations on tickets or receipts and pattern='dotted' for a lighter divider.",
        "Use weight='thin' or weight='thick' for common divider thicknesses.",
        "Use custom CSS values for weight when a composition needs a specific thickness.",
        "Align with spacing and layout conventions to maintain visual rhythm.",
        "Avoid using as decoration—rules should support clarity and structure.",
      ],
    },

    accessibility: {
      designerList: [""],
      engineerList: [""],
    },

    anatomy: {
      image: "",
      list: [""],
    },

    variants: {
      items: [
        {
          key: "solid",
          title: "Solid",
          description: "A continuous line for standard section breaks.",
          image: "",
        },
        {
          key: "dashed",
          title: "Dashed",
          description: "Short strokes for perforations or detachable sections.",
          image: "",
        },
        {
          key: "dotted",
          title: "Dotted",
          description: "Round dots for subtle separation between related items.",
          image: "",
        },
      ],
    },

    stories: {
      items: [
        {
          "key": "horizontal",
          "title": "Horizontal",
          "description": "Separates vertically stacked regions.",
          "list": [
            "Use Rule to separate related regions without creating unnecessary visual hierarchy."
          ]
        },
        {
          "key": "vertical",
          "title": "Vertical",
          "description": "Separates horizontally arranged regions.",
          "list": [
            "Use Rule to separate related regions without creating unnecessary visual hierarchy."
          ]
        },
        {
          "key": "patterns",
          "title": "Patterns",
          "description": "Compare solid, dashed and dotted rules in both directions.",
          "list": [
            "Omit pattern for a solid line.",
            "Use a dashed rule to suggest a perforation on a boarding pass or receipt.",
            "Increase the weight to make individual dots more visible."
          ]
        },
        {
          "key": "horizontal-custom-weight",
          "title": "Horizontal: Custom Weight",
          "description": "Customises horizontal separator thickness.",
          "list": [
            "Use Rule to separate related regions without creating unnecessary visual hierarchy."
          ]
        },
        {
          "key": "vertical-custom-weight",
          "title": "Vertical: Custom Weight",
          "description": "Customises vertical separator thickness.",
          "list": [
            "Use Rule to separate related regions without creating unnecessary visual hierarchy."
          ]
        },
        {
          "key": "weight-thin-and-thick",
          "title": "Weight: Thin and Thick",
          "description": "Compares semantic Rule weight options.",
          "list": [
            "Use Rule to separate related regions without creating unnecessary visual hierarchy."
          ]
        }
      ],
    },

    compositions: {
      description: "",
      items: [
        {
          key: "",
          name: "",
          description: "",
          image: "",
        },
      ],
    },

    related: {
      items: [
        {
          name: "",
          link: "",
        },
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

    behaviour: {
      list: [""],
    },

    writing: {
      list: [""],
    },
  },
};
