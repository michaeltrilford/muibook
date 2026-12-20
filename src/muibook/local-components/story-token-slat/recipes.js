import mui from "../../../../token-build/mui-tokens.css?raw";
import ana from "../../css/themes/ana/index.css?raw";
import jal from "../../css/themes/jal/index.css?raw";
import sensei from "../../css/themes/sensei/index.css?raw";
import paperclip from "../../css/themes/paperclip/index.css?raw";

// Read the uncompiled declarations without applying them to the storefront.
// Within each theme, :where() defaults precede root rules and mode overrides.
const sheet = new CSSStyleSheet();
sheet.replaceSync([mui, ana, jal, sensei, paperclip].join("\n"));
const rules = Array.from(sheet.cssRules).filter(rule => rule.style);
const recipes = new Map();

function readRecipes(root) {
  const values = new Map();
  const matching = rules.filter(rule => root.matches(rule.selectorText));
  const priority = rule => rule.selectorText.startsWith(":where(") ? 0
    : rule.selectorText.startsWith("html[data-brand") && rule.selectorText.includes("[data-theme") ? 2 : 1;

  for (const { style } of matching.sort((a, b) => priority(a) - priority(b))) {
    for (const name of style) {
      if (name.startsWith("--")) values.set(name, style.getPropertyValue(name).trim());
    }
  }
  return values;
}

export function colourRecipe(token, resolved) {
  const root = document.documentElement;
  const { brand, theme } = root.dataset;
  if (brand === "custom") return;
  const key = [brand, theme].join("/");
  if (!recipes.has(key)) recipes.set(key, readRecipes(root));
  const values = recipes.get(key);

  // A component can inherit its colour through several semantic aliases.
  const seen = new Set();
  let prefix = "";
  let fallback;
  while (token && !seen.has(token)) {
    seen.add(token);
    const value = values.get(token);
    if (value?.includes("--colour(") || value?.startsWith("color-mix(")) {
      // Keep the named seed and show the active mode's strength or opacity.
      return prefix + value.replace(/var\((--feedback-[\w-]+-(?:strength|opacity))\)/g,
        (reference, name) => values.get(name) ?? reference);
    }

    // Keep the rendered dimensions and follow the final colour reference.
    const shadow = /^--shadow-(thin|medium|thick)$/.test(token);
    const colour = shadow
      ? value?.match(/ var\((--[\w-]+)\)$/)?.[1]
      : value?.match(/\svar\((--(?:[\w-]+-)?(?:border|outline)-color(?:-[\w-]+)?)\)$/)?.[1];
    if (colour) {
      prefix = resolved.match(shadow ? /^(?:\S+\s+){3}/ : /^(?:\S+\s+){2}/)?.[0];
      if (!prefix) return;
      fallback = `${prefix}var(${colour})`;
      token = colour;
      continue;
    }
    // Keep the final colour reference regardless of how the browser serialises it.
    const alias = value?.match(/^var\((--[\w-]+)\)$/)?.[1];
    if (alias && (prefix || CSS.supports("color", resolved))) fallback = prefix + value;
    token = alias;
  }
  return fallback;
}
