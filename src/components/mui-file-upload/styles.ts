export const styles = /*css*/ `
  :host {
    display: block;
    min-width: 0;
    max-width: 100%;
    color: var(--text-color);
    font-size: var(--text-font-size-s);
    line-height: var(--text-line-height-s);
  }
  [hidden] { display: none !important; }
  .controls { width: 100%; }
  .picker, .actions, .controls, .file, li {
    display: flex;
    align-items: center;
    gap: var(--space-200);
  }
  .picker {
    flex: 1;
    min-width: 0;
    min-height: var(--action-size-medium);
    justify-content: space-between;
    padding: 0 var(--space-400);
    border: var(--border-thin);
    border-style: dashed;
    border-color: var(--form-default-border-color);
    border-radius: var(--form-radius-medium);
    background: var(--input-background);
    color: inherit;
    font: inherit;
    cursor: pointer;
  }
  .picker:enabled:hover { border-color: var(--form-default-border-color-hover); }
  .picker:focus-visible, .picker.dragging {
    outline: var(--outline-medium);
    outline-offset: var(--outline-offset);
  }
  .picker:disabled { color: var(--action-tertiary-text-color-disabled); cursor: not-allowed; }
  .browse { font-weight: var(--action-font-weight); }
  .label, .name {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    min-width: 0;
    max-width: 100%;
  }
  .label { text-align: start; }
  .upload-icon, .attach-icon, .hint { display: none; }
  :host([variant="dropzone"]) .picker {
    flex-direction: column;
    justify-content: center;
    padding: var(--space-600) var(--space-400);
    gap: var(--space-200);
    min-height: 18rem;
    border-radius: var(--radius-300);
  }
  :host([variant="dropzone"]) .label {
    font-weight: var(--font-weight-medium);
    font-size: var(--text-font-size-m);
    white-space: normal;
    overflow-wrap: anywhere;
    text-align: center;
  }
  :host([variant="dropzone"]) .browse {
    border: var(--action-secondary-border);
    border-radius: var(--action-radius-small);
    padding: var(--action-padding-small);
    margin-top: var(--space-100);
  }
  :host([variant="dropzone"]) .picker:enabled:hover .browse {
    background: var(--action-secondary-background-hover);
  }
  :host([variant="dropzone"]) .upload-icon {
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: var(--surface-elevated-100);
    width: var(--action-size-large);
    height: var(--action-size-large);
    margin-bottom: var(--space-100);
  }
  :host([variant="dropzone"]) .hint { display: block; overflow-wrap: anywhere; }
  .picker.dragging { border-color: var(--outline-color); background: var(--surface-elevated-100); }
  :host([variant="compact"]) .picker {
    flex: 0 1 auto;
    gap: var(--space-100);
    border: var(--action-secondary-border);
    border-radius: var(--action-radius-small);
    min-height: var(--action-size-small);
    padding: var(--action-padding-small);
    background: var(--action-secondary-background);
  }
  :host([variant="compact"]) .attach-icon { display: inline-flex; }
  :host([variant="compact"]) .picker:enabled:hover { background: var(--action-secondary-background-hover); }
  :host([variant="compact"]) .label { display: none; }
  ul { padding: 0; margin: 0; list-style: none; }
  li {
    flex-wrap: wrap;
    padding: var(--space-300) 0;
    border-bottom: var(--border-thin);
    border-color: var(--border-color);
  }
  li:last-child { padding-bottom: 0; border: none; }
  .file { flex: 1 1 15rem; min-width: 0; }
  .info { flex: 1; min-width: 0; }
  .name { font-weight: var(--font-weight-medium); }
  .actions { margin-inline-start: auto; gap: var(--space-050); flex-wrap: wrap; }
  .art {
    display: grid;
    place-items: center;
    flex: none;
    width: 4rem;
    height: 4rem;
    border-radius: var(--radius-100);
    background: var(--surface-recessed-50);
  }
  .art img { width: 100%; height: 100%; object-fit: cover; border-radius: inherit; }
  .extension {
    display: grid;
    place-items: end center;
    position: relative;
    width: 2.6rem;
    height: 3rem;
    padding-bottom: var(--space-050);
    box-sizing: border-box;
    background: var(--surface-elevated-100);
    border-radius: var(--space-050);
    font-size: var(--text-font-size-xxs);
    font-weight: var(--font-weight-medium);
    line-height: 1;
    clip-path: polygon(0 0, 68% 0, 100% 28%, 100% 100%, 0 100%);
  }
  .extension::after {
    content: "";
    position: absolute;
    top: 0;
    right: 0;
    width: 32%;
    height: 28%;
    background: var(--border-color);
  }
  .hint, .meta {
    color: var(--text-color-secondary);
    font-size: var(--text-font-size-xs);
    line-height: var(--text-line-height-xs);
  }
  .meta, .errors { overflow-wrap: anywhere; }
  .errors:not(:empty) { margin-top: var(--space-200); }
  .errors, [data-state="error"] .status { color: var(--text-color-attention); }
  [data-state="success"] .status { color: var(--text-color-positive); }
  mui-progress { display: block; margin-top: var(--space-100); }
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
`;
