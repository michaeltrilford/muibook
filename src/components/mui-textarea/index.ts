import "../mui-body";

class MuiTextarea extends HTMLElement {
  static get observedAttributes() {
    return [
      "name",
      "value",
      "placeholder",
      "id",
      "label",
      "description",
      "disabled",
      "required",
      "hide-label",
      "variant",
      "rows",
      "optional",
      "max-length",
      "size",
      "padding-block",
      "padding-inline",
      "surface",
    ];
  }

  private _changeHandler?: (e: Event) => void;
  private _textareaId = `mui-textarea-${Math.random().toString(36).slice(2, 11)}`;

  private setupDescriptionSlot() {
    const descriptionSlot = this.shadowRoot?.querySelector('slot[name="description"]') as HTMLSlotElement | null;
    descriptionSlot?.addEventListener("slotchange", () => this.syncDescriptionState());
    this.syncDescriptionState();
  }

  private syncDescriptionState() {
    const description = this.shadowRoot?.querySelector(".textarea-description") as HTMLElement | null;
    const descriptionSlot = this.shadowRoot?.querySelector('slot[name="description"]') as HTMLSlotElement | null;
    const label = this.shadowRoot?.querySelector("label");
    const textarea = this.shadowRoot?.querySelector("textarea");
    if (!description || !descriptionSlot || !textarea) return;

    const hasSlottedDescription = descriptionSlot.assignedNodes({ flatten: true }).some((node) =>
      node.nodeType === Node.ELEMENT_NODE || Boolean(node.textContent?.trim()),
    );
    const hasDescription = Boolean(this.getAttribute("description")?.trim() || hasSlottedDescription);
    description.hidden = !hasDescription;
    label?.classList.toggle("label-with-description", hasDescription);
    if (hasDescription) textarea.setAttribute("aria-describedby", description.id);
    else textarea.removeAttribute("aria-describedby");
  }
  private _documentPointerDownHandler = (event: PointerEvent) => {
    if (event.composedPath().includes(this)) return;
    const textarea = this.shadowRoot?.querySelector("textarea") as HTMLTextAreaElement | null;
    if (this.shadowRoot?.activeElement === textarea) textarea?.blur();
  };

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  get value(): string {
    const textarea = this.shadowRoot?.querySelector("textarea") as HTMLTextAreaElement | null;
    return textarea?.value ?? this.getAttribute("value") ?? "";
  }

  set value(next: string) {
    this.setAttribute("value", next ?? "");
  }

  focus(options?: FocusOptions) {
    const textarea = this.shadowRoot?.querySelector("textarea");
    if (textarea) {
      textarea.focus(options);
    } else {
      super.focus(options);
    }
  }

  connectedCallback() {
    if (!this.hasAttribute("size")) this.setAttribute("size", "medium");
    this.render();
    this.setupListener();
    document.addEventListener("pointerdown", this._documentPointerDownHandler, true);
  }

  disconnectedCallback() {
    this.cleanupListeners();
    document.removeEventListener("pointerdown", this._documentPointerDownHandler, true);
  }

  attributeChangedCallback(name: string, _oldValue: string | null, newValue: string | null): void {
    const textareaEl = this.shadowRoot?.querySelector("textarea") as HTMLTextAreaElement | null;
    if (!textareaEl) return;

    if (name === "value") {
      textareaEl.value = newValue ?? "";
      this.updateCharacterCount();
      return;
    }

    if (name === "disabled") {
      if (newValue === null || newValue === "false") {
        textareaEl.removeAttribute("disabled");
      } else {
        textareaEl.setAttribute("disabled", "");
      }
      return;
    }

    if (name === "required") {
      textareaEl.toggleAttribute("required", this.hasAttribute("required"));
      this.render();
      this.setupListener();
      return;
    }

    if (name === "rows") {
      if (newValue) {
        textareaEl.setAttribute("rows", newValue);
      }
      return;
    }

    if (["id", "placeholder", "label", "description", "hide-label", "variant", "optional", "required", "max-length", "size", "padding-block", "padding-inline", "surface"].includes(name)) {
      this.render();
      this.setupListener();
    }
  }

  cleanupListeners() {
    const textareaEl = this.shadowRoot?.querySelector("textarea");
    if (textareaEl && this._changeHandler) {
      textareaEl.removeEventListener("change", this._changeHandler);
      textareaEl.removeEventListener("input", this._changeHandler);
    }
  }

