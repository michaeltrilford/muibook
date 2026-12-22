// WCAG relative luminance, with one lookup per 8-bit sRGB channel.
const linear = Array.from({ length: 256 }, (_, i) => {
  const c = i / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
});
function luminance(r, g, b) {
  return 0.2126 * linear[r] + 0.7152 * linear[g] + 0.0722 * linear[b];
}

// Independent check of the finished lens under the whole label including its icon.
// Only read back once the preview settles. The shader runs on every frame.
export function measureLabel(ctx, label) {
  const ink = luminance(...getComputedStyle(label).color.match(/\d+/g).map(Number));
  const canvas = ctx.canvas;
  const lens = canvas.getBoundingClientRect();
  const bounds = label.getBoundingClientRect();
  if (!lens.width || !lens.height || !bounds.width || !bounds.height) return null;
  const sx = canvas.width / lens.width;
  const sy = canvas.height / lens.height;
  const left = Math.floor((bounds.left - lens.left) * sx);
  const top = Math.floor((bounds.top - lens.top) * sy);
  const right = Math.ceil((bounds.right - lens.left) * sx);
  const bottom = Math.ceil((bounds.bottom - lens.top) * sy);
  if (left < 0 || top < 0 || right > canvas.width || bottom > canvas.height) return null;
  const { data } = ctx.getImageData(left, top, right - left, bottom - top);
  let worst = 21;
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] !== 255) return null;
    const bg = luminance(data[i], data[i + 1], data[i + 2]);
    worst = Math.min(worst, (Math.max(bg, ink) + 0.05) / (Math.min(bg, ink) + 0.05));
  }
  return worst;
}
