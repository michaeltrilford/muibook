import artwork from "../../images/muitube/mui-video-dark.png";
import { card, pair, person, ticketCard } from "./template.js";
import { searchableList } from "./searchable-list.js";

export default function guestCheckIn({ canvas, draw, show }) {
  const guests = [
    { name: "Ari Moore", ticket: "TW-042", color: "purple", vinyl: true },
    { name: "Kai Watanabe", ticket: "TW-043", color: "teal", time: "18:28" },
    { name: "Mia Reyes", ticket: "TW-044", color: "yellow" },
    { name: "Theo Park", ticket: "TW-045", color: "pink", time: "18:31" },
  ];
  let guest = guests[0];
  return (view) => {
    const inside = () => 40 + guests.filter((item) => item.time).length;
    const ticketRow = (item, status) => `
      <mui-h-stack aligny="center" alignx="space-between" space="var(--space-200)">
        ${person(item.name, item.ticket, item.color)}
        <mui-status ${item.time || status === "Valid" ? 'variant="positive"' : ""}>${status}</mui-status>
      </mui-h-stack>`;
    if (view === "Guest list") {
      const list = searchableList({
        label: "Search guests or tickets",
        filters: ["All", "Waiting", "Arrived"],
        items: guests,
        compact: true,
        matches: (item, filter, query) =>
          (filter === "All" || filter === (item.time ? "Arrived" : "Waiting")) &&
          `${item.name} ${item.ticket}`.toLowerCase().includes(query),
        row: (item) => ticketRow(item, item.time ? "Arrived" : "Waiting"),
        select: (item) => {
          guest = item;
          show(item.time ? "Admitted" : "Ticket");
        },
      });
      draw(
        358,
        "Guest list",
        "Twilight　/　Studio 04　/　12 Mar",
        `
        ${card(
          `${pair("Checked in", `${inside()} of 60`)}
          <mui-progress progress="${(inside() / 60) * 100}"></mui-progress>`,
          "small",
        )}
        ${list.markup}`,
      );
      list.connect(canvas);
    } else if (view === "Ticket") {
      draw(
        358,
        "Verify ticket",
        "Studio 04　/　Door A",
        `
        <mui-image crop aspect-ratio="16 / 9"><img slot="image" src="${artwork}" alt="Twilight" /></mui-image>
        ${ticketCard(`
          ${ticketRow(guest, guest.time ? "Arrived" : "Valid")}
          <mui-rule></mui-rule>
          ${pair("Admission", "1 guest")}
          ${
            guest.vinyl
              ? `${pair("Vinyl collection", "1 copy")}
            <mui-body variant="secondary" size="small">Give the guest a collection token for the merch desk.</mui-body>`
              : ""
          }`)}
        <mui-button width="100%">${guest.time ? "View check-in" : `Check in ${guest.name.split(" ")[0]}`}</mui-button>`,
      );
      canvas.querySelector("mui-button").onclick = () => {
        guest.time ||= "18:42";
        show("Admitted");
      };
    } else {
      // Opening the example directly previews admission without changing the guest list.
      draw(
        358,
        "Checked in",
        "Studio 04　/　Door A",
        `
        ${ticketCard(`
          <mui-grid col="auto 1fr auto" aligny="center" space="var(--space-400)">
            <mui-icon-checkmark aria-hidden="true"></mui-icon-checkmark>
            <mui-body weight="medium">${guest.name}</mui-body>
            <mui-status variant="positive">Admitted</mui-status>
          </mui-grid>
          <mui-rule></mui-rule>
          ${pair("Ticket", guest.ticket)}
          ${pair("Entry time", `${guest.time || "18:42"} JST`)}
          ${pair("Guests inside", `${inside() + (guest.time ? 0 : 1)} of 60`)}`)}
        <mui-button width="100%">Next guest</mui-button>
        <mui-button variant="tertiary" width="100%">Undo check-in</mui-button>`,
      );
      const [next, undo] = canvas.querySelectorAll("mui-button");
      next.onclick = () => show("Guest list");
      undo.onclick = () => {
        delete guest.time;
        show("Ticket");
      };
    }
  };
}
