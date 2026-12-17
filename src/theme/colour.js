import { ColorSpace, contrastAPCA, contrastWCAG21, sRGB, OKLab } from "colorjs.io/fn";

ColorSpace.register(sRGB);

export function measure(ink, background) {
  const ratio = contrastWCAG21(background, ink);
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
