import type { MuiDocs } from '../../types/guidelines';

export const muiDocs: MuiDocs = {
  Body: {
    namedSlots: {
      description: "Use these names on items slotted inside this component.",
      list: ["before","after"],
    },
    title: "Body",
    description:
      "Use the Body component for clear and readable paragraph text across the UI. It’s ideal for longer-form content such as descriptions, explanations, or supporting information. Variant styles are also available for status messages and other contextual needs.",
    hero: [
      "https://images.ctfassets.net/i5uwscj4pkk2/GGmtyOnGHBMGMrvkPTWSL/2c6ff12702d76c1393b2315b19728aa3/Body_-_Home_Image.png",
    ],
    figma: ["https://www.figma.com/design/l0mt1lXu97XoHJCEdnrWLp/Mui-Design-System?node-id=3-892&t=fSFYVey9aCoE5oQa-1"],
    storybook: ["https://stories.muibook.com/?path=/docs/content-body--docs"],
    github: ["https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-body/index.ts"],
    website: ["https://muibook.com/body"],
    guides: ["https://guides.muibook.com/body"],

    usage: {
      list: [
        "Try pretty wrapping for prose and tabular digits for aligned amounts. Keep normal spacing for long copy and icon rows.",
        "Use for supporting content or descriptions.",
        "Use states like Default, Info, Success, Warning and Error to align with feedback or messaging contexts.",
        "Match the body size to the layout’s overall design and readability.",
        "Adjust the size by selecting x-small, small, medium or large.",
        "Use before/after slots to compose inline icons, badges, or helper UI with body text.",
        "Direct mui-link children automatically match the Body size so inline prose keeps one typography scale.",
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
          key: "default",
          title: "Default",
          description:
            "Standard body text with x-small, small, medium and large for tailored readability. In addition to the size, font weight of regular and bold is available.",
          image:
            "https://images.ctfassets.net/i5uwscj4pkk2/2NAalFsBAkeBz69hO093eb/b9390132c50df11749aaa47dafdb2b93/default.png",
        },
        {
          key: "secondary",
          title: "Secondary",
          description:
            "Secondary text is visually lighter, providing subtle contrast to standard body text. It supports the full Body size and weight range for hierarchy and supporting content.",
          image:
            "",
        },
        {
          key: "info",
          title: "Info",
          description:
            "Provides lightweight informational guidance in body text using a less impactful visual state. Pair with an info icon in the before slot when the copy needs inline context without the weight of a Message or Alert.",
          image:
            "",
        },
        {
          key: "positive",
          title: "Positive",
          description:
            "Indicates positive feedback with the option of x-small, small, medium and large for tailored readability. In addition to the size, font weight of regular and bold is available.",
          image:
            "https://images.ctfassets.net/i5uwscj4pkk2/8RChklU9yHSY7PTJH0JLD/c72f630006f2be4e7f1d850d7510c92f/success.png",
        },
        {
          key: "warning",
          title: "Warning",
          description:
            "Highlights warning messages with the option of x-small, small, medium, and large for tailored readability. In addition to the size, font weight of regular and bold is available.",
          image:
            "https://images.ctfassets.net/i5uwscj4pkk2/2UJaVEXU2fbKPi3L7afjt/e82b06ef54e92cf2d6f6e984d8a27079/warning.png",
        },
        {
          key: "attention",
          title: "Attention",
          description:
            "Highlights content requiring attention with the option of x-small, small, medium, and large for tailored readability. In addition to the size, font weight of regular and bold is available.",
          image:
            "https://images.ctfassets.net/i5uwscj4pkk2/egb4l4ubM0A6T44xAxDgz/5d94fa59f0069b689da537710650e22b/error.png",
        },
      ],
    },

    stories: {
      items: [
        {
          "key": "default",
          "title": "Default",
          "description": "Renders standard body copy using the default text treatment.",
          "list": [
            "Choose size and variant from the surrounding content hierarchy rather than using Body for decorative emphasis."
          ]
        },
        {
          "key": "sizes",
          "title": "Sizes",
          "description": "Compares the supported Body size scale.",
          "list": [
            "Choose size and variant from the surrounding content hierarchy rather than using Body for decorative emphasis."
          ]
        },
        {
          "key": "inline-links",
          "title": "Inline Links",
          "description": "Keeps direct inline Links aligned with the surrounding Body size.",
          "list": [
            "Place mui-link directly inside Body when a phrase in the prose needs navigation.",
            "Body automatically applies its size to direct Link children, so a repeated Link size is not required.",
            "Author normal prose whitespace before and after an inline Link; Body does not add Link margins. Keep punctuation outside when it is not part of the linked phrase."
          ]
        },
        {
          "key": "variants",
          "title": "Variants",
          "description": "Communicates secondary, informational, positive, warning, and attention intent.",
          "list": [
            "Choose size and variant from the surrounding content hierarchy rather than using Body for decorative emphasis."
          ]
        },
        {
          "key": "before-and-after-slots",
          "title": "Before and After Slots",
          "description": "Compose icons and inline helpers without part-selector styling.",
          "list": [
            "Choose size and variant from the surrounding content hierarchy rather than using Body for decorative emphasis."
          ]
        },
        {
          "key": "before-and-after-wrapping",
          "title": "Before and After Wrapping",
          "description": "Before/after slots stay aligned when body text wraps to multiple lines.",
          "list": [
            "Choose size and variant from the surrounding content hierarchy rather than using Body for decorative emphasis."
          ]
        },
        {
          "key": "trim",
          "title": "Vertical trim",
          "description": "Control the space above the first line and below the last.",
          "list": [
            "Use start for a title at the top of a card, end for a final label, or both for a standalone metric.",
            "Keep normal spacing for paragraphs and tightly clipped layouts. Check accents and descenders in translated text.",
            "Truncate and clamp suspend trimming. Browsers without text-box keep the original spacing."
          ]
        },
        {
          "key": "wrap",
          "title": "Line wrapping",
          "description": "Compare natural, balanced and pretty line breaks at different widths.",
          "list": [
            "Balance short titles or captions when lines should look even. Avoid it for long paragraphs.",
            "Pretty helps avoid a short final line in prose. Keep normal wrapping for single lines and fixed breaks.",
            "Results depend on the browser. Truncate keeps one line."
          ]
        },
        {
          "key": "tabular",
          "title": "Tabular numbers",
          "description": "Compare changing digits without shifting the surrounding text.",
          "list": [
            "Use for timers, live values and aligned columns. Leave dates and numbers in prose in the font default.",
            "Only digits gain equal widths. The font may already use tabular digits or lack the feature."
          ]
        },
        {
          "key": "overflow",
          "title": "Overflow",
          "description": "Use truncate for one-line overflow and clamp for bounded multi-line copy.",
          "list": [
            "Choose size and variant from the surrounding content hierarchy rather than using Body for decorative emphasis."
          ]
        }
      ],
    },

    compositions: {
      description: "Showcases actual use cases, demonstrating how the component fits into real-world UI scenarios.",
      items: [
        {
          key: "muibook-resource",
          name: "Muibook Resource",
          description:
            "The Muibook documentation site uses MUI components to compose its layout, including headings, text, lists, buttons, icons, and image components.",
          image:
            "https://images.ctfassets.net/i5uwscj4pkk2/3LVvuYDZWRnMhxNy6GMLNd/c5074a05eacb2c22c50ea172b3567c48/Muibook-List-Composition.png",
        },
        {
          key: "outcomes-roadmap-dashboard",
          name: "Outcomes Roadmap Dashboard",
          description:
            "Example of the responsive component in the Outcomes Roadmap Dashboard, demonstrating layout, title, and padding adjustments across breakpoints.",
          image:
            "https://images.ctfassets.net/i5uwscj4pkk2/3FsXandRr1Z9BAKv33twxT/b0d0e4a8b6237bf7d38660111bceb8ab/responsive-composition.gif",
        },
        {
          key: "outcome-based-roadmap",
          name: "Outcome-Based Roadmap",
          description:
            "Example of an Outcome-Based Roadmap page showing objectives organised into Upcoming, Doing, and Finished columns. Progress bars indicate the completion status of each task, providing a clear view of overall progress.",
          image:
            "https://images.ctfassets.net/i5uwscj4pkk2/3w5htPtfEz7QMCH9alVcwf/de35725fb4542b891bd695b900195291/Outcomes-Progress-Composition.png",
        },
      ],
    },

    related: {
      items: [
        {
          name: "Heading",
          link: "https://guides.muibook.com/heading",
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
