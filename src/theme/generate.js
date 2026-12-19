import { ramp, nearest, threshold, checkContrast, surfaceTone, surfacePalette } from "./colour.js";

// Shared by the builder, CSS export and both tool schemas.
const radiusSteps = [100, 150, 200, 300, 400, 500, 600];
export const expressions = ["subtle", "tinted", "bold", "immersive", "surprise"];
export const defaultRadius = "extra-large";
export const radiusPresets = {
  square: [0, 0, 0, 0, 0, 0, 0],
  soft: [4, 6, 8, 16, 24, 36, 48],
  rounded: [8, 12, 16, 24, 32, 48, 64],
  large: [12, 18, 24, 32, 40, 56, 72],
  "extra-large": [16, 24, 32, 40, 48, 64, 80],
};

export function generateTheme({
  brand = "My brand", colour, palette = "roles", font = "", radius = defaultRadius, contrast = "AA",
  expression = "subtle", variation = 30,
}) {
  if (typeof brand !== "string" || !/^[\p{L}\p{N} .&_-]{1,60}$/u.test(brand) || !brand.trim()) throw Error("Enter a short brand name.");
  if (typeof font !== "string" || !/^[\p{L}\p{N} _-]{0,64}$/u.test(font)) throw Error("Enter one font family name.");
  if (!["roles", "ramp"].includes(palette) || !["AA", "AAA", "APCA"].includes(contrast)) throw Error("Invalid palette or contrast target.");
  if (!expressions.includes(expression)) throw Error("Choose a brand expression.");
  if (!Number.isInteger(variation) || variation < 0 || variation > 359) throw Error("Choose a variation from 0 to 359.");
  if (typeof radius !== "string" || !Object.hasOwn(radiusPresets, radius)) {
    throw Error("Choose a corner radius from " + Object.keys(radiusPresets).join(", "));
  }
  const seeds = Array.isArray(colour) ? colour : [colour];
  if (palette === "roles" && seeds.length > 3) throw Error("Use up to three role colours or select a ramp.");
  const primary = ramp(palette === "ramp" ? seeds : seeds[0]);
  if (palette === "ramp" && seeds.some((c, i) => i && luminance(c) > luminance(seeds[i-1]))) {
    throw Error("Order the ramp from light to dark.");
  }
  const secondary = palette === "roles" && seeds.length > 1 ? ramp(seeds[1]) : primary;
  const accent = palette === "roles" && seeds.length > 2 ? ramp(seeds[2]) : secondary;
  const primitives = Object.fromEntries(seeds.map((c, i) => ["brand-colour-" + (i + 1), c]));
  if (font.trim()) primitives["font-family"] = '"' + font.trim() + '", system-ui, sans-serif';
  radiusSteps.forEach((size, i) => primitives["radius-" + size] = radiusPresets[radius][i] + "px");
  const modes = {};
  const checks = [];
  const apca = contrast === "APCA";
  const minimum = threshold(apca ? "AA" : contrast);
  const apcaChecks = [];
  // Typography assumptions for generated roles, independent of rendered font metrics.
  const regularLc = 75;
  const headingLc = 60;
  for (const mode of ["light", "dark"]) {
    const t = modes[mode] = {};
    const dark = mode === "dark";
    const shade = n => dark ? 1000 - n : n;
    const { page, elevated, recessed, tone: surface } = surfacePalette(primary(500), dark, expression, variation, apca);
    t.surface = surface(page);
    for (const [i, level] of [50, 100, 200, 300].entries()) {
      t["surface-elevated-" + level] = surface(elevated[i]);
      t["surface-recessed-" + level] = surface(recessed[i]);
    }
    t["input-background"] = t["surface-elevated-100"];
    const surfaces = Object.keys(t);
    // Reject unsuitable strengths against the most demanding surface first.
    const limiting = dark ? "surface-elevated-300" : "surface-recessed-300";
    surfaces.sort((a, b) => Number(b === limiting) - Number(a === limiting));
    const cache = new Map();
    function read(foreground, background) {
      const pair = foreground + background;
      if (!cache.has(pair)) cache.set(pair, checkContrast({ foreground, background }));
      return cache.get(pair);
    }
    // Record the weakest actual pairing for each role. Never round before testing.
    function assign(key, scale, start, backs = surfaces, target = minimum, offset = 0) {
      const readings = foreground => backs.map(name => ({
        background: name, ...read(foreground, t[name]),
      }));
      const lcTarget = apca && target === minimum ? (key === "heading-text-color" ? headingLc : regularLc) : 0;
      // Fixed surfaces can limit even black or white. Aim for the best possible
      // magnitude there, but report the original target so misses stay visible.
      const attainable = lcTarget && Math.min(lcTarget, Math.max(...[0, 1000].map(i =>
        Math.min(...readings(scale(i)).map(c => Math.abs(c.lc)))
      )));
      const passes = foreground => backs.every(name => {
        const reading = read(foreground, t[name]);
        return reading.ratio >= target && (!lcTarget || Math.abs(reading.lc) >= attainable);
      });
      let found = nearest(scale, shade(start), passes);
      if (!found) throw Error("Cannot resolve " + key + " in " + mode);
      // Use the remaining accessible range for emphasis instead of stopping
      // every foreground at the first passing shade.
      if (offset) {
        const preferred = Math.round(found.strength + (shade(1000) - found.strength) * offset);
        found = nearest(scale, preferred, passes);
      }
      t[key] = found.hex;
      const pairs = readings(found.hex);
      if (lcTarget) {
        const low = pairs.reduce((a, b) => Math.abs(a.lc) < Math.abs(b.lc) ? a : b);
        apcaChecks.push({ mode, token: key, background: low.background, lc: low.lc, target: lcTarget });
      }
      const weakest = pairs.reduce((a,b) => a.ratio < b.ratio ? a : b);
      checks.push({ mode, token: key, strength: found.strength, target, ...weakest });
    }
    assign("heading-text-color", primary, 880);
    assign("text-color-secondary", secondary, 680);
    assign("icon-color-default", primary, 750, surfaces, 3);
    assign("border-color", secondary, 530, surfaces, 3);
    assign("outline-color", accent, 600, surfaces, 3);
    // Test the label on its fill. Only the visible edge needs to stand
    // out from surrounding surfaces, so preserve the seed when possible.
    const ink = read("#ffffff", primary(500)).ratio > read("#000000", primary(500)).ratio ? 0 : 1000;
    const readable = colour => {
      const label = read(primary(ink), colour);
      return label.ratio >= minimum && (!apca || Math.abs(label.lc) >= regularLc);
    };
    const normal = nearest(primary, 500, readable);
    const shift = ink === 0 ? 70 : -70;
    const preferred = normal.strength + shift;
    const hover = nearest(primary, preferred < 0 || preferred > 1000 ? normal.strength - shift : preferred, readable);
    for (const state of ["", "-hover", "-focus"]) {
      const bg = "action-primary-background" + state;
      const edge = "action-primary-border-color" + state;
      const fill = state ? hover : normal;
      if (surfaces.every(name => read(fill.hex, t[name]).ratio >= 3)) {
        assign(bg, primary, shade(fill.strength), surfaces, 3);
        t[edge] = "transparent";
      } else {
        t[bg] = fill.hex;
        assign(edge, primary, 530, surfaces, 3);
      }
      assign("action-primary-text-color" + state, primary, shade(ink), [bg]);
      for (const [role, scale] of [["secondary", secondary], ["tertiary", accent]]) {
        const prefix = "action-" + role;
        const fill = prefix + "-background" + state;
        t[fill] = state ? t["surface-elevated-50"] : "transparent";
        const backs = state ? [fill] : surfaces;
        const emphasis = role === "secondary" ? (state ? 0.75 : 0.52) : (state ? 0.35 : 0);
        assign(prefix + "-text-color" + state, scale, 660, backs, minimum, emphasis);
        if (role === "secondary") assign(prefix + "-border-color" + state, scale, 540, [...surfaces, ...backs], 3);
      }
      assign("link-text-color-default" + state, accent, 660, surfaces, minimum, state ? 0.35 : 0);
    }
    for (const state of ["", "-hover"]) {
      assign("form-default-text-color" + state, primary, 900);
      assign("form-default-border-color" + state, secondary, state ? 690 : 520, surfaces, 3);
    }
    for (const state of ["", "-hover", "-focus"]) assign("form-default-placeholder-color" + state, secondary, 620);
    // Reuse the same surface and control decisions across component families.
    for (const key of ["checkbox-background", "radio-background", "chip-background-menu"]) {
      t[key] = t["input-background"];
    }
    assign("checkbox-background-checked", primary, 500, surfaces, 3);
    assign("checkbox-icon-color-checked", primary, 0, ["checkbox-background-checked"], 3);
    for (const key of ["switch-track-background-checked", "radio-dot-color-checked",
      "radio-border-color-checked", "range-input-thumb-color", "tab-dot-color-active"]) {
      t[key] = t["checkbox-background-checked"];
    }
    t["switch-thumb-bg-checked"] = t["checkbox-icon-color-checked"];
    t["progress-track-background"] = t["surface-recessed-300"];
    assign("progress-bar-background", primary, 500, ["progress-track-background"], 3);
    for (const state of ["", "-active"]) {
      const scale = state ? primary : secondary;
      assign("tab-text-color" + state, scale, state ? 750 : 640);
      t["tab-icon" + state] = t["tab-text-color" + state];
    }
    for (const state of ["", "-hover", "-focus", "-active"]) {
      t["chip-background" + state] = state ? t["surface-recessed-100"] : t["input-background"];
      t["chip-border-color" + state] = t[state ? "outline-color" : "border-color"];
    }
    t["chip-text-color-active"] = t["tab-text-color-active"];
    t["chip-icon-fill"] = t["icon-color-default"];
    // Keep status meanings distinct from the brand accent.
    for (const [role, scale] of Object.entries({
      neutral: secondary, info: accent, positive: ramp("#15803d"), warning: ramp("#d97706"), attention: ramp("#dc2626"),
    })) {
      const prefix = "feedback-" + role;
      const seed = scale(500);
      t[prefix + "-seed"] = seed;
      // Tint neutral Info fills with the page hue while preserving the accent for ink.
      const neutralInfo = role === "info" && expression !== "subtle" && /^#(..)\1\1$/i.test(seed);
      const fillSeed = neutralInfo ? t.surface : seed;
      t[prefix + "-background"] = surfaceTone(fillSeed, dark ? 0.25 : 0.92, 0.055);
      t[prefix + "-action-background"] = surfaceTone(fillSeed, dark ? 0.3 : 0.87, 0.065);
      const backs = [prefix + "-background", prefix + "-action-background"];
      assign(prefix + "-text", scale, 680, backs);
      for (const part of ["icon", "border-color"]) assign(prefix + "-" + part, scale, 560, backs, 3);
      if (role !== "neutral") assign("text-color-" + role, scale, 600);
      if (role !== "info") {
        // Badges share dark ink in both modes. Lighten only fills that need it.
        const fill = apca ? nearest(scale, 130, colour => read("#000000", colour).lc >= regularLc).hex : scale(130);
        t["badge-background-" + role] = fill;
      }
    }
    assign("badge-text-color", primary, dark ? 60 : 940, Object.keys(t).filter(k => k.startsWith("badge-background-")));
    assign("text-color", primary, 945, [...surfaces, ...Object.keys(t).filter(k => /^feedback-.*-background$/.test(k))]);
  }
  const id = "brand-" + (brand.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "custom");
  const css = themeCSS(id, primitives, modes);
  return { brand, id, primitives, modes, checks, css, ...(apca && { apcaChecks }) };
}

function luminance(c) {
  return checkContrast({ foreground: c, background: "#000000" }).ratio;
}

export function themeCSS(id, primitives, modes) {
  const selector = 'html[data-brand="' + id + '"]';
  const rules = (suffix, tokens) => selector + suffix + " {\n" +
    Object.entries(tokens).map(([k,v]) => "  --" + k + ": " + v + ";").join("\n") + "\n}";
  // Custom themes keep the card step chosen in Theme Builder, including saved drafts.
  const base = primitives["radius-150"] ? { "card-radius": "var(--radius-150)", ...primitives } : primitives;
  return [rules("", base), ...Object.entries(modes).map(([mode, tokens]) => rules('[data-theme="' + mode + '"]', tokens))].join("\n\n");
}
