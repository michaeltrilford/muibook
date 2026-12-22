// Each illustration is painted into the same backing store as the glass sampler.
// Keep the artwork deterministic when controls change, including at fractional zoom.
const tau = Math.PI * 2;

function ramp(gradient, colours) {
  colours.forEach((colour, i) => gradient.addColorStop(i / (colours.length - 1), colour));
  return gradient;
}

function sky(ctx, w, h, colours) {
  ctx.fillStyle = ramp(ctx.createLinearGradient(0, 0, 0, h), colours);
  ctx.fillRect(0, 0, w, h);
}

function disc(ctx, x, y, radius, fill) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, tau);
  ctx.fillStyle = fill;
  ctx.fill();
}

function glow(ctx, x, y, radius, colour) {
  const light = ctx.createRadialGradient(x, y, 0, x, y, radius);
  light.addColorStop(0, colour);
  light.addColorStop(1, colour.slice(0, 7) + "00");
  disc(ctx, x, y, radius, light);
}

function glint(ctx, x, y, size) {
  ctx.save();
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.moveTo(0, -size);
  for (let i = 0; i < 4; i++) {
    ctx.quadraticCurveTo(0, 0, size, 0);
    ctx.rotate(tau / 4);
  }
  ctx.fillStyle = "white";
  ctx.fill();
  ctx.restore();
}

// Paperclip Punks — polished strips bent back on themselves over cobalt halftone.
function loops(ctx, w, h, dark, style) {
  const cobalt = style.getPropertyValue("--blue").trim();
  sky(ctx, w, h, dark ? ["#030927", "#111d83", "#02062d"] : ["#827cff", cobalt, "#09065e"]);
  glow(ctx, w * 0.66, h * 0.15, w * 0.55, dark ? "#0028ffa0" : "#50d0ff9c");
  const pitch = Math.max(8, h / 52);
  ctx.beginPath();
  for (let y = 0; y < h + pitch; y += pitch) {
    for (let x = 0; x < w + pitch; x += pitch) {
      const r = pitch * (0.13 + 0.1 * Math.cos((5 * x) / w + (4 * y) / h));
      ctx.moveTo(x + r, y);
      ctx.arc(x, y, r, 0, tau);
    }
  }
  ctx.fillStyle = "#01004150";
  ctx.fill();

  const unit = Math.min(h, w * 0.62);
  function bend(x, y, angle, rad, width, colours) {
    ctx.save();
    ctx.translate(x * w, y * h);
    ctx.rotate(angle);
    const radius = rad * unit;
    const reach = w + h;
    const band = width * unit;
    const ink = ramp(ctx.createLinearGradient(-radius, -radius, radius, unit * 0.44), colours);
    function wire(r, weight, stroke) {
      ctx.beginPath();
      ctx.moveTo(-r, reach);
      ctx.arc(0, 0, r, Math.PI, tau);
      ctx.lineTo(r, reach);
      ctx.lineWidth = weight;
      ctx.strokeStyle = stroke;
      ctx.stroke();
    }
    ctx.shadowColor = "#00023bae";
    ctx.shadowBlur = band * 0.42;
    ctx.shadowOffsetY = band * 0.16;
    wire(radius, band, ink);
    ctx.shadowColor = "transparent";
    // Fluted edges and a narrow specular stripe follow the full bend.
    for (let i = -band / 2; i < band / 2; i += 3) {
      wire(radius + i, 1, "#05087348");
      wire(radius + i + 1, 0.8, "#ffffff73");
    }
    wire(radius + band * 0.5, 1.4, "#ffffffd4");
    wire(radius - band * 0.48, 2, "#111157a1");
    wire(radius + band * 0.34, band * 0.045, "#ffffffdc");
    ctx.restore();
  }
  const chrome = ["#929eff", "#fff", "#646ee3", "#1312a9", "#a2beff", "#fff", "#7d80ec", "#172699"];
  const vinyl = ["#051182", "#4452ff", "#bbc8ff", "#193afe", "#1516d1", "#030351", "#9dc7ff"];
  bend(0.18, 0.7, Math.PI + 0.55, 0.39, 0.17, vinyl);
  bend(0.77, 0.69, Math.PI + 0.55, 0.44, 0.17, chrome);
  bend(0.77, 0.69, Math.PI + 0.55, 0.275, 0.072, vinyl);
  bend(0.48, 0.32, 0.55, 0.34, 0.145, chrome);
  bend(0.48, 0.32, 0.55, 0.195, 0.056, ["#f5ff7c", "#ffcf3f", "#ff7f36", "#fff9b8"]);
  glint(ctx, 0.48 * w + 0.34 * unit * Math.cos(3.96), 0.32 * h + 0.34 * unit * Math.sin(3.96), unit * 0.055);
}

