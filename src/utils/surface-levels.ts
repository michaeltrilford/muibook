// Resolve on every host so a nested panel never inherits its parent's level.
// The component decides when to use this fill and which edge treatment to apply.
export function surfaceLevels(kind: "elevated" | "recessed"): string {
  return /*css*/ `
    :host { --_mui-${kind}-fill: var(--surface-${kind}-100); }
    :host([surface-level="50"]) { --_mui-${kind}-fill: var(--surface-${kind}-50); }
    :host([surface-level="200"]) { --_mui-${kind}-fill: var(--surface-${kind}-200); }
    :host([surface-level="300"]) { --_mui-${kind}-fill: var(--surface-${kind}-300); }
  `;
}
