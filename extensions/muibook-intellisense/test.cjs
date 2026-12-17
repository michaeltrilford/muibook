const test = require("node:test");
const assert = require("node:assert/strict");
const { analyse, suggestions, fallback } = require("./colours.cjs");
const { formatHex8 } = require("culori");
const source =
  ":root { --blue: #2567b7; --seed: var(--blue); } .example { --bg: --colour(var(--seed), ";
function complete(text) {
  return suggestions(analyse(text), text.length);
}

test("suggest preferred shades and opacity while allowing exact values", () => {
  const values = complete(source);
  assert.equal(values.find((c) => c.value === "500").hex, "#2567b7ff");
  assert.equal(values[0].hex, "#ffffffff");
  assert.equal(values.at(-1).hex, "#000000ff");
  assert.equal(complete(source + "137, ").at(-1).value, "100%");
  assert.equal(complete(source.split("var(--seed)")[0]).length, 2);
  assert.equal(complete("/* --colour(var(--blue), */").length, 0);
});
test("JAL blue, exact strength, opacity and custom endpoints", () => {
  const c = analyse(source + "137, 7%); }").calls[0];
  assert.equal(c.colour.alpha, 0.07);
  assert.match(fallback(c), /var\(--white, white\) 72.6%\) 7%, transparent/);
  const dark = analyse(":root {--black:#111; --ink:--colour(red,1000);}")
    .calls[0];
  assert.equal(formatHex8(dark.colour), "#111111ff");
  assert.match(fallback(dark), /--black/);
});
test("check only resolvable opaque feedback pairs", () => {
  const rule =
    ".a { --feedback-info-background: --colour(white,500); --feedback-info-text: --colour(black,500); --feedback-info-icon: --colour(white,500); }";
  const calls = analyse(rule).calls;
  assert.ok(Math.abs(calls[1].ratio - 21) < 1e-10);
  assert.equal(calls[2].ratio, 1);
  assert.equal(
    analyse(rule.replace("white,500", "white,500,7%")).calls[1].ratio,
    undefined,
  );
});
test("skip unknowns, cycles, strings and comments and report invalid numbers", () => {
  const { calls } = analyse(
    '/* --colour(red) */ :root { --a:var(--a); --x:--colour(var(--a)); --b:--colour(red,1001); --c:--colour(red,300,30); --d:"--colour(red)"; }',
  );
  assert.equal(calls.length, 3);
  assert.equal(calls[0].colour, undefined);
  assert.ok(calls[1].error && calls[2].error);
});
