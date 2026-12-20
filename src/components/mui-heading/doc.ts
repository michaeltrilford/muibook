import type { MuiDocs } from '../../types/guidelines';

export const muiDocs: MuiDocs = {
  Heading: {
    title: "Heading",
    description:
      "The Heading component includes six semantic levels (H1–H6) for structured hierarchy and a display-only mode for prominent non-heading text.",

    hero: [
      "https://images.ctfassets.net/i5uwscj4pkk2/mGURbbhEBEMoMv5KlrbhD/46b2fdc16823b3750955a6bfd451e3ed/Heading_-_Home_Image.png",
    ],
    figma: [
      "https://www.figma.com/design/l0mt1lXu97XoHJCEdnrWLp/Mui-Design-System?node-id=3-1120&t=fSFYVey9aCoE5oQa-1",
    ],
    storybook: ["https://stories.muibook.com/?path=/docs/content-heading--docs"],
    github: ["https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-heading/index.ts"],
    website: ["https://muibook.com/heading"],
    guides: ["https://guides.muibook.com/heading"],

    usage: {
      list: [
        "Trim the start of a card title, balance a short headline or use tabular digits for a changing display value.",
        "Blog/Info Pages: Follow a structured, descending order to create clear sections. E.g. H1 → H2 → H3.",
        "Choose size independently of level to preserve heading order.",
        "Use only one H1 per page to establish a clear primary title and improve accessibility.",
        "Use H2–H6 to structure content logically, maintaining a clear hierarchy.",
        "Use level='none' only when Heading typography is needed for display text, such as a prominent metric or financial value, that does not introduce a section.",
      ],
    },

    accessibility: {
      designerList: [
        "Use the level property (H1–H6) to maintain correct semantic structure.",
        "Follow a logical order — don’t skip heading levels.",
        "Helps screen readers understand and navigate the page hierarchy.",
        "Do not use level='none' for content that introduces or labels a section.",
      ],
      engineerList: [
        "Use the level property (H1–H6) to maintain correct semantic structure.",
        "Follow a logical order — don’t skip heading levels.",
        "Helps screen readers understand and navigate the page hierarchy.",
        "Level none renders readable text without adding an entry to the document heading outline.",
      ],
    },

    anatomy: {
      image: "",
      list: [""],
    },

    variants: {
      items: [
        {
          key: "heading-1",
          title: "Heading 1",
          description:
            "The primary heading is typically the page's main title. It plays a crucial role in accessibility and SEO, as screen readers and search engines rely on H1s to understand page structure.",
          image:
            "https://images.ctfassets.net/i5uwscj4pkk2/4qDOWEyMtO0U40Ot9aSKNb/a3ae2d059cb9caeb26c6c65e36df71b2/heading-1.png",
        },
        {
          key: "heading-2",
          title: "Heading 2",
          description: "A secondary heading that introduces major sections within a page, following the H1.",
          image:
            "https://images.ctfassets.net/i5uwscj4pkk2/WXCjRrpLpqzGUhY8auOMv/66d0cd721db330f68547a16a63feec4f/heading-2.png",
        },
        {
          key: "heading-3",
          title: "Heading 3",
          description: "A heading is used to structure content under H2, providing additional hierarchy.",
          image:
            "https://images.ctfassets.net/i5uwscj4pkk2/146ZPfxWf50ahUf35SAMWU/ffaacafbe9f905da81850a60d00e48d7/heading-3.png",
        },
        {
          key: "heading-4",
          title: "Heading 4",
          description: "A heading for organising detailed content under H3, maintaining readability.",
          image:
            "https://images.ctfassets.net/i5uwscj4pkk2/53f9iMdJUV7DPsiZhPToiY/83141d25fb2de26bcb7c0e66a4fd14f6/heading-4.png",
        },
        {
          key: "heading-5",
          title: "Heading 5",
          description: "A heading that introduces lower-level content, often for minor divisions within H4 sections.",
          image:
            "https://images.ctfassets.net/i5uwscj4pkk2/1pocISFs6Ht66gXn4EHn59/f43d402c6cbe3dafbc06d35ef1097cad/heading-5.png",
        },
        {
          key: "heading-6",
          title: "Heading 6",
          description: "The lowest level heading, used for minimal emphasis or supplementary labeling.",
          image:
            "https://images.ctfassets.net/i5uwscj4pkk2/3CV5CHrrNrkeTkZDfhpRGA/29d6f9b6da53f4174f8c4d45aee01939/heading-6.png",
        },
      ],
    },

    stories: {
      items: [
        {
          "key": "size-1",
          "title": "Size 1",
          "description": "Renders Heading 1 using size='1'.",
          "list": [
            "Keep heading level semantic and choose size independently to match the visual hierarchy."
          ]
        },
        {
          "key": "size-2",
          "title": "Size 2",
          "description": "Renders Heading 2 using size='2'.",
          "list": [
            "Keep heading level semantic and choose size independently to match the visual hierarchy."
          ]
        },
        {
          "key": "size-3",
          "title": "Size 3",
          "description": "Renders Heading 3 using size='3'.",
          "list": [
            "Keep heading level semantic and choose size independently to match the visual hierarchy."
          ]
        },
        {
          "key": "size-4",
          "title": "Size 4",
          "description": "Renders Heading 4 using size='4'.",
          "list": [
            "Keep heading level semantic and choose size independently to match the visual hierarchy."
          ]
        },
        {
          "key": "size-5",
          "title": "Size 5",
          "description": "Renders Heading 5 using size='5'.",
          "list": [
            "Keep heading level semantic and choose size independently to match the visual hierarchy."
          ]
        },
        {
          "key": "size-6",
          "title": "Size 6",
          "description": "Renders Heading 6 using size='6'.",
          "list": [
            "Keep heading level semantic and choose size independently to match the visual hierarchy."
          ]
        },
        {
          "key": "display-only",
          "title": "Display Only",
          "description": "Applies Heading typography to prominent text without creating a semantic heading.",
          "list": [
            "Use level='none' for prominent values or display text that does not introduce a section.",
            "Use a semantic level from 1 to 6 whenever the text labels the content that follows."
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
          "description": "Use truncate for one-line heading overflow and clamp for bounded multi-line headings.",
          "list": [
            "Keep heading level semantic and choose size independently to match the visual hierarchy."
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
          key: "guru-outcomes-roadmap",
          name: "Guru Outcomes - Roadmap",
          description:
            "The Loader component in action on the roadmap page, smoothly loading the UI while masking delays and improving perceived performance.",
          image:
            "https://images.ctfassets.net/i5uwscj4pkk2/7Hebis0o1mlvvDZlQRZfzl/f0c06679ab417f2ee624b570226da77d/outcomes-roadmap.gif",
        },
        {
          key: "guru-outcomes-dashboard",
          name: "Guru Outcomes - Dashboard",
          description:
            "Use the <mui-loader> component to mask slow network or initial data load times. Combine its features to create a seamless loading experience.",
          image:
            "https://images.ctfassets.net/i5uwscj4pkk2/7fsKn4mqKGieVh2D1EdyuR/a9afa145001e13470054aa9d7004127d/outcomes-home.gif",
        },
      ],
    },

    related: {
      items: [
        {
          name: "Body",
          link: "https://guides.muibook.com/body",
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
