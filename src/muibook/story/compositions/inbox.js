import { card, escapeText, person } from "./template.js";
import { searchableList } from "./searchable-list.js";

export default function inbox({ canvas, draw, show }) {
  const conversations = [
    {
      name: "Ren Chen",
      color: "purple",
      title: "Updated seating plan",
      time: "14:32",
      unread: true,
      starred: true,
      messages: [
        [
          "Ren Chen",
          "teal",
          "14:18",
          "The new plan leaves a clear aisle by the mixing desk. Can we keep the back row open for late arrivals?",
        ],
        ["Sam Torres", "yellow", "14:24", "Yes, I’ll mark those seats before sound check."],
        ["Ren Chen", "teal", "14:32", "Thanks. I’ve shared the final plan with the door team."],
      ],
    },
    {
      name: "Sam Torres",
      color: "teal",
      title: "Sound check moved to 16:00",
      time: "13:05",
      unread: true,
      messages: [
        ["Sam Torres", "teal", "13:05", "Studio 04 is ready earlier. Can you join us at 16:00 for sound check?"],
      ],
    },
    {
      name: "Ari Moore",
      color: "yellow",
      title: "Collecting the vinyl edition",
      time: "11:42",
      starred: true,
      messages: [["Ari Moore", "yellow", "11:42", "Where should I collect my record after the listening session?"]],
    },
    {
      name: "Mei Ito",
      color: "pink",
      title: "Poster proofs for the entrance",
      time: "Yesterday",
      messages: [
        ["Mei Ito", "pink", "Yesterday", "The entrance posters are ready for review. Can we send them to print?"],
      ],
    },
  ];
  let conversation = conversations[0];
  return (view) => {
    if (view === "Conversations") {
      const list = searchableList({
        label: "Search messages",
        filters: ["All messages", "Unread", "Starred"],
        items: conversations,
        matches: (item, filter, query) =>
          (filter === "All messages" || item[filter.toLowerCase()]) &&
          `${item.name} ${item.title}`.toLowerCase().includes(query),
        row: (item) => `
          <mui-h-stack alignx="space-between" aligny="center" wrap="wrap" space="var(--space-200)">
            ${person(item.name, item.title, item.color)}
            <mui-h-stack aligny="center" space="var(--space-400)">
              ${item.unread ? '<mui-status variant="info">Unread</mui-status>' : ""}
              <mui-body weight="medium" tabular>${item.time}</mui-body>
            </mui-h-stack>
          </mui-h-stack>`,
        select: (item) => {
          conversation = item;
          show("Conversation");
        },
      });
      draw(744, "Inbox", "Studio 04　/　Tokyo listening session", list.markup);
      list.connect(canvas);
      return;
    }
    conversation.unread = false;
    draw(
      724,
      conversation.title,
      "Studio 04　/　Production　/　11 March 2027",
      `
      ${card(
        conversation.messages
          .map(
            ([name, color, time, message]) => `
        <mui-grid col="auto 1fr auto" aligny="center" space="var(--space-400)">
          <mui-avatar size="small" label="${name}" background="${color}"></mui-avatar>
          <mui-body weight="medium">${name}</mui-body>
          <mui-body weight="medium" tabular>${time}</mui-body>
        </mui-grid>
        <mui-chat-message variant="ghost"><mui-body>${escapeText(message)}</mui-body></mui-chat-message>`,
          )
          .join("<mui-rule></mui-rule>"),
      )}
      <mui-textarea rows="4" label="Reply" placeholder="Write a reply to the team..."></mui-textarea>
      <mui-h-stack alignx="flex-end"><mui-button>Send reply</mui-button></mui-h-stack>`,
    );
    const input = canvas.querySelector("mui-textarea");
    canvas.querySelector("mui-button").onclick = () => {
      const text = input.value.trim();
      if (!text) return input.focus();
      conversation.messages.push(["You", "purple", "Now", text]);
      conversation.time = "Now";
      show("Conversation", false);
      canvas.querySelector("mui-textarea").focus();
    };
  };
}
