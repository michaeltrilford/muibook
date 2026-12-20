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

export function colourRecipe(token) {
  const root = document.documentElement;
  const { brand, theme } = root.dataset;
  if (brand === "custom") return;
  const key = [brand, theme].join("/");
  if (!recipes.has(key)) recipes.set(key, readRecipes(root));
  const values = recipes.get(key);

  // A component can inherit its colour through several semantic aliases.
  const seen = new Set();
  while (token && !seen.has(token)) {
    seen.add(token);
    const value = values.get(token);
    if (value?.includes("--colour(")) return value;
    token = value?.match(/^var\((--[\w-]+)\)$/)?.[1];
  }
}
