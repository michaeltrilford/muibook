import type { MuiIcon } from "./icon";

export type IconFamily = "sf-symbols" | "soft" | "cut" | "echo" | "fold" | "grove" | "zine" | "jal" | "ana";
export type IconPalette = "tonal" | "multicolour";
type Renderer = (name: string, size: string, palette: string) => string | undefined;

// Optional modules register artwork without redefining the custom elements.
const renderers = new Map<string, Renderer>();
export const connectedIcons = new Set<MuiIcon>();
let defaultFamily: IconFamily = "sf-symbols";
let defaultPalette: IconPalette = "tonal";

export function setIconFamily(family: IconFamily, palette: IconPalette = "tonal") {
  if (defaultFamily === family && defaultPalette === palette) return;
  defaultFamily = family;
  defaultPalette = palette;
  for (const icon of connectedIcons) {
    if (!icon.getAttribute("family")) icon.render();
  }
}

export function registerFamily(family: Exclude<IconFamily, "sf-symbols">, render: Renderer) {
  renderers.set(family, render);
  // An explicitly requested family can arrive after its icons are connected.
  for (const icon of connectedIcons) {
    if ((icon.getAttribute("family") || defaultFamily) === family) icon.render();
  }
}

export function artworkFor(icon: MuiIcon, name: string, size: string) {
  const explicit = icon.getAttribute("family");
  const family = explicit || defaultFamily;
  const palette = icon.getAttribute("palette") || (explicit ? "tonal" : defaultPalette);
  return renderers.get(family)?.(name, size, palette);
}
