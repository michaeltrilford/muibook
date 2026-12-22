import type { Rgb } from "./liquid-glass/engine";

type GlassHost = HTMLElement & { readonly contrast: "aa" | "aaa" };
export type GlassController = { update(): void; dispose(): void };
export type Material = { tint: Rgb; min: number; max: number };

const probe = document.createElement("canvas");
probe.width = probe.height = 1;
const context = probe.getContext("2d", { willReadFrequently: true });

function resolve(css: string): Rgb {
  if (!context) return [1, 1, 1];
  context.clearRect(0, 0, 1, 1);
  context.fillStyle = css;
  context.fillRect(0, 0, 1, 1);
  const [r, g, b] = context.getImageData(0, 0, 1, 1).data;
  return [r / 255, g / 255, b / 255];
}

function luminance(rgb: number[]) {
  const [r, g, b] = rgb.map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function rgb(values: number[], alpha = 1) {
  return "rgb(" + values.map((v) => Math.round(v * 255)).join(" ") + " / " + alpha.toFixed(2) + ")";
}

// A DOM backdrop cannot be read by WebGL. Bound the CSS tint against the
// worst possible background (white behind light ink, black behind dark ink).
function backing({ tint, min, max }: Material) {
  const end = min > 0 ? 1 : 0;
  // First increase opacity, then take the tint towards the safer extreme.
  for (let i = 0; i <= 30; i++) {
    const opacity = Math.min(0.96, 0.36 + i * 0.03);
    const mix = Math.max(0, (i - 20) / 10);
    const face = tint.map((c) => c + (end - c) * mix);
    const y = luminance(face.map((c) => c * opacity + (1 - end) * (1 - opacity)));
    if (y >= min && y <= max) return rgb(face, opacity);
  }
  return end ? "white" : "black";
}

function material(host: GlassHost, button: HTMLButtonElement): Material {
  const style = getComputedStyle(button, "::before");
  const tint = resolve(style.borderTopColor);
  let foreground = resolve(style.color);
  let ink = luminance(foreground);
  const aaa = host.contrast === "aaa";
  // Use the stricter text target for icons in AAA mode. Allow for 8-bit rounding.
  const ratio = (aaa ? 7 : host.hasAttribute("icon-only") ? 3 : 4.5) + 0.2;
  const light = ink > Math.sqrt(0.05 * 1.05) - 0.05;
  if (Math.max((ink + 0.05) / 0.05, 1.05 / (ink + 0.05)) < ratio) {
    ink = light ? 1 : 0;
    foreground = [ink, ink, ink];
  }
  const limits = {
    tint,
    min: light ? 0 : (ink + 0.05) * ratio - 0.05,
    max: light ? (ink + 0.05) / ratio - 0.05 : 1,
  };
  button.style.setProperty("--glass-ink", rgb(foreground));
  button.style.setProperty("--glass-face", backing(limits));
  return limits;
}

export function mountGlass(
  host: GlassHost,
  button: HTMLButtonElement,
  backdrop: HTMLCanvasElement | null,
): GlassController {
  let lens: GlassController | undefined;
  let disposed = false;
  let current = material(host, button);
  const update = () => {
    if (disposed) return;
    current = material(host, button);
    lens?.update();
  };
  const observer = new MutationObserver(update);
  observer.observe(host.ownerDocument.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme", "data-brand"],
  });
  if (backdrop) {
    void import("./lens").then(({ mountLens }) => {
      if (!disposed) lens = mountLens(host, button, backdrop, () => current);
    });
  }
  return {
    update,
    dispose() {
      disposed = true;
      observer.disconnect();
      lens?.dispose();
      button.style.removeProperty("--glass-ink");
      button.style.removeProperty("--glass-face");
    },
  };
}
