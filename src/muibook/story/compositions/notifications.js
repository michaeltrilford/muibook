import { card, choices, detail, feedback } from "./template.js";

const topics = [
  ["Mentions", "Someone tags you in a comment."],
  ["Review requests", "A teammate asks you to review a design."],
  ["New projects", "A project is added to your workspace."],
];
const schedules = [
  ["live", "As things happen"],
  ["daily", "Daily summary"],
  ["weekly", "Weekly summary"],
];

export default function notifications({ canvas, draw, show }) {
  let saved = { topics: [true, true, false], schedule: "daily" };
  let draft = structuredClone(saved);
  return (view) => {
    const timing = {
      daily: "Your summary arrives at 9 am Melbourne time.",
      weekly: "Your summary arrives on Mondays at 9 am Melbourne time.",
      live: "You’ll receive updates as they happen.",
    };
    const delivery = () => `${timing[draft.schedule]} Security alerts always arrive immediately.`;
    const mobile = view === "Mobile";
    const panel = (content) => card(content, mobile ? "small" : "medium");
    draw(
      mobile ? 350 : 720,
      "Notifications",
      "Choose which workspace updates reach your inbox.",
      `
      ${panel(`
        <mui-heading level="3" size="4">Workspace activity</mui-heading>
        ${topics
          .map(
            ([name, subtitle], index) => `
          <mui-grid col="minmax(0, 1fr) auto" aligny="center" space="var(--space-400)">
            ${detail(name, subtitle)}
            <mui-switch label="${name}" ${draft.topics[index] ? "checked" : ""}></mui-switch>
          </mui-grid>`,
          )
          .join("<mui-rule></mui-rule>")}`)}
      ${panel(`
        <mui-heading level="3" size="4">Email schedule</mui-heading>
        ${choices("schedule", "Email schedule", schedules, draft.schedule)}
        <mui-body size="small" variant="secondary" id="delivery">${delivery()}</mui-body>`)}
      <mui-button-group align="right">
        <mui-button variant="secondary">Cancel</mui-button>
        <mui-button>Save changes</mui-button>
      </mui-button-group>`,
    );
    const update = () => {
      canvas.querySelector("#delivery").textContent = delivery();
      canvas.querySelector("[data-feedback]")?.remove();
    };
    canvas.querySelectorAll("mui-switch").forEach((control, index) => {
      control.addEventListener("change", () => {
        draft.topics[index] = control.checked;
        update();
      });
    });
    const schedule = canvas.querySelector("mui-radio-group");
    schedule.addEventListener("change", () => {
      draft.schedule = schedule.getAttribute("value");
      update();
    });
    update();
    const [cancel, save] = canvas.querySelectorAll("mui-button");
    cancel.onclick = () => {
      draft = structuredClone(saved);
      show(view);
    };
    save.onclick = () => {
      saved = structuredClone(draft);
      feedback(canvas, "Notification preferences saved for this demo.");
    };
  };
}
