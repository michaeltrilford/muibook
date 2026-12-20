// Run with node scripts/check-feedback-colours.mjs --brands to extend the default Mui checks to all brands. Set CHROME_BIN outside macOS.
// Add --native to measure native --colour() and --apca to check all brands against the builder's experimental text targets.
import { checkContrast } from "../src/theme/colour.js";
import { generateTheme } from "../src/theme/generate.js";
import { fallbackCSS, supportsColour } from "../src/muibook/css/storefront-colours.js";
import { colourQuery, colourStylesheet } from "../token-build/colour-stylesheet.js";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const brands = ["mui", "ana", "jal", "paperclip", "sensei"];
const files = ["public/css/mui-brand.css",
  ...brands.slice(1).map(brand => `src/muibook/css/themes/${brand}/brand.css`),
  "src/muibook/css/app.css"];

// Resolve the CSS cascade and gamut-map into sRGB without screenshots.
function sample(brands, componentBrands, legacy) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const root = document.documentElement;
  const probe = document.createElement("span");
  document.body.append(probe);
  function rgb(token, backdrop) {
    const value = getComputedStyle(root).getPropertyValue(token).trim();
    if (!CSS.supports("color", value)) throw Error(root.dataset.brand + " " + root.dataset.theme + " " + token + " is invalid: " + value);
    probe.style.color = "var(" + token + ")";
    ctx.clearRect(0, 0, 1, 1);
    if (backdrop) {
      ctx.fillStyle = "rgb(" + backdrop.join(",") + ")";
      ctx.fillRect(0, 0, 1, 1);
    }
    ctx.fillStyle = getComputedStyle(probe).color;
    ctx.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
    if (a !== 255) throw Error(token + " requires a backdrop");
    return [r, g, b];
  }
  // The compatibility file must work in isolation. Disable it before
  // checking the package and every storefront theme.
  const optional = document.getElementById("legacy");
  const hues = ["purple", "violet", "pink", "magenta", "red", "orange", "amber",
    "yellow", "lime", "green", "teal", "cyan", "blue", "indigo"];
  for (const [name, original] of Object.entries(legacy)) {
    root.style.setProperty("--reference", original);
    for (const backdrop of [[0, 0, 0], [255, 255, 255]]) {
      const actual = rgb(name, backdrop);
      const expected = rgb("--reference", backdrop);
      if (String(actual) !== String(expected)) throw Error("Legacy mismatch " + name + " " + actual + " vs " + expected);
    }
  }
  root.style.removeProperty("--reference");
  const colours = ["grey", "red", "orange", "green", "blue"];
  for (const name of colours) {
    const prefix = "--" + name;
    const steps = Array.from({ length: 10 }, (_, i) => (i + 1) * 100);
    if (name === "grey") {
      steps.unshift(50);
      steps.push(1100, 1200, 1300, 1400);
    }
    if (String(rgb(prefix)) !== String(rgb(prefix + "-500"))) throw Error("Invalid Mui seed " + name);
    const levels = steps.map(step => luminance(rgb(prefix + "-" + step)));
    if (levels.some((value, i) => i && value >= levels[i - 1])) throw Error("Mui ramp order in " + name);
  }
  optional.disabled = true;
  const pairs = [];
  const native = document.getElementById("native");
  const compiled = document.getElementById("compiled");
  const automatic = document.getElementById("automatic");
  function useSheet(selected) {
    for (const sheet of [native, compiled, automatic]) sheet.disabled = sheet !== selected;
  }
  useSheet(native);
  const canRunNative = supportsColour();
  if (!canRunNative && location.hash === "#native") throw Error("Native --colour unavailable");
  useSheet(compiled);
  if (supportsColour()) throw Error("Forced fallback unexpectedly defines --colour()");
  useSheet(automatic);
  if (supportsColour() !== canRunNative) throw Error("Automatic stylesheet chose the wrong colour path");
  const selected = location.hash === "#native" ? native : automatic;
  // Matching colours can serve unrelated roles. Exercise actual theme
  // overrides so an indirect alias cannot silently couple them again.
  function checkIndependentRoles(sources, targets) {
    const style = getComputedStyle(root);
    const value = name => style.getPropertyValue("--" + name).trim();
    const before = targets.map(value);
    for (const name of sources) root.style.setProperty("--" + name, "#e912ab");
    const changed = targets.filter((name, i) => !before[i] || value(name) !== before[i]);
    for (const name of sources) root.style.removeProperty("--" + name);
    if (changed.length) throw Error([root.dataset.brand, root.dataset.theme, "Unexpected colour dependency", ...changed].join(" "));
  }
  for (const brand of brands) {
    root.dataset.brand = brand;
    for (const theme of ["light", "dark"]) {
      root.dataset.theme = theme;
      useSheet(selected);
      const active = getComputedStyle(root);
      const leaked = Object.keys(legacy).find(name => active.getPropertyValue(name));
      if (leaked) throw Error("Unexpected legacy token in " + brand + " " + theme + ": " + leaked);
      for (const hue of hues) {
        const key = "--categorical-" + hue;
        if (String(rgb(key)) !== String(rgb(key + "-" + theme))) {
          throw Error("Wrong categorical tone for " + [brand, theme, hue]);
        }
      }
      for (const bg of ["surface-elevated-100", "progress-track-background"]) {
        pairs.push({ brand, theme, role: "app-contrast-positive", fg: "graphic", bg,
          ink: rgb("--app-contrast-positive"), surface: rgb("--" + bg) });
      }
      const check = (role, bg, fg = "text", backdrop) => {
        const surface = rgb("--" + bg, backdrop && rgb("--" + backdrop));
        pairs.push({ brand, theme, role, fg, bg, backdrop, ink: rgb("--" + role, surface), surface });
      };
      for (const bg of ["app-navbar-surface", "app-navbar-surface-100"]) {
        check("app-navbar-section-chevron", bg, "graphic");
      }
      check("app-story-snippet-code-text", "app-story-snippet-code-bg");
      check("text-color-attention", "app-story-card");
      useSheet(native);
      const roles = Array.from(native.sheet.cssRules)
        .filter(rule => rule.selectorText && root.matches(rule.selectorText))
        .flatMap(rule => Array.from(rule.style).filter(key => rule.style.getPropertyValue(key).includes("--colour(")));
      useSheet(compiled);
      const sampleRoles = () => roles.map(key => {
        const value = getComputedStyle(root).getPropertyValue(key).trim();
        // Validate compound declarations separately from standalone colours.
        if (value.startsWith("drop-shadow(") && CSS.supports("filter", value)) return [];
        if (CSS.supports("box-shadow", value)) return [];
        if (CSS.supports("background-image", value) || CSS.supports("background", value) && value.includes("gradient(")
            || value.includes("solid") && CSS.supports("border", value)) return [];
        return rgb(key, [255, 255, 255]);
      });
      const fallback = sampleRoles();
      function compare(sheet) {
        useSheet(sheet);
        const actual = sampleRoles();
        actual.forEach((channels, i) => {
          if (channels.length !== fallback[i].length || channels.some((v, c) => Math.abs(v - fallback[i][c]) > 1)) {
            throw Error(sheet.id + "/fallback mismatch: " + [brand, theme, roles[i]]);
          }
        });
      }
      compare(automatic);
      if (canRunNative) compare(native);
      useSheet(selected);
      checkIndependentRoles(
        ["text-color", "heading-text-color", "text-color-secondary", "text-color-attention", "text-color-warning",
          "text-color-positive", "link-text-color-default", "link-text-color-default-hover", "link-text-color-default-focus",
          "feedback-info-border-color", "feedback-positive-border-color", "feedback-warning-border-color",
          "feedback-attention-border-color", "form-default-border-color", "form-default-border-color-hover"],
        ["action-primary-background", "action-primary-background-hover", "action-attention-background",
          "action-attention-background-hover", "action-secondary-border-color", "action-secondary-border-color-hover",
          "form-success-border-color-hover", "form-warning-border-color-hover", "form-error-border-color-hover",
          "switch-track-background", "switch-track-background-checked", "progress-bar-background",
          "progress-bar-background-positive", "progress-bar-background-warning", "progress-bar-background-attention",
          "outline-color", "range-input-thumb-color", "range-input-accent-color", "chip-border-color-active",
          "shadow-thin", "shadow-medium", "shadow-thick"]
      );
      checkIndependentRoles(
        ["action-primary-background", "action-primary-text-color", "media-player-seek-color",
          "media-player-seek-time-background", "media-player-seek-time-border-color", "progress-track-background",
          ...["blue", "green", "magenta", "orange", "cyan", "purple"].map(name => "badge-background-" + name)],
        ["tab-background-active", "tab-text-color-active", "tab-dot-color-active", "range-input-accent-color",
          "range-input-bubble-background", "range-input-bubble-border-color", "range-input-track-color",
          ...[1, 2, 3, 4, 5, 6].map(n => "comparison-chart-series-" + n)]
      );
      if (brand === "mui") checkIndependentRoles(["surface", "text-color-secondary"],
        ["action-primary-text-color", "form-default-border-color-hover"]);
      if (componentBrands.includes(brand)) {
        const surfaces = ["surface", ...["elevated", "recessed"].flatMap(type =>
          [50, 100, 200, 300].map(level => "surface-" + type + "-" + level))];
        if (brand === "paperclip") {
          const base = rgb(theme === "light" ? "--white" : "--blue");
          for (const surface of surfaces) {
            if (String(rgb("--" + surface)) !== String(base)) throw Error("Paperclip Punks must stay flat in " + theme + " at " + surface);
          }
        }
        if (brand === "mui") {
          // The installed package also works without the storefront brand attribute.
          const scoped = surfaces.map(name => rgb("--" + name));
          delete root.dataset.brand;
          surfaces.forEach((name, i) => {
            if (String(rgb("--" + name)) !== String(scoped[i])) throw Error("Mui package differs at " + name);
          });
          root.dataset.brand = brand;
          for (const surface of surfaces) {
            for (const state of ["", "-hover", "-focus"]) {
              check("action-secondary-border-color" + state, "action-secondary-background" + state, "graphic", surface);
            }
          }
        }
        if (brand === "sensei" || brand === "mui") {
          // Nested cards share the parent card's elevated fill.
          check("border-color", "surface-elevated-100", "graphic");
          check("border-color", "surface", "graphic");
          const levels = ["surface-recessed-300", "surface-recessed-200", "surface-recessed-100",
            "surface-recessed-50", "surface", "surface-elevated-50", "surface-elevated-100",
            "surface-elevated-200", "surface-elevated-300"].map(key => luminance(rgb("--" + key)));
          if (levels.some((value, i) => i && value <= levels[i - 1])) throw Error(brand + " surface order in " + theme);
          const appSurfaces = ["app-navbar-surface", "app-navbar-surface-100", "app-container-surface",
            "app-story-card", "app-story-canvas-100", "app-rail-background"];
          if (brand === "sensei") appSurfaces.push("app-story-wallet-card");
          for (const bg of appSurfaces) {
            for (const fg of ["text-color", "text-color-secondary", "app-heading-color", "link-text-color-default"]) check(fg, bg);
            for (const fg of ["outline-color", "icon-color-default"]) check(fg, bg, "graphic");
          }
          for (const bg of ["app-navbar-surface", "app-navbar-surface-100"]) {
            check("app-logo-color", bg, "graphic");
            check("app-nav-accent", bg);
            check("app-navbar-section-chevron", bg, "graphic");
          }
          for (const bg of ["menu-background", "addon-background", "range-input-bubble-background",
            "chip-background", "chip-background-hover", "chip-background-focus", "chip-background-menu"]) {
            check("text-color", bg);
            check("icon-color-default", bg, "graphic");
          }
          check("menu-section-header", "menu-background");
          for (const bg of ["drawer-background", "dialog-background", "slat-card-background",
            "slat-card-background-hover", "action-avatar-background", "action-avatar-background-hover"]) {
            check("text-color", bg);
            check("heading-text-color", bg);
          }
          for (const state of ["", "-hover", "-focus"]) {
            check("chip-icon-fill", "chip-background" + state, "graphic");
            for (const bg of ["black", "white"]) {
              check("action-overlay-text-color" + state, "action-overlay-background" + state, "text", bg);
            }
          }
          for (const bg of ["code-background", "code-background-surface", "dropdown-button-background-hover",
            "chip-input-background", "chip-dismiss-action-background"]) {
            check("text-color", bg);
          }
          for (const name of hues) {
            check("badge-text-color", "badge-background-" + name);
            check("text-color", "avatar-background-" + name);
          }
          check("badge-text-color", "badge-background-grey");
          for (const bg of ["black", "white"]) check("badge-text-color-overlay", "badge-background-overlay", "text", bg);
          for (const role of ["neutral", "positive", "warning", "attention"]) {
            check("text-color", "avatar-background-" + role);
          }
          for (const fg of ["radio-border-color", "radio-border-color-hover", "radio-border-color-checked",
            "radio-dot-color-checked"]) check(fg, "radio-background", "graphic");
          for (const state of ["background-active", "success-color", "warning-color", "error-color"]) {
            check("stepper-icon-color", "stepper-" + state, "graphic");
          }
          for (const surface of surfaces) {
            for (const fg of ["form-default-border-color", "checkbox-background-checked", "radio-border-color",
              "radio-border-color-checked", "switch-track-background", "switch-track-background-checked",
              "range-input-thumb-color", "stepper-border-color", "action-attention-background",
              "progress-bar-background", "progress-bar-background-positive", "progress-bar-background-warning",
              "progress-bar-background-attention"]) check(fg, surface, "graphic");
            for (const state of ["-hover", "-focus"]) {
              check("action-attention-background" + state, surface, "graphic");
              check("outline-color", "action-secondary-background" + state, "graphic", surface);
              check("outline-color", "action-tertiary-background" + state, "graphic", surface);
            }
            check("media-player-range-color", "media-player-range-track-color", "graphic", surface);
            check("range-input-accent-color", "range-input-track-color", "graphic", surface);
            check("range-input-thumb-color", "range-input-track-color", "graphic", surface);
            for (const type of ["success", "warning", "error"]) {
              check("form-" + type + "-border-color", surface, "graphic");
            }
          }
        }
        if (["mui", "ana", "jal", "sensei"].includes(brand)) {
          if (brand === "jal" || brand === "sensei" || brand === "mui") {
            check("app-floating-menu-color", "app-floating-menu-background");
            check("app-floating-menu-color", "app-floating-menu-background-hover");
          }
          check("app-heading-color", "app-container-surface");
          check("app-nav-accent", "app-navbar-surface");
          check("app-navbar-section-chevron", "app-navbar-surface", "graphic");
          check("app-story-snippet-code-text", "app-story-snippet-code-bg");
          check("tab-text-color-active", "app-story-tab-bar-background-active");
          check("tab-text-color", "app-story-tab-bar-background");
          check("tab-background-active", "tab-background", "graphic");
          check("tab-background-active", "surface-elevated-100", "graphic");
          if (String(rgb("--tab-background")) === String(rgb("--surface-elevated-100"))) {
            throw Error(brand + " tab track matches the card in " + theme);
          }
          for (const surface of surfaces) {
            for (const state of ["", "-hover", "-focus"]) {
              check("action-primary-background" + state, surface, "graphic");
              check("action-secondary-border-color" + state, surface, "graphic");
            }
          }
          for (const role of ["neutral", "info", "positive", "warning", "attention"]) {
            check("text-color", "feedback-" + role + "-background");
          }
        }
        for (const surface of surfaces) {
          for (const name of ["text-color", "text-color-info", "text-color-positive", "text-color-warning",
            "text-color-attention", "text-color-secondary", "heading-text-color", "link-text-color-default",
            "link-text-color-default-hover", "link-text-color-default-focus", "stepper-text-color-active"]) {
            check(name, surface);
          }
          for (const name of ["icon-color-default", "outline-color", "action-secondary-border-color"]) {
            check(name, surface, "graphic");
          }
          for (const type of ["primary", "secondary", "tertiary", "attention"]) {
            for (const state of ["", "-hover", "-focus"]) {
              check("action-" + type + "-text-color" + state, "action-" + type + "-background" + state, "text", surface);
            }
          }
        }
        for (const type of ["default", "success", "warning", "error"]) {
          for (const state of ["", "-hover"]) {
            check("form-" + type + "-text-color" + state, "input-background");
            check("form-" + type + "-border-color" + state, "input-background", "graphic");
          }
        }
        for (const state of ["", "-hover", "-focus"]) check("form-default-placeholder-color" + state, "input-background");
        for (const role of ["neutral", "positive", "warning", "attention"]) check("badge-text-color", "badge-background-" + role);
        for (const state of ["", "-active"]) {
          check("tab-text-color" + state, "tab-background" + state);
          check("tab-icon" + state, "tab-background" + state, "graphic");
        }
        check("chip-text-color-active", "chip-background-active");
        for (const state of ["", "-hover"]) check("form-default-border-color" + state, "checkbox-background", "graphic");
        for (const role of ["positive", "warning", "attention"]) {
          check("progress-bar-background-" + role, "progress-track-background", "graphic");
        }
        check("checkbox-icon-color-checked", "checkbox-background-checked", "graphic");
        check("switch-thumb-bg", "switch-track-background", "graphic");
        check("switch-thumb-bg", "switch-track-background-checked", "graphic");
        check("switch-icon", "switch-thumb-bg", "graphic");
        check("progress-bar-background", "progress-track-background", "graphic");
        check("drawer-resize-rail-inner-background", "drawer-resize-rail-background", "graphic");
      }
      for (const role of ["neutral", "positive", "info", "warning", "attention"]) {
        const prefix = "--feedback-" + role + "-";
        for (const bg of ["background", "action-background"]) {
          for (const fg of ["text", "icon", ...(componentBrands.includes(brand) ? ["border-color"] : [])]) {
            pairs.push({ brand, theme, role, fg, bg, ink: rgb(prefix + fg, rgb(prefix + bg)), surface: rgb(prefix + bg) });
          }
        }
      }
    }
  }
  root.dataset.brand = "mui";
  root.dataset.theme = "light";
  root.style.setProperty("--feedback-info-seed", "#4d34c8");
  root.style.setProperty("--tint", "color-mix(in oklab, #4d34c8 30%, var(--white))");
  root.style.setProperty("--shade", "color-mix(in oklab, #4d34c8 30%, var(--black))");
  for (const [strength, end] of [[0, "--white"], [150, "--tint"], [500, "--feedback-info-seed"], [850, "--shade"], [1000, "--black"]]) {
    root.style.setProperty("--feedback-background-strength", strength);
    if (String(rgb("--feedback-info-background")) !== String(rgb(end))) throw Error("Wrong endpoint " + end);
  }
  root.style.setProperty("--feedback-neutral-border-opacity", "7%");
  probe.style.color = "var(--feedback-neutral-border-color)";
  ctx.clearRect(0, 0, 1, 1);
  ctx.fillStyle = getComputedStyle(probe).color;
  ctx.fillRect(0, 0, 1, 1);
  if (ctx.getImageData(0, 0, 1, 1).data[3] !== Math.round(0.07 * 255)) throw Error("Wrong opacity");
  document.body.textContent = JSON.stringify(pairs);
}

