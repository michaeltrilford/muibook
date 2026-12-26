import "../mui-button";
import "../mui-icons/add";
import "../mui-icons/up-arrow";
import "../mui-progress";
import { formatSize, matchesType, sizeLimit } from "./files";
import { styles } from "./styles";

type FileState = {
  status: "selected" | "uploading" | "success" | "error" | "cancelled";
  progress?: number;
  message?: string;
};

type Entry = {
  file: File;
  state: FileState;
  row: HTMLLIElement;
  url?: string;
};

class MuiFileUpload extends HTMLElement {
  static get observedAttributes() {
    return [
      "accepted-file-types",
      "current-file-name",
      "acceptedfiletypes",
      "currentfilename",
      "variant",
      "multiple",
      "max-files",
      "max-file-size",
      "preview",
      "disabled",
    ];
  }

  private entries: Entry[] = [];
  private replacing?: Entry;
  private picker: HTMLButtonElement;
  private input: HTMLInputElement;
  private list: HTMLUListElement;
  private errors: HTMLElement;
  private announcement: HTMLElement;

  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = /*html*/ `
      <style>${styles}</style>
      <div class="controls">
        <button type="button" class="picker" aria-describedby="limits">
          <span class="upload-icon" aria-hidden="true"><mui-icon-up-arrow size="medium"></mui-icon-up-arrow></span>
          <span class="attach-icon" aria-hidden="true"><mui-icon-add size="x-small"></mui-icon-add></span>
          <span class="label"></span>
          <span id="limits" class="hint" aria-hidden="true"></span>
          <span class="browse"></span>
        </button>
        <mui-button class="clear" size="x-small" variant="tertiary" hidden>Remove</mui-button>
      </div>
      <input type="file" hidden>
      <div class="errors" role="alert"></div>
      <ul aria-label="Selected files"></ul>
      <div class="sr-only" role="status" aria-atomic="true"></div>
    `;
    this.picker = root.querySelector("button")!;
    this.input = root.querySelector("input")!;
    this.list = root.querySelector("ul")!;
    this.errors = root.querySelector(".errors")!;
    this.announcement = root.querySelector("[role=status]")!;
    this.picker.addEventListener("click", () => this.browse());
    root.querySelector(".clear")!.addEventListener("click", () => {
      if (this.hasAttribute("disabled")) return;
      this.reset();
      this.focus();
    });
    this.input.addEventListener("cancel", () => this.finishBrowse());
    this.input.addEventListener("change", () => {
      const files = Array.from(this.input.files ?? []);
      const target = this.replacing;
      this.finishBrowse();
      if (files.length) this.select(files, target);
    });
    this.picker.addEventListener("dragover", (event) => {
      if (!this.isFileDrag(event)) return;
      event.preventDefault();
      if (this.picker.disabled) return;
      this.picker.classList.add("dragging");
    });
    this.picker.addEventListener("dragleave", (event) => {
      if (!this.picker.contains(event.relatedTarget as Node | null)) this.picker.classList.remove("dragging");
    });
    this.picker.addEventListener("drop", (event) => {
      this.picker.classList.remove("dragging");
      if (!this.isFileDrag(event)) return;
      event.preventDefault();
      event.stopPropagation();
      this.select(Array.from(event.dataTransfer!.files));
    });
  }

  connectedCallback() {
    this.sync();
  }

  disconnectedCallback() {
    this.finishBrowse();
    this.picker.classList.remove("dragging");
    this.entries.forEach((entry) => this.releasePreview(entry));
  }

  attributeChangedCallback(_name: string, oldValue: string | null, newValue: string | null) {
    if (oldValue === newValue || !this.isConnected) return;
    this.errors.replaceChildren();
    this.picker.classList.remove("dragging");
    this.sync();
  }

  get acceptedFileTypes() {
    return this.getAttribute("accepted-file-types") ?? this.getAttribute("acceptedfiletypes") ?? "";
  }

  set acceptedFileTypes(value: string) {
    this.setAttribute("accepted-file-types", value);
  }

  get currentFileName() {
    return this.getAttribute("current-file-name") ?? this.getAttribute("currentfilename") ?? "";
  }

  set currentFileName(value: string) {
    this.setAttribute("current-file-name", value);
  }

  get selectedFileName() {
    return this.entries[0]?.file.name ?? null;
  }

  get files() {
    return this.entries.map((entry) => entry.file);
  }

  focus(options?: FocusOptions) {
    this.picker.focus(options);
  }

  addFiles(files: Iterable<File>) {
    this.select(Array.from(files));
  }

  private clearEntries() {
    const removed = this.entries.splice(0);
    for (const entry of removed) {
      this.releasePreview(entry);
      entry.row.remove();
    }
    return removed;
  }

  reset() {
    const removed = this.clearEntries();
    this.finishBrowse();
    this.errors.replaceChildren();
    this.sync();
    this.announcement.textContent = removed.length ? "Selection cleared" : "";
    for (const { file } of removed) this.emit("file-remove", { file });
  }

  setFileState(file: File, state: FileState) {
    const entry = this.entries.find((item) => item.file === file);
    if (!entry) return false;
    const previous = entry.state;
    entry.state = { ...state };
    if (previous.status !== state.status) this.syncPicker();
    this.syncRow(entry);
    if (previous.status !== state.status || previous.message !== state.message) {
      // The progressbar exposes the current percentage without announcing every tick.
      const message = state.status === "uploading" && !state.message ? "Uploading" : entry.row.querySelector(".status")!.textContent;
      this.announcement.textContent = file.name + " " + message;
    }
    return true;
  }

  private emit(name: string, detail: { file: File; reason?: string; message?: string }) {
    const event = new CustomEvent(name, { detail, bubbles: true, composed: true });
    this.dispatchEvent(event);
  }

  private isFileDrag(event: DragEvent) {
    return this.getAttribute("variant") === "dropzone" && event.dataTransfer?.types.includes("Files");
  }

  private browse(entry?: Entry) {
    if (this.picker.disabled) return;
    this.replacing = entry;
    this.input.multiple = !entry && this.hasAttribute("multiple");
    this.input.click();
  }

  private finishBrowse() {
    this.replacing = undefined;
    this.input.value = "";
    this.input.multiple = this.hasAttribute("multiple");
  }

  private get limit() {
    if (!this.hasAttribute("multiple")) return 1;
    const count = Number(this.getAttribute("max-files"));
    return Number.isInteger(count) && count > 0 ? count : Infinity;
  }

  private select(files: File[], target?: Entry) {
    if (!files.length || this.hasAttribute("disabled") || (target && !this.entries.includes(target))) return;
    const maxBytes = sizeLimit(this.getAttribute("max-file-size"));
    const multiple = this.hasAttribute("multiple");
    const selected: File[] = [];
    const removed: File[] = [];
    const rejected = [];
    this.errors.replaceChildren();

    // Validate before replacing so an invalid choice never discards the old file.
    for (const file of files) {
      const replace = !selected.length && (target || !multiple);
      if (!matchesType(file, this.acceptedFileTypes)) {
        rejected.push({ file, reason: "type", message: "Choose a file matching " + this.acceptedFileTypes + "." });
      } else if (maxBytes && file.size > maxBytes) {
        rejected.push({ file, reason: "size", message: "Maximum file size is " + formatSize(maxBytes) + "." });
      } else if (!replace && this.entries.length >= this.limit) {
        rejected.push({
          file,
          reason: "count",
          message: this.limit === 1 ? "Choose one file." : `Choose up to ${this.limit} files.`,
        });
      } else if (this.entries.some((item) => item.file === file)) {
        rejected.push({ file, reason: "duplicate", message: "Already selected." });
      } else {
        const entry = this.createEntry(file);
        if (replace && target) {
          this.entries[this.entries.indexOf(target)] = entry;
          this.releasePreview(target);
          target.row.replaceWith(entry.row);
          removed.push(target.file);
        } else {
          // Removing multiple preserves the current batch until a new single selection succeeds.
          if (!multiple) {
            for (const old of this.clearEntries()) removed.push(old.file);
          }
          this.entries.push(entry);
          this.list.append(entry.row);
        }
        selected.push(file);
      }
    }
    this.sync();
    for (const { file, message } of rejected) {
      const error = document.createElement("div");
      error.textContent = file.name + " — " + message;
      this.errors.append(error);
    }
    if (selected.length) {
      this.announcement.textContent =
        selected.length === 1 ? selected[0].name + " selected" : `${selected.length} files selected`;
    }
    if (target) this.focus();
    for (const file of removed) this.emit("file-remove", { file });
    for (const rejection of rejected) this.emit("file-reject", rejection);
    for (const file of selected) {
      if (this.entries.some((entry) => entry.file === file)) this.emit("file-upload", { file });
    }
  }

  private createEntry(file: File): Entry {
    const row = document.createElement("li");
    row.innerHTML = /*html*/ `
      <div class="file">
        <div class="art" aria-hidden="true"><span class="extension"></span></div>
        <div class="info">
          <div class="name" dir="auto"></div>
          <div class="meta"><span class="size"></span> · <span class="status"></span></div>
          <mui-progress hidden role="progressbar"></mui-progress>
        </div>
      </div>
      <div class="actions">
        <mui-button variant="tertiary" size="x-small" data-action="cancel">Cancel</mui-button>
        <mui-button variant="secondary" size="x-small" data-action="retry">Retry</mui-button>
        <mui-button variant="tertiary" size="x-small" data-action="replace">Replace</mui-button>
        <mui-button variant="tertiary" size="x-small" data-action="remove">Remove</mui-button>
      </div>
    `;
    const entry: Entry = { file, row, state: { status: "selected" } };
    const name = row.querySelector<HTMLElement>(".name")!;
    name.textContent = name.title = file.name;
    row.querySelector(".size")!.textContent = formatSize(file.size);
    row.querySelector(".extension")!.textContent = (
      file.name.match(/\.([a-z0-9]{1,4})$/i)?.[1] ?? "File"
    ).toUpperCase();
    row.querySelector("mui-progress")!.setAttribute("aria-label", file.name);
    for (const button of row.querySelectorAll<HTMLElement>("[data-action]")) {
      const context = document.createElement("span");
      context.className = "sr-only";
      context.textContent = " " + file.name;
      button.append(context);
      button.addEventListener("click", () => {
        if (button.hidden || this.hasAttribute("disabled")) return;
        this.handleAction(entry, button.dataset.action!);
      });
    }
    return entry;
  }

  private handleAction(entry: Entry, action: string) {
    const { file } = entry;
    if (!this.entries.includes(entry)) return;
    if (action === "replace") return this.browse(entry);
    if (action === "remove") {
      this.entries.splice(this.entries.indexOf(entry), 1);
      this.releasePreview(entry);
      entry.row.remove();
      this.errors.replaceChildren();
      this.sync();
      this.announcement.textContent = file.name + " removed";
      this.focus();
      this.emit("file-remove", { file });
      return;
    }
    const retry = action === "retry";
    this.setFileState(file, { status: retry ? "selected" : "cancelled" });
    this.emit(retry ? "file-retry" : "file-cancel", { file });
  }

  private sync() {
    this.input.accept = this.acceptedFileTypes;
    this.input.multiple = !this.replacing && this.hasAttribute("multiple");
    this.input.disabled = this.hasAttribute("disabled");
    const hints = [this.acceptedFileTypes || "Any file type"];
    const maxBytes = sizeLimit(this.getAttribute("max-file-size"));
    if (maxBytes) hints.push(formatSize(maxBytes) + " per file");
    if (Number.isFinite(this.limit)) hints.push(this.limit === 1 ? "1 file" : `Up to ${this.limit} files`);
    this.picker.querySelector(".hint")!.textContent = hints.join(" · ");
    this.syncPicker();
    for (const entry of this.entries) {
      this.syncRow(entry);
      this.syncPreview(entry);
    }
  }

  private get inlineSelection() {
    return (
      !["dropzone", "compact"].includes(this.getAttribute("variant") || "") &&
      !this.hasAttribute("preview") &&
      !this.hasAttribute("multiple") &&
      this.entries.length === 1 &&
      this.entries[0].state.status === "selected"
    );
  }

  private syncPicker() {
    const variant = this.getAttribute("variant");
    const disabled = this.hasAttribute("disabled");
    const multiple = this.hasAttribute("multiple");
    const inline = this.inlineSelection;
    const clear = this.shadowRoot!.querySelector<HTMLElement>(".clear")!;
    clear.hidden = !inline;
    clear.toggleAttribute("disabled", disabled);
    this.picker.disabled = disabled;
    const label = this.picker.querySelector(".label")!;
    const browse = this.picker.querySelector(".browse")!;
    const dropzone = variant === "dropzone";
    const empty = dropzone ? (multiple ? "Drop files here" : "Drop a file here") : "No file selected";
    const initial = this.currentFileName || empty;
    label.textContent = inline ? this.selectedFileName : initial;
    if (variant === "compact") browse.textContent = multiple ? "Attach files" : "Attach file";
    else if (inline) browse.textContent = "Replace";
    else browse.textContent = multiple ? "Browse files" : "Browse";
    if (!inline && !dropzone && this.entries.length) label.textContent = `${this.entries.length} selected`;
  }

  private syncRow(entry: Entry) {
    const { row, state } = entry;
    row.hidden = this.inlineSelection;
    row.dataset.state = state.status;
    const uploading = state.status === "uploading";
    const progress = Number.isFinite(state.progress) ? Math.min(100, Math.max(0, Math.round(state.progress!))) : 0;
    const labels = {
      selected: "Selected",
      uploading: `Uploading ${progress}%`,
      success: "Uploaded",
      error: "Upload failed",
      cancelled: "Cancelled",
    };
    row.querySelector(".status")!.textContent = state.message || labels[state.status];
    const bar = row.querySelector<HTMLElement>("mui-progress")!;
    bar.hidden = !uploading;
    if (uploading) {
      bar.setAttribute("progress", String(progress));
      bar.setAttribute("aria-valuenow", String(progress));
    }
    const retry = state.status === "error" || state.status === "cancelled";
    const focused = this.shadowRoot!.activeElement;
    for (const button of row.querySelectorAll<HTMLElement>("[data-action]")) {
      const action = button.dataset.action;
      button.hidden = action === "retry" ? !retry : action === "cancel" ? !uploading : uploading;
      button.toggleAttribute("disabled", this.hasAttribute("disabled"));
    }
    if (focused instanceof HTMLElement && row.contains(focused) && (focused.hidden || row.hidden)) {
      if (row.hidden) this.focus();
      else row.querySelector<HTMLElement>("mui-button:not([hidden])")?.focus();
    }
  }

  private releasePreview(entry: Entry) {
    if (!entry.url) return;
    URL.revokeObjectURL(entry.url);
    entry.url = undefined;
    entry.row.querySelector("img")?.remove();
    entry.row.querySelector<HTMLElement>(".extension")!.hidden = false;
  }

  private syncPreview(entry: Entry) {
    if (!this.isConnected || !this.hasAttribute("preview")) return this.releasePreview(entry);
    if (entry.url || !entry.file.type.startsWith("image/")) return;
    const img = document.createElement("img");
    img.alt = "";
    img.addEventListener(
      "error",
      () => {
        if (entry.url === img.src) this.releasePreview(entry);
      },
      { once: true },
    );
    entry.url = URL.createObjectURL(entry.file);
    img.src = entry.url;
    entry.row.querySelector<HTMLElement>(".extension")!.hidden = true;
    entry.row.querySelector(".art")!.append(img);
  }
}

if (!customElements.get("mui-file-upload")) {
  customElements.define("mui-file-upload", MuiFileUpload);
}
