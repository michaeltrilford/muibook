import "../mui-input";
import "../mui-chip";
import "../mui-status";
import "../mui-icons/close";
import "../mui-button";
import "../mui-stack/hstack";

type ChipInputOption = {
  value: string;
  label: string;
  [key: string]: unknown;
};

type ChangeAction = "add" | "remove" | "set";

function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

class MuiChipInput extends HTMLElement {
  static get observedAttributes() {
    return [
      "id",
      "label",
      "description",
      "hide-label",
      "placeholder",
      "options",
      "value",
      "allow-custom",
      "disabled",
      "size",
      "name",
      "placement",
      "item-style",
      "mobile-stack",
      "breakpoint",
      "menu-slot",
      "padding-block",
      "padding-inline",
      "surface",
    ];
  }

  private selectedItems: ChipInputOption[] = [];
  private highlightedIndex = -1;
  private inputValue = "";
  private mql: MediaQueryList | null = null;
  private mqlHandler: ((e: MediaQueryListEvent) => void) | null = null;

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  get value(): ChipInputOption[] {
    return this.selectedItems.map((item) => ({ ...item }));
  }

  set value(next: ChipInputOption[]) {
    this.selectedItems = (Array.isArray(next) ? next : [])
      .filter((item) => item && typeof item.value === "string")
      .map((item) => ({ ...item, label: String(item.label ?? item.value), value: String(item.value) }));
    this.syncValueAttribute();
    this.rerenderAndPreserveFocus(0, 0);
  }

  focus(options?: FocusOptions) {
    const inner = this.getInnerInput();
    if (inner) {
      inner.focus(options);
    } else {
      super.focus(options);
    }
  }

  connectedCallback() {
    if (!this.hasAttribute("size")) this.setAttribute("size", "medium");
    if (!this.hasAttribute("id")) {
      this.setAttribute("id", `mui-chip-input-${Math.random().toString(36).slice(2, 9)}`);
    }

    this.syncSelectedFromAttribute();
    this.setupBreakpointListener();
    this.render();
    this.setupListeners();
  }

  disconnectedCallback() {
    this.cleanupBreakpointListener();
  }

  attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null) {
    if (oldValue === newValue) return;

    if (name === "value") {
      this.syncSelectedFromAttribute();
    }

    if (name === "breakpoint" || name === "mobile-stack") {
      this.setupBreakpointListener();
    }

    this.render();
    this.setupListeners();
  }

  private cleanupBreakpointListener() {
    if (this.mql && this.mqlHandler) {
      this.mql.removeEventListener("change", this.mqlHandler);
    }
    this.mql = null;
    this.mqlHandler = null;
  }

  private setupBreakpointListener() {
    this.cleanupBreakpointListener();
    const breakpointRaw = this.getAttribute("breakpoint");
    if (!breakpointRaw || this.hasAttribute("mobile-stack")) return;
    const breakpoint = Number.parseInt(breakpointRaw, 10);
    if (Number.isNaN(breakpoint) || breakpoint <= 0) return;

    this.mql = window.matchMedia(`(max-width: ${breakpoint}px)`);
    this.mqlHandler = () => {
      this.render();
      this.setupListeners();
    };
    this.mql.addEventListener("change", this.mqlHandler);
  }

  private normalizeOption(item: unknown): ChipInputOption | null {
    if (typeof item === "string") {
      const trimmed = item.trim();
      if (!trimmed) return null;
      return { value: trimmed, label: trimmed };
    }

    if (item && typeof item === "object") {
      const record = item as Record<string, unknown>;
      const rawValue = record.value;
      const value = rawValue == null ? "" : String(rawValue).trim();
      if (!value) return null;

      return {
        ...record,
        value,
        label: String(record.label ?? value).trim() || value,
      };
    }

    return null;
  }

  private parseOptions(): ChipInputOption[] {
    const raw = this.getAttribute("options") || "[]";
    let parsed: unknown = [];

    try {
      parsed = JSON.parse(raw);
    } catch (_e) {
      parsed = raw
        .split(",")
        .map((entry) => entry.trim())
        .filter(Boolean);
    }

    if (!Array.isArray(parsed)) return [];

    return parsed.map((item) => this.normalizeOption(item)).filter((item): item is ChipInputOption => Boolean(item));
  }

  private parseValueAttribute(): ChipInputOption[] {
    const raw = this.getAttribute("value") || "[]";
    let parsed: unknown = [];

    try {
      parsed = JSON.parse(raw);
    } catch (_e) {
      parsed = raw
        .split(",")
        .map((entry) => entry.trim())
        .filter(Boolean);
    }

    if (!Array.isArray(parsed)) return [];

    const byValue = new Map(this.parseOptions().map((option) => [option.value.toLowerCase(), option]));

    const normalized = parsed
      .map((item) => {
        const option = this.normalizeOption(item);
        if (!option) return null;
        return byValue.get(option.value.toLowerCase()) || option;
      })
      .filter((item): item is ChipInputOption => Boolean(item));

    const seen = new Set<string>();
    return normalized.filter((item) => {
      const key = item.value.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  private syncSelectedFromAttribute() {
    this.selectedItems = this.parseValueAttribute();
  }

  private syncValueAttribute() {
    const serialized = JSON.stringify(this.selectedItems);
    if (this.getAttribute("value") !== serialized) {
      this.setAttribute("value", serialized);
    }
  }

  private get normalizedSize() {
    const size = this.getAttribute("size") || "medium";
    return ["x-small", "small", "medium", "large"].includes(size) ? size : "medium";
  }

  private get allowCustom() {
    return this.hasAttribute("allow-custom");
  }

  private get disabled() {
    return this.hasAttribute("disabled");
  }

  private get placement() {
    return this.getAttribute("placement") === "after" ? "after" : "before";
  }

  private set placement(value: string) {
    const normalized = value === "after" ? "after" : "before";
    this.setAttribute("placement", normalized);
  }

  private get useStackLayout() {
    if (this.hasAttribute("mobile-stack")) return true;
    const breakpointRaw = this.getAttribute("breakpoint");
    if (!breakpointRaw) return false;
    const breakpoint = Number.parseInt(breakpointRaw, 10);
    if (Number.isNaN(breakpoint) || breakpoint <= 0) return false;
    return window.matchMedia(`(max-width: ${breakpoint}px)`).matches;
  }

  private get selectedValues() {
    return this.selectedItems.map((item) => item.value);
  }

  private get filteredOptions() {
    const selected = new Set(this.selectedValues.map((value) => value.toLowerCase()));
    const query = this.inputValue.toLowerCase().trim();

    return this.parseOptions().filter((option) => {
      if (selected.has(option.value.toLowerCase())) return false;
      if (!query) return true;
      return option.label.toLowerCase().includes(query);
    });
  }

  private get showCreateOption() {
    const query = this.inputValue.trim();
    if (!this.allowCustom || !query) return false;

    const all = this.parseOptions();
    const existsInOptions = all.some((item) => item.value.toLowerCase() === query.toLowerCase());
    const existsInSelected = this.selectedValues.some((item) => item.toLowerCase() === query.toLowerCase());
    return !existsInOptions && !existsInSelected;
  }

  private emitQueryChange() {
    this.dispatchEvent(
      new CustomEvent("chip-input-query-change", {
        detail: { query: this.inputValue },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private emitChange(action: ChangeAction, added?: ChipInputOption, removed?: ChipInputOption) {
    this.syncValueAttribute();

    const detail = {
      action,
      values: this.selectedValues,
      items: this.selectedItems.map((item) => ({ ...item })),
      added: added ? { ...added } : null,
      removed: removed ? { ...removed } : null,
    };

    this.dispatchEvent(new CustomEvent("chip-input-change", { detail, bubbles: true, composed: true }));
    this.dispatchEvent(new CustomEvent("change", { detail, bubbles: true, composed: true }));
    this.dispatchEvent(new CustomEvent("input", { detail, bubbles: true, composed: true }));
  }

  private setInputValue(value: string) {
    this.inputValue = value;
    const input = this.shadowRoot?.querySelector("mui-input") as HTMLElement | null;
    if (input) input.setAttribute("value", value);
  }

  private getInnerInput(): HTMLInputElement | null {
    const inputHost = this.shadowRoot?.querySelector("mui-input") as HTMLElement | null;
    return (inputHost?.shadowRoot?.querySelector("input") as HTMLInputElement | null) ?? null;
  }

  private restoreInputFocus(selectionStart?: number | null, selectionEnd?: number | null) {
    requestAnimationFrame(() => {
      const inner = this.getInnerInput();
      if (!inner || this.disabled) return;
      inner.focus({ preventScroll: true });

      if (selectionStart == null || selectionEnd == null) return;
      try {
        inner.setSelectionRange(selectionStart, selectionEnd);
      } catch (_e) {
        // ignore unsupported setSelectionRange.
      }
    });
  }

  private rerenderAndPreserveFocus(selectionStart?: number | null, selectionEnd?: number | null) {
    this.render();
    this.setupListeners();
    this.restoreInputFocus(selectionStart, selectionEnd);
  }

  private addValue(value: string) {
    const trimmed = value.trim();
    if (!trimmed) return;
    if (this.selectedValues.some((item) => item.toLowerCase() === trimmed.toLowerCase())) return;

    const sourceOption = this.parseOptions().find((option) => option.value.toLowerCase() === trimmed.toLowerCase());
    const nextItem = sourceOption || { value: trimmed, label: trimmed, custom: true };

    this.selectedItems = [...this.selectedItems, nextItem];
    this.highlightedIndex = -1;
    this.setInputValue("");
    this.emitChange("add", nextItem);
    this.rerenderAndPreserveFocus(0, 0);
  }

  private removeValue(value: string) {
    const index = this.selectedItems.findIndex((item) => item.value === value);
    if (index < 0) return;
    const removed = this.selectedItems[index];
    this.selectedItems = this.selectedItems.filter((item) => item.value !== value);
    this.emitChange("remove", undefined, removed);
    const caret = this.inputValue.length;
    this.rerenderAndPreserveFocus(caret, caret);
  }

  private handleKeyboard(event: KeyboardEvent) {
    const items = this.filteredOptions;
    const listLength = items.length + (this.showCreateOption ? 1 : 0);

    if (event.key === "ArrowDown" && listLength > 0) {
      event.preventDefault();
      this.highlightedIndex = (this.highlightedIndex + 1 + listLength) % listLength;
      this.updateListbox();
      return;
    }

    if (event.key === "ArrowUp" && listLength > 0) {
      event.preventDefault();
      this.highlightedIndex = (this.highlightedIndex - 1 + listLength) % listLength;
      this.updateListbox();
      return;
    }

    if (event.key === "Escape") {
      this.highlightedIndex = -1;
      this.updateListbox();
      return;
    }

    if (event.key === "Backspace" && !this.inputValue && this.selectedItems.length > 0) {
      this.removeValue(this.selectedItems[this.selectedItems.length - 1].value);
      return;
    }

    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault();

      if (this.highlightedIndex >= 0 && this.highlightedIndex < items.length) {
        this.addValue(items[this.highlightedIndex].value);
        return;
      }

      if (this.showCreateOption) {
        this.addValue(this.inputValue);
      }
    }
  }

  private setupListeners() {
    if (!this.shadowRoot) return;

    const input = this.shadowRoot.querySelector("mui-input") as HTMLElement | null;
    if (!input) return;

    input.oninput = (event: Event) => {
      const detailValue = (event as CustomEvent<{ value?: string }>).detail?.value;
      const hostValue = input.getAttribute("value") || "";
      this.inputValue = detailValue ?? hostValue;
      this.highlightedIndex = -1;
      this.emitQueryChange();
      this.updateListbox();
    };

    input.onkeydown = (event: KeyboardEvent) => {
      if (this.disabled || (event.target as Element).closest("[data-remove-value]")) return;
      this.handleKeyboard(event);
    };

    const listbox = this.shadowRoot.querySelector(".listbox") as HTMLElement | null;
    if (listbox) {
      listbox.onmousedown = (event: MouseEvent) => {
        const target = event.target as HTMLElement | null;
        const optionEl = target?.closest("[data-option-value]") as HTMLElement | null;
        if (!optionEl) return;
        event.preventDefault();
        const value = optionEl.getAttribute("data-option-value");
        if (value) this.addValue(value);
      };
    }

    this.shadowRoot.querySelectorAll("[data-remove-value]").forEach((el) => {
      el.addEventListener(el.matches("mui-status") ? "click" : "dismiss", (event) => {
        event.stopPropagation();
        const value = (el as HTMLElement).getAttribute("data-remove-value");
        if (value && !this.disabled) this.removeValue(value);
      });
    });
  }

  private updateListbox() {
    if (!this.shadowRoot) return;
    const listbox = this.shadowRoot.querySelector(".listbox") as HTMLElement | null;
    if (!listbox) return;

    const options = this.filteredOptions;
    const showList =
      !this.disabled && (options.length > 0 || this.showCreateOption) && this.inputValue.trim().length > 0;

    if (!showList) {
      listbox.hidden = true;
      listbox.innerHTML = "";
      return;
    }

    const optionsMarkup = options
      .map((option, index) => {
        const isActive = index === this.highlightedIndex;
        return /*html*/ `
          <mui-button
            variant="${isActive ? "secondary" : "tertiary"}"
            size="small"
            class="option ${isActive ? "active" : ""}"
            role="option"
            aria-selected="${isActive ? "true" : "false"}"
            data-option-value="${escapeHtml(option.value)}"
          >${escapeHtml(option.label)}</mui-button>
        `;
      })
      .join("");

    const createIndex = options.length;
    const createMarkup = this.showCreateOption
      ? /*html*/ `
          <mui-button
            variant="${this.highlightedIndex === createIndex ? "secondary" : "tertiary"}"
            size="small"
            class="option ${this.highlightedIndex === createIndex ? "active" : ""}"
            role="option"
            aria-selected="${this.highlightedIndex === createIndex ? "true" : "false"}"
            data-option-value="${escapeHtml(this.inputValue.trim())}"
          >Add "${escapeHtml(this.inputValue.trim())}"</mui-button>
        `
      : "";

    listbox.hidden = false;
    listbox.innerHTML = `${optionsMarkup}${createMarkup}`;
  }

  render() {
    const id = this.getAttribute("id") || "";
    const label = this.getAttribute("label") || "";
    const description = this.getAttribute("description") || "";
    const hasDescription = Boolean(description.trim() || this.querySelector('[slot="description"]'));
    const placeholder = this.getAttribute("placeholder") || "Type to add";
    const hideLabel = this.hasAttribute("hide-label");
    const isMobileStack = this.useStackLayout;
    const name = this.getAttribute("name") || "";

    const listId = `${id}-listbox`;
    const statusTags = this.getAttribute("item-style") === "status";
    const chipSize = isMobileStack ? "x-small" : this.normalizedSize;
    const chipSlot = this.placement;
    const shellClass = this.placement === "after" ? "chip-slot-shell after-shell" : "chip-slot-shell before-shell";
    const chipsMarkup = this.selectedItems.length
      ? /*html*/ `
          <mui-h-stack
            slot="${chipSlot}"
            class="${shellClass} ${isMobileStack ? "mobile-stack" : ""}"
            space="${statusTags ? "var(--chip-input-tag-gap, var(--space-050))" : "var(--stroke-size-100)"}"
            ${statusTags || isMobileStack ? "wrap" : ""}
            aligny="center"
          >
            ${this.selectedItems
              .map((item) => {
                const label = escapeHtml(item.label);
                const remove = `data-remove-value="${escapeHtml(item.value)}" aria-label="Remove ${label}"`;
                if (statusTags) {
                  const color = typeof item.color === "string" ? `color="${escapeHtml(item.color)}"` : "";
                  return /*html*/ `
                    <mui-status size="${chipSize}" ${color} ${this.disabled ? "" : `action ${remove}`}>
                      <span>${label}</span>
                      ${this.disabled ? "" : '<mui-icon-close slot="after" aria-hidden="true"></mui-icon-close>'}
                    </mui-status>
                  `;
                }
                return /*html*/ `
                  <mui-chip usage="input" size="${chipSize}" dismiss ${this.disabled ? "disabled" : ""} ${remove}>${label}</mui-chip>
                `;
              })
              .join("")}
          </mui-h-stack>
        `
      : "";

    const hiddenInputs = name
      ? this.selectedValues.map((value) => `<input type="hidden" name="${escapeHtml(name)}" value="${escapeHtml(value)}" />`).join("")
      : "";
    const paddingBlock = this.getAttribute("padding-block") || "";
    const paddingInline = this.getAttribute("padding-inline") || "";

    this.shadowRoot!.innerHTML = /*html*/ `
      <style>
        :host {
          display: inline-block;
          width: 100%;
          --chip-input-before-max-width: min(70%, 52rem);
        }
        .stack {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: var(--space-100);
        }
        .listbox {
          border: var(--border-thin);
          border-color: var(--form-default-border-color);
          border-radius: var(--form-radius-medium);
          background: var(--surface-elevated-100);
          overflow: hidden;
        }
        :host([size="x-small"]) {
          --chip-input-border-radius: var(--form-radius-x-small);
        }
        :host([size="small"]) {
          --chip-input-border-radius: var(--form-radius-small);
        }
        :host([size="medium"]) {
          --chip-input-border-radius: var(--form-radius-medium);
        }
        :host([size="large"]) {
          --chip-input-border-radius: var(--form-radius-large);
        }
        mui-h-stack.chip-slot-shell {
          background: var(--chip-input-background);
          border: var(--chip-input-shell-border, var(--stroke-size-100) solid var(--form-default-border-color));
          box-sizing: border-box;
          width: 100%;
          min-width: 0;
        }
        :host([item-style="status"]) .chip-slot-shell {
          background: var(--input-background);
          padding: var(--chip-input-tag-inset, var(--space-050));
          align-self: stretch;
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          align-content: center;
        }
        /* Let tags take their natural width before the native input claims its default width. */
        :host([item-style="status"]) mui-input {
          --input-shell-basis: 30%;
        }
        /* Match the space on all sides of a single row, inside the field border. */
        .chip-slot-shell:has(mui-status[size="x-small"]) {
          --chip-input-tag-inset: calc(var(--space-050) - var(--stroke-size-100));
        }
        .chip-slot-shell:has(mui-status[size="small"]) {
          --chip-input-tag-gap: var(--space-100);
          --chip-input-tag-inset: var(--space-100);
        }
        .chip-slot-shell:has(mui-status[size="medium"]) {
          --chip-input-tag-gap: var(--space-200);
          --chip-input-tag-inset: var(--space-200);
        }
        .chip-slot-shell:has(mui-status[size="large"]) {
          --chip-input-tag-gap: calc(var(--space-200) + var(--space-025));
          --chip-input-tag-inset: calc(var(--space-200) + var(--stroke-size-100));
        }
        :host([disabled]) .chip-slot-shell {
          opacity: var(--input-disabled-opacity, 0.4);
          cursor: not-allowed;
        }
        :host([disabled]:not([surface="seamless"])) .chip-slot-shell {
          background: var(--input-background-disabled);
        }
        mui-status {
          max-width: 100%;
        }
        mui-status span {
          line-height: var(--text-line-height-xs, 1.5);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        mui-status[size="large"] span {
          line-height: var(--text-line-height-s, 1.5);
        }
        /* Clip the whole row so corners stay correct when chips wrap. */
        .chip-slot-shell.mobile-stack {
          overflow: hidden;
        }
        .chip-slot-shell.mobile-stack mui-chip {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          flex: 1 0 auto;
        }
        .chip-slot-shell.mobile-stack.before-shell {
          border-bottom: none;
          border-radius: var(--chip-input-border-radius) var(--chip-input-border-radius) 0 0;
        }
        .chip-slot-shell.mobile-stack.after-shell {
          border-top: none;
          border-radius: 0 0 var(--chip-input-border-radius) var(--chip-input-border-radius);
        }
        .chip-slot-shell.before-shell:not(.mobile-stack) {
          border-right: none;
          border-radius: var(--chip-input-border-radius) 0 0 var(--chip-input-border-radius);
        }
        .chip-slot-shell.after-shell:not(.mobile-stack) {
          border-left: none;
          border-radius: 0 var(--chip-input-border-radius) var(--chip-input-border-radius) 0;
        }
        .chip-slot-shell.before-shell:not(.mobile-stack) mui-chip:first-child {
          --chip-radius-left: calc(var(--chip-input-border-radius) + var(--stroke-size-200));
        }
        .chip-slot-shell.after-shell:not(.mobile-stack) mui-chip:last-child {
          --chip-radius-right: calc(var(--chip-input-border-radius) + var(--stroke-size-200));
        }
        :host([surface="seamless"]) mui-h-stack.chip-slot-shell,
        :host([surface="seamless"]) mui-h-stack.chip-slot-shell.mobile-stack.before-shell,
        :host([surface="seamless"]) mui-h-stack.chip-slot-shell.mobile-stack.after-shell {
          background: transparent;
          border-color: transparent;
        }
        :host([surface="seamless"][slot="top"]) mui-h-stack.chip-slot-shell.before-shell mui-chip:first-child {
          --chip-radius-bottom-left: 0px;
        }
        :host([surface="seamless"][slot="top"]) mui-h-stack.chip-slot-shell.after-shell mui-chip:last-child {
          --chip-radius-bottom-right: 0px;
        }
        :host([surface="seamless"][slot="bottom"]) mui-h-stack.chip-slot-shell.before-shell mui-chip:first-child {
          --chip-radius-top-left: 0px;
        }
        :host([surface="seamless"][slot="bottom"]) mui-h-stack.chip-slot-shell.after-shell mui-chip:last-child {
          --chip-radius-top-right: 0px;
        }
        .option {
          width: 100%;
          justify-content: flex-start;
          --button-width: 100%;
        }
      </style>

      <div class="stack">
        <mui-input
          style="
            --input-before-slot-max-width: var(--chip-input-before-max-width);
            --input-after-slot-max-width: var(--chip-input-after-max-width, var(--chip-input-before-max-width));
            --input-slot-wrap: wrap;
            --input-slot-overflow-x: ${isMobileStack ? "hidden" : "visible"};
          "
          id="${id}"
          label="${label}"
          ${description ? `description="${description}"` : ""}
          ${hideLabel ? "hide-label" : ""}
          size="${this.normalizedSize}"
          placeholder="${placeholder}"
          value="${escapeHtml(this.inputValue)}"
          ${paddingBlock ? `padding-block="${paddingBlock}"` : ""}
          ${paddingInline ? `padding-inline="${paddingInline}"` : ""}
          ${this.hasAttribute("surface") ? `surface="${this.getAttribute("surface")}"` : ""}
          ${this.hasAttribute("menu-slot") ? "menu-slot" : ""}
          ${isMobileStack ? 'slot-layout="stack-mobile"' : ""}
          ${this.disabled ? "disabled" : ""}
          aria-controls="${listId}"
          aria-autocomplete="list"
        >
          ${hasDescription ? '<slot name="description" slot="description"></slot>' : ""}
          ${chipsMarkup}
        </mui-input>

        <div id="${listId}" class="listbox" role="listbox" hidden></div>
      </div>

      ${hiddenInputs}
    `;
    this.updateListbox();
  }
}

if (!customElements.get("mui-chip-input")) {
  customElements.define("mui-chip-input", MuiChipInput);
}
