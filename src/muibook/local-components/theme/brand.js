import { generateTheme, themeCSS } from "../../../theme/generate.js";
import { runTool, themeTools } from "../../../theme/tools.js";

const key = "muibook.custom.brand";
export const brandOptions = [
  { value: "mui", label: "Mui" },
  { value: "paperclip", label: "Paperclip" },
  { value: "sensei", label: "Sensei" },
  { value: "jal", label: "JAL" },
  { value: "ana", label: "ANA" },
];

function builtInBrand(value) {
  if (value === "paperclip-punks") return "paperclip";
  return brandOptions.some(option => option.value === value) ? value : "mui";
}

export function currentBrand() {
  try {
    const value = localStorage.getItem("brand");
    return value === "custom" && savedBrand ? "custom" : builtInBrand(value);
  } catch {
    return "mui";
  }
}

function install(theme) {
  let style = document.getElementById("muibook-custom-css");
  if (!style) {
    style = document.createElement("style");
    style.id = "muibook-custom-css";
    document.head.append(style);
  }
  style.textContent = themeCSS("custom", theme.primitives, theme.modes);
}

export let savedBrand;
let previousBrand = "mui";
try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (saved) {
    // Older previews stored just the generator settings.
    const { previousBrand: previous, ...params } = saved;
    install(generateTheme(params));
    savedBrand = params;
    previousBrand = builtInBrand(previous);
  }
} catch {
  // An invalid saved configuration must not prevent loading a built-in brand.
}

function activate(brand) {
  document.documentElement.dataset.brand = brand;
  window.dispatchEvent(new Event("muibook-brand-applied"));
}

export function applyBrand(params, theme = generateTheme(params)) {
  const current = currentBrand();
  if (current !== "custom") previousBrand = current;
  localStorage.setItem(key, JSON.stringify({ ...params, previousBrand }));
  localStorage.setItem("brand", "custom");
  savedBrand = params;
  install(theme);
  activate("custom");
}

export function endBrandPreview() {
  localStorage.setItem("brand", previousBrand);
  localStorage.removeItem(key);
  savedBrand = undefined;
  document.getElementById("muibook-custom-css")?.remove();
  activate(previousBrand);
}

export function registerThemeTools(context) {
  if (!context?.registerTool) return;
  const controller = new AbortController();
  const generate = themeTools.find(tool => tool.name === "generate_theme");
  const apply = { ...generate, name: "apply_theme", description: "Preview a generated theme across Muibook in this browser only when requested. Replaces the current preview and persists across reloads. Select the brand name to edit or End theme preview to restore the previous brand." };
  for (const spec of [...themeTools, apply]) {
    try {
      context.registerTool({
        ...spec,
        async execute(args) {
          try {
            const result = runTool(spec === apply ? "generate_theme" : spec.name, args, theme => {
              if (spec === apply) applyBrand(args, theme);
              window.dispatchEvent(new CustomEvent("muibook-theme-preview", { detail: { args, theme } }));
            });
            return { content: [{ type: "text", text: JSON.stringify(result) }], isError: Boolean(result.error) };
          } catch (error) {
            return { isError: true, content: [{ type: "text", text: error.message }] };
          }
        },
        annotations: { readOnlyHint: spec !== apply && spec !== generate },
      }, { signal: controller.signal });
    } catch (error) {
      console.warn("WebMCP registration failed for " + spec.name, error);
    }
  }
  return controller;
}

const registration = registerThemeTools(document.modelContext ?? navigator.modelContext);
if (import.meta.hot) import.meta.hot.dispose(() => registration?.abort());
