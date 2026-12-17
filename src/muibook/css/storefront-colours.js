// Match the playground's --colour() endpoints. Keep the theme variables live
// so switching brands or modes never needs to regenerate the stylesheet.
export function colourFallback(seed, strength, opacity = 100) {
  const weight = Math.min(strength, 1000 - strength) / 5;
  const end = strength <= 500 ? "white" : "black";
  const mix = `color-mix(in oklab, var(${seed}) ${weight}%, var(--${end}))`;
  return opacity === 100 ? mix : `color-mix(in oklab, ${mix} ${opacity}%, transparent)`;
}

// Storefront calls use a single CSS variable and literal strength/opacity.
export function fallbackCSS(css) {
  return css.replace(/--colour\(var\((--[\w-]+)\),\s*(\d+)(?:,\s*(\d+)%)?\)/g,
    (_, seed, strength, opacity) => colourFallback(seed, Number(strength), opacity ? Number(opacity) : 100));
}

export function supportsColour() {
  const probe = document.createElement("span");
  probe.style.cssText = "display:none;background-color:var(--probe, transparent)";
  document.documentElement.append(probe);
  const transparent = getComputedStyle(probe).backgroundColor;
  probe.style.setProperty("--probe", "--colour(red, 137, 7%)");
  const native = getComputedStyle(probe).backgroundColor !== transparent;
  probe.remove();
  return native;
}