// Sensei — successive planted rows follow the slope of each hill.
function terraces(ctx, w, h, dark, style) {
  sky(ctx, w, h, dark ? ["#021922", "#255d50", "#f7cc75"] : ["#86d2ac", "#fff3bd", "#e4a537"]);
  const x = w * 0.68,
    y = h * 0.236;
  const r = Math.min(w * 0.146, h * 0.125);
  glow(ctx, x, y, r * 2.8, "#ffdb7766");
  disc(
    ctx,
    x,
    y,
    r,
    ramp(
      ctx.createLinearGradient(x, y - r, x, y + r),
      dark ? ["#fff8d4", "#ffdd70"] : ["#fff6a5", style.getPropertyValue("--orange").trim()],
    ),
  );
  function hill(start, a, b, end, colours, density) {
    const row = (t) => {
      ctx.moveTo(-1, (start + t) * h);
      ctx.bezierCurveTo(w * 0.36, (a + t * 1.45) * h, w * 0.64, (b + t * 0.46) * h, w + 1, (end + t) * h);
    };
    ctx.beginPath();
    row(0);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fillStyle = ramp(ctx.createLinearGradient(0, 0, w, 0), colours);
    ctx.fill();
    ctx.save();
    ctx.clip();
    for (let i = 0; i < density; i++) {
      const t = i / density;
      ctx.beginPath();
      row(0.68 * t ** 1.45);
      ctx.lineWidth = 1 + t * 6;
      ctx.strokeStyle = "#042c2b57";
      ctx.stroke();
      ctx.beginPath();
      row(0.68 * t ** 1.45 + 0.003);
      ctx.lineWidth = 0.8 + t;
      ctx.strokeStyle = i === 0 ? "#fff1a4dc" : "#faff9e70";
      ctx.stroke();
    }
    ctx.restore();
  }
  hill(0.29, 0.04, 0.68, 0.16, dark ? ["#164444", "#69a478"] : ["#478f7b", "#c0dc87"], 0);
  hill(
    0.58,
    0.35,
    0.13,
    0.42,
    dark ? ["#1b504e", "#74b678", "#2d7964"] : ["#31705d", "#b5d56d", "#78b464"],
    0,
  );
  hill(
    0.36,
    0.04,
    0.74,
    0.56,
    dark ? ["#0c483b", "#4c9f55", "#1a5141"] : ["#539542", "#9ed741", "#347a52"],
    62,
  );
  hill(
    0.69,
    0.76,
    0.58,
    0.26,
    dark ? ["#013933", "#4a922d", "#115643"] : ["#0a634b", "#83b932", "#1d8058"],
    44,
  );
  hill(
    0.51,
    0.39,
    1.04,
    0.76,
    dark ? ["#438827", "#06433a", "#001c24"] : ["#77b624", "#025d49", "#0f3b34"],
    36,
  );
  hill(
    1.18,
    0.76,
    0.84,
    0.56,
    dark ? ["#022b2e", "#206037", "#011e24"] : ["#064636", "#238553", "#062c36"],
    29,
  );
}

// JAL — folded paper with gilded ribs and fine concentric foil edging.
function sensu(ctx, w, h, dark, style) {
  sky(ctx, w, h, dark ? ["#200f21", "#580f22", "#ae2f28"] : ["#fff4d5", "#ffd7aa", "#ee8676"]);
  const red = style.getPropertyValue("--red").trim();
  const gold = style.getPropertyValue("--gold").trim();
  const size = Math.min(h, w * 0.72);
  const sun = size * 0.145;
  const x = w * 0.56,
    y = h * 0.235;
  disc(
    ctx,
    x,
    y,
    sun,
    ramp(ctx.createLinearGradient(x, y - sun, x, y + sun), dark ? ["#fff6b9", "#ff963d"] : ["#ff713a", red]),
  );
  for (let i = 0; i < 7; i++) {
    ctx.beginPath();
    ctx.arc(x, y, sun + 6 + i * 4, 0, tau);
    ctx.lineWidth = 0.7;
    ctx.strokeStyle = dark ? "#ffde847f" : "#bd4c3266";
    ctx.stroke();
  }
  const fan = (u, v, radius, palette, folds) => {
    ctx.save();
    ctx.translate(u * w, v * h);
    const r = size * radius;
    const step = tau / (2 * folds);
    const edge = ramp(ctx.createLinearGradient(-r, 0, r, 0), [gold, "#fffec9", "#e28734", "#fff5aa", gold]);
    const paper = ramp(ctx.createLinearGradient(-r, -r, r, 0), palette);
    // Fill the unbroken silhouette underneath the facets to avoid seams.
    ctx.beginPath();
    ctx.arc(0, 0, r, Math.PI, tau);
    ctx.closePath();
    ctx.fillStyle = paper;
    ctx.shadowColor = "#3800119e";
    ctx.shadowBlur = size * 0.05;
    ctx.fill();
    ctx.shadowColor = "transparent";
    for (let i = 0; i < folds; i++) {
      const a = Math.PI + i * step;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, r, a, a + step);
      ctx.closePath();
      const shade = ctx.createLinearGradient(
        r * Math.cos(a),
        r * Math.sin(a),
        r * Math.cos(a + step),
        r * Math.sin(a + step),
      );
      shade.addColorStop(0, "#3a001a61");
      shade.addColorStop(0.9, "#fff0bc16");
      shade.addColorStop(1, "#fff2ab54");
      ctx.fillStyle = shade;
      ctx.fill();
      ctx.strokeStyle = "#ffe7b059";
      ctx.lineWidth = 0.6;
      ctx.stroke();
    }
    for (const [distance, weight] of [
      [0, 2],
      [5, 0.8],
      [10, 0.8],
      [19, 3],
      [25, 0.8],
      [r * 0.43, 1],
    ]) {
      ctx.beginPath();
      if (distance >= r) continue;
      ctx.arc(0, 0, r - distance, Math.PI, tau);
      ctx.lineWidth = weight;
      ctx.strokeStyle = edge;
      ctx.stroke();
    }
    ctx.restore();
  };
  const vermilion = ["#7d001c", red, "#f84424", "#ff9254", "#a80d23"];
  const crimson = ["#31091c", "#930024", "#cf1429", "#83001e", "#470e1b"];
  fan(0.98, 0.94, 0.89, vermilion, 68);
  fan(0.04, 0.99, 0.87, crimson, 60);
  fan(0.43, 1.26, 0.69, vermilion, 54);
  fan(0.9, 1.19, 0.6, crimson, 48);
  fan(0.03, 1.16, 0.53, vermilion, 42);
}