function luminance(rgb) {
  const [r, g, b] = rgb.map(channel => channel / 255)
    .map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// Use the builder's role list and thresholds. Only the actual browser samples
// supply colours. Each role must meet its target on its weakest background.
function checkBrandApca(pairs) {
  const targets = generateTheme({ colour: "#635bff", contrast: "APCA" }).apcaChecks;
  const hex = rgb => "#" + rgb.map(channel => channel.toString(16).padStart(2, "0")).join("");
  for (const brand of brands) {
    const samples = pairs.filter(pair => pair.brand === brand && pair.fg === "text");
    // Message copy shares the regular text colour on both feedback fills.
    for (const mode of ["light", "dark"]) {
      const body = samples.find(row => row.theme === mode && row.role === "text-color" && row.bg === "surface");
      for (const row of samples.filter(row => row.theme === mode && ["background", "action-background"].includes(row.bg))) {
        samples.push({ ...body, surface: row.surface, bg: "feedback-" + row.role + "-" + row.bg });
      }
    }
    let passed = 0;
    for (const { mode, token, target } of targets) {
      const candidates = samples.filter(({ theme, role, bg }) => {
        if (mode !== theme) return false;
        if (token.startsWith("feedback-")) return token === "feedback-" + role + "-text";
        if (token !== role) return false;
        if (token === "badge-text-color") return /^badge-background-(neutral|positive|warning|attention)$/.test(bg);
        if (/^(heading-text|text-color|link-text)/.test(token)) return /^(surface|feedback-)/.test(bg);
        return true;
      });
      if (!candidates.length) throw Error("Missing APCA sample " + [brand, mode, token]);
      const readings = candidates.map(({ ink, surface, bg, backdrop }) => ({
        bg, backdrop, lc: checkContrast({ foreground: hex(ink), background: hex(surface) }).lc,
      }));
      const weakest = readings.reduce((a, b) => Math.abs(a.lc) < Math.abs(b.lc) ? a : b);
      if (Math.abs(weakest.lc) >= target) passed++;
      else {
        console.error("APCA", { brand, mode, token, target, ...weakest });
        process.exitCode = 1;
      }
    }
    if (!process.argv.includes("--json")) console.log(brand, "experimental APCA", passed + "/" + targets.length);
  }
}

const dir = mkdtempSync(join(tmpdir(), "mui-feedback-"));
try {
  const css = files.map(file => readFileSync(file, "utf8")).join("\n");
  const primitives = JSON.parse(readFileSync("token-build/tokens/mui.json", "utf8"));
  const legacyCss = readFileSync("public/css/mui-legacy.css", "utf8");
  if (/--(?:categorical|avatar)-[a-z]+-\d+\b/.test(legacyCss)) throw Error("Numbered category in legacy CSS");
  const legacy = {};
  for (const family of ["grey", "red", "orange", "green", "blue", "black-opacity", "white-opacity"]) {
    for (const [step, token] of Object.entries(primitives[family])) legacy[`--${family}-${step}`] = token.value;
  }
  const source = readFileSync("token-build/mui-tokens.css", "utf8");
  const published = readFileSync("public/css/mui-tokens.css", "utf8");
  const native = readFileSync("public/css/mui-tokens-native.css", "utf8");
  const definition = readFileSync("src/muibook/story/tokens/colour-preview.css", "utf8");
  if (!native.endsWith(definition + "\n" + source)) throw Error("Run npm run token-build to refresh native CSS");
  if (published !== colourStylesheet(source, definition)) throw Error("Run npm run token-build to refresh default CSS");
  const theme = [
    ...brands.slice(1).map(brand => readFileSync(`src/muibook/css/themes/${brand}/index.css`, "utf8")),
    readFileSync("src/muibook/css/app-theme.css", "utf8"),
  ].join("\n");
  for (const brand of brands.slice(1)) {
    for (const name of ["brand", "index"]) {
      const source = readFileSync(`src/muibook/css/themes/${brand}/${name}.css`, "utf8");
      const numbered = source.match(/--(?:grey|red|green|blue|orange|yellow|gold|cyan|sky|navy|mist|forest)-\d+\b/);
      if (numbered) throw Error(brand + " still uses a numbered brand swatch " + numbered[0]);
    }
  }
  const dependency = [css, source, theme, readFileSync("public/css/mui-reset.css", "utf8")]
    .join("\n").match(/--(?:grey|red|orange|green|blue|black-opacity|white-opacity|(?:categorical|avatar)-[a-z]+)-\d+\b/);
  if (dependency) throw Error("Unexpected dependency on mui-legacy.css: " + dependency[0]);
  const compiledTheme = fallbackCSS(theme);
  if (compiledTheme.includes("--colour(")) throw Error("Uncompiled storefront call");
  // Exercise the actual fallback cascade even when Chrome supports CSS functions.
  const fallback = published.replace(colourQuery, "@supports (color: invalid)") + "\n" + compiledTheme;
  const automatic = published + "\n" + compiledTheme + "\n" + colourQuery + " {\n" + theme + "\n}";
  const file = join(dir, "check.html");
  const apca = process.argv.includes("--apca");
  const componentBrands = apca || process.argv.includes("--brands") ? brands : process.argv.includes("--sensei") ? ["mui", "sensei"] : ["mui"];
  writeFileSync(file, `<!doctype html><style>${css}</style><style id="legacy">${legacyCss}</style><style id="compiled">${fallback}</style><style id="native">${native}\n${theme}</style><style id="automatic">${automatic}</style><body><script>
${luminance}
${supportsColour}
window.onerror = message => document.body.textContent = message; (${sample})(${JSON.stringify(brands)}, ${JSON.stringify(componentBrands)}, ${JSON.stringify(legacy)})</script>`);
  const html = execFileSync(process.env.CHROME_BIN || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    ["--headless", "--disable-background-networking", "--user-data-dir=" + dir, "--dump-dom", pathToFileURL(file).href + (process.argv.includes("--native") ? "#native" : "")],
    { encoding: "utf8", maxBuffer: 4e6, timeout: 30000 });
  const pairs = JSON.parse(html.match(/<body>(\[.*\])<\/body>/)?.[1] ?? "null");
  if (!pairs?.length) throw Error("Colour sampling did not complete: " + html.split("<body>").pop().slice(0, 200));
  for (const pair of pairs) {
    const [low, high] = [pair.ink, pair.surface].map(luminance).sort((a, b) => a - b);
    pair.ratio = (high + 0.05) / (low + 0.05);
    pair.threshold = pair.fg === "text" ? 4.5 : 3;
    if (pair.ratio < pair.threshold) {
      console.error(pair);
      process.exitCode = 1;
    }
  }
  if (apca) checkBrandApca(pairs);
  if (process.argv.includes("--json")) console.log(JSON.stringify(pairs));
  else for (const fg of new Set(pairs.map(pair => pair.fg))) {
    const rows = pairs.filter(pair => pair.fg === fg);
    console.log(fg, rows.length, "pairs, lowest contrast", Math.min(...rows.map(row => row.ratio)));
  }
} finally {
  rmSync(dir, { recursive: true, force: true });
}
