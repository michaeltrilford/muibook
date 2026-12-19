export const muiApi = {
  "mui-file-upload": {
    description: "Selects local files and displays app-controlled upload progress. The host application handles transfers.",
    attributes: [
      { name: "variant", type: { text: '"default" | "dropzone" | "compact"' }, default: "default", description: "Shows a form picker, a drop area with a browse button or a compact attachment button." },
      { name: "accepted-file-types", type: { text: "string" }, description: "Comma-separated extensions, MIME types or wildcards such as image/*,.pdf. Applies to browsing, drops and addFiles." },
      { name: "current-file-name", type: { text: "string" }, description: "Initial picker label. Restored when the selection is cleared." },
      { name: "multiple", type: { text: "boolean" }, default: "false", description: "Appends selections. The single-file picker replaces its previous selection." },
      { name: "max-files", type: { text: "number" }, description: "Positive total file limit across selections when multiple is enabled." },
      { name: "max-file-size", type: { text: "string" }, description: "Per-file limit in bytes or decimal units such as 500KB, 10MB or 1GB." },
      { name: "preview", type: { text: "boolean" }, default: "false", description: "Shows local thumbnails for images. Other files keep their extension icons." },
      { name: "disabled", type: { text: "boolean" }, default: "false", description: "Disables picking, dropping and file actions. The app can still update progress or reset." },
      { name: "acceptedfiletypes", type: { text: "string" }, description: "Compatibility alias for accepted-file-types." },
      { name: "currentfilename", type: { text: "string" }, description: "Compatibility alias for current-file-name." },
    ],
    members: [
      { kind: "method", name: "focus", description: "Moves focus to the visible file picker control." },
      { kind: "method", name: "addFiles", description: "addFiles(files) accepts an iterable of File objects using the same validation as the picker." },
      { kind: "method", name: "setFileState", description: "setFileState(file, { status, progress?, message? }) updates the original File. Use selected, uploading, success, error or cancelled. Progress is 0–100. Returns false for a removed file." },
      { kind: "method", name: "reset", description: "Clears the selection, previews and errors. Restores the initial label." },
      { kind: "field", name: "files", type: { text: "File[]" }, description: "Read-only snapshot of the current selection, in display order." },
    ],
    events: [
      { name: "file-upload", description: "Fires once per accepted file with detail.file. Selection alone does not start a transfer." },
      { name: "file-reject", description: "Fires for each skipped file with detail.file, detail.reason (type, size, count or duplicate) and detail.message." },
      { name: "file-remove", description: "Fires with detail.file for each removed, replaced or reset file. Stop pending work for this file." },
      { name: "file-cancel", description: "Fires with detail.file when the user cancels. Abort the transfer in the app." },
      { name: "file-retry", description: "Fires with detail.file when the user retries a failed or cancelled file. Restart the transfer in the app." },
    ],
  },
};
