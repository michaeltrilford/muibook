// Web Component adapter for Bilal Abdullah Gürşen's Liquid Glass engine.
// Only the moving lens is rendered here. MuiButton still handles focus, input and text.
import { getGlassEngine, stepSpring } from "./liquid-glass/engine";

import type { GlassView, Rgb } from "./liquid-glass/engine";
import type { GlassController, Material } from "./glass";

export function mountLens(
  host: HTMLElement,
  button: HTMLButtonElement,
  backdrop: HTMLCanvasElement,
  material: () => Material,
): GlassController | undefined {
  const engine = getGlassEngine();
  if (!engine) return;
  const canvas = document.createElement("canvas");
  canvas.className = "lens";
  canvas.ariaHidden = "true";
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  button.append(canvas);

  const spring = { x: 0, v: 0 };
  const events = new AbortController();
  let surface: Rgb = [1, 1, 1];
  let lastPosition = "";
  const reset = () => button.classList.remove("glass-ready");
  const update = () => {
    view.dirty = true;
    engine.wake();
  };
  const resize = new ResizeObserver(update);
  resize.observe(button);
  resize.observe(backdrop);
  const view: GlassView = {
    canvas,
    ctx,
    visible: true,
    dirty: true,
    step(dt, still) {
      const target = button.matches(":active") ? -1 : button.matches(":hover,:focus-visible") ? 1 : 0;
      if (still) return false;
      const moving = stepSpring(spring, target, { omega: 23, zeta: 0.65 }, dt);
      // Slotted controls travel along Reveal's path before they come to rest.
      const travelling = host.getAnimations().some((a) => a.playState === "running");
      return moving || travelling;
    },
    lens(refresh) {
      const rect = button.getBoundingClientRect();
      const stage = backdrop.getBoundingClientRect();
      if (
        !stage.width ||
        !stage.height ||
        !rect.width ||
        !rect.height ||
        !backdrop.width ||
        !backdrop.height
      ) {
        reset();
        return null;
      }
      const w = button.offsetWidth,
        h = button.offsetHeight;
      const x = rect.left + rect.width / 2,
        y = rect.top + rect.height / 2;
      const angle = parseFloat(getComputedStyle(host).rotate) || 0;
      const pad = 12;
      const contrast = material();
      const style = getComputedStyle(button);
      if (refresh) {
        const [r, g, b] = engine.resolveColor(getComputedStyle(backdrop).backgroundColor);
        surface = [r, g, b];
      }
      const radius = style.borderTopLeftRadius.endsWith("%") ? h / 2 : parseFloat(style.borderTopLeftRadius);
      const inset = host.hasAttribute("icon-only")
        ? Math.max(0, h * 0.16)
        : Math.max(0, Math.min(parseFloat(style.paddingLeft), parseFloat(style.paddingRight)) - 2);
      const size = 1 + spring.x * 0.065;
      const cx = w / 2 + pad,
        cy = h / 2 + pad;
      const position = [x - stage.x, y - stage.y, angle, stage.width, stage.height, w, h].join();
      return {
        width: w + 2 * pad,
        height: h + 2 * pad,
        left: -pad - button.clientLeft,
        top: -pad - button.clientTop,
        cx,
        cy,
        screenX: x,
        screenY: y,
        bodyX: 0,
        hx: (w * size) / 2,
        hy: (h * size) / 2,
        radius: Math.min(radius, w / 2, h / 2) * size,
        unit: h / 120,
        bevel: 27,
        band: 17,
        edgeClear: 0.8,
        cursorLight: true,
        strength: 1,
        shadow: 0.32,
        shadowSoftness: 8,
        shadowOffset: 6,
        border: [1, 1, 1],
        borderAlpha: 0.56,
        borderWidth: 1,
        contrast: {
          min: contrast.min,
          max: contrast.max,
          halfWidth: Math.max(1, w / 2 - inset),
          halfHeight: h * 0.35,
        },
        color: contrast.tint,
        surface,
        refraction: {
          paint(back) {
            if (!refresh && position === lastPosition) return false;
            lastPosition = position;
            back.save();
            back.translate(cx, cy);
            back.rotate((-angle * Math.PI) / 180);
            back.drawImage(backdrop, stage.left - x, stage.top - y, stage.width, stage.height);
            back.restore();
          },
          frost: !host.hasAttribute("variant") || host.getAttribute("variant") === "primary" ? 0.5 : 0.32,
          refract: 34,
          magnify: 0.09 + 0.04 * spring.x,
          dispersion: 0.24,
          blurCenter: 0.9,
          blurEdge: 1.6,
        },
      };
    },
    drawn() {
      button.classList.add("glass-ready");
    },
    lost: reset,
  };
  for (const event of [
    "pointerenter",
    "pointerleave",
    "pointerdown",
    "pointerup",
    "pointercancel",
    "focusin",
    "focusout",
    "transitionrun",
    "transitionend",
  ]) {
    host.addEventListener(event, update, { signal: events.signal });
  }
  engine.add(view);
  return {
    update,
    dispose() {
      events.abort();
      resize.disconnect();
      engine.remove(view);
      reset();
      canvas.remove();
    },
  };
}
