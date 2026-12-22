import type { MuiDocs } from "../../types/guidelines";

export const muiDocs: MuiDocs = {
  Reveal: {
    title: "Reveal",
    description:
      "Keep secondary choices close to a button. Open a panel quietly or fan out a small collection of individual controls.",
    github: [
      "https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-reveal/index.ts",
    ],
    website: ["https://muibook.com/reveal"],
    usage: {
      list: [
        "Place one button in the trigger slot. Use a single content slot for a whole panel or repeat the slot for separate choices.",
        "Put the newest or most useful choice first. The fan curves over the first eight positions. Choose a placement with room for the expanded content.",
        "Adjust trigger-gap to move the entire open group. Use --reveal-gap for spacing between items.",
        "For a stack, use an empty, labelled trigger and equally sized items. Set --reveal-stack-inset to half the trigger depth to centre the folded items.",
        "Slot mui-button directly into content. When stacked and closed, Reveal hides the finish, border and ring. Opening restores each button’s chosen appearance.",
        "Keep selection, ranking and dragging in the application. A drag can close the reveal by setting open to false.",
        "Use Accordion for details that move surrounding content and Dropdown for menu navigation.",
      ],
    },
    accessibility: {
      designerList: [
        "Give the trigger an accessible name and offer a click or tap alternative to hover.",
      ],
      engineerList: [
        "Use a native button or mui-button for the trigger and keep the content in logical tab order.",
        "Tab reaches the open controls. Escape closes the reveal and returns focus. Motion follows the reduced motion preference.",
      ],
    },
    stories: {
      items: [
        {
          key: "fade",
          title: "Fade",
          description: "Reveal a single panel beside a button.",
          list: [
            "Use a single content child to keep related controls together.",
          ],
        },
        {
          key: "slide",
          title: "Slide",
          description: "Show a short row of actions.",
          list: ["Use a horizontal placement when vertical space is limited."],
        },
        {
          key: "fan",
          title: "Fan",
          description:
            "Hover, focus or tap to expand the collection. Pick an item to change the trigger.",
          list: [
            "Each button is a separate content child. The application decides what a selection does.",
          ],
        },
      ],
    },
  },
};
