import { inputTagStyles } from "../mui-status/input-tags";

export const styles = /*css*/ `
  :host {
    display: block;
    min-width: 0;
    font: var(--text-font-size)/var(--text-line-height) var(--font-family);
    color: var(--text-color);
    --height: var(--action-size-medium);
    --radius: var(--form-radius-medium);
    --inset: var(--space-300);
  }
  :host([size="small"]) {
    --height: var(--action-size-small);
    --radius: var(--form-radius-small);
    --inset: var(--space-200);
    font-size: var(--text-font-size-s);
    line-height: var(--text-line-height-s);
  }
  :host([size="x-small"]) {
    --height: var(--action-size-x-small);
    --radius: var(--form-radius-x-small);
    --inset: var(--space-100);
    font-size: var(--text-font-size-xs);
    line-height: var(--text-line-height-xs);
  }
  :host([size="large"]) {
    --height: var(--action-size-large);
    --radius: var(--form-radius-large);
    --inset: var(--space-400);
    font-size: var(--text-font-size-l);
    line-height: var(--text-line-height-l);
  }
  *, *::before, *::after { box-sizing: border-box; }
  [hidden] { display: none !important; }
  label { display: block; font-weight: var(--font-weight-medium); margin-bottom: var(--space-100); }
  .sr-only, :host([hide-label]) label {
    position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%);
  }
  .field {
    --button-size: max(2.4rem, calc(var(--height) - var(--space-100)));
    display: flex;
    align-items: center;
    background: var(--input-background);
    border: var(--border-thin);
    border-color: var(--form-default-border-color);
    border-radius: var(--radius);
    color: var(--form-default-text-color);
    min-height: var(--height);
    cursor: text;
  }
  .field:hover { border-color: var(--form-default-border-color-hover); }
  .field:focus-within { outline: var(--outline-medium); }
  .field:has(input:disabled) { background: var(--input-background-disabled); opacity: .55; cursor: not-allowed; }
  .entry {
    display: flex;
    align-items: center;
    gap: var(--tag-space, var(--space-100));
    flex: 1;
    min-width: 0;
    flex-wrap: wrap;
    padding: var(--space-050) 0 var(--space-050) var(--inset);
  }
  .entry:has(.value) { padding-inline-start: var(--tag-space, var(--space-100)); }
  :host([size="x-small"]) .entry {
    padding-block: calc(var(--space-050) - var(--stroke-size-100));
  }
  .values { display: contents; }
  :host([placement="after"]) input { order: -1; }
  /* Keep trailing tags together when the query takes the first line. */
  :host([placement="after"]) .values:has(.value) {
    display: flex;
    flex-wrap: wrap;
    min-width: 0;
    max-width: 100%;
    gap: inherit;
  }
  .value { max-width: 100%; min-width: 0; }
  ${inputTagStyles}
  .entry:has(mui-status) { padding-block: var(--tag-space); }
  input {
    font: inherit; color: inherit; background: transparent;
    border: 0; padding: 0; min-width: 0; flex: 1 0 7em; max-width: 100%; outline: none;
  }
  /* Keep the query usable as the tags wrap. Longer prompts can claim more room. */
  .entry:has(.value) input {
    min-width: min(7em, 100%);
    padding-inline: var(--space-050);
  }
  @supports (field-sizing: content) {
    .entry:has(.value) input { field-sizing: content; flex-basis: auto; }
  }
  .entry:has(mui-status) input {
    min-height: calc(var(--height) - 2 * (var(--tag-space) + var(--stroke-size-100)));
  }
  /* Anchor the chevron to the search row, including when tags follow it. */
  .field:has(mui-status) .toggle {
    align-self: flex-end;
    margin-block: calc((var(--height) - var(--button-size)) / 2 - var(--stroke-size-100));
  }
  :host([placement="after"]) .field:has(mui-status) .toggle { align-self: flex-start; }
  input::placeholder { color: var(--form-default-placeholder-color); }
  button {
    display: grid; place-items: center; flex: none;
    width: var(--button-size);
    height: var(--button-size);
    padding: 0; margin-inline-end: var(--space-050); border: 0;
    color: inherit; background: transparent; border-radius: var(--radius-100); cursor: pointer;
  }
  :host([size="x-small"]) .toggle { margin-inline-end: var(--space-025); }
  button:disabled { cursor: inherit; }
  button:enabled:hover, .option:hover:not([aria-disabled]), .option.active { background: var(--action-tertiary-background-hover); }
  .field:has([aria-expanded="true"]) .toggle mui-icon-down-chevron { transform: rotate(180deg); }
  .panel {
    position: fixed; inset: auto; margin: 0;
    --panel-padding: var(--space-100);
    padding: var(--panel-padding);
    width: 32rem;
    overflow: auto;
    overscroll-behavior: contain;
    background: var(--menu-background);
    color: var(--text-color);
    border: var(--border-thin);
    border-color: var(--menu-border-color);
    border-radius: var(--menu-radius);
    box-shadow: 0 var(--space-100) var(--space-200) var(--menu-shadow-color);
    font: var(--text-font-size-s)/var(--text-line-height-s) var(--font-family);
    z-index: 1000;
  }
  :host([size="x-small"]) .panel {
    --panel-padding: var(--space-050);
    font-size: var(--text-font-size-xs);
    line-height: var(--text-line-height-xs);
  }
  :host([size="x-small"]) .panel:not(.table) { width: 24rem; }
  :host([size="x-small"]) :is(.option, .header) {
    padding-block: var(--space-050);
    min-height: var(--action-size-x-small);
  }
  :host([size="small"]) :is(.option, .header) {
    padding-block: var(--space-100);
    min-height: var(--action-size-small);
  }
  .panel.table { width: 42rem; }
  #options { display: grid; column-gap: var(--space-200); }
  .header, .option {
    display: grid; grid-template-columns: subgrid; grid-column: 1/-1;
    align-items: center;
    padding: var(--space-200);
    overflow-wrap: anywhere;
    min-height: var(--action-size-medium);
  }
  .header {
    position: sticky; top: calc(-1 * var(--panel-padding)); z-index: 1;
    background: var(--menu-background);
    color: var(--text-color-secondary);
    border-bottom: var(--border-thin);
    border-color: var(--menu-border-color);
    font-size: var(--text-font-size-xs); font-weight: var(--font-weight-bold);
  }
  .option { border-radius: var(--radius-100); cursor: pointer; }
  .option[aria-disabled] { opacity: .5; cursor: not-allowed; }
  .option.active { outline: var(--stroke-size-100) solid var(--outline-color); outline-offset: -1px; }
  .option[aria-selected="true"] {
    font-weight: var(--font-weight-medium);
    background: color-mix(in srgb, var(--text-color) 11%, var(--menu-background));
  }
  .option[aria-selected="true"]:is(.active, :hover):not([aria-disabled]) {
    background: color-mix(in srgb, var(--text-color) 17%, var(--menu-background));
  }
  .option[aria-selected="false"] .check { visibility: hidden; }
  .body { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; }
  .name { grid-column: 1; font-weight: var(--font-weight-medium); }
  .detail { grid-column: 2; grid-row: 1 / 3; padding-inline-start: var(--space-200); }
  .end, .detail { text-align: end; font-variant-numeric: tabular-nums; }
  .description { grid-column: 1; color: var(--text-color-secondary); font-size: var(--text-font-size-xs); }
  .empty { padding: var(--space-300); text-align: center; color: var(--text-color-secondary); }
`;
