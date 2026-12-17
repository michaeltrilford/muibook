import muiBrand from "../../../../public/css/mui-brand.css?raw";
import muiTheme from "../../../../public/css/mui-tokens.css?raw";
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
].map(css => css.replaceAll("html", "figure[data-brand]")).join("\n");

// Original light and dark aliases, in the same order as the colour controls.
// The reference stays independent of changes to the theme's dynamic recipes.
const themes = {
  sensei: {
    label: "Sensei", feedback: "green", actions: ["green", "green"],
    alert: [
      ["green-200", "green-700", "green-900", "green-1400", "green-800"],
      ["green-1000", "green-800", "green-100", "green-200", "green-200"],
    ],
    badge: [["green-600", "white"], ["green-400", "green-1400"]],
    buttons: [
      ["green-1100", "white", "green-1000", "green-1300", "green-1100"],
      ["green-500", "green-1400", "green-400", "green-400", "green-300"],
    ],
  },
  mui: {
    label: "Mui", feedback: "green", actions: ["grey", "grey"],
    alert: [
      ["green-100", "green-600", "green-900", "grey-900", "green-600"],
      ["green-800", "green-400", "green-100", "grey-100", "green-200"],
    ],
    badge: [["color-mix(in srgb, var(--green-300) 100%, white 30%)", "grey-900"], ["green-400", "grey-900"]],
    buttons: [
      ["grey-900", "white", "grey-300", "grey-900", "grey-900"],
      ["grey-200", "grey-900", "grey-600", "grey-50", "grey-50"],
    ],
  },
  jal: {
    label: "JAL", feedback: "green", actions: ["red", "gold"],
    alert: [
      ["green-50", "green-500", "green-700", "grey-900", "green-500"],
      ["green-900", "green-700", "green-100", "grey-200", "green-100"],
    ],
    badge: [["green-700", "white"], ["green-900", "white"]],
    buttons: [
      ["red-500", "white", "red-300", "red-300", "red-400"],
      ["gold-300", "black", "gold-200", "gold-200", "gold-200"],
    ],
  },
  ana: {
    label: "ANA", feedback: "green", actions: ["blue", "blue"],
    alert: [
      ["green-50", "green-50", "green-700", "grey-900", "green-600"],
      ["green-700", "green-700", "green-100", "grey-100", "green-100"],
    ],
    badge: [["green-500", "white"], ["green-700", "white"]],
    buttons: [
      ["blue-500", "white", "blue-500", "blue-500", "blue-500"],
      ["blue-400", "white", "blue-200", "blue-200", "blue-100"],
    ],
  },
  paperclip: {
    label: "Paperclip", feedback: "blue", actions: ["blue", "blue"],
    alert: [
      ["white", "blue-500", "blue-500", "blue-500", "blue-500"],
      ["blue-500", "white", "white", "white", "white"],
    ],
    badge: [["color-mix(in srgb, var(--blue-500) 90%, var(--blue-500) 10%)", "white"], ["white", "blue-500"]],
    buttons: [
      ["blue-500", "white", "blue-500", "blue-500", "blue-500"],
      ["white", "blue-500", "white", "white", "white"],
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
    return token + ": " + (alias.startsWith("color-mix") ? alias : "var(--" + alias + ")") + ";";
  }).join("\n");
  return { brand, mode, colour, label: theme.label, reference };
}