  setupListener() {
    if (!this.shadowRoot) return;

    const textareaEl = this.shadowRoot.querySelector("textarea") as HTMLTextAreaElement | null;
    if (!textareaEl) return;

    this.cleanupListeners();

    this._changeHandler = (e: Event) => {
      const target = e.target as HTMLTextAreaElement;

      this.setAttribute("value", target.value);

      const eventDetail = {
        detail: { value: target.value },
        bubbles: true,
        composed: true,
      };

      this.dispatchEvent(new CustomEvent("change", eventDetail));
      this.dispatchEvent(new CustomEvent("input", eventDetail));
      this.updateCharacterCount();
    };

    textareaEl.addEventListener("change", this._changeHandler);
    textareaEl.addEventListener("input", this._changeHandler);
    this.updateCharacterCount();
  }

  updateCharacterCount() {
    const textareaEl = this.shadowRoot?.querySelector("textarea") as HTMLTextAreaElement | null;
    const countEl = this.shadowRoot?.querySelector(".char-count") as HTMLElement | null;
    if (!textareaEl || !countEl || textareaEl.maxLength <= 0) return;
    countEl.textContent = `${textareaEl.value.length}/${textareaEl.maxLength}`;
  }

  render() {
    const name = this.getAttribute("name") || "";
    const value = this.getAttribute("value") || "";
    const placeholder = this.getAttribute("placeholder") || "";
    const id = this.getAttribute("id") || this._textareaId;
    const label = this.getAttribute("label") || "";
    const description = this.getAttribute("description") || "";
    const descriptionId = `${id}-description`;
    const hasDescription = Boolean(description.trim() || this.querySelector('[slot="description"]'));
    const optional = this.hasAttribute("optional");
    const required = this.hasAttribute("required");
    const hideLabel = this.hasAttribute("hide-label");
    const disabled = this.hasAttribute("disabled");
    const rows = this.getAttribute("rows") || "4";
    const maxLengthRaw = this.getAttribute("max-length");
    const maxLength = maxLengthRaw && Number(maxLengthRaw) > 0 ? String(Number(maxLengthRaw)) : "";
    const size = this.getAttribute("size") || "medium";
    const allowedSizes = ["x-small", "small", "medium", "large"];
    const normalizedSize = allowedSizes.includes(size) ? size : "medium";
    const descriptionSize = { "x-small": "xx-small", small: "x-small", medium: "small", large: "medium" }[normalizedSize];
    const ariaLabel = hideLabel && label ? `aria-label="${label}"` : "";
    const paddingBlock = this.getAttribute("padding-block") || "";
    const paddingInline = this.getAttribute("padding-inline") || "";

    const variant = this.getAttribute("variant") || "";
    const variantClass = variant ? variant : "";

    const html = /*html*/ `
      <style>
        :host {
          display: flex;
          flex-direction: column;
          width: 100%;
          min-height: 0;
        }
        :host([surface="seamless"]) {
          --input-background: transparent;
          --addon-background: transparent;
          --form-default-border-color: transparent;
          --form-default-border-color-hover: transparent;
        }

        label {
          display: block;
          font-size: var(--text-font-size);
          line-height: var(--text-line-height);
          font-weight: var(--font-weight-medium);
          margin-bottom: var(--space-100);
          color: var(--text-color);
        }
        :host([size="x-small"]) label {
          font-size: var(--text-font-size-xs);
          line-height: var(--text-line-height-xs);
        }
        :host([size="small"]) label {
          font-size: var(--text-font-size-s);
          line-height: var(--text-line-height-s);
        }
        :host([size="medium"]) label {
          font-size: var(--text-font-size);
          line-height: var(--text-line-height);
        }
        :host([size="large"]) label {
          font-size: var(--text-font-size-l);
          line-height: var(--text-line-height-l);
        }
        label.label-with-description { margin-block-end: var(--space-000); }
        .textarea-description { margin-block-end: var(--space-100); }
        :host([size="medium"]) .textarea-description,
        :host([size="large"]) .textarea-description { margin-block-end: var(--space-200); }

        textarea {
          flex: 1 1 auto;
          width: 100%;
          min-height: calc(
            (var(--textarea-line-height-current) * var(--textarea-rows, 4)) +
            (var(--textarea-padding-block-current) * 2) +
            (var(--stroke-size-100) * 2)
          );
          line-height: var(--textarea-line-height-current);
          padding-block: var(--textarea-padding-block, var(--textarea-padding-block-current));
          padding-inline: var(--textarea-padding-inline, var(--textarea-padding-inline-current));
          box-sizing: border-box;
          font-size: var(--textarea-font-size-current);
          border-radius: var(--form-radius-medium);
          border: var(--border-thin);
          border-color: var(--form-default-border-color);
          color: var(--form-default-text-color);
          background: var(--input-background);
          resize: vertical;
          font-family: var(--font-family);
          --textarea-font-size-current: var(--text-font-size);
          --textarea-line-height-current: var(--text-line-height);
          --textarea-padding-block-current: var(--space-200);
          --textarea-padding-inline-current: var(--space-300);
        }
        textarea.size-x-small {
          --textarea-focus-outline-default: var(--stroke-size-200) var(--stroke-solid) var(--outline-color);
          --textarea-font-size-current: var(--text-font-size-xs);
          --textarea-line-height-current: var(--text-line-height-xs);
          --textarea-padding-block-current: var(--space-050);
          --textarea-padding-inline-current: var(--space-200);
          border-radius: var(--form-radius-x-small);
        }
        textarea.size-small {
          --textarea-focus-outline-default: var(--stroke-size-200) var(--stroke-solid) var(--outline-color);
          --textarea-font-size-current: var(--text-font-size-s);
          --textarea-line-height-current: var(--text-line-height-s);
          --textarea-padding-block-current: calc(var(--space-100) - (var(--stroke-size-100) / 2));
          --textarea-padding-inline-current: var(--space-300);
          border-radius: var(--form-radius-small);
        }
        textarea.size-medium {
          --textarea-focus-outline-default: var(--outline-medium);
          --textarea-font-size-current: var(--text-font-size);
          --textarea-line-height-current: var(--text-line-height);
          --textarea-padding-block-current: var(--space-200);
          --textarea-padding-inline-current: var(--space-300);
          border-radius: var(--form-radius-medium);
        }
        textarea.size-large {
          --textarea-focus-outline-default: var(--outline-thick);
          --textarea-font-size-current: var(--text-font-size-l);
          --textarea-line-height-current: var(--text-line-height-l);
          --textarea-padding-block-current: var(--space-300);
          --textarea-padding-inline-current: var(--space-400);
          border-radius: var(--form-radius-large);
        }
        :host([menu-slot]) textarea.size-x-small {
          border-radius: calc(var(--form-radius-x-small) - var(--stroke-size-200));
        }
        :host([menu-slot]) textarea.size-small {
          border-radius: calc(var(--form-radius-small) - var(--stroke-size-200));
        }
        :host([menu-slot]) textarea.size-medium {
          border-radius: calc(var(--form-radius-medium) - var(--stroke-size-400));
        }
        :host([menu-slot]) textarea.size-large {
          border-radius: calc(var(--form-radius-large) - var(--space-200));
        }
        textarea:hover {
          border-color: var(--form-default-border-color-hover);
          color: var(--form-default-text-color-hover);
        }

        textarea:focus {
          outline: var(--textarea-focus-outline, var(--textarea-focus-outline-default, var(--outline-medium)));
        }

        textarea:disabled {
          opacity: 0.4;
          cursor: not-allowed;
          background-color: var(--input-background-disabled);
        }

        textarea.success {
          color: var(--form-success-text-color);
          border-color: var(--form-success-border-color);
          box-shadow: 0 0 0 2px var(--form-success-border-color);
        }

        textarea.warning {
          color: var(--form-warning-text-color);
          border-color: var(--form-warning-border-color);
          box-shadow: 0 0 0 2px var(--form-warning-border-color);
        }

        textarea.error {
          color: var(--form-error-text-color);
          border-color: var(--form-error-border-color);
          box-shadow: 0 0 0 2px var(--form-error-border-color);
        }

        textarea.success:hover {
          color: var(--form-success-text-color-hover);
          border-color: var(--form-success-border-color-hover);
          box-shadow: 0 0 0 2px var(--form-success-border-color-hover);
        }

        textarea.warning:hover {
          color: var(--form-warning-text-color-hover);
          border-color: var(--form-warning-border-color-hover);
          box-shadow: 0 0 0 2px var(--form-warning-border-color-hover);
        }

        textarea.error:hover {
          color: var(--form-error-text-color-hover);
          border-color: var(--form-error-border-color-hover);
          box-shadow: 0 0 0 2px var(--form-error-border-color-hover);
        }

        textarea::placeholder {
          color: var(--form-default-placeholder-color);
          opacity: 1;
        }

        textarea:hover::placeholder {
          color: var(--form-default-placeholder-color-hover);
        }

        textarea:focus::placeholder {
          color: var(--form-default-placeholder-color-focus);
        }

        textarea:disabled::placeholder {
          color: var(--form-default-placeholder-color-disabled);
        }

        .vh {
          position: absolute;
          width: 1px;
          height: 1px;
          margin: -1px;
          padding: 0;
          overflow: hidden;
          clip: rect(0 0 0 0);
          white-space: nowrap;
          border: 0;
        }
        .meta {
          display: flex;
          justify-content: flex-end;
          min-height: 1.8rem;
        }
        :host([size="x-small"]) .meta {
          margin-top: var(--space-100);
        }
        :host([size="small"]) .meta {
          margin-top: var(--space-100);
        }
        :host([size="medium"]) .meta {
          margin-top: var(--space-100);
        }
        :host([size="large"]) .meta {
          margin-top: var(--space-200);
        }
        .char-count {
          color: var(--text-color-secondary);
          font-variant-numeric: tabular-nums;
        }
        :host([size="x-small"]) .char-count {
          font-size: var(--text-font-size-xxs);
          line-height: var(--text-line-height-xxs);
        }
        :host([size="small"]) .char-count {
          font-size: var(--text-font-size-xs);
          line-height: var(--text-line-height-xs);
          margin-inline-end: var(--space-025);
        }
        :host([size="medium"]) .char-count {
          font-size: var(--text-font-size-s);
          line-height: var(--text-line-height-s);
          margin-inline-end: var(--space-050);
        }
        :host([size="large"]) .char-count {
          font-size: var(--text-font-size-m);
          line-height: var(--text-line-height-m);
          margin-inline-end: var(--space-100);
        }
        .optional {
          color: var(--text-color-secondary);
          display: inline-flex;
          align-items: center;
          gap: var(--space-050);
          font-size: var(--text-font-size-xs);
          line-height: var(--text-line-height-xs);
          text-transform: uppercase;
          font-weight: var(--font-weight-medium);
        }
        :host([size="x-small"]) .optional {
          font-size: var(--text-font-size-xs);
          line-height: var(--text-line-height-xs);
        }
        :host([size="small"]) .optional {
          font-size: var(--text-font-size-xs);
          line-height: var(--text-line-height-xs);
        }
        :host([size="medium"]) .optional {
          font-size: var(--text-font-size-s);
          line-height: var(--text-line-height-s);
        }
        :host([size="large"]) .optional {
          font-size: var(--text-font-size);
          line-height: var(--text-line-height);
        }
        .optional-dot {
          display: inline-flex;
          align-items: center;
          line-height: 1;
        }
        .optional-text {
          transform: translateY(calc(var(--stroke-size-100) * -1));
        }
        .required {
          color: var(--feedback-attention-text, var(--text-color-attention));
          font-weight: var(--font-weight-bold);
        }
      </style>

      ${
        label
          ? `<label for="${id}" class="${[hideLabel ? "vh" : "", hasDescription ? "label-with-description" : ""].filter(Boolean).join(" ")}">${label}${
              optional
                ? ' <span class="optional"><span class="optional-dot" aria-hidden="true">•</span><span class="optional-text">Optional</span></span>'
                : ""
            }${required ? ' <span class="required" aria-hidden="true">*</span>' : ""}</label>`
          : ""
      }
      <div id="${descriptionId}" class="textarea-description"${hasDescription ? "" : " hidden"}>
        <slot name="description">${description ? `<mui-body variant="secondary" size="${descriptionSize}">${description}</mui-body>` : ""}</slot>
      </div>

        <textarea
        id="${id}"
        name="${name}"
        class="${[variantClass, `size-${normalizedSize}`].filter(Boolean).join(" ")}"
        style="--textarea-rows: ${rows};${paddingBlock ? `--textarea-padding-block: ${paddingBlock};` : ""}${paddingInline ? `--textarea-padding-inline: ${paddingInline};` : ""}"
        rows="${rows}"
        placeholder="${placeholder}"
        ${maxLength ? `maxlength="${maxLength}"` : ""}
        ${disabled ? "disabled" : ""}
        ${required ? "required" : ""}
        ${hasDescription ? `aria-describedby="${descriptionId}"` : ""}
        ${ariaLabel}
      >${value}</textarea>
      ${maxLength ? '<div class="meta"><span class="char-count"></span></div>' : ""}
    `;

    this.shadowRoot!.innerHTML = html;
    this.setupDescriptionSlot();

    if (!label) {
      console.warn("mui-textarea: Missing required 'label' attribute for accessibility.");
    }
  }
}

if (!customElements.get("mui-textarea")) {
  customElements.define("mui-textarea", MuiTextarea);
}
