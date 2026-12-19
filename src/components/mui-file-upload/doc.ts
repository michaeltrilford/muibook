import type { MuiDocs } from '../../types/guidelines';

export const muiDocs: MuiDocs = {
  FileUpload: {
    title: "File Upload",
    description: "Choose files, check limits and follow each upload. Your application controls when and where files are sent.",

    hero: [
      "https://images.ctfassets.net/i5uwscj4pkk2/1rEfpEQEyCvvmkfC4qKrvb/b27ffb14d215b37bb98707c87ed2838c/FileUpload_-_Home_Image.png",
    ],
    figma: [
      "https://www.figma.com/design/l0mt1lXu97XoHJCEdnrWLp/Mui-Design-System?node-id=948-4068&t=0ytskb8cxriEmdz2-1",
    ],
    storybook: ["https://stories.muibook.com/?path=/docs/forms-file-upload--docs"],
    github: ["https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-file-upload/index.ts"],
    website: ["https://muibook.com/file-upload"],
    guides: ["https://guides.muibook.com/file-upload"],

    usage: {
      list: [
        "Use the default picker for a single file, a dropzone for batches or compact for a toolbar.",
        "Set accepted-file-types, max-file-size and max-files to explain the limits before selection. Changes apply to new selections. After removing multiple, the next valid single selection replaces the batch.",
        "Handle file-upload and file-retry with the same transfer function. Pass the original File to setFileState.",
        "Stop pending transfers on file-cancel and file-remove. Ignore callbacks from cancelled attempts.",
        "Validate files again on the server before storing them.",
      ],
    },
    accessibility: {
      designerList: ["Keep the browse action available alongside drag and drop."],
      engineerList: [
        "Tab to the picker and use Enter or Space to browse. File actions are keyboard accessible.",
        "Selection, errors and status changes are announced. Progress is available per file.",
      ],
    },
    anatomy: {
      image:
        "https://images.ctfassets.net/i5uwscj4pkk2/2sqEWKOyrgyXbePd1Y0QY1/36670de55b4f68391d073275b94b11e8/FileUpload_-_Anatomy.png",
      list: ["File picker", "Limits", "Validation messages", "Selected files", "Progress and actions"],
    },
    variants: {
      items: [
        { key: "default", title: "Default", description: "Single-line form control.", image: "" },
        { key: "dropzone", title: "Dropzone", description: "File drop area with visible limits.", image: "" },
        { key: "compact", title: "Compact", description: "Small attachment action.", image: "" },
      ],
    },
    stories: {
      items: [
        {
          key: "default",
          title: "Default",
          description: "Choose a PDF or an image. Replace or remove it to return to the original label.",
          list: ["Listen for file-upload and read detail.file. Selecting a file keeps it local."],
        },
        {
          key: "dropzone",
          title: "Dropzone",
          description: "Try sample files or drop your own. Transfers are simulated in this browser. The sample brief fails once so you can retry it.",
          list: [
            "Add up to five files across multiple selections. Invalid files are skipped individually.",
            "Use Cancel to stop one transfer or Replace to choose a different file in its place.",
          ],
        },
        {
          key: "compact",
          title: "Compact",
          description: "Attach files to a message or prompt with a small button.",
          list: ["Use preview to show local thumbnails. Other files display a file type icon."],
        },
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
          name: "Field",
          link: "https://guides.muibook.com/field",
        },
        {
          name: "Input",
          link: "https://guides.muibook.com/input",
        },
        {
          name: "Select",
          link: "https://guides.muibook.com/select",
        },
        {
          name: "Add on",
          link: "https://guides.muibook.com/add-on",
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
