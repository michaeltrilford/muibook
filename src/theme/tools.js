import { defaultRadius, expressions, generateTheme, radiusPresets } from "./generate.js";
import { generateColour, suggestColour, checkContrast } from "./colour.js";

const hex = { type: "string", pattern: "^#[a-fA-F0-9]{6}$" };
const colours = { oneOf: [hex, { type: "array", items: hex, minItems: 1, maxItems: 12 }] };
const strength = { type: "integer", minimum: 0, maximum: 1000 };
const percent = { type: "integer", minimum: 0, maximum: 100 };
const choice = (...values) => ({ type: "string", enum: values });
const schema = (properties, ...required) => ({ type: "object", properties, required, additionalProperties: false });

export const themeTools = [
  {
    name: "generate_theme",
    description: "Generate Muibook light and dark CSS and contrast checks. Supply a hex seed, up to three roles (primary, secondary, accent), or set palette to ramp for ordered light-to-dark stops. Load CSS after Muibook and set html data-brand to the returned id and data-theme to light or dark. Supply fonts separately.",
    inputSchema: schema({
      detailed: { type: "boolean", description: "Include every pairing and resolved token map." },
      colour: colours, palette: choice("roles", "ramp"), brand: { type: "string" }, font: { type: "string" },
      expression: { ...choice(...expressions), default: "subtle" },
      variation: { type: "integer", minimum: 0, maximum: 359, default: 30, description: "Hue rotation in degrees for a repeatable surprise surface palette." },
      radius: { ...choice(...Object.keys(radiusPresets)), default: defaultRadius }, contrast: choice("AA", "AAA", "APCA"),
    }, "colour"),
  },
  {
    name: "generate_colour", description: "Generate a Muibook colour at strength 0–1000 (white to black) with optional opacity in percent. Arrays are ordered ramp stops.",
    inputSchema: schema({ colour: colours, strength, opacity: percent }, "colour"),
  },
  {
    name: "check_contrast", description: "Check hex colours for normal text AA, AAA, non-text and experimental signed APCA Lc. Include backdrop for translucent backgrounds. Opacities are percentages.",
    inputSchema: schema({ foreground: hex, background: hex, opacity: percent, backgroundOpacity: percent, backdrop: hex }, "foreground", "background"),
  },
  {
    name: "suggest_colour", description: "Find the nearest passing foreground strength on a seed or light-to-dark ramp against an opaque background.",
    inputSchema: schema({ colour: colours, background: hex, strength, contrast: choice("AA", "AAA", "non-text") }, "colour", "background"),
  },
];

const handlers = { generate_theme: generateTheme, generate_colour: generateColour, check_contrast: checkContrast, suggest_colour: suggestColour };

export function runTool(name, args, onTheme) {
  const spec = themeTools.find(tool => tool.name === name);
  if (!spec || !args || typeof args !== "object" || Array.isArray(args) ||
      Object.keys(args).some(k => !Object.hasOwn(spec.inputSchema.properties, k))) throw Error("Invalid theme tool arguments.");
  const result = handlers[name](args);
  if (name !== "generate_theme") return result;
  onTheme?.(result);
  if (args.detailed === true) return result;
  const { brand, id, css, checks } = result;
  const passed = checks.filter(c => c.ratio >= c.target).length;
  if (result.apcaChecks) {
    const text = result.apcaChecks;
    return { brand, id, css, contrast: "APCA", checksPassed: text.filter(c => Math.abs(c.lc) >= c.target).length,
      checksTotal: text.length, aaPassed: passed, aaTotal: checks.length,
      scope: "Experimental APCA text targets with WCAG AA checks. Verify rendered font sizes and weights." };
  }
  return { brand, id, css, checksPassed: passed, contrast: args.contrast ?? "AA",
    scope: "Light and dark role checks. Text uses the selected target, non-text uses 3:1. Verify final component states and backgrounds separately." };
}
