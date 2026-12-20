import { card } from "./template.js";

// Search and filters only replace the rows, so typing never moves focus.
export function searchableList({ label, filters, items, matches, row, select, compact }) {
  const results = (entries) =>
    entries
      .map((item) => `<mui-button variant="unstyled" width="100%">${row(item)}</mui-button>`)
      .join("<mui-rule></mui-rule>") || "<mui-body>No matches</mui-body>";
  return {
    markup: `
      <mui-input type="search" label="${label}" hide-label placeholder="Search…">
        <mui-icon-search slot="inside-before" size="x-small" aria-hidden="true"></mui-icon-search>
      </mui-input>
      <mui-h-stack wrap="wrap" space="var(--space-300)">
        ${filters.map((name, i) => `<mui-chip role="button" aria-pressed="${!i}" ${i ? "" : "active"}>${name}</mui-chip>`).join("")}
      </mui-h-stack>
      ${card(results(items), compact ? "small" : "medium")}`,
    connect(canvas) {
      const search = canvas.querySelector("mui-input");
      const chips = canvas.querySelectorAll("mui-chip");
      const list = canvas.querySelector("mui-input ~ mui-card mui-card-body > mui-v-stack");
      let filter = filters[0];
      let visible = items;
      const update = () => {
        const query = search.value.trim().toLowerCase();
        visible = items.filter((item) => matches(item, filter, query));
        list.innerHTML = results(visible);
      };
      search.addEventListener("input", update);
      chips.forEach((chip, index) =>
        chip.addEventListener("click", () => {
          filter = filters[index];
          for (const option of chips) {
            option.toggleAttribute("active", option === chip);
            option.setAttribute("aria-pressed", String(option === chip));
          }
          update();
        }),
      );
      list.addEventListener("click", (event) => {
        const index = [...list.querySelectorAll("mui-button")].indexOf(event.target.closest("mui-button"));
        if (index >= 0) select(visible[index]);
      });
    },
  };
}
