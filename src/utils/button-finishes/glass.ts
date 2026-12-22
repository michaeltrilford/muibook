import type { Rgb } from "./liquid-glass/engine";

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
  // Shift the pigment towards white or black as the tint thickens. Keeping
  // the original pigment until 96% opacity made neutral glass look solid.
  for (let i = 0; i <= 32; i++) {
    const opacity = 0.36 + i * 0.02;
    const mix = Math.max(0, (opacity - 0.64) / 0.36);
    const face = tint.map((c) => c + (end - c) * mix);
    const y = luminance(face.map((c) => c * opacity + (1 - end) * (1 - opacity)));
    if (y >= min && y <= max) return rgb(face, opacity);
  }
  return end ? "white" : "black";
}

function material(host: HTMLElement, target: HTMLElement): Material {
  const style = getComputedStyle(target, "::before");
  const tint = resolve(style.borderTopColor);
  let foreground = resolve(style.color);
  let ink = luminance(foreground);
  const aaa = host.getAttribute("contrast")?.toLowerCase() !== "aa";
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
  target.style.setProperty("--glass-ink", rgb(foreground));
  target.style.setProperty("--glass-face", backing(limits));
  return limits;
}

export function mountGlass(
  host: HTMLElement,
  target: HTMLElement,
  backdrop: HTMLCanvasElement | null,
): GlassController {
  let lens: GlassController | undefined;
  let disposed = false;
  let current = material(host, target);
  const update = () => {
    if (disposed) return;
    current = material(host, target);
    lens?.update();
  };
  const observer = new MutationObserver(update);
  // Canvas and editor themes can change independently. Watch the local
  // scope as well as the document without observing unrelated subtrees.
  const root = host.ownerDocument.documentElement;
  const scope = host.closest("[data-theme], [data-brand]");
  const options = { attributes: true, attributeFilter: ["data-theme", "data-brand"] };
  observer.observe(root, options);
  if (scope && scope !== root) observer.observe(scope, options);
  if (backdrop) {
    void import("./lens").then(({ mountLens }) => {
      if (!disposed) lens = mountLens(host, target, backdrop, () => current);
    });
  }
  return {
    update,
    dispose() {
      disposed = true;
      observer.disconnect();
      lens?.dispose();
      target.style.removeProperty("--glass-ink");
      target.style.removeProperty("--glass-face");
    },
  };
}
