// Keep the accent inside the rounded border without clipping slotted focus rings.
export function feedbackAccent(component: "alert" | "message", variant: string) {
  return /* css */ `
    section {
      position: relative;
      --_accent: var(--feedback-start-accent-width, 0px);
      --_pattern: var(--feedback-${variant}-pattern);
      padding-inline-start: calc(var(--_padding) + var(--_accent));
    }
    :host([start-accent="none"]) section { --_accent: 0px; }
    :host([start-accent="pattern"]) section,
    :host([start-accent="solid"]) section { --_accent: var(--${component}-accent-width, 14px); }
    :host([start-accent="solid"]) section { --_pattern: currentColor; }
    section::before {
      content: "";
      pointer-events: none;
      position: absolute;
      inset: 0;
      border-radius: max(0px, var(--${component}-radius) - var(--stroke-size-200));
      color: var(--feedback-${variant}-icon);
      background: linear-gradient(currentColor, currentColor) left calc(var(--_accent) - 1px) top / 1px 100% no-repeat,
                  var(--_pattern);
      clip-path: inset(0 calc(100% - var(--_accent)) 0 0);
    }
    section:dir(rtl)::before { transform: scaleX(-1); }
  `;
}

// Only manage attributes while content belongs to this feedback component.
export class FeedbackSlots {
  private originals = new Map<Element, Map<string, string | null>>();

  sync(root: ShadowRoot, inlineSize: string, actionSize?: string, variant?: string) {
    const next = new Map<Element, Record<string, string>>();
    const content = root.querySelector<HTMLSlotElement>("slot:not([name])");
    for (const el of content?.assignedElements({ flatten: true }) ?? []) {
      if (el.matches("mui-body, mui-link")) next.set(el, { size: inlineSize });
    }
    if (actionSize) {
      const actions = root.querySelector<HTMLSlotElement>('slot[name="action"]')?.assignedElements() ?? [];
      const controls = actions.filter(el => el.matches("mui-button, mui-link"));
      root.querySelector("section")?.toggleAttribute("has-action", controls.length > 0);
      for (const el of controls) {
        next.set(el, { variant: "tertiary", size: actionSize, "alert-slot": "", [`alert-${variant}-slot`]: "" });
        if (el.hasAttribute("icon-only")) {
          for (const icon of el.querySelectorAll("*")) {
            if (icon.localName.startsWith("mui-icon-")) next.set(icon, { size: actionSize });
          }
        }
      }
    }
    for (const [el, attrs] of this.originals) {
      const desired = next.get(el);
      for (const [name, value] of attrs) {
        if (desired && name in desired) continue;
        if (value === null) el.removeAttribute(name);
        else el.setAttribute(name, value);
        attrs.delete(name);
      }
      if (!desired) this.originals.delete(el);
    }
    for (const [el, attrs] of next) {
      const original = this.originals.get(el) ?? new Map<string, string | null>();
      this.originals.set(el, original);
      for (const [name, value] of Object.entries(attrs)) {
        if (!original.has(name)) original.set(name, el.getAttribute(name));
        if (el.getAttribute(name) !== value) el.setAttribute(name, value);
      }
    }
  }
}