// ANA — a sliver of atmosphere with light trails crossing the horizon.
function stratos(ctx, w, h, dark, style) {
  const colour = (name) => style.getPropertyValue("--" + name).trim();
  const navy = colour("navy"),
    blue = colour("blue"),
    cyan = colour("cyan");
  sky(ctx, w, h, dark ? ["#010b21", navy, blue, "#207adb"] : [blue, "#275ac1", colour("sky"), "#b2ffff"]);
  const unit = Math.min(w, h);
  const x = 0.78 * w,
    y = 0.48 * h;
  glow(ctx, x, y, unit * 0.78, "#3eebffb8");
  // Fixed positions keep the star field still when the canvas resizes.
  for (let i = 1; i < 128; i++) {
    const u = (i * 0.618034) % 1,
      v = (i * i * 0.414214) % 0.63;
    disc(ctx, u * w, v * h, i % 13 === 0 ? 1.2 : 0.6, i % 7 === 0 ? "#ffffffd4" : "#d9faff70");
  }
  // One long arc carries both the atmospheric glow and the cloud bands.
  const horizon = (t) => {
    ctx.beginPath();
    ctx.moveTo(-1, h * (0.94 + t));
    ctx.bezierCurveTo(0.22 * w, (0.43 + t) * h, 0.62 * w, (0.28 + t) * h, w + 1, (0.56 + t) * h);
  };
  horizon(0);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fillStyle = ramp(
    ctx.createLinearGradient(0.6 * w, 0.4 * h, 0.53 * w, h),
    dark ? [colour("sky"), blue, "#000f3e", "#060d1b"] : [colour("mist"), colour("sky"), "#134bbb", blue],
  );
  ctx.fill();
  for (const [width, stroke] of [
    [0.16, "#36ffff25"],
    [0.064, "#8dffff55"],
    [0.026, cyan],
    [0.009, "#ffffff"],
  ]) {
    horizon(0);
    ctx.lineWidth = width * unit;
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }
  for (let i = 1; i < 94; i++) {
    horizon(i ** 1.5 * 0.0007);
    ctx.lineWidth = i % 9 === 0 ? 2.5 : 0.7;
    ctx.strokeStyle = i % 4 === 0 ? "#d5fdff44" : "#00147139";
    ctx.stroke();
  }
  const trails = ramp(ctx.createLinearGradient(0, 0, w, 0), [
    "#ffffff00",
    "#c9feff",
    cyan,
    "#ffffff",
    "#ffffff00",
  ]);
  ctx.strokeStyle = trails;
  for (let i = 0; i < 11; i++) {
    const t = i * 0.014;
    ctx.beginPath();
    ctx.moveTo(-2, (0.13 + 2 * t) * h);
    ctx.bezierCurveTo(w * 0.44, (0.97 - t) * h, 0.84 * w, (0.24 + t * 1.5) * h, w + 2, -t * h);
    ctx.globalAlpha = i === 0 ? 1 : 0.44;
    ctx.lineWidth = i === 0 ? 2 : 0.75;
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  glow(ctx, w * 0.743, h * 0.354, unit * 0.08, "#b5ffffb8");
  glint(ctx, w * 0.743, h * 0.354, unit * 0.034);
}

export const artwork = {
  paperclip: { label: "Loops", paint: loops },
  sensei: { label: "Terraces", paint: terraces },
  jal: { label: "Sensu", paint: sensu },
  ana: { label: "Stratos", paint: stratos },
};
