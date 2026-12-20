import { card, detail, escapeText, pair, person } from "./template.js";
import cover from "../../images/compositions/twilight.jpg";
import team from "../../images/compositions/team.jpg";

const members = { "Ari Moore": "purple", "Ren Chen": "teal", "Sam Torres": "yellow" };
const categories = { "Front of house": "purple", Venue: "indigo", Production: "orange", Merchandise: "pink" };
const columns = [
  ["To do", "grey"],
  ["In progress", "blue"],
  ["Done", "green"],
];

function taskCard(task, index) {
  return `<mui-button variant="unstyled" data-task="${index}">
    ${card(
      `
      <mui-h-stack><mui-status color="${categories[task.category]}">${task.category}</mui-status></mui-h-stack>
      <mui-heading level="4" size="5">${escapeText(task.title)}</mui-heading>
      ${task.seating ? `<mui-progress progress="${task.state === 2 ? 100 : 60}"></mui-progress>` : ""}
      ${task.art ? `<mui-image crop aspect-ratio="16 / 9"><img slot="image" src="${cover}" alt="Twilight cover" /></mui-image>` : ""}
      <mui-grid col="auto 1fr auto" aligny="center" space="var(--space-300)">
        <mui-avatar size="small" label="${task.owner}" background="${members[task.owner]}"></mui-avatar>
        <mui-body size="small" variant="secondary">${task.owner}</mui-body>
        <mui-body weight="medium">${task.day} Mar</mui-body>
      </mui-grid>`,
      "small",
    )}
    </mui-button>`;
}

export default function projectBoard({ canvas, draw, show }) {
  const tasks = [
    { title: "Print door list", category: "Front of house", state: 0, owner: "Ari Moore", day: 12 },
    { title: "Mark reserved seats", category: "Venue", state: 1, owner: "Sam Torres", day: 12, seating: true },
    { title: "Test the projector", category: "Production", state: 1, owner: "Sam Torres", day: 12 },
    { title: "Approve cover artwork", category: "Venue", state: 2, owner: "Ren Chen", day: 11, art: true },
    { title: "Deliver vinyl stock", category: "Merchandise", state: 2, owner: "Ari Moore", day: 10 },
    { title: "Confirm stage times", category: "Production", state: 2, owner: "Ren Chen", day: 10 },
  ];
  let selected = 1;
  return (view) => {
    if (view === "Board") {
      const done = tasks.filter((task) => task.state === 2).length;
      draw(
        1096,
        "Tokyo production",
        "Twilight　/　Studio 04　/　12 March 2027",
        `
        <mui-grid col="auto minmax(0, 1fr) auto" aligny="center" space="var(--space-300)">
          <mui-avatar-group size="small" label="Production team">
            <mui-avatar image="${team}" label="Mei Ito"></mui-avatar>
            ${Object.keys(members)
              .map((name) => `<mui-avatar label="${name}"></mui-avatar>`)
              .join("")}
          </mui-avatar-group>
          <mui-v-stack space="var(--space-100)">
            <mui-body size="small" variant="secondary">${done} of ${tasks.length} tasks complete</mui-body>
            <mui-progress progress="${Math.round((100 * done) / tasks.length)}"></mui-progress>
          </mui-v-stack>
          <mui-button data-add="">Add task</mui-button>
        </mui-grid>
        <mui-grid col="repeat(auto-fit, minmax(min(100%, 30rem), 1fr))" space="var(--space-500)" aligny="start">
          ${columns
            .map(([name, color], state) => {
              const items = tasks.filter((task) => task.state === state);
              return `<mui-v-stack space="var(--space-400)">
              <mui-h-stack alignx="space-between" aligny="center">
                <mui-heading level="3" size="6">${name}</mui-heading>
                <mui-status color="${color}">${items.length}</mui-status>
              </mui-h-stack>
              ${items.map((task) => taskCard(task, tasks.indexOf(task))).join("")}
            </mui-v-stack>`;
            })
            .join("")}
        </mui-grid>`,
      );
      canvas.querySelectorAll("[data-task]").forEach(
        (button) =>
          (button.onclick = () => {
            selected = Number(button.dataset.task);
            show("Task");
          }),
      );
      const add = canvas.querySelector("[data-add]");
      add.onclick = () => {
        add
          .closest("mui-grid")
          .insertAdjacentHTML("afterend", `<mui-input label="Task name" maxlength="80" required></mui-input>`);
        const input = canvas.querySelector("mui-input");
        input.focus();
        add.textContent = "Save task";
        add.onclick = () => {
          const title = input.value.trim();
          if (!title) return input.focus();
          selected = tasks.length;
          tasks.push({ title, category: "Production", state: 0, owner: "Sam Torres", day: 12 });
          show("Board");
        };
      };
      return;
    }
    const task = tasks[selected];
    const [status, color] = columns[task.state];
    const complete = task.state === 2;
    draw(
      632,
      escapeText(task.title),
      `Tokyo production　/　${task.category}　/　Task ${String(selected + 1).padStart(2, "0")}`,
      `
      ${card(`
        <mui-h-stack alignx="space-between" aligny="center" wrap="wrap" space="var(--space-200)">
          ${person(task.owner, `Due ${task.day} March · 16:00 JST`, members[task.owner])}
          <mui-status color="${color}">${status}</mui-status>
        </mui-h-stack>
        ${
          task.seating
            ? `
          <mui-body>Keep the back row open for late arrivals and leave a clear aisle beside the mixing desk.</mui-body>
          <mui-rule></mui-rule>
          ${pair("Rows marked", complete ? "5 of 5" : "3 of 5")}
          <mui-progress progress="${complete ? 100 : 60}"></mui-progress>
          <mui-h-stack alignx="space-between" aligny="center" wrap="wrap" space="var(--space-200)">
            <mui-h-stack aligny="center" space="var(--space-400)">
              <mui-icon-message aria-hidden="true"></mui-icon-message>
              ${detail("Updated seating plan", "Ren Chen · 3 messages")}
            </mui-h-stack>
            <mui-link href="/inbox?view=Conversation" variant="secondary">View thread</mui-link>
          </mui-h-stack>`
            : ""
        }`)}
      <mui-button-group align="right">
        <mui-button variant="secondary">Reassign</mui-button>
        <mui-button>${complete ? "Reopen" : "Mark complete"}</mui-button>
      </mui-button-group>`,
    );
    const [reassign, toggle] = canvas.querySelectorAll("mui-button");
    reassign.onclick = () => {
      const options = Object.keys(members).map((name) => ({ value: name, label: name }));
      const select = document.createElement("mui-select");
      select.setAttribute("label", "Assignee");
      select.setAttribute("options", JSON.stringify(options));
      select.setAttribute("value", task.owner);
      reassign.parentElement.before(select);
      select.focus();
      reassign.textContent = "Save";
      reassign.onclick = () => {
        task.owner = select.value;
        show("Task");
      };
    };
    toggle.onclick = () => {
      task.state = complete ? 1 : 2;
      show("Board");
    };
  };
}
