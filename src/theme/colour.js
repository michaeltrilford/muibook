import { ColorSpace, contrastAPCA, sRGB, OKLab } from "colorjs.io/fn";

ColorSpace.register(sRGB);

// WCAG uses fixed sRGB weights. XYZ conversion can flip borderline results.
function relativeLuminance({ coords }) {
  const [r, g, b] = coords.map(c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function measure(ink, background) {
  const a = relativeLuminance(ink);
  const b = relativeLuminance(background);
  const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  return { ratio, lc: contrastAPCA(background, ink), aa: ratio >= 4.5, aaa: ratio >= 7, nonText: ratio >= 3 };
}

function rgb(hex) {
  if (typeof hex !== "string" || !/^#[\da-f]{6}$/i.test(hex)) throw Error("Use six-digit hex colours such as #635BFF.");
  return hex.slice(1).match(/../g).map(channel => parseInt(channel, 16) / 255);
}

const asColour = coords => ({ space: sRGB, coords, alpha: 1 });
const hex = coords => "#" + coords.map(c => Math.round(Math.max(0, Math.min(1, c)) * 255).toString(16).padStart(2, "0")).join("");
const mix = (a, b, fraction) => a.map((c, i) => c + (b[i] - c) * fraction);

// Keep surface depth independent of seed brightness, including achromatic seeds.
export function surfaceTone(seed, lightness, tint = 0.018) {
  const [, a, b] = sRGB.to(OKLab, rgb(seed));
  const chroma = Math.min(tint, lightness * 0.12, (1 - lightness) * 0.35);
  const scale = chroma / Math.max(0.12, Math.hypot(a, b));
  return hex(OKLab.to(sRGB, [lightness, a * scale, b * scale]));
}

// Reduce chroma before clipping channels so vivid surfaces retain their hue
// and their lightness order, even at the ends of the stack.
function inGamutTone(lightness, hue, chroma) {
  const render = c => OKLab.to(sRGB, [lightness, c * Math.cos(hue), c * Math.sin(hue)]);
  const fits = coords => coords.every(v => v >= -1e-6 && v <= 1.000001);
  const desired = render(chroma);
  if (fits(desired)) return hex(desired);
  let low = 0, high = chroma;
  for (let i = 0; i < 12; i++) {
    const mid = (low + high) / 2;
    if (fits(render(mid))) low = mid;
    else high = mid;
  }
  return hex(render(low));
}

export function surfacePalette(seed, dark, expression, variation, apca = false) {
  // Reserve enough lightness for dark body text at Lc 75 even on deep insets.
  const lightInset = apca ? 0.86 : 0.745;
  if (expression === "subtle") {
    return { page: dark ? 0.235 : 0.91,
      elevated: dark ? [0.295, 0.345, 0.39, 0.435] : [0.935, 0.96, 0.98, 1],
      recessed: dark ? [0.215, 0.195, 0.115, 0.075] : apca ? [0.90, 0.89, 0.875, lightInset] : [0.895, 0.88, 0.82, 0.79],
      tone: lightness => surfaceTone(seed, lightness) };
  }
  const [l, a, b] = sRGB.to(OKLab, rgb(seed));
  const surprise = expression === "surprise";
  const tinted = expression === "tinted";
  const hue = Math.atan2(b, a) + (surprise ? variation * Math.PI / 180 : 0);
  const saturation = Math.hypot(a, b);
  const chroma = surprise ? 0.19 : tinted ? Math.min(0.075, saturation * 0.75) : saturation;
  // Keep room for four elevations and four insets. A seed already in the
  // page range can be used unchanged, including highlighter greens.
  const page = tinted ? (dark ? 0.25 : 0.91)
    : dark ? Math.max(0.24, Math.min(0.34, l)) : Math.max(apca ? 0.90 : 0.8, Math.min(0.94, l));
  const steps = (end, fractions = [0.18, 0.4, 0.68, 1]) => fractions.map(f => page + (end - page) * f);
  // Allow for the drop in luminance when a bright page transitions to a calmer card.
  const elevated = dark ? steps(0.425) : steps(0.99, [0.32, 0.55, 0.78, 1]);
  const recessed = steps(dark ? 0.1 : lightInset);
  const cardChroma = expression === "bold" ? Math.min(dark ? 0.12 : 0.055, chroma * 0.7) : chroma;
  return {
    page, elevated, recessed,
    tone(lightness) {
      // Only Bold softens raised surfaces. Surprise keeps the rolled hue at every depth.
      return inGamutTone(lightness, hue, lightness > page ? cardChroma : chroma);
    },
  };
}

function validate(value, max) {
  if (!Number.isInteger(value) || value < 0 || value > max) throw Error("Expected a whole number from 0 to " + max);
}

export function checkContrast({ foreground, background, opacity = 100, backgroundOpacity = 100, backdrop }) {
  validate(opacity, 100);
  validate(backgroundOpacity, 100);
  const bg = backgroundOpacity === 100 ? rgb(background) : mix(rgb(backdrop), rgb(background), backgroundOpacity / 100);
  return measure(asColour(mix(bg, rgb(foreground), opacity / 100)), asColour(bg));
}

// Equally spaced OKLab anchors. Single seeds land at 500.
export function ramp(colour) {
  const seeds = Array.isArray(colour) ? colour : [colour];
  if (!seeds.length || seeds.length > 12) throw Error("Supply 1–12 colours.");
  const stops = ["#ffffff", ...seeds, "#000000"].map(c => sRGB.to(OKLab, rgb(c)));
  const cache = new Map();
  return strength => {
    validate(strength, 1000);
    if (!cache.has(strength)) {
      const position = strength * (stops.length - 1) / 1000;
      const i = Math.min(Math.floor(position), stops.length - 2);
      cache.set(strength, hex(OKLab.to(sRGB, mix(stops[i], stops[i + 1], position - i))));
    }
    return cache.get(strength);
  };
}

export function generateColour({ colour, strength = 500, opacity = 100 }) {
  validate(opacity, 100);
  const value = ramp(colour)(strength);
  return { strength, opacity, hex: value, css: opacity === 100 ? value : value + Math.round(opacity * 255 / 100).toString(16).padStart(2, "0") };
}

export function threshold(target) {
  if (target === "AAA") return 7;
  if (target === "AA") return 4.5;
  if (target === "non-text") return 3;
  throw Error("Choose AA, AAA or non-text.");
}

export function nearest(scale, strength, accepts) {
  validate(strength, 1000);
  for (let delta = 0; delta <= 1000; delta++) {
    for (const i of [strength - delta, strength + delta]) {
      if (i >= 0 && i <= 1000 && accepts(scale(i))) return { strength: i, hex: scale(i) };
    }
  }
  return null;
}

export function suggestColour({ colour, background, strength = 500, contrast = "AA" }) {
  const minimum = threshold(contrast);
  const result = nearest(ramp(colour), strength, foreground => checkContrast({ foreground, background }).ratio >= minimum);
  return result ? { ...result, ...checkContrast({ foreground: result.hex, background }) } :
    { error: "No foreground meets this target. Change the background." };
}
