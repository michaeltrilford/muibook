import { formChevron } from "../../utils/form-chevron";
import "../mui-icons/down-chevron";
import "../mui-icons/check";
import "../mui-icons/close";
import "../mui-status";
import "../mui-chip";
import { styles } from "./styles";

export type ComboboxOption = {
  value: string;
  label: string;
  description?: string;
  detail?: string;
  color?: string;
  disabled?: boolean;
  [key: string]: unknown;
};

export type ComboboxColumn = { key: string; label: string; align?: "start" | "end" };

function readArray(raw: string | null): unknown[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function element(tag: string, className: string, text = "") {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}

export class MuiCombobox extends HTMLElement {
  static formAssociated = true;
  static observedAttributes = [
    "label", "placeholder", "options", "columns", "value", "disabled", "multiple",
    "required", "name", "item-style", "placement", "size",
  ];

  private internals = this.attachInternals();
  private root = this.attachShadow({ mode: "open" });
  private input: HTMLInputElement;
  private field: HTMLElement;
  private panel: HTMLElement;
  private list: HTMLElement;
  private choices: ComboboxOption[] = [];
  private columns: ComboboxColumn[] = [];
  private selection: string[] = [];
  private selectionSummary = "";
  private active = -1;
  private query = "";
  private listeners?: AbortController;
  private fieldsetDisabled = false;
  private initialized = false;

  constructor() {
    super();
    this.root.innerHTML = `
      <style>${styles}</style>
      <label id="label" for="search"></label>
      <div class="field" part="field">
        <div class="entry input-tags">
          <div class="values"></div>
          <input id="search" role="combobox" autocomplete="off" spellcheck="false"
            aria-expanded="false" aria-autocomplete="list" aria-controls="options" />
        </div>
        <button class="clear" type="button" aria-label="Clear selection" hidden>
          <mui-icon-close size="xx-small" aria-hidden="true"></mui-icon-close>
        </button>
        <button class="toggle" type="button" tabindex="-1" aria-label="Show options" aria-controls="options">
          <mui-icon-down-chevron aria-hidden="true"></mui-icon-down-chevron>
        </button>
      </div>
      <div class="panel" part="panel" hidden>
        <div id="options" role="listbox" aria-labelledby="label"></div>
        <div class="empty" role="status" hidden>No matching options</div>
      </div>
      <span class="sr-only" role="status"></span>
    `;
    this.input = this.root.querySelector("input")!;
    this.field = this.root.querySelector(".field")!;
    this.panel = this.root.querySelector(".panel")!;
    this.list = this.root.querySelector("#options")!;
    if (typeof this.panel.showPopover === "function") this.panel.setAttribute("popover", "manual");

    this.input.addEventListener("input", (event) => {
      event.stopPropagation();
      this.query = this.input.value;
      this.open();
      this.dispatchEvent(new CustomEvent("combobox-query-change", {
        bubbles: true, composed: true, detail: { query: this.query },
      }));
    });
    this.input.addEventListener("focus", () => {
      if (!this.multiple && !this.query) this.input.select();
    });
    this.input.addEventListener("keydown", (event) => this.onKey(event));
    this.field.addEventListener("click", (event) => {
      const target = event.target as Element;
      if (this.disabled || target.closest(".values")) return;
      if (target.closest(".clear")) {
        this.commit([]);
        this.close();
        this.focus();
      } else if (target.closest(".toggle") && this.isOpen) {
        this.close();
      } else {
        this.focus();
        if (!this.isOpen) this.open();
      }
    });
    this.field.querySelector(".toggle")!.addEventListener("mousedown", (event) => event.preventDefault());
    this.panel.addEventListener("mousedown", (event) => event.preventDefault());
    this.list.addEventListener("click", (event) => {
      const row = (event.target as Element).closest<HTMLElement>('[role="option"]');
      if (row) this.choose(Number(row.dataset.index));
    });
    this.root.addEventListener("focusout", () => {
      queueMicrotask(() => {
        if (!this.root.activeElement) this.close();
      });
    });
  }

  connectedCallback() {
    this.readData();
    if (this.initialized) this.sync();
    else this.resetSelection();
    this.initialized = true;
  }

  disconnectedCallback() {
    this.close();
  }

  attributeChangedCallback(name: string, previous: string | null, next: string | null) {
    if (!this.initialized || previous === next) return;
    if (name === "options" || name === "columns") this.readData();
    if (name === "multiple" || name === "value") {
      this.resetSelection(name === "value" && this.multiple);
      return;
    }
    this.sync();
    if (this.isOpen) this.renderOptions();
  }

  get value(): string | string[] {
    return this.multiple ? [...this.selection] : this.selection[0] ?? "";
  }

  set value(value: string | string[]) {
    const raw = Array.isArray(value) ? JSON.stringify(value) : value ?? "";
    if (this.getAttribute("value") === raw) this.resetSelection(this.multiple);
    else this.setAttribute("value", raw);
  }

  get options(): ComboboxOption[] {
    return this.choices.map((option) => ({ ...option }));
  }

  set options(items: (string | ComboboxOption)[]) {
    this.setAttribute("options", typeof items === "string" ? items : JSON.stringify(items));
  }

  focus(options?: FocusOptions) {
    this.input.focus(options);
  }

  formDisabledCallback(disabled: boolean) {
    this.fieldsetDisabled = disabled;
    this.sync();
  }

  formResetCallback() {
    this.resetSelection();
  }

  get multiple() { return this.hasAttribute("multiple"); }
  set multiple(value: boolean) { this.toggleAttribute("multiple", value); }
  get disabled() { return this.hasAttribute("disabled") || this.fieldsetDisabled; }
  set disabled(value: boolean) { this.toggleAttribute("disabled", value); }
  private get isOpen() { return !this.panel.hidden; }

  private readData() {
    const seen = new Set<string>();
    this.choices = [];
    for (const item of readArray(this.getAttribute("options"))) {
      const option = typeof item === "string" ? { value: item, label: item } : item as ComboboxOption;
      if (!option || typeof option.value !== "string" || !option.value || seen.has(option.value)) continue;
      seen.add(option.value);
      this.choices.push({ ...option, label: String(option.label || option.value) });
    }
    this.columns = readArray(this.getAttribute("columns")).filter((item): item is ComboboxColumn =>
      !!item && typeof item === "object" && "key" in item && typeof item.key === "string"
      && "label" in item && typeof item.label === "string");
  }

  private resetSelection(keepOpen = false) {
    // A controlled multi-select can reconcile a choice while the user is still browsing.
    if (!keepOpen) this.close();
    const raw = this.getAttribute("value") || "";
    const values = this.multiple ? readArray(raw) : [raw];
    this.selection = [...new Set(values.filter((v): v is string => typeof v === "string" && !!v))];
    this.sync();
    if (this.isOpen) this.renderOptions(this.active);
  }

  private selectedItems(): ComboboxOption[] {
    return this.selection.map(value => this.choices.find(option => option.value === value) ?? { value, label: value });
  }

  private sync() {
    if (this.disabled) this.close();
    this.root.querySelector("label")!.textContent = this.getAttribute("label") || "Choose";
    this.input.disabled = this.disabled;
    this.input.setAttribute("aria-required", String(this.hasAttribute("required")));
    this.input.placeholder = this.getAttribute("placeholder") || "Search or select";
    this.list.setAttribute("aria-multiselectable", String(this.multiple));
    const size = this.getAttribute("size") || "medium";
    this.field.querySelector("mui-icon-down-chevron")!.setAttribute("size", formChevron(size).size);
    this.field.querySelectorAll("button").forEach(button => { button.disabled = this.disabled; });
    this.field.querySelector<HTMLButtonElement>(".clear")!.hidden = this.multiple || !this.selection.length;
    const items = this.selectedItems();
    // User edits, controlled values and form resets all pass through sync.
    const summary = items.map(item => item.label).join(", ");
    if (this.initialized && summary !== this.selectionSummary) {
      this.root.querySelector(".sr-only")!.textContent = summary || "Selection cleared";
    }
    this.selectionSummary = summary;
    if (!this.isOpen || !this.query) this.input.value = this.multiple ? "" : items[0]?.label ?? "";
    const values = this.field.querySelector(".values")!;
    values.replaceChildren();
    if (this.multiple) {
      const chips = this.getAttribute("item-style") === "chip";
      for (const item of items) {
        const tag = element(chips ? "mui-chip" : "mui-status", "value");
        tag.setAttribute("size", chips ? "x-small" : size);
        if (chips) {
          tag.textContent = item.label;
          tag.setAttribute("dismiss", "");
          tag.toggleAttribute("disabled", this.disabled);
        } else {
          const label = element("span", "tag-label", item.label);
          label.title = item.label;
          tag.append(label);
          if (item.color) tag.setAttribute("color", item.color);
          if (!this.disabled) {
            tag.setAttribute("action", "");
            const icon = document.createElement("mui-icon-close");
            icon.slot = "after";
            icon.setAttribute("aria-hidden", "true");
            tag.append(icon);
          }
        }
        if (!this.disabled) {
          tag.setAttribute("aria-label", "Remove " + item.label);
          tag.addEventListener(chips ? "dismiss" : "click", (event) => {
            event.stopPropagation();
            this.removeChoice(item.value);
          });
        }
        values.append(tag);
      }
    }
    const data = new FormData();
    const name = this.getAttribute("name");
    if (name) this.selection.forEach(value => data.append(name, value));
    this.internals.setFormValue(data);
    const missing = this.hasAttribute("required") && !this.selection.length;
    this.internals.setValidity(missing ? { valueMissing: true } : {}, missing ? "Choose an option." : "", this.input);
  }

  private commit(next: string[]) {
    this.query = "";
    this.input.value = "";
    this.selection = next;
    this.sync();
    const items = this.selectedItems().map(item => ({ ...item }));
    for (const type of ["input", "change"]) {
      this.dispatchEvent(new CustomEvent(type, { bubbles: true, composed: true, detail: { value: this.value, items } }));
    }
  }

  private removeChoice(value: string) {
    if (this.disabled) return;
    this.commit(this.selection.filter(item => item !== value));
    this.focus();
    if (this.isOpen) this.renderOptions();
  }

  private choose(index: number) {
    const option = this.choices[index];
    if (!option || option.disabled || this.disabled) return;
    if (this.multiple && this.selection.includes(option.value)) return this.removeChoice(option.value);
    if (this.multiple || this.value !== option.value) {
      this.commit(this.multiple ? [...this.selection, option.value] : [option.value]);
    }
    this.focus();
    if (this.multiple && this.isOpen) this.renderOptions(index);
    else this.close();
  }

  private onKey(event: KeyboardEvent) {
    if (event.isComposing || this.disabled) return;
    const { key } = event;
    if (key === "Backspace" && this.multiple && !this.input.value && this.selection.length) {
      event.preventDefault();
      this.removeChoice(this.selection[this.selection.length - 1]);
    } else if (key === "ArrowDown" || key === "ArrowUp") {
      event.preventDefault();
      if (!this.isOpen) {
        this.open();
        return;
      }
      const rows = Array.from(this.list.querySelectorAll<HTMLElement>('[role="option"]:not([aria-disabled="true"])'));
      if (!rows.length) return;
      const index = rows.findIndex(row => Number(row.dataset.index) === this.active);
      const next = (index + (key === "ArrowDown" ? 1 : -1) + rows.length) % rows.length;
      this.highlight(rows[next]);
    } else if (this.isOpen && key === "Enter") {
      event.preventDefault();
      if (this.active >= 0) this.choose(this.active);
    } else if (this.isOpen && key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      this.close();
    } else if (key === "Tab") {
      this.close();
    }
  }

  private open() {
    if (this.disabled) return;
    if (!this.isOpen) {
      if (!this.query) this.input.select();
      this.input.setAttribute("aria-expanded", "true");
      this.field.querySelector(".toggle")!.setAttribute("aria-label", "Hide options");
      this.panel.hidden = false;
      this.panel.showPopover?.();
      this.listeners = new AbortController();
      const { signal } = this.listeners;
      document.addEventListener("pointerdown", (event) => {
        if (!event.composedPath().includes(this)) this.close();
      }, { capture: true, signal });
      window.addEventListener("resize", this.position, { signal });
      // Scroll events inside a shadow root do not cross its boundary.
      let root = this.getRootNode();
      while (root instanceof ShadowRoot) {
        root.addEventListener("scroll", this.position, { capture: true, signal });
        root = root.host.getRootNode();
      }
      document.addEventListener("scroll", this.position, { capture: true, signal });
    }
    const current = this.query ? -1 : this.choices.findIndex(item => item.value === this.selection[0]);
    this.renderOptions(current);
  }

  private close() {
    if (!this.isOpen) return;
    this.listeners?.abort();
    this.panel.hidePopover?.();
    this.panel.hidden = true;
    this.input.setAttribute("aria-expanded", "false");
    this.input.removeAttribute("aria-activedescendant");
    this.field.querySelector(".toggle")!.setAttribute("aria-label", "Show options");
    this.query = "";
    this.input.value = this.multiple ? "" : this.selectedItems()[0]?.label ?? "";
  }

  private position = () => {
    const rect = this.field.getBoundingClientRect();
    const margin = 8;
    const width = document.documentElement.clientWidth;
    const height = document.documentElement.clientHeight;
    if (rect.bottom < 0 || rect.top > height) return this.close();
    const style = this.panel.style;
    style.minWidth = Math.min(rect.width, width - 2 * margin) + "px";
    style.maxWidth = width - 2 * margin + "px";
    const below = height - rect.bottom - margin;
    const above = rect.top - margin;
    // Keep the menu on the same side when filtering narrows the results.
    const flip = below < 280 && above > below;
    style.maxHeight = Math.min(360, Math.max(0, (flip ? above : below) - margin)) + "px";
    style.left = Math.max(margin, Math.min(rect.left, width - this.panel.offsetWidth - margin)) + "px";
    style.top = (flip ? rect.top - this.panel.offsetHeight - 4 : rect.bottom + 4) + "px";
  };

  private highlight(row?: HTMLElement) {
    this.list.querySelector(".active")?.classList.remove("active");
    this.active = row ? Number(row.dataset.index) : -1;
    if (!row) {
      this.input.removeAttribute("aria-activedescendant");
      return;
    }
    row.classList.add("active");
    this.input.setAttribute("aria-activedescendant", row.id);
    const header = this.list.querySelector<HTMLElement>(".header")?.offsetHeight ?? 0;
    const top = row.offsetTop - this.panel.scrollTop;
    if (top < header) this.panel.scrollTop = row.offsetTop - header;
    else if (top + row.offsetHeight > this.panel.clientHeight) {
      this.panel.scrollTop = row.offsetTop + row.offsetHeight - this.panel.clientHeight;
    }
  }

  private renderOptions(preferred = -1) {
    const query = this.query.trim().toLowerCase();
    const fragment = document.createDocumentFragment();
    const table = this.columns.length > 0;
    this.panel.classList.toggle("table", table);
    this.list.style.gridTemplateColumns = table
      ? [...this.columns.map(col => col.key === "label" ? "minmax(0, 1fr)" : "minmax(0, auto)"), "auto"].join(" ")
      : "minmax(0, 1fr) auto";
    const addCell = (row: HTMLElement, text: string, column: ComboboxColumn) => {
      row.append(element("span", column.align === "end" ? "end" : "", text));
    };
    if (table) {
      const header = element("div", "header");
      header.setAttribute("aria-hidden", "true");
      this.columns.forEach(col => addCell(header, col.label, col));
      fragment.append(header);
    }

    let first: HTMLElement | undefined;
    let current: HTMLElement | undefined;
    let count = 0;
    this.choices.forEach((option, index) => {
      const cells = this.columns.map(column => String(option[column.key] ?? ""));
      const terms = [option.label, ...cells, option.description, option.detail].join(" ").toLowerCase();
      if (!terms.includes(query)) return;
      count++;
      const row = element("div", "option");
      row.id = "option-" + index;
      row.dataset.index = String(index);
      row.setAttribute("role", "option");
      row.setAttribute("aria-selected", String(this.selection.includes(option.value)));
      if (option.disabled) row.setAttribute("aria-disabled", "true");
      else {
        first ??= row;
        if (preferred === index) current = row;
      }
      if (table) {
        this.columns.forEach((column, i) => addCell(row, cells[i], column));
        row.setAttribute("aria-label", this.columns.map((col, i) => col.label + " " + cells[i]).join(", "));
      } else {
        const body = element("div", "body");
        body.append(element("span", "name", option.label));
        if (option.description) body.append(element("span", "description", option.description));
        if (option.detail) body.append(element("span", "detail", option.detail));
        row.append(body);
      }
      const check = element("mui-icon-check", "check");
      check.setAttribute("size", "x-small");
      check.setAttribute("color", "currentColor");
      check.setAttribute("aria-hidden", "true");
      row.append(check);
      fragment.append(row);
    });
    this.list.replaceChildren(fragment);
    this.root.querySelector<HTMLElement>(".empty")!.hidden = count !== 0;
    this.position();
    this.highlight(current ?? first);
  }
}

if (!customElements.get("mui-combobox")) customElements.define("mui-combobox", MuiCombobox);
