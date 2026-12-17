const { parse, interpolate, rgb, formatHex8, wcagContrast } = require("culori");
const preferences = require("./preferences.json");

const literal = String.raw`(?:var\(\s*--[\w-]+\s*\)|#[\da-fA-F]{3,8}|(?:oklch|oklab|rgba?|hsla?)\([^()]*\)|[a-zA-Z]+)`;
const number = String.raw`[+-]?(?:\d*\.)?\d+`;
const pattern = new RegExp(
  String.raw`--colour\(\s*(${literal})\s*(?:,\s*(${number})\s*(?:,\s*(${number})(%?)\s*)?)?\)`,
  "g",
);

function mask(text) {
  return text.replace(
    /\/\*[\s\S]*?(?:\*\/|$)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g,
    (token) => " ".repeat(token.length),
  );
}

function readColour(value, variables, seen = new Set()) {
  const name = /^var\(\s*(--[\w-]+)\s*\)$/.exec(value)?.[1];
  if (!name) return parse(value);
  if (!variables.has(name) || seen.has(name)) return;
  seen.add(name);
  return readColour(variables.get(name), variables, seen);
}

function mix(base, strength, opacity, vars) {
  const colour = readColour(base, vars);
  if (!colour) return;
  const edge = strength < 500 ? "--white" : "--black";
  const end = vars.has(edge)
    ? readColour(`var(${edge})`, vars)
    : parse(edge.slice(2));
  if (!end) return;
  const result = interpolate(
    [colour, end],
    "oklab",
  )(Math.abs(500 - strength) / 500);
  result.alpha = ((result.alpha ?? 1) * opacity) / 100;
  return rgb(result);
}

function fallback({ base, strength, opacity }) {
  const edge = strength < 500 ? "white" : "black";
  const weight = Number((Math.abs(500 - strength) / 5).toFixed(6));
  const shade = weight
    ? `color-mix(in oklab, ${base}, var(--${edge}, ${edge}) ${weight}%)`
    : base;
  return opacity === 100
    ? shade
    : `color-mix(in oklab, ${shade} ${opacity}%, transparent)`;
}

// Resolve local declarations and unambiguous :root values without assuming an active theme.
function scopes(text) {
  const root = new Map();
  const stack = [];
  const blocks = [];
  for (const m of text.matchAll(/[{}]|(--[\w-]+)\s*:\s*([^;{}]+)/g)) {
    if (m[0] === "{") {
      const block = {
        start: m.index,
        end: text.length,
        vars: new Map(),
        parent: stack.at(-1),
        global:
          !stack.length &&
          /(?:^|[;}])\s*:root\s*$/.test(
            text.slice(Math.max(0, m.index - 100), m.index),
          ),
      };
      stack.push(block);
      blocks.push(block);
    } else if (m[0] === "}") {
      if (stack.length) stack.pop().end = m.index;
    } else {
      const block = stack.at(-1);
      if (!block || block.global) root.set(m[1], m[2].trim());
      if (block) block.vars.set(m[1], m[2].trim());
    }
  }
  return (offset) => {
    const vars = new Map(root);
    let scope;
    for (const b of blocks) {
      if (b.start > offset) break;
      if (offset < b.end) {
        scope = b;
        for (const [k, v] of b.vars) vars.set(k, v);
      }
    }
    return { vars, scope };
  };
}

function analyse(source) {
  const text = mask(source);
  const at = scopes(text);
  const calls = [];
  for (const m of text.matchAll(pattern)) {
    const [raw, base, s = "500", a = "100", unit = "%"] = m;
    const strength = Number(s),
      opacity = Number(a);
    const error =
      strength < 0 || strength > 1000
        ? "Strength must be between 0 and 1000."
        : !unit || opacity < 0 || opacity > 100
          ? "Use a percentage from 0% to 100% for opacity."
          : null;
    const { vars, scope } = at(m.index);
    const colour = !error && mix(base, strength, opacity, vars);
    const token = /(--[\w-]+)\s*:\s*$/.exec(
      text.slice(Math.max(0, m.index - 180), m.index),
    )?.[1];
    calls.push({
      start: m.index,
      end: m.index + raw.length,
      raw,
      base,
      strength,
      opacity,
      error,
      colour,
      token,
      scope,
      vars,
    });
  }
  for (const c of calls) {
    const pair = /^(--feedback-[\w-]+)-(text|icon)$/.exec(c.token || "");
    if (!pair || !c.colour || c.colour.alpha !== 1) continue;
    const bgName = pair[1] + "-background";
    const bg =
      calls.find((x) => x.scope === c.scope && x.token === bgName)?.colour ||
      readColour(c.vars.get(bgName) || "", c.vars);
    if (!bg || (bg.alpha ?? 1) !== 1) continue;
    c.ratio = wcagContrast(c.colour, bg);
    c.target = pair[2] === "icon" ? 3 : 4.5;
    c.background = bgName;
  }
  return { text, at, calls };
}

function suggestions(model, offset) {
  const prefix = model.text.slice(Math.max(0, offset - 500), offset);
  const match = new RegExp(
    String.raw`--colour\(\s*(${literal})\s*,\s*(?:(${number})\s*,\s*)?\d*%?$`,
  ).exec(prefix);
  const { vars } = model.at(offset);
  if (match) {
    const alpha = match[2] !== undefined;
    return (alpha ? preferences.opacities : preferences.strengths).map((n) => {
      const value = alpha ? n + "%" : String(n);
      const colour = mix(
        match[1],
        alpha ? Number(match[2]) : n,
        alpha ? n : 100,
        vars,
      );
      return {
        value,
        detail: alpha ? "Opacity" : n === 500 ? "Base colour" : "Strength",
        hex: colour && formatHex8(colour),
      };
    });
  }
  if (/--colour\(\s*(?:var\(\s*)?[-\w]*$/.test(prefix)) {
    const inside = /var\(\s*[-\w]*$/.test(prefix);
    return Array.from(vars.keys()).flatMap((k) => {
      const colour = readColour(`var(${k})`, vars);
      return colour
        ? [
            {
              value: inside ? k : `var(${k})`,
              detail: "Colour token",
              hex: formatHex8(colour),
            },
          ]
        : [];
    });
  }
  return [];
}
module.exports = { analyse, suggestions, fallback };
