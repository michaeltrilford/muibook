import artwork from "../../images/muitube/mui-video-dark.png";
import thumbnail from "../../images/compositions/twilight.jpg";
import { card, choices, detail, feedback, pair } from "./template.js";

const yen = (number) => `¥${number.toLocaleString("en-AU")}`;
const admission = 3200;
const bundle = 6800;
const postage = 600;

function iconDetail(icon, title, description, background = "neutral") {
  return `<mui-h-stack aligny="center" space="var(--space-300)">
    <mui-avatar size="small" background="${background}" aria-hidden="true">${icon}</mui-avatar>
    ${detail(title, description)}
  </mui-h-stack>`;
}

function pricedOption(label, price) {
  return `<mui-grid fill col="minmax(0, 1fr) max-content" space="var(--space-200)" aligny="center">
    <mui-body size="small">${label}</mui-body>
    <mui-body size="small" weight="medium" tabular>${price}</mui-body>
  </mui-grid>`;
}

export default function recordStore({ canvas, draw, show }) {
  let vinyl = true;
  let delivery = "venue";
  return (view) => {
    const price = vinyl ? bundle : admission;
    if (view === "Product") {
      draw(
        928,
        "Twilight",
        "Mike Trilford　/　Live editions　/　Tokyo",
        `
        <mui-grid col="repeat(auto-fit, minmax(min(100%, 39rem), 1fr))" space="var(--space-500)" aligny="start">
          <mui-image crop aspect-ratio="1 / 1"><img slot="image" src="${artwork}" alt="Twilight cover artwork" /></mui-image>
          ${card(`
            <mui-h-stack><mui-status color="purple">Limited release</mui-status></mui-h-stack>
            <mui-heading level="3" size="3">Tokyo listening session</mui-heading>
            <mui-body>Hear Twilight in the dark at Studio 04, followed by a conversation with Mike Trilford.</mui-body>
            <mui-card surface="recessed" surface-level="50" size="small">
              <mui-card-body>
                ${iconDetail("<mui-icon-calendar></mui-icon-calendar>", "Friday, 12 March 2027", "Doors 18:30 · Show 19:00 JST", "purple")}
              </mui-card-body>
            </mui-card>
            <mui-v-stack padding="0 var(--space-200) var(--space-200)">
              ${choices(
                "ticket",
                "Ticket type",
                [
                  ["entry", pricedOption("Admission", yen(admission))],
                  ["vinyl", pricedOption("Admission + vinyl", yen(bundle))],
                ],
                vinyl ? "vinyl" : "entry",
              )}
            </mui-v-stack>
            <mui-button width="100%">Add to cart</mui-button>`)}
        </mui-grid>`,
      );
      const ticket = canvas.querySelector("mui-radio-group");
      ticket.addEventListener("change", () => {
        vinyl = ticket.getAttribute("value") === "vinyl";
      });
      canvas.querySelector("mui-button").onclick = () => show("Cart");
    } else if (view === "Cart") {
      draw(
        664,
        "Your cart",
        "One item reserved for 10 minutes.",
        `
        ${card(`
          <mui-grid col="8.8rem minmax(0, 1fr) auto" aligny="center" space="var(--space-400)">
            <mui-image crop aspect-ratio="1"><img slot="image" src="${thumbnail}" alt="Twilight" /></mui-image>
            ${detail("Twilight · Tokyo", `Admission${vinyl ? " + vinyl" : ""} · 1 guest`)}
            <mui-body weight="medium" tabular>${yen(price)}</mui-body>
          </mui-grid>
          <mui-rule></mui-rule>
          ${pair(vinyl ? "Venue collection" : "Email delivery", "Free")}
          ${pair("Total including tax", yen(price))}`)}
        <mui-button-group align="right">
          <mui-button variant="secondary">Keep shopping</mui-button>
          <mui-button>Checkout</mui-button>
        </mui-button-group>`,
      );
      const [back, checkout] = canvas.querySelectorAll("mui-button");
      back.onclick = () => show("Product");
      checkout.onclick = () => show("Checkout");
    } else {
      const total = () => yen(price + (vinyl && delivery === "post" ? postage : 0));
      draw(
        864,
        "Checkout",
        "Tokyo listening session　/　12 March 2027",
        `
        <mui-grid col="repeat(auto-fit, minmax(min(100%, 36rem), 1fr))" space="var(--space-500)" aligny="start">
          ${card(`
            <mui-heading level="3" size="4">Ticket delivery</mui-heading>
            ${detail("Ari Moore", "ari@example.com")}
            <mui-rule></mui-rule>
            ${
              vinyl
                ? choices(
                    "delivery",
                    "Vinyl delivery",
                    [
                      ["venue", pricedOption("Collect vinyl at the venue", "Free")],
                      ["post", pricedOption("Post within Japan", `+${yen(postage)}`)],
                    ],
                    delivery,
                  )
                : ""
            }
            <mui-body size="small" variant="secondary">Your ticket will arrive by email.</mui-body>`)}
          ${card(`
            <mui-heading level="3" size="4">Payment</mui-heading>
            ${iconDetail("<mui-icon-lock></mui-icon-lock>", "Visa ending in 1234", "Expires 08 / 29")}
            <mui-rule></mui-rule>
            ${pair("Total", total())}
            <mui-button width="100%">Pay ${total()}</mui-button>`)}
        </mui-grid>`,
      );
      const shipping = canvas.querySelector("mui-radio-group");
      const pay = canvas.querySelector("mui-button");
      shipping?.addEventListener("change", () => {
        delivery = shipping.getAttribute("value");
        pay.closest("mui-card").querySelector("[tabular]").textContent = total();
        pay.textContent = `Pay ${total()}`;
      });
      pay.onclick = () => {
        shipping?.setAttribute("disabled", "");
        pay.setAttribute("disabled", "");
        feedback(canvas, "Demo order complete. No payment was taken.");
      };
    }
  };
}
