import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { runTool, themeTools } from "../src/theme/tools.js";

const args = { detailed: true, brand: "Acme", colour: ["#635BFF","#008878","#B64276"], radius: "rounded", contrast: "AAA", font: "Inter" };
// This rounds to 4.50 but falls just below the AA threshold.
const borderline = runTool("check_contrast", { foreground: "#eeaafd", background: "#564e57" });
assert.equal(borderline.aa, false);
assert.ok(Math.abs(borderline.ratio - 4.49995798) < 1e-8);
const corrected = runTool("generate_theme", { colour: "#d746f5", detailed: true });
assert.ok(corrected.checks.find(c => c.mode === "dark" && c.token === "text-color-secondary").ratio >= 4.5);
const compact = runTool("generate_theme", { colour: "#635BFF" });
assert.ok(compact.css && compact.checksPassed > 0 && !compact.modes);
assert.ok(compact.css.includes("--radius-200: 32px;"));
assert.ok(runTool("generate_theme", { colour: "#635BFF", radius: "soft" }).css.includes("--radius-200: 8px;"));
const theme = runTool("generate_theme", args);
for (const [radius, medium] of [["large", 24], ["extra-large", 32]]) {
  const { primitives, modes, css } = runTool("generate_theme", { ...args, radius });
  assert.equal(primitives["radius-200"], medium + "px");
  assert.ok(css.includes("--card-radius: var(--radius-150);"));
  assert.ok(css.includes("--radius-600: " + primitives["radius-600"]));
  for (const tokens of Object.values(modes)) {
    for (const family of ["elevated", "recessed"]) {
      for (const level of [50, 100, 200, 300]) {
        const background = tokens["surface-" + family + "-" + level];
        assert.ok(runTool("check_contrast", { foreground: tokens["text-color"], background }).aaa);
      }
    }
  }
}
assert.equal(theme.primitives["brand-colour-3"], "#B64276");
for (const options of [args, { colour: "#635BFF" }, { colour: "#ffffff" }, { colour: "#000000" }, { colour: ["#ffeeee","#ff0000","#330000"], palette:"ramp" }]) {
  const { checks, modes } = runTool("generate_theme", { ...options, detailed: true });
  for (const mode of ["light", "dark"]) {
    const t = modes[mode];
    const order = ["surface-recessed-300", "surface-recessed-200", "surface-recessed-100", "surface-recessed-50",
      "surface", "surface-elevated-50", "surface-elevated-100", "surface-elevated-200", "surface-elevated-300"];
    const brightness = order.map(name => runTool("check_contrast", {foreground: t[name], background: "#000000"}).ratio);
    assert.ok(brightness.every((value, i) => !i || value > brightness[i-1]), mode + " surface order");
    const inset = t["surface-recessed-100"];
    const depth = runTool("check_contrast", { foreground: t.surface, background: inset });
    assert.ok(depth.ratio < 1.13, mode + " subtle content inset");
    for (const role of ["text-color", "text-color-secondary", "link-text-color-default"]) {
      const reading = runTool("check_contrast", { foreground: t[role], background: inset });
      assert.ok(reading.ratio >= (options.contrast === "AAA" ? 7 : 4.5), mode + " inset " + role);
    }
    const separation = runTool("check_contrast", { foreground: t["surface-elevated-100"], background: t.surface });
    assert.ok(separation.ratio > (mode === "dark" ? 1.35 : 1.12), mode + " card separation");
    assert.ok(t["text-color"] && t["surface"] && t["feedback-info-text"]);
    for (const check of checks.filter(c => c.mode === mode)) {
      const result = runTool("check_contrast", { foreground: t[check.token], background: t[check.background] });
      assert.ok(result.ratio >= check.target);
      assert.equal(result.ratio, check.ratio);
    }
  }
}
for (const colour of ["#ffd35c", "#635bff"]) {
  for (const contrast of ["AA", "AAA"]) {
    const { modes } = runTool("generate_theme", { colour, contrast, detailed: true });
    for (const t of Object.values(modes)) {
      const roles = [t["action-primary-background"], t["action-secondary-text-color"], t["link-text-color-default"]];
      assert.equal(new Set(roles).size, 3);
      if (contrast === "AA") assert.equal(roles[0], colour);
      for (const state of ["", "-hover", "-focus"]) {
        const background = t["action-primary-background" + state];
        const foreground = t["action-primary-text-color" + state];
        const border = t["action-primary-border-color" + state];
        assert.ok(runTool("check_contrast", { foreground, background })[contrast.toLowerCase()]);
        for (const [name, surface] of Object.entries(t)) {
          if (!name.startsWith("surface")) continue;
          const edge = border === "transparent" ? background : border;
          assert.ok(runTool("check_contrast", { foreground: edge, background: surface }).nonText);
        }
      }
    }
  }
}
// Old saved drafts and explicit Subtle must continue to generate identical CSS.
assert.equal(runTool("generate_theme", { ...args, expression: "subtle" }).css, theme.css);
const blue = { detailed: true, colour: ["#0000ff", "#000000", "#ffffff"] };
const purple = runTool("generate_theme", { ...blue, expression: "surprise", variation: 30 });
assert.equal(purple.modes.light.surface, "#c2b0ff");
for (const t of Object.values(purple.modes)) {
  assert.equal(t["input-background"], t["surface-elevated-100"]);
  assert.equal(t["feedback-info-seed"], "#ffffff");
  for (const key of ["input-background", "feedback-info-background"]) {
    const [r, g, b] = t[key].slice(1).match(/../g).map(channel => parseInt(channel, 16));
    assert.ok(b > r && r > g, key + " retains the rolled purple hue");
  }
}
const lime = { detailed: true, colour: "#B6FF00" };
for (const expression of ["tinted", "bold", "immersive", "surprise"]) {
  for (const contrast of ["AA", "AAA"]) {
    for (const config of [lime, blue, args, { detailed: true, palette: "ramp", colour: ["#ffffff", "#000000"] }]) {
      const result = runTool("generate_theme", { ...config, expression, contrast });
      assert.deepEqual(Object.keys(result.modes), ["light", "dark"]);
      assert.equal(result.checks.length, theme.checks.length);
      for (const check of result.checks) {
        const t = result.modes[check.mode];
        const { ratio } = runTool("check_contrast", { foreground: t[check.token], background: t[check.background] });
        assert.ok(ratio >= check.target, expression + " " + check.token);
      }
      if (config === lime && ["bold", "immersive"].includes(expression)) {
        assert.equal(result.modes.light.surface, "#b6ff00");
      }
    }
  }
}
// APCA picks its weakest background by magnitude, independently of WCAG.
assert.ok(themeTools.find(t => t.name === "generate_theme").inputSchema.properties.contrast.enum.includes("APCA"));
for (const expression of ["subtle", "tinted", "bold", "immersive", "surprise"]) {
  for (const config of [blue, lime, args, { detailed: true, colour: "#ffffff" }]) {
    const result = runTool("generate_theme", { ...config, expression, contrast: "APCA" });
    assert.ok(result.checks.every(c => c.ratio >= c.target && [3, 4.5].includes(c.target)));
    assert.equal(result.apcaChecks.length, result.checks.filter(c => c.target === 4.5).length);
    for (const check of result.apcaChecks) {
      const t = result.modes[check.mode];
      const { lc } = runTool("check_contrast", { foreground: t[check.token], background: t[check.background] });
      assert.equal(check.lc, lc);
      assert.equal(check.target, check.token === "heading-text-color" ? 60 : 75);
      assert.ok(Math.abs(lc) >= check.target, check.token + " " + lc);
    }
  }
}
const perceptual = runTool("generate_theme", { colour: "#635BFF", contrast: "APCA" });
assert.notEqual(perceptual.css, compact.css);
assert.equal(perceptual.aaPassed, compact.checksPassed);
assert.equal(perceptual.checksPassed, perceptual.checksTotal);
const roll = variation => runTool("generate_theme", { ...lime, expression: "surprise", variation });
const first = roll(7);
assert.equal(first.css, roll(7).css);
assert.notEqual(first.modes.light.surface, roll(180).modes.light.surface);
assert.deepEqual(first.primitives, roll(180).primitives);
assert.throws(() => roll(360));
assert.throws(() => runTool("generate_theme", { ...lime, expression: "invalid" }));
assert.throws(() => runTool("generate_theme", {colour:"#abcdef",font:'";}body{'}));
assert.throws(() => runTool("generate_theme",{colour:["#000000","#ffffff"],palette:"ramp"}));
assert.equal(runTool("check_contrast",{foreground:"#000000",background:"#ffffff",opacity:0}).ratio,1);
assert.ok(runTool("check_contrast",{foreground:"#ffffff",background:"#000000"}).lc < 0);
assert.equal(runTool("generate_colour",{colour:"#635BFF",opacity:50}).css,"#635bff80");
assert.equal(runTool("suggest_colour",{colour:"#635BFF",background:"#ffffff"}).strength,500);
assert.ok(runTool("suggest_colour",{colour:"#635BFF",background:"#777777",contrast:"AAA"}).error);
if (process.argv.includes("--mcp")) {
  const calls = { generate_theme:{ ...args, radius: "extra-large" }, check_contrast:{foreground:"#000000",background:"#ffffff"},
    generate_colour:{colour:"#635BFF"}, suggest_colour:{colour:"#635BFF",background:"#ffffff"} };
  const requests = [{method:"tools/list"}, ...themeTools.map(({name})=>({method:"tools/call",params:{name,arguments:calls[name]}}))];
  const input = requests.map((req,id)=>JSON.stringify({jsonrpc:"2.0",id:id+1,...req})).join("\n")+"\n";
  const proc = spawnSync(process.execPath,[fileURLToPath(new URL("../../muibook-knowledge/mcp-server.js",import.meta.url))],{input, encoding:"utf8"});
  assert.equal(proc.status,0,proc.stderr);
  const [list,...results] = proc.stdout.trim().split("\n").map(line=>JSON.parse(line).result);
  themeTools.forEach(({name}, i)=>{
    assert.ok(list.tools.some(t=>t.name===name));
    assert.deepEqual(results[i].structuredContent,runTool(name,calls[name]));
  });
}
console.log("Theme checks passed");
