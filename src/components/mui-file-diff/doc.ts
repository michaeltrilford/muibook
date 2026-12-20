import type { MuiDocs } from "../../types/guidelines";

export const muiDocs: MuiDocs = {
  FileDiff: {
    namedSlots: {
      description: "Use these names on items slotted inside this component.",
      list: ["icon"],
    },
    title: "File Diff",
    description: "File Diff represents a single file and its additions/deletions in a change summary.",
    hero: [""],
    figma: ["https://www.figma.com/design/l0mt1lXu97XoHJCEdnrWLp/Mui-Design-System?node-id=2914-369"],
    storybook: [""],
    github: ["https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-file-diff/index.ts"],
    website: ["https://muibook.com/file-diff"],
    guides: [""],
    usage: {
      list: [
        "Use this component to display a file and its addition/deletion counts.",
      ],
    },
    accessibility: {
      designerList: [""],
      engineerList: [""],
    },
    anatomy: { image: "", list: [] },
    variants: { items: [] },
    stories: { items: [
      { key: "file-diff", title: "File Diff", list: ["Use to show file diff summaries."] },
    ] },
    compositions: { description: "", items: [] },
    related: {
      items: [],
    },
    rules: [],
    behaviour: {
      list: [],
    },
    writing: {
      list: [],
    },
  },
};
