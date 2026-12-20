import { card, detail, pair } from "./template.js";

const metrics = [
  {
    label: "Requests",
    value: "24,000",
    change: "+12%",
    trend: "positive",
    values: [14000, 15000, 14800, 16100, 17500, 17800, 19500, 19800, 20500, 20400, 21700, 21500, 22400, 22600, 24000],
  },
  {
    label: "Response time",
    value: "184 ms",
    change: "−8%",
    trend: "negative",
    values: [222, 211, 208, 210, 201, 205, 197, 202, 195, 196, 192, 191, 185, 189, 184],
  },
  {
    label: "Availability",
    value: "99.98%",
    change: "Stable",
    trend: "neutral",
    values: [99.99, 100, 99.99, 99.98, 99.97, 99.99, 99.98, 99.96, 99.97, 99.98, 99.99, 99.99, 100, 99.99, 99.98],
  },
];

export default function developerConsole({ canvas, draw, show }) {
  const keys = [
    { name: "Door scanner", scope: "Guest check-in", suffix: "4821", active: true },
    { name: "Merch desk", scope: "Orders · read only", suffix: "0174", active: false },
  ];
  let delivered = false;
  return (view) => {
    if (view === "Webhook event") {
      draw(
        728,
        "Webhook delivery",
        "Sandbox　/　ticket.checked_in　/　evt_0842",
        `
        ${card(`
          <mui-h-stack alignx="space-between" aligny="center" wrap="wrap">
            <mui-body weight="medium">Door scanner</mui-body>
            ${delivered ? '<mui-status variant="positive">200 · Delivered</mui-status>' : '<mui-status variant="warning">503 · Retry scheduled</mui-status>'}
          </mui-h-stack>
          ${pair("Endpoint", "https://studio.example/events")}
          ${pair("Last attempt", `12 Mar 2027 · ${delivered ? "18:43" : "18:42"} JST`)}
          <mui-rule></mui-rule>
          <mui-heading level="3" size="4">Payload</mui-heading>
          <mui-code scrollable>{ "event": "ticket.checked_in", "ticket": "TW-042" }</mui-code>
          <mui-body variant="secondary" size="small">${delivered ? "The sandbox received the event." : "The endpoint was unavailable. The next attempt is scheduled for 18:47 JST."}</mui-body>`)}
        <mui-button-group align="right">
          <mui-button variant="secondary">Back to events</mui-button>
          ${delivered ? "" : "<mui-button>Retry now</mui-button>"}
        </mui-button-group>`,
      );
      const [back, retry] = canvas.querySelectorAll("mui-button");
      back.onclick = () => show("Overview");
      if (retry)
        retry.onclick = () => {
          delivered = true;
          show(view);
        };
      return;
    }

    const series = metrics.map((metric) =>
      metric.values.map((value, day) => ({ time: Date.UTC(2027, 2, day + 1) / 1000, value })),
    );
    const chartSetup = series
      .map((points, i) => `document.querySelectorAll("mui-market-sparkline")[${i}].data = ${JSON.stringify(points)};`)
      .join("\n");
    draw(
      984,
      "Developer console",
      "Studio 04　/　Ticketing API　/　Sandbox",
      `
      <mui-grid col="repeat(auto-fit, minmax(min(100%, 27rem), 1fr))" space="var(--space-500)">
        ${metrics
          .map((metric) =>
            card(
              `
          <mui-h-stack alignx="space-between" aligny="center">
            <mui-body weight="medium">${metric.label}</mui-body>
            <mui-status color="${metric.trend === "neutral" ? "grey" : "green"}">${metric.change}</mui-status>
          </mui-h-stack>
          <mui-heading level="3" size="3" tabular>${metric.value}</mui-heading>
          <mui-market-sparkline height="12.8rem" label="${metric.label}" trend="${metric.trend}"></mui-market-sparkline>`,
              "small",
            ),
          )
          .join("")}
      </mui-grid>
      ${card(`
        <mui-h-stack alignx="space-between" aligny="center" wrap="wrap">
          <mui-heading level="3" size="4">API keys</mui-heading>
          <mui-button data-create="">Create key</mui-button>
        </mui-h-stack>
        ${keys
          .map(
            (key, index) => `
          <mui-rule></mui-rule>
          <mui-h-stack alignx="space-between" aligny="center" wrap="wrap" space="var(--space-300)">
            <mui-h-stack aligny="center" space="var(--space-400)">
              <mui-icon-lock aria-hidden="true"></mui-icon-lock>
              ${detail(key.name, key.scope)}
            </mui-h-stack>
            <mui-h-stack aligny="center" wrap="wrap" space="var(--space-400)">
              <mui-code inline>••••••••${key.suffix}</mui-code>
              ${key.active ? '<mui-status variant="positive">Active</mui-status>' : '<mui-status color="grey">Revoked</mui-status>'}
              <mui-button variant="secondary" data-key="${index}" aria-expanded="false">Details</mui-button>
            </mui-h-stack>
          </mui-h-stack>`,
          )
          .join("")}`)}
      <mui-h-stack alignx="space-between" aligny="center" wrap="wrap" space="var(--space-300)">
        ${detail("Webhook deliveries", delivered ? "All events delivered" : "One event needs attention")}
        <mui-button variant="secondary" data-events="">View events</mui-button>
      </mui-h-stack>`,
      `\n<script>\n${chartSetup}\n</script>`,
    );
    canvas.querySelectorAll("mui-market-sparkline").forEach((chart, index) => {
      chart.data = series[index];
    });
    canvas.querySelector("[data-create]").onclick = () => {
      keys.push({
        name: `Sandbox key ${keys.length + 1}`,
        scope: "Demo · read only",
        suffix: String(5000 + keys.length),
        active: true,
      });
      show(view);
    };
    canvas.querySelectorAll("[data-key]").forEach(
      (button) =>
        (button.onclick = () => {
          const key = keys[Number(button.dataset.key)];
          const row = button.closest("mui-h-stack").parentElement;
          const open = button.getAttribute("aria-expanded") === "true";
          if (open) row.nextElementSibling.remove();
          else
            row.insertAdjacentHTML(
              "afterend",
              `<mui-body size="small" variant="secondary">Sandbox · ${key.active ? "Read access" : "Access revoked"} · ${key.name} · ${key.scope}</mui-body>`,
            );
          button.setAttribute("aria-expanded", String(!open));
        }),
    );
    canvas.querySelector("[data-events]").onclick = () => show("Webhook event");
  };
}
