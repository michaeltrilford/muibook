import type { MuiDocs } from "../../types/guidelines";

export const muiDocs: MuiDocs = {
  Combobox: {
    title: "Combobox",
    description: "Browse a list or type to narrow it down. Choose one value to close the list, or keep it open to select several.",
    usage: {
      list: [
        "Use Select for a short list of single choices. Choose Combobox when people need to search or compare options.",
        "Use a short label for the selected value. Add descriptions or columns when people need more context to choose.",
        "Use multiple for removable tags. Choose item-style='chip' for a separate remove button.",
        "Use Chip Input when people should be able to create new values.",
      ],
    },
    accessibility: {
      engineerList: [
        "Give the field a label. Keep it visible unless an equivalent label is present nearby.",
        "Use the arrow keys to browse, Enter to select and Escape to discard a search. Tab leaves the field.",
        "In multiple selection, press Backspace in the empty input to remove the last choice.",
        "Each table row is one option. Include the label column and keep cells free of links or other controls.",
      ],
    },
    stories: {
      items: [
        {
          key: "simple",
          title: "Simple options",
          description: "Use a short list of names when each choice is clear on its own.",
          list: ["Type fin to find Finance. In the multiple field, choose a checked team again to remove it."],
        },
        {
          key: "rich",
          title: "Rich options",
          description: "Show a role and location to help people find the right reviewer. Only the name appears in the field.",
          list: ["Search for Auckland to compare two reviewers, or search by role."],
        },
        {
          key: "gst",
          title: "GST table",
          description: "Compare codes, tax types and rates in aligned columns. Select a whole row to keep just the tax type in the field.",
          list: ["Try GST02 or 15%. The codes and rates are illustrative sample data."],
        },
      ],
    },
    related: {
      items: [
        { name: "Select", link: "https://muibook.com/select" },
        { name: "Chip Input", link: "https://muibook.com/chip-input" },
      ],
    },
  },
};
