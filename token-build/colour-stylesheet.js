import postcss from "postcss";
import { fallbackCSS } from "../src/muibook/css/storefront-colours.js";

// Test a colour declaration with literal arguments. A var() or a custom
// property can defer validation even when the browser cannot call --colour().
export const colourQuery = "@supports (color: --colour(red, 500, 50%))";

export function colourStylesheet(source, definition) {
  const fallback = fallbackCSS(source);
  if (fallback.includes("--colour(")) throw Error("Unsupported dynamic colour recipe in mui-tokens.css");

  // Repeat only affected tokens. Keep every declaration of those names in
  // cascade order, including overrides that use a plain colour or an alias.
  const overrides = postcss.parse(source);
  const names = new Set();
  overrides.walkDecls(decl => {
    if (decl.value.includes("--colour(")) names.add(decl.prop);
  });
  overrides.walkComments(comment => comment.remove());
  overrides.walkDecls(decl => {
    if (!names.has(decl.prop)) decl.remove();
  });
  overrides.walkRules(rule => {
    if (!rule.nodes.length) rule.remove();
  });

  const native = (definition.trim() + "\n\n" + overrides.toString().trim()).replace(/^(?=.)/gm, "  ");
  return "/* Generated from token-build/mui-tokens.css by npm run token-build. */\n" +
    fallback + "\n/* Native CSS functions where supported. */\n" + colourQuery + " {\n" + native + "\n}\n";
}
