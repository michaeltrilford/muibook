import { card, detail, feedback } from "./template.js";

const slots = [
  ["09:00", "9:00 am", "9:30 am"],
  ["10:30", "10:30 am", "11:00 am"],
  ["11:00", "11:00 am", "11:30 am"],
  ["13:30", "1:30 pm", "2:00 pm"],
  ["15:00", "3:00 pm", "3:30 pm"],
];

// Tabular digits align the minutes. The two-digit hour column aligns the colons.
function timeOption([value, label]) {
  const [hour, minutes] = label.split(":");
  return `<mui-radio value="${value}" aria-label="${label}">
    <mui-grid col="2ch max-content" alignx="end">
      <mui-body size="small" tabular>${hour}</mui-body>
      <mui-body size="small" tabular>:${minutes}</mui-body>
    </mui-grid>
  </mui-radio>`;
}

export default function appointments({ canvas, draw }) {
  return () => {
    draw(
      824,
      "Book a design review",
      "Choose a time for a 30-minute video call with the design team.",
      `
      <mui-grid col="repeat(auto-fit, minmax(min(100%, 38rem), 1fr))" space="var(--space-500)" aligny="start">
        ${card(`
          <mui-heading level="3" size="4">Select a date</mui-heading>
          <mui-calendar value="2026-12-24"></mui-calendar>`)}
        ${card(`
          <mui-heading level="3" size="4" id="day">Thursday, 24 December</mui-heading>
          <mui-body size="small" variant="secondary" id="zone">Melbourne time (AEDT)</mui-body>
          <mui-radio-group name="time" label="Available times" hide-label value="10:30">
            ${slots.map(timeOption).join("")}
          </mui-radio-group>
          <mui-rule></mui-rule>
          <mui-body size="small" variant="secondary">A calendar invitation will include the video link.</mui-body>`)}
      </mui-grid>
      <mui-h-stack alignx="space-between" aligny="center" wrap="wrap" space="var(--space-400)">
        <mui-v-stack id="summary">${detail("24 December 2026", "10:30 am – 11:00 am AEDT")}</mui-v-stack>
        <mui-button>Confirm booking</mui-button>
      </mui-h-stack>`,
    );
    const calendar = canvas.querySelector("mui-calendar");
    const times = canvas.querySelector("mui-radio-group");
    const button = canvas.querySelector("mui-button");
    const update = () => {
      const date = new Date(calendar.value + "T12:00:00Z");
      const zone = new Intl.DateTimeFormat("en-AU", { timeZone: "Australia/Melbourne", timeZoneName: "short" })
        .formatToParts(date)
        .find((part) => part.type === "timeZoneName").value;
      const display = (options) =>
        date.toLocaleDateString("en-AU", { timeZone: "UTC", day: "numeric", month: "long", ...options });
      const [, start, end] = slots.find(([value]) => value === times.getAttribute("value"));
      canvas.querySelector("#day").textContent = display({ weekday: "long" });
      canvas.querySelector("#zone").textContent = `Melbourne time (${zone})`;
      canvas.querySelector("#summary").innerHTML = detail(display({ year: "numeric" }), `${start} – ${end} ${zone}`);
      canvas.querySelector("[data-feedback]")?.remove();
      button.removeAttribute("disabled");
    };
    calendar.addEventListener("change", update);
    times.addEventListener("change", update);
    button.onclick = () => {
      feedback(canvas, "Review confirmed for this demo. No invitation was sent.");
      button.setAttribute("disabled", "");
    };
    update();
  };
}
