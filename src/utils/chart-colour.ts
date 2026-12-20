// The chart renderer expects sRGB, including for theme colours resolved from CSS mixes.
export function toSrgb(color: string) {
  const srgb = color.match(/^color\(srgb\s+([\d.-]+)\s+([\d.-]+)\s+([\d.-]+)(?:\s*\/\s*([\d.]+))?\)$/);
  if (srgb) {
    const [, red, green, blue, alpha = "1"] = srgb;
    return `rgba(${Number(red) * 255}, ${Number(green) * 255}, ${Number(blue) * 255}, ${alpha})`;
  }
  // Browser-resolved colour mixes may already use Cartesian OKLab channels.
  const match = color.match(/^okl(ab|ch)\(([\d.]+)(%)?\s+([-\d.e+]+)\s+([-\d.e+]+)(?:\s*\/\s*([\d.]+))?\)$/i);
  if (!match) return color;
  const [, space, light, percent, first, second, opacity = "1"] = match;
  const lightness = Number(light) / (percent ? 100 : 1);
  const hue = (Number(second) * Math.PI) / 180;
  const alpha = Number(opacity);
  const labA = space === "ab" ? Number(first) : Number(first) * Math.cos(hue);
  const labB = space === "ab" ? Number(second) : Number(first) * Math.sin(hue);
  const lRoot = lightness + 0.3963377774 * labA + 0.2158037573 * labB;
  const mRoot = lightness - 0.1055613458 * labA - 0.0638541728 * labB;
  const sRoot = lightness - 0.0894841775 * labA - 1.291485548 * labB;
  const l = lRoot ** 3;
  const m = mRoot ** 3;
  const s = sRoot ** 3;
  const linear = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
  const channel = (value: number) => {
    const encoded = value <= 0.0031308 ? 12.92 * value : 1.055 * value ** (1 / 2.4) - 0.055;
    return Math.round(Math.min(1, Math.max(0, encoded)) * 255);
  };
  const [red, green, blue] = linear.map(channel);
  return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
}
