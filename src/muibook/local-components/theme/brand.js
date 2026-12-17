import { generateTheme, themeCSS } from "../../../theme/generate.js";
import { runTool, themeTools } from "../../../theme/tools.js";

const key = "muibook.custom.brand";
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
try {
  const params = JSON.parse(localStorage.getItem(key));
  if (params) {
    install(generateTheme(params));
    savedBrand = params;
  }
} catch {
  // An invalid saved configuration must not prevent loading a built-in brand.
}

export function applyBrand(params, theme) {
  localStorage.setItem(key, JSON.stringify(params));
  localStorage.setItem("brand", "custom");
  savedBrand = params;
  install(theme);
  document.documentElement.dataset.brand = "custom";
  window.dispatchEvent(new Event("muibook-brand-applied"));
}

export function registerThemeTools(context) {
  if (!context?.registerTool) return;
  const controller = new AbortController();
  const generate = themeTools.find(tool => tool.name === "generate_theme");
  const apply = { ...generate, name: "apply_theme", description: "Apply and save a generated brand across this Muibook site in this browser. Only when requested. Replaces the saved custom brand. Use the brand menu to switch back." };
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
