import { registerFamily, type IconFamily } from "./registry";

type Tone = "face" | "highlight" | "echo";
export type Pen = {
  /** Stroke widths on the 36px grid, ordered from large to xx-small. */
  width: number | [number, number, number, number, number];
  cap: "round" | "square" | "butt";
  join: "round" | "bevel" | "miter";
  tone?: Tone;
};
type Layer = [path: string, paint?: Pen | Tone | "dots"];
export type Catalogue = Record<string, Layer[]>;

const sizes = new Map([["large", 0], ["medium", 1], ["small", 2], ["x-small", 3], ["xx-small", 4]]);
const tonal = {
  face: "var(--surface-elevated-300, #e5e5e5)",
  highlight: "var(--surface-elevated-200, #f2f2f2)",
};
const multicolour = {
  face: "var(--icon-color-facet, var(--categorical-yellow))",
  highlight: "var(--icon-color-highlight, var(--categorical-blue))",
};

function draw(layers: Layer[], size: number, palette: string) {
  const colors = palette === "multicolour" ? multicolour : tonal;
  let svg = "";
  for (const [i, [d, paint]] of layers.entries()) {
    if (paint === "dots" && size >= 3) continue;
    const pen = typeof paint === "object" ? paint : undefined;
    const tone = typeof paint === "string" ? paint : pen?.tone;
    const echo = tone === "echo" ? ' opacity="0.23"' : "";
    if (tone === "face" || tone === "highlight") {
      svg += `<path d="${d}" fill="${colors[tone]}" fill-rule="evenodd"/>`;
    } else if (!pen) {
      svg += `<path d="${d}" fill-rule="evenodd"${echo}/>`;
    }
    if (pen) {
      // Controls tint slotted icons via fill, including on hover and disabled.
      // A local mask lets open strokes inherit that same paint without a style read.
      const id = "stroke-" + i;
      const width = typeof pen.width === "number" ? pen.width : pen.width[size];
      svg += `<mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="36" height="36">
        <path d="${d}" fill="none" stroke="white" stroke-width="${width}" stroke-linecap="${pen.cap}" stroke-linejoin="${pen.join}"/>
      </mask><rect width="36" height="36" mask="url(#${id})"${echo}/>`;
    }
  }
  return svg;
}

export function defineFamily(family: Exclude<IconFamily, "sf-symbols">, glyphs: Catalogue, compact: Catalogue = {}) {
  registerFamily(family, (key, size, palette) => {
    const index = sizes.get(size) ?? 2;
    const layers = (index >= 3 && compact[key]) || glyphs[key];
    return layers && draw(layers, index, palette);
  });
}
