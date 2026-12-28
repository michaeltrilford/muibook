import type { MuiDocs } from '../../types/guidelines';

export const muiDocs: MuiDocs = {
  Icons: {
    namedSlots: {
      description: "Use these names on items slotted inside this component.",
      list: ["start","end"],
    },
    title: "Icons",
    description:
      "Simple, symbolic visuals used to communicate meaning quickly and support recognition across an interface. Icons enhance usability when used with labels, reinforce actions, and help reduce cognitive load in dense layouts.",

    hero: [
      "https://images.ctfassets.net/i5uwscj4pkk2/4JIAdTt9tCZkaCvewnabib/a56d78d389553d207664fbe7f103d572/Icons_-_Home_Image.png",
    ],
    figma: ["https://www.figma.com/design/l0mt1lXu97XoHJCEdnrWLp/Mui-Design-System?node-id=2907-78"],
    storybook: ["https://stories.muibook.com/?path=/docs/visuals-icons--docs"],
    github: ["https://github.com/michaeltrilford/muibook/tree/main/src/components/mui-icons"],
    website: ["https://muibook.com/icons"],
    guides: ["https://guides.muibook.com/icons"],

    usage: {
      list: [
        "Use to support labels or actions, not replace them.",
        "Ideal for reinforcing meaning in buttons, menus, or navigation.",
        "Reserve mui-icon-exclamationmark for progress/timeline states where compact critical emphasis is needed.",
        "Supported glyph sizes are xx-small, x-small, small, medium and large.",
        "SF Symbols is the default. Import @muibook/components/mui-icons/families/echo alongside your usual icon imports to enable Echo.",
        "Use family=\"echo\" on a single icon or import setIconFamily from @muibook/components/mui-icons/family and call setIconFamily('echo') for the whole app.",
        "Fold and Grove default to tonal shading. Use palette=\"multicolour\" for theme colours on their decorative layers.",
        "Ensure consistency in size, style, and alignment across the product.",
        "Avoid using icons without clear meaning or universal recognition.",
      ],
    },

    accessibility: {
      designerList: [""],
      engineerList: [""],
    },

    anatomy: {
      image:
        "https://images.ctfassets.net/i5uwscj4pkk2/2f8wjsLiD2PWa8l1teXquC/e63402df34cb2b2def97c8c5bd13111d/icons-anatomy.png",
      list: [""],
    },

    variants: {
      items: [
        {
          key: "",
          title: "",
          description: "",
          image: "",
        },
      ],
    },

    stories: {
      items: [
        {
          "key": "icon-type",
          "title": "Icon families",
          "description": "Choose a family and size to preview the catalogue. Each optional family loads when selected.",
          "list": [
            "Import the family alongside your icons. Use setIconFamily from @muibook/components/mui-icons/family to change the app default."
          ]
        },
        {
          "key": "sizes",
          "title": "Sizes",
          "description": "The default size of the icon is size: small",
          "list": [
            "Match icon size to the surrounding control or text density."
          ]
        },
        {
          "key": "circle-buttons",
          "title": "Circular Icon Buttons",
          "description": "Shows a selection of icons in circular Buttons across the full Button size scale, with directional chevrons listed first.",
          "list": [
            "Let Button automatically size an icon-only child instead of setting the icon size directly.",
            "Give every icon-only Button a concise aria-label that describes its action."
          ]
        },
        {
          "key": "icon-toggle-default",
          "title": "Icon Toggle: Default",
          "description": "Switches between two icon states without additional motion.",
          "list": [
            "Use when the state change is clear from the icon shape alone."
          ]
        },
        {
          "key": "icon-toggle-morph",
          "title": "Icon Toggle: Morph",
          "description": "Morphs between icon states.",
          "list": [
            "Use for closely related states where the transition improves continuity."
          ]
        },
        {
          "key": "icon-toggle-rotate",
          "title": "Icon Toggle: Rotate",
          "description": "Rotates between icon states.",
          "list": [
            "Use for disclosure or directional state changes."
          ]
        },
        {
          "key": "color-options",
          "title": "Color Options",
          "description": "The icons have default color of var(--icon-color-default). The color can be inverted or a custom color applied.",
          "list": [
            "Sets an icon color preset or accepts any valid CSS color. Respective validation icons accept their state preset; such as 'mui-icon-check' | 'mui-icon-warning' | 'mui-icon-attention'",
            "Prefer inherited semantic colour and use custom values only for specific visual meaning."
          ]
        }
      ],
    },

    compositions: {
      description: "Showcases actual use cases, demonstrating how the component fits into real-world UI scenarios.",
      items: [
        {
          key: "ai-playground",
          name: "AI Playground (Error)",
          description:
            "Demonstrates the Muiplay AI Playground showing a floating error positioned close to the field where a prompt is required to generate a task.",
          image:
            "https://images.ctfassets.net/i5uwscj4pkk2/40RfRPVAN9dvWO7UFuIiUC/52de3cffd69a5bcc2e457f8de03bb9cf/Play-Alert-Composition.png",
        },
        {
          key: "wallet",
          name: "Wallet",
          description:
            "This example shows a wallet view featuring a digital card, transaction and statement tabs. It demonstrates how foundational components like tabs, slats, and buttons can be composed to create flexible, real-world layouts.",
          image:
            "https://images.ctfassets.net/i5uwscj4pkk2/6RoGBcahh63o16PAcEsgyX/36f5c8d9bf0e8754a574955b32ee6eda/Tab_Bar_-_Composition.png",
        },
        {
          key: "theme-switch",
          name: "Theme Switch",
          description:
            "This example from the Muibook Docs website demonstrates a switch component used to toggle the interface between light and dark modes.",
          image:
            "https://images.ctfassets.net/i5uwscj4pkk2/19NvfLGnzRI4MebRSU2aMH/d6ffcca7dffb6c7b843cafc83b812d90/SwitchTheme-Composition.png",
        },
      ],
    },

    related: {
      items: [
        {
          name: "Link",
          link: "https://guides.muibook.com/link",
        },
        {
          name: "Button",
          link: "https://guides.muibook.com/button",
        },
        {
          name: "Input",
          link: "https://guides.muibook.com/input",
        },
        {
          name: "Add on",
          link: "https://guides.muibook.com/add-on",
        },
        {
          name: "Slat",
          link: "https://guides.muibook.com/slat",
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
