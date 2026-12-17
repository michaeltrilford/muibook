// Only declared primitives belong in the inventory. Computed styles alone
// include inherited Mui defaults, even when a brand has no such step.
export function groupColours(tokens) {
  const colours = [];
  const ramps = new Map();
  for (const token of tokens) {
    const step = /^--(.+)-(\d+)$/.exec(token);
    if (!step || token.startsWith("--brand-colour-")) {
      colours.push(token);
      continue;
    }
    const family = step[1];
    if (!ramps.has(family)) ramps.set(family, []);
    ramps.get(family).push(token);
  }
  for (const steps of ramps.values()) {
    steps.sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
  }
  return { colours, ramps };
}
