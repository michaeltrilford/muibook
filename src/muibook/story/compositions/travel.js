import sapphire from "../../images/compositions/sapphire.jpg";
import alliance from "../../images/alliance/sapphire.svg";
import ana from "../../images/compositions/ana.png";
import { card, detail, ticketCard } from "./template.js";

const flights = [
  {
    airline: "Japan Airlines",
    code: "JL 774",
    departs: "08:10",
    arrives: "16:20",
    boarding: "07:30",
    duration: "10h 10m · Direct",
    fare: "A$820",
  },
  {
    airline: "ANA",
    code: "NH 880",
    departs: "09:30",
    arrives: "20:00",
    boarding: "08:50",
    duration: "12h 30m · 1 stop",
    fare: "A$745",
  },
];
const milestone = (icon, when, what) => `
  <mui-h-stack space="var(--space-400)" aligny="center">
    <mui-icon-${icon} aria-hidden="true"></mui-icon-${icon}>
    ${detail(when, what)}
  </mui-h-stack>`;

export default function travel({ canvas, draw, show }) {
  let departure = "2027-03-10";
  let flight = flights[0];
  return (view) => {
    const day = (offset, year = false) => {
      const date = new Date(departure + "T12:00:00Z");
      date.setUTCDate(date.getUTCDate() + offset);
      return date.toLocaleDateString("en-AU", {
        day: "numeric",
        month: "short",
        year: year ? "numeric" : undefined,
        timeZone: "UTC",
      });
    };
    if (view === "Pacific Air") {
      draw(692, null, null, pacificAir());
    } else if (view === "Flight search") {
      draw(
        884,
        "Find a flight",
        "One way　/　1 adult　/　Economy",
        `
        ${card(`
          <mui-grid col="repeat(auto-fit, minmax(min(100%, 32rem), 1fr))" aligny="center" space="var(--space-500)">
            <mui-h-stack aligny="center" alignx="space-between" space="var(--space-200)">
              ${detail("Melbourne · MEL", "Australia")}
              <mui-icon-right-arrow aria-hidden="true"></mui-icon-right-arrow>
              ${detail("Tokyo · NRT", "Japan")}
            </mui-h-stack>
            <mui-grid col="minmax(0, 1fr) auto" aligny="end" space="var(--space-400)">
              <mui-date-picker label="Departure" value="${departure}"></mui-date-picker>
              <mui-button>Search</mui-button>
            </mui-grid>
          </mui-grid>`)}
        <mui-heading size="3" level="3" aria-live="polite">Available flights</mui-heading>
        ${flights
          .map((item, i) =>
            card(
              `
          <mui-h-stack aligny="center" alignx="space-between" space="var(--space-300)" wrap="wrap">
            <mui-h-stack space="var(--space-400)" aligny="center">
              ${i ? `<mui-grid col="4rem"><mui-image aspect-ratio="523 / 300"><img slot="image" src="${ana}" alt="" /></mui-image></mui-grid>` : '<mui-status color="red">JAL</mui-status>'}
              ${detail(item.airline, item.duration)}
            </mui-h-stack>
            <mui-body weight="medium" tabular>${item.departs} – ${item.arrives}</mui-body>
            <mui-button variant="secondary" aria-label="Select ${item.airline} for ${item.fare}">${item.fare}</mui-button>
          </mui-h-stack>`,
              "small",
            ),
          )
          .join("")}`,
      );
      const [search, ...fares] = canvas.querySelectorAll("mui-button");
      const picker = canvas.querySelector("mui-date-picker");
      const results = canvas.querySelector('[aria-live="polite"]');
      picker.addEventListener("change", (event) => {
        const value = event.detail?.value;
        if (value) departure = value.slice(0, 10);
        for (const button of [search, ...fares]) button.toggleAttribute("disabled", !value);
        results.textContent = value ? `Available flights · ${day(0)}` : "Choose a departure date";
      });
      search.onclick = () => {
        results.textContent = `2 flights · ${day(0, true)}`;
        fares[0].focus();
      };
      fares.forEach((button, i) => {
        button.onclick = () => {
          flight = flights[i];
          show("Itinerary");
        };
      });
    } else if (view === "Itinerary") {
      draw(
        928,
        "Tokyo",
        `${day(0)} – ${day(4, true)}　/　All times local`,
        `
        <mui-grid col="repeat(auto-fit, minmax(min(100%, 37rem), 1fr))" space="var(--space-500)" aligny="start">
          ${card(`
            <mui-heading level="3" size="3">Your itinerary</mui-heading>
            ${milestone("right-arrow", `${day(0)} · ${flight.departs}`, `Melbourne to Tokyo Narita · ${flight.code}`)}
            ${milestone("home", `${day(0)} · ${flight === flights[0] ? "18:30" : "22:00"}`, "Check in at Studio Hotel, Shibuya")}
            ${milestone("music-quarter-note", `${day(2)} · 19:00`, "Twilight · Studio 04")}
            ${milestone("left-arrow", `${day(4)} · 18:00`, "Tokyo Narita to Melbourne · JL 773")}
            <mui-button width="100%">View boarding pass</mui-button>`)}
          <mui-v-stack space="var(--space-400)">
            <mui-smart-card variant="plain" partner="${alliance}" type="Sapphire" number="1234" bg-image="${sapphire}"></mui-smart-card>
            ${detail("JAL Mileage Bank", "Sapphire · Membership ending in 1234")}
          </mui-v-stack>
        </mui-grid>`,
      );
      canvas.querySelector("mui-button").onclick = () => show("Boarding pass");
    } else {
      draw(
        358,
        "Boarding pass",
        `${flight.airline}　/　${flight.code}　/　${day(0, true)}`,
        `
        ${ticketCard(`
          <mui-h-stack alignx="space-between" aligny="center">
            <mui-body weight="medium">Ari Moore</mui-body><mui-status variant="positive">Checked in</mui-status>
          </mui-h-stack>
          <mui-rule></mui-rule>
          <mui-h-stack alignx="space-between" aligny="center">
            <mui-heading size="2" level="none">MEL</mui-heading>
            <mui-icon-right-arrow aria-label="to"></mui-icon-right-arrow>
            <mui-heading size="2" level="none">NRT</mui-heading>
          </mui-h-stack>
          <mui-h-stack alignx="space-between"><mui-body>Melbourne</mui-body><mui-body>Tokyo Narita</mui-body></mui-h-stack>
          <mui-h-stack alignx="space-between"><mui-body tabular>${flight.departs}</mui-body><mui-body tabular>${flight.arrives}</mui-body></mui-h-stack>
          <mui-rule></mui-rule>
          <mui-grid col="repeat(3, 1fr)">${detail(flight.boarding, "Boarding")}${detail("12", "Gate")}${detail("21A", "Seat")}</mui-grid>
          <mui-rule></mui-rule>
          <mui-h-stack alignx="space-between"><mui-body>Group 3</mui-body><mui-body weight="medium">Economy</mui-body></mui-h-stack>
          <mui-body size="small" variant="secondary">Sample pass · Not valid for travel</mui-body>`)}
        <mui-button width="100%">View trip</mui-button>`,
      );
      canvas.querySelector("mui-button").onclick = () => show("Itinerary");
    }
  };
}

