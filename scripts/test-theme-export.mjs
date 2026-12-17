import assert from "node:assert/strict";
import * as api from "@muibook/components/theme";
import * as builder from "../src/theme/generate.js";

for (const key of ["expressions", "radiusPresets", "defaultRadius"]) {
  assert.deepEqual(api[key], builder[key]);
}
for (const expression of builder.expressions) {
  for (const contrast of ["AA", "AAA", "APCA"]) {
    const options = {
      brand: "Studio", colour: ["#635BFF", "#008878"], expression, contrast, variation: 187,
    };
    const theme = api.generateTheme(options);
    assert.deepEqual(theme, builder.generateTheme(options));
    assert.equal(api.themeCSS(theme.id, theme.primitives, theme.modes), theme.css);
    assert.ok(theme.checks.length > 0 && theme.checks.every(c => c.ratio >= c.target));
  }
}
assert.throws(() => api.generateTheme({ colour: "#bad" }), /six-digit/);
console.log("Published entry matches Theme Builder for every expression and contrast target.");
