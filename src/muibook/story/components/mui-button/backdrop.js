// Draw once per resize or theme change. The lenses sample this same image.
export function paintBackdrop(canvas, scene, artwork) {
  const w = canvas.clientWidth,
    h = canvas.clientHeight;
  if (!w || !h) return;
  const dpr = Math.min(devicePixelRatio, 2);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  const style = getComputedStyle(canvas);
  const tint = style.color;
  ctx.fillStyle = style.backgroundColor;
  ctx.fillRect(0, 0, w, h);

  if (scene === "studio") return;
  if (scene === "grid") {
    ctx.strokeStyle = tint;
    for (let x = 0; x <= w; x += 20) {
      ctx.globalAlpha = x % 100 === 0 ? 0.42 : 0.14;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y <= h; y += 20) {
      ctx.globalAlpha = y % 100 === 0 ? 0.42 : 0.14;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    ctx.globalAlpha = 0.75;
    for (let i = 1; i < 20; i++) {
      ctx.beginPath();
      ctx.arc(w * 0.65, h * 0.52, i * 23, 0, Math.PI * 2);
      ctx.stroke();
    }
    return;
  }

  if (artwork) {
    const dark = canvas.ownerDocument.documentElement.dataset.theme === "dark";
    artwork.paint(ctx, w, h, dark, style);
    return;
  }

  // Sweep fine contour lines over each fold, including under the buttons.
  const gradient = (x, y, stops) => {
    const fill = ctx.createLinearGradient(0, 0, x, y);
    stops.forEach((colour, i) => fill.addColorStop(i / (stops.length - 1), colour));
    return fill;
  };
  ctx.fillStyle = gradient(w, h, ["#180f48", "#3731a5", "#848eff", "#f5b8ed", "#f77b5d"]);
  ctx.fillRect(0, 0, w, h);
  const fold = (start, a, b, end, colours) => {
    const curve = (t) => {
      ctx.moveTo(-2, (start + t) * h);
      ctx.bezierCurveTo(w * 0.34, (a + t * 1.3) * h, w * 0.65, (b + t * 0.45) * h, w + 2, (end + t) * h);
    };
    ctx.beginPath();
    curve(0);
    ctx.lineTo(w + 2, h + 2);
    ctx.lineTo(-2, h + 2);
    ctx.closePath();
    ctx.save();
    ctx.shadowColor = "#10082e93";
    ctx.shadowBlur = h * 0.085;
    ctx.fillStyle = gradient(w, 0, colours);
    ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.clip();
    ctx.lineWidth = 2.8;
    for (let i = 0; i < h * 0.76; i += 2) {
      ctx.beginPath();
      curve(i / h);
      const t = i / h;
      ctx.strokeStyle = "rgba(11, 4, 62, " + 0.4 * (1 - Math.exp(-12 * t)) + ")";
      ctx.stroke();
    }
    ctx.lineWidth = 1;
    for (let i = 0; i < h * 0.58; i += 4) {
      ctx.beginPath();
      curve(i / h);
      ctx.strokeStyle = "rgba(255,255,255," + (0.56 * Math.exp((-26 * i) / h) + 0.13) + ")";
      ctx.stroke();
    }
    ctx.restore();
  };
  fold(0.12, 0.68, -0.33, 0.04, ["#aca4ff", "#78bafe", "#c397ff", "#ffb7b5", "#ff6d5b"]);
  fold(0.29, 0.69, -0.16, 0.23, ["#5cdfe5", "#4c5bff", "#8750e5", "#fc89c7", "#ffbb75"]);
  fold(0.74, -0.11, 0.96, 0.28, ["#242390", "#24d7e1", "#7c70ff", "#d99ae8", "#ff665a"]);
  fold(0.88, 0.07, 1.06, 0.47, ["#161054", "#176eed", "#4033c3", "#b033ae", "#ff9461"]);
  fold(0.99, 0.65, 1.22, 0.59, ["#091f52", "#2549ce", "#241583", "#7e2cb8", "#fd77b0"]);
  ctx.fillStyle = tint;
  ctx.globalAlpha = 0.065;
  ctx.fillRect(0, 0, w, h);
}