// Standalone sample, independent of the selected itinerary and fare.
// https://www.figma.com/design/l0mt1lXu97XoHJCEdnrWLp/Mui-Design-System?node-id=4367-298
function pacificAir() {
  const theme = [
    "--surface-elevated-100:#f6f5ef",
    "--card-radius:var(--radius-000)",
    "--heading-text-color:#151725",
    "--text-color:#151725",
    "--text-color-info:#3553dc",
    "--border-color:#8c95b5",
    "--heading-font-size-100:min(11vw, var(--font-size-800))",
    "--heading-line-height-100:1.1",
    "--heading-font-size-400:min(4.5vw, var(--font-size-400))",
    "--text-font-size-l:min(7vw, var(--font-size-600))",
    "--text-line-height-l:1",
  ].join(";");
  const label = (text) => `<mui-body size="x-small" weight="bold">${text}</mui-body>`;
  const heading = (text, size) => `<mui-heading level="2" size="${size}">${text}</mui-heading>`;
  const field = (key, value) =>
    `<mui-v-stack width="auto" height="auto" space="var(--space-100)">${label(key)}${heading(value, 4)}</mui-v-stack>`;
  const row = (content) =>
    `<mui-h-stack alignx="space-between" aligny="center" space="var(--space-200)" width="100%" height="auto" wrap>${content}</mui-h-stack>`;
  return /*html*/ `
    <mui-card borderless size="medium" style="${theme}">
      <mui-card-body>
        <mui-v-stack alignx="stretch" space="var(--space-400)" width="auto" height="auto">
          ${row(heading("Pacific Air", 3) + label("BOARDING PASS / 041"))}
          <mui-image aspect-ratio="2 / 1" fit="cover">
            <img slot="image" src="/images/pacific-air.webp" alt="A ground crew member watching a plane on the tarmac" />
          </mui-image>
          ${row(heading("MEL", 1) + '<mui-body size="large" variant="info">✈︎</mui-body>' + heading("HND", 1))}
          <mui-rule direction="horizontal" weight="thick" pattern="dashed"></mui-rule>
          ${row(field("FLIGHT", "PA 041") + field("GATE", "B12") + field("BOARDING", "18:45") + field("SEAT", "03A"))}
        </mui-v-stack>
      </mui-card-body>
    </mui-card>`;
}
