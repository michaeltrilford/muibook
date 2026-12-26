// Shared by the tag rows in Combobox and Chip Input. Keep the gap equal to
// the inset between a single row of tags and the inside of the field border.
export const inputTagStyles = /*css*/ `
  .input-tags:has(mui-status[size="x-small"]) {
    --tag-space: calc(var(--space-050) - var(--stroke-size-100));
  }
  .input-tags:has(mui-status[size="small"]) { --tag-space: var(--space-100); }
  .input-tags:has(mui-status[size="medium"]) { --tag-space: var(--space-200); }
  .input-tags:has(mui-status[size="large"]) {
    --tag-space: calc(var(--space-200) + var(--stroke-size-100));
  }

  mui-status { min-width: 0; max-width: 100%; }
  mui-status span {
    line-height: var(--text-line-height-xs, 1.5);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  mui-status[size="large"] span { line-height: var(--text-line-height-s, 1.5); }

  /* Explicit category colours take precedence over the neutral selection. */
  mui-status:not([color])::part(status) {
    color: var(--form-default-text-color);
    background: color-mix(in srgb, var(--form-default-text-color) 13%, var(--input-background));
    border-color: color-mix(in srgb, var(--form-default-text-color) 30%, var(--input-background));
  }
  mui-status[action]:not([color]):hover::part(status) {
    background: color-mix(in srgb, var(--form-default-text-color) 20%, var(--input-background));
    border-color: var(--form-default-border-color-hover);
  }
  mui-status[size="x-small"]::part(status) {
    padding-inline: var(--space-050);
    gap: var(--space-025);
  }
  mui-status[size="x-small"][action]::part(status) { padding-inline-end: var(--space-025); }
  mui-status[size="x-small"] span { line-height: calc(var(--text-font-size-xs) * var(--text-line-height-xs)); }
`;
