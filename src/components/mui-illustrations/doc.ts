import type { MuiDocs } from "../../types/guidelines";

export const muiDocs: MuiDocs = {
  Illustrations: {
    title: "Illustrations",
    description:
      "Large-format decorative visuals used to support empty states, onboarding moments, and explanatory content without competing with the primary interface.",

    hero: [""],
    figma: ["https://www.figma.com/design/l0mt1lXu97XoHJCEdnrWLp/Mui-Design-System?node-id=2907-90"],
    storybook: ["https://stories.muibook.com/?path=/docs/visuals-illustrations--docs"],
    github: ["https://github.com/michaeltrilford/muibook/tree/main/src/components/mui-illustrations"],
    website: ["https://muibook.com/illustrations"],
    guides: ["https://guides.muibook.com/illustrations"],

    usage: {
      list: [
        "Use illustrations to add tone and clarity to empty states, helper panels, and onboarding screens.",
        "Prefer one illustration per message area so the visual supports the content instead of competing with it.",
        "Use color='default' for light contexts and color='inverted' when the illustration needs to sit on dark surfaces.",
        "Use a custom CSS color only when the illustration needs to inherit a specific product accent.",
        "Keep illustration sizing consistent within the same product area.",
        "Keep motion optional: use once for an entry moment and loop only when subtle ambient movement supports the experience.",
      ],
    },

    accessibility: {
      designerList: [""],
      engineerList: [
        "Treat illustrations as decorative unless they communicate unique meaning that is not already present in adjacent text.",
      ],
    },

    anatomy: {
      image: "",
      list: [""],
    },

    variants: {
      items: [
        {
          key: "trash",
          title: "Trash",
          description: "An empty bin for deleted items.",
          image: "",
        },
        {
          key: "empty-inbox",
          title: "Empty Inbox",
          description: "An inbox with no messages.",
          image: "",
        },
        {
          key: "no-results",
          title: "No Results",
          description: "A search with no matching items.",
          image: "",
        },
        {
          key: "empty-folder",
          title: "Empty Folder",
          description: "A folder with no files.",
          image: "",
        },
        {
          key: "no-notifications",
          title: "No Notifications",
          description: "A quiet bell for an empty notification list.",
          image: "",
        },
        {
          key: "offline",
          title: "Offline",
          description: "A disconnected cloud for unavailable online content or paused syncing.",
          image: "",
        },
        {
          key: "no-favourites",
          title: "No Favourites",
          description: "A heart for an empty list of favourites or saved items.",
          image: "",
        },
        {
          key: "empty-document",
          title: "Empty Document",
          description: "A blank page for a new document or a draft without content.",
          image: "",
        },
        {
          key: "mail",
          title: "Mail",
          description: "Email, invitations and verification links.",
          image: "",
        },
        {
          key: "sent",
          title: "Sent",
          description: "Sent messages and submitted requests.",
          image: "",
        },
        {
          key: "chat",
          title: "Chat",
          description: "Conversations, comments and support.",
          image: "",
        },
        {
          key: "saved",
          title: "Saved",
          description: "Bookmarks and reading lists.",
          image: "",
        },
        {
          key: "photo",
          title: "Photo",
          description: "Photo libraries and image uploads.",
          image: "",
        },
        {
          key: "camera",
          title: "Camera",
          description: "Photo capture and camera access.",
          image: "",
        },
        {
          key: "team",
          title: "Team",
          description: "Teams, shared workspaces and contact lists.",
          image: "",
        },
        {
          key: "profile",
          title: "Profile",
          description: "Personal details and account setup.",
          image: "",
        },
        {
          key: "locked",
          title: "Locked",
          description: "Private content and restricted access.",
          image: "",
        },
        {
          key: "key",
          title: "Key",
          description: "Sign-in, permissions and password recovery.",
          image: "",
        },
        {
          key: "shopping-bag",
          title: "Shopping Bag",
          description: "Purchases and shopping lists.",
          image: "",
        },
        {
          key: "cart",
          title: "Cart",
          description: "Shopping carts and checkout.",
          image: "",
        },
        {
          key: "gift",
          title: "Gift",
          description: "Gifts, promotions and rewards.",
          image: "",
        },
        {
          key: "pending",
          title: "Pending",
          description: "Queued work and pending approvals.",
          image: "",
        },
        {
          key: "warning",
          title: "Warning",
          description: "Issues that need attention.",
          image: "",
        },
        {
          key: "success",
          title: "Success",
          description: "Completed tasks and confirmations.",
          image: "",
        },
        {
          key: "home",
          title: "Home",
          description: "Home screens and personal spaces.",
          image: "",
        },
        {
          key: "map",
          title: "Map",
          description: "Routes and places to explore.",
          image: "",
        },
        {
          key: "location",
          title: "Location",
          description: "Current position and location access.",
          image: "",
        },
        {
          key: "globe",
          title: "Globe",
          description: "Languages, regions and worldwide availability.",
          image: "",
        },
        {
          key: "calendar",
          title: "Calendar",
          description: "Upcoming events and appointments.",
          image: "",
        },
        {
          key: "timer",
          title: "Timer",
          description: "Countdowns and timed activities.",
          image: "",
        },
        {
          key: "flag",
          title: "Flag",
          description: "Milestones and flagged items.",
          image: "",
        },
        {
          key: "tasks",
          title: "Tasks",
          description: "Checklists and completed tasks.",
          image: "",
        },
        {
          key: "archive",
          title: "Archive",
          description: "Stored records and archived items.",
          image: "",
        },
        {
          key: "cloud",
          title: "Cloud",
          description: "Cloud storage and backups.",
          image: "",
        },
        {
          key: "download",
          title: "Download",
          description: "Files ready to download.",
          image: "",
        },
        {
          key: "upload",
          title: "Upload",
          description: "Adding or transferring files.",
          image: "",
        },
        {
          key: "headphones",
          title: "Headphones",
          description: "Audio libraries and listening sessions.",
          image: "",
        },
        {
          key: "movie",
          title: "Movie",
          description: "Videos and film projects.",
          image: "",
        },
        {
          key: "microphone",
          title: "Microphone",
          description: "Voice recordings and microphone access.",
          image: "",
        },
        {
          key: "games",
          title: "Games",
          description: "Game libraries and play sessions.",
          image: "",
        },
        {
          key: "payment-card",
          title: "Payment Card",
          description: "Payment methods and billing details.",
          image: "",
        },
        {
          key: "price-tag",
          title: "Price Tag",
          description: "Prices, offers and discounts.",
          image: "",
        },
        {
          key: "barcode",
          title: "Barcode",
          description: "Membership cards and product scanning.",
          image: "",
        },
        {
          key: "qr-code",
          title: "QR Code",
          description: "Scan prompts and digital passes. This illustration is decorative.",
          image: "",
        },
        {
          key: "chart",
          title: "Chart",
          description: "Reports and activity summaries.",
          image: "",
        },
        {
          key: "trend",
          title: "Trend",
          description: "Growth and changes over time.",
          image: "",
        },
        {
          key: "star",
          title: "Star",
          description: "Ratings and achievements.",
          image: "",
        },
        {
          key: "bolt",
          title: "Bolt",
          description: "Energy, streaks and boosts.",
          image: "",
        },
        {
          key: "no-data",
          title: "No Data",
          description: "An empty database for reports without records.",
          image: "",
        },
        {
          key: "no-activity",
          title: "No Activity",
          description: "A flat pulse for quiet activity feeds.",
          image: "",
        },
        {
          key: "no-connections",
          title: "No Connections",
          description: "Separate nodes for an empty network.",
          image: "",
        },
        {
          key: "empty-box",
          title: "Empty Box",
          description: "An open box for empty collections.",
          image: "",
        },
        {
          key: "error",
          title: "Error",
          description: "A failed action or an unexpected problem.",
          image: "",
        },
        {
          key: "page-not-found",
          title: "Page Not Found",
          description: "A missing page or unavailable resource.",
          image: "",
        },
        {
          key: "connection-lost",
          title: "Connection Lost",
          description: "A loose plug for an interrupted connection.",
          image: "",
        },
        {
          key: "broken-link",
          title: "Broken Link",
          description: "A broken reference or expired link.",
          image: "",
        },
        {
          key: "verified",
          title: "Verified",
          description: "Verified accounts and trusted identities.",
          image: "",
        },
        {
          key: "access-denied",
          title: "Access Denied",
          description: "Restricted content or insufficient permissions.",
          image: "",
        },
        {
          key: "privacy",
          title: "Privacy",
          description: "Visibility and privacy controls.",
          image: "",
        },
        {
          key: "fingerprint",
          title: "Fingerprint",
          description: "Biometric sign-in and identity checks.",
          image: "",
        },
        {
          key: "notes",
          title: "Notes",
          description: "Personal notes and drafts.",
          image: "",
        },
        {
          key: "projects",
          title: "Projects",
          description: "Project boards and workspaces.",
          image: "",
        },
        {
          key: "reminder",
          title: "Reminder",
          description: "Scheduled alerts and follow-ups.",
          image: "",
        },
        {
          key: "clipboard",
          title: "Clipboard",
          description: "Checklists and review queues.",
          image: "",
        },
        {
          key: "generate",
          title: "Generate",
          description: "AI generation and new suggestions.",
          image: "",
        },
        {
          key: "thinking",
          title: "Thinking",
          description: "Responses in progress and brainstorming.",
          image: "",
        },
        {
          key: "magic",
          title: "Magic",
          description: "Creative tools and automatic enhancements.",
          image: "",
        },
        {
          key: "assistant",
          title: "Assistant",
          description: "Automated help and chat assistants.",
          image: "",
        },
        {
          key: "wallet",
          title: "Wallet",
          description: "Balances and saved payment methods.",
          image: "",
        },
        {
          key: "savings",
          title: "Savings",
          description: "Savings goals and deposits.",
          image: "",
        },
        {
          key: "transactions",
          title: "Transactions",
          description: "Money transfers and account activity.",
          image: "",
        },
        {
          key: "receipt",
          title: "Receipt",
          description: "Invoices, receipts and order details.",
          image: "",
        },
        {
          key: "boarding-pass",
          title: "Boarding Pass",
          description: "Flight details and check-in.",
          image: "",
        },
        {
          key: "luggage",
          title: "Luggage",
          description: "Baggage and packing lists.",
          image: "",
        },
        {
          key: "passport",
          title: "Passport",
          description: "Travel documents and identity checks.",
          image: "",
        },
        {
          key: "flight",
          title: "Flight",
          description: "Flight bookings and departures.",
          image: "",
        },
        {
          key: "trophy",
          title: "Trophy",
          description: "Competition winners and milestones.",
          image: "",
        },
        {
          key: "confetti",
          title: "Confetti",
          description: "Celebrations and special announcements.",
          image: "",
        },
        {
          key: "medal",
          title: "Medal",
          description: "Achievements and earned badges.",
          image: "",
        },
        {
          key: "crown",
          title: "Crown",
          description: "Premium plans and member privileges.",
          image: "",
        },
        {
          key: "book",
          title: "Book",
          description: "Reading lists and reference material.",
          image: "",
        },
        {
          key: "graduation",
          title: "Graduation",
          description: "Course completion and qualifications.",
          image: "",
        },
        {
          key: "idea",
          title: "Idea",
          description: "Tips and inspiration.",
          image: "",
        },
        {
          key: "pencil",
          title: "Pencil",
          description: "Writing and editing.",
          image: "",
        },
        {
          key: "sun",
          title: "Sun",
          description: "Daytime and clear conditions.",
          image: "",
        },
        {
          key: "moon",
          title: "Moon",
          description: "Night mode and rest.",
          image: "",
        },
        {
          key: "rain",
          title: "Rain",
          description: "Rain forecasts and wet conditions.",
          image: "",
        },
        {
          key: "leaf",
          title: "Leaf",
          description: "Growth and sustainability.",
          image: "",
        },
        {
          key: "support",
          title: "Support",
          description: "Customer support and live assistance.",
          image: "",
        },
        {
          key: "feedback",
          title: "Feedback",
          description: "Ratings and customer feedback.",
          image: "",
        },
        {
          key: "help",
          title: "Help",
          description: "Questions and help topics.",
          image: "",
        },
        {
          key: "announcement",
          title: "Announcement",
          description: "News and service updates.",
          image: "",
        },
        {
          key: "parcel",
          title: "Parcel",
          description: "Orders and packaged goods.",
          image: "",
        },
        {
          key: "delivery",
          title: "Delivery",
          description: "Delivery status and shipping.",
          image: "",
        },
        {
          key: "store",
          title: "Store",
          description: "Retail locations and merchant profiles.",
          image: "",
        },
        {
          key: "returns",
          title: "Returns",
          description: "Product returns and exchanges.",
          image: "",
        },
      ],
    },

    stories: {
      items: [
        {
          "key": "default",
          "title": "Default",
          "description": "Browse all illustrations or choose a group to compare default and inverted colours.",
          "list": [
            "Import from @muibook/components/mui-illustrations and use the named illustration tag directly.",
            "Use the default palette for standard light surfaces."
          ]
        },
        {
          "key": "sizes",
          "title": "Sizes",
          "description": "Compares the supported Illustration size scale.",
          "list": [
            "Use one illustration size consistently within the same surface or flow."
          ]
        },
        {
          "key": "motion",
          "title": "Motion",
          "description": "Compares static, one-shot, and looping particle treatments.",
          "list": [
            "Use motion='once' when particles should reveal and settle as the illustration enters.",
            "Use motion='loop' sparingly for subtle ambient movement; the illustration subject remains stable.",
            "Use play(), pause(), and restart() when application state needs to control playback.",
            "Particle animation is disabled when the user requests reduced motion."
          ]
        },
        {
          "key": "custom-color",
          "title": "Custom Color",
          "description": "Applies a custom illustration accent.",
          "list": [
            "Pass a direct CSS color when the illustration needs to align to a product accent or special state."
          ]
        },
        {
          "key": "empty-state",
          "title": "Empty State",
          "description": "Composes Illustration with empty-state content and an action.",
          "list": [
            "Pair illustrations with a heading, supporting body copy, and a single clear action."
          ]
        }
      ],
    },

    compositions: {
      description: "Illustrations are typically paired with heading, body copy, and one primary action.",
      items: [
        {
          key: "empty-state",
          name: "Empty State",
          description: "A compact empty-state composition using an illustration to anchor the message.",
          image: "",
        },
      ],
    },

    related: {
      items: [
        { name: "Icons", link: "https://guides.muibook.com/icons" },
        { name: "Message", link: "https://guides.muibook.com/message" },
        { name: "Card", link: "https://guides.muibook.com/card" },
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
      list: [
        "Motion is opt-in and defaults to none.",
        "Once plays a staggered particle reveal, while loop provides slow ambient particle movement.",
        "Reduced-motion preferences leave all particles visible without animation."
      ],
    },

    writing: {
      list: [""],
    },
  },
};
