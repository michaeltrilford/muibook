import { fallbackCSS } from "../../css/storefront-colours.js";
import muiBrand from "../../../../public/css/mui-brand.css?raw";
import muiTheme from "../../../../token-build/mui-tokens.css?raw";
import senseiBrand from "../../css/themes/sensei/brand.css?raw";
import senseiTheme from "../../css/themes/sensei/index.css?raw";
import jalBrand from "../../css/themes/jal/brand.css?raw";
import jalTheme from "../../css/themes/jal/index.css?raw";
import anaBrand from "../../css/themes/ana/brand.css?raw";
import anaTheme from "../../css/themes/ana/index.css?raw";
import paperclipBrand from "../../css/themes/paperclip/brand.css?raw";
import paperclipTheme from "../../css/themes/paperclip/index.css?raw";

// Keep all theme overrides inside the preview, including the colour probe.
export const previewCSS = [
  muiBrand, muiTheme, senseiBrand, senseiTheme, jalBrand, jalTheme,
  anaBrand, anaTheme, paperclipBrand, paperclipTheme,
].map(css => fallbackCSS(css).replaceAll("html", "figure[data-brand]")).join("\n");

// Snapshot the original swatches in the order of the colour controls.
// The reference stays independent of changes to the theme's dynamic recipes.
const themes = {
  sensei: {
    label: "Sensei", feedback: "green", actions: ["green", "green"],
    alert: [
      ["oklch(0.93 0.06 145.02)", "oklch(0.69 0.23 142.56)", "oklch(0.54 0.18 142.51)", "oklch(0.17 0.06 142.49)", "oklch(0.62 0.21 142.53)"],
      ["oklch(0.47 0.16 142.49)", "oklch(0.62 0.21 142.53)", "oklch(0.97 0.03 145.28)", "oklch(0.93 0.06 145.02)", "oklch(0.93 0.06 145.02)"],
    ],
    badge: [["oklch(0.77 0.25 142.61)", "white"], ["oklch(0.84 0.14 144.15)", "oklch(0.17 0.06 142.49)"]],
    buttons: [
      ["oklch(0.38 0.13 142.49)", "white", "oklch(0.47 0.16 142.49)", "oklch(0.24 0.08 142.49)", "oklch(0.38 0.13 142.49)"],
      ["var(--green)", "oklch(0.17 0.06 142.49)", "oklch(0.84 0.14 144.15)", "oklch(0.84 0.14 144.15)", "oklch(0.88 0.1 144.61)"],
    ],
  },
  mui: {
    label: "Mui", feedback: "green", actions: ["grey", "grey"],
    alert: [
      ["oklch(96.2% 0.034 145)", "oklch(63% 0.200 145)", "oklch(46% 0.140 145)", "oklch(35.109% 0.00004 271.152)", "oklch(63% 0.200 145)"],
      ["oklch(52% 0.160 145)", "oklch(84.5% 0.160 145)", "oklch(96.2% 0.034 145)", "oklch(94.047% 0.00009 271.152)", "oklch(92% 0.075 145)"],
    ],
    badge: [["color-mix(in srgb, oklch(88% 0.120 145) 100%, white 30%)", "oklch(35.109% 0.00004 271.152)"], ["oklch(84.5% 0.160 145)", "oklch(35.109% 0.00004 271.152)"]],
    buttons: [
      ["oklch(35.109% 0.00004 271.152)", "white", "oklch(84.522% 0.0001 271.152)", "oklch(35.109% 0.00004 271.152)", "oklch(35.109% 0.00004 271.152)"],
      ["oklch(92.191% 0.0001 271.152)", "oklch(35.109% 0.00004 271.152)", "oklch(51.028% 0.00006 271.152)", "oklch(96.015% 0.00011 271.152)", "oklch(96.015% 0.00011 271.152)"],
    ],
  },
  jal: {
    label: "JAL", feedback: "green", actions: ["red", "gold"],
    alert: [
      ["#e8f5e9", "var(--green)", "#388e3c", "#1a1a1a", "var(--green)"],
      ["#1b4c1d", "#388e3c", "#c8e6c9", "#e0e0e0", "#c8e6c9"],
    ],
    badge: [["#388e3c", "white"], ["#1b4c1d", "white"]],
    buttons: [
      ["var(--red)", "white", "#d34856", "#d34856", "#c32c3b"],
      ["#e6c96d", "black", "#f0dd9f", "#f0dd9f", "#f0dd9f"],
    ],
  },
  ana: {
    label: "ANA", feedback: "green", actions: ["blue", "cyan"],
    alert: [
      ["#e8f5e9", "#e8f5e9", "#2e7d32", "#141414", "#388e3c"],
      ["#2e7d32", "#2e7d32", "#c8e6c9", "#f0f0f0", "#c8e6c9"],
    ],
    badge: [["var(--green)", "white"], ["#2e7d32", "white"]],
    buttons: [
      ["#005bac", "white", "#005bac", "#005bac", "#005bac"],
      ["#1d81e5", "white", "#91bdf0", "#91bdf0", "#c6dbf6"],
    ],
  },
  paperclip: {
    label: "Paperclip", feedback: "blue", actions: ["blue", "blue"],
    alert: [
      ["white", "var(--blue)", "var(--blue)", "var(--blue)", "var(--blue)"],
      ["var(--blue)", "white", "white", "white", "white"],
    ],
    badge: [["var(--blue)", "white"], ["white", "var(--blue)"]],
    buttons: [
      ["var(--blue)", "white", "var(--blue)", "var(--blue)", "var(--blue)"],
      ["white", "var(--blue)", "white", "white", "white"],
    ],
  },
};

export const themeOptions = Object.entries(themes).map(([value, { label }]) => ({ value, label }));

export function previewTheme(key, component, controls) {
  const [brand, mode] = key.split("-");
  const theme = themes[brand];
  const dark = mode === "dark" ? 1 : 0;
  const colour = component === "actions" ? theme.actions[dark] : theme.feedback;
  const aliases = theme[component === "actions" ? "buttons" : component][dark];
  const reference = controls.filter(([, , , token]) => token).map(([, , , token], i) => {
    const alias = aliases[i];
    return token + ": " + (/^[a-z]+$/.test(alias) ? "var(--" + alias + ")" : alias) + ";";
  }).join("\n");
  return { brand, mode, colour, label: theme.label, reference };
}
